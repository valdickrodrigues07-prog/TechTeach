/* Speak Up: o navegador escuta você pelo microfone e confere a pronúncia, palavra por palavra. */
(() => {
  const { $, $$, esc } = FH;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  /** Quantas palavras da frase apareceram no que foi reconhecido (cada palavra ouvida conta uma vez). */
  function conferir(alvo, ouvido) {
    const sobra = FH.norm(ouvido).split(' ');
    return alvo.map(w => {
      const k = sobra.indexOf(w);
      if (k === -1) return false;
      sobra.splice(k, 1);
      return true;
    });
  }

  FH.route('falar', 'Speak Up', el => {
    const melhores = FH.store.get('falar:best', {});
    let atual = 0, rec = null, ouvindo = false;
    el.innerHTML = `
      ${FH.head('Pronúncia', 'Speak', 'Up', 'Ouça a frase, aperte o microfone e fale em inglês. O Teco escuta e pinta de verde cada palavra que entendeu. Acima de 80% você ganha altitude.')}
      ${SR ? '' : '<p class="tip bad nosupport">Este navegador não reconhece voz. Abra no <b>Chrome</b> ou no <b>Edge</b> (no computador ou no Android) para usar o microfone. Você ainda pode ouvir as frases e repetir em voz alta.</p>'}
      <div class="filters" id="lista"></div>
      <div class="panel quiz-box" id="jogo"></div>`;
    const box = $('#jogo', el);

    function lista() {
      $('#lista', el).innerHTML = FALAR.map((f, k) => {
        const b = melhores[k];
        return `<button class="chip" type="button" data-tab="${k}" aria-pressed="${k === atual}" title="${esc(f[0])}">${k + 1} <small>${b == null ? f[2] : b + '%'}</small></button>`;
      }).join('');
    }
    $('#lista', el).addEventListener('click', e => {
      const b = e.target.closest('[data-tab]');
      if (!b) return;
      parar();
      atual = Number(b.dataset.tab);
      lista(); tela();
    });

    function parar() { if (rec) { try { rec.abort(); } catch { /* já parado */ } rec = null; } ouvindo = false; }
    FH.cleanup(parar);

    function tela() {
      const [en, pt, nivel] = FALAR[atual];
      const palavras = en.split(' ');
      box.innerHTML = `
        <div class="hud"><span>Frase <b>${atual + 1}/${FALAR.length}</b></span><span>Nível <b>${nivel}</b></span><span>Melhor <b>${melhores[atual] == null ? '—' : melhores[atual] + '%'}</b></span></div>
        <div class="listen-stage">
          <p class="phrase" id="frase">${palavras.map(w => `<span class="w">${esc(w)}</span>`).join(' ')}</p>
          <p class="muted">${esc(pt)}</p>
          <div class="row center">
            <button class="say" type="button" id="modelo" aria-label="Ouvir a frase">🔊</button>
            <button class="btn small alt" type="button" id="devagar">🐢 Ouvir devagar</button>
          </div>
          <button class="mic" type="button" id="mic" aria-label="Falar no microfone" ${SR ? '' : 'disabled'}>🎙️</button>
          <p class="heard" id="ouvido" aria-live="polite">${SR ? 'Aperte o microfone e fale a frase.' : ''}</p>
          <div class="score-ring" id="nota" style="--p:0" hidden>0%</div>
          <div id="feed" aria-live="polite"></div>
          <div class="row center"><button class="btn small alt" type="button" id="ant">← Anterior</button><button class="btn small" type="button" id="prox">Próxima →</button></div>
        </div>`;
      $('#modelo', box).addEventListener('click', () => FH.say(en));
      $('#devagar', box).addEventListener('click', () => FH.say(en, .6));
      $('#ant', box).addEventListener('click', () => { parar(); atual = (atual - 1 + FALAR.length) % FALAR.length; lista(); tela(); });
      $('#prox', box).addEventListener('click', () => { parar(); atual = (atual + 1) % FALAR.length; lista(); tela(); });
      if (SR) $('#mic', box).addEventListener('click', () => (ouvindo ? parar() : escutar(en)));
    }

    function escutar(en) {
      if (FH.canSpeak) speechSynthesis.cancel();
      const mic = $('#mic', box), ouvido = $('#ouvido', box);
      rec = new SR();
      rec.lang = 'en-US';
      rec.interimResults = false;
      rec.maxAlternatives = 5;
      ouvindo = true;
      mic.classList.add('on');
      ouvido.textContent = 'Ouvindo... pode falar.';
      let recebeu = false;
      rec.onresult = e => {
        recebeu = true;
        const alvo = FH.norm(en).split(' ');
        let melhor = null;
        for (const alt of e.results[0]) {
          const marcas = conferir(alvo, alt.transcript);
          const acertos = marcas.filter(Boolean).length;
          if (!melhor || acertos > melhor.acertos) melhor = { marcas, acertos, texto: alt.transcript };
        }
        mostrar(en, melhor);
      };
      rec.onerror = e => {
        recebeu = true;
        const msg = {
          'not-allowed': 'O microfone foi bloqueado. Libere o acesso no cadeado ao lado do endereço do site.',
          'service-not-allowed': 'O microfone foi bloqueado. Libere o acesso no cadeado ao lado do endereço do site.',
          'no-speech': 'Não ouvi nada. Fale mais perto do microfone e tente de novo.',
          'audio-capture': 'Nenhum microfone encontrado neste aparelho.',
          'network': 'O reconhecimento de voz precisa de internet. Confira sua conexão.',
          'aborted': ''
        }[e.error];
        ouvido.textContent = msg ?? 'Não consegui ouvir. Tente de novo.';
      };
      rec.onend = () => {
        mic.classList.remove('on');
        ouvindo = false;
        if (!recebeu) ouvido.textContent = 'Não ouvi nada. Tente de novo.';
      };
      try { rec.start(); } catch { mic.classList.remove('on'); ouvindo = false; ouvido.textContent = 'Não consegui ligar o microfone. Tente de novo.'; }
    }

    function mostrar(en, r) {
      const spans = $$('#frase .w', box);
      // as palavras da frase e as do alvo normalizado seguem a mesma ordem
      const alvo = FH.norm(en).split(' ');
      let k = 0;
      spans.forEach(s => {
        const partes = FH.norm(s.textContent).split(' ').filter(Boolean);
        const ok = partes.every(() => r.marcas[k++]);
        s.classList.toggle('hit', ok);
        s.classList.toggle('miss', !ok);
      });
      const pct = Math.round((r.acertos / alvo.length) * 100);
      $('#ouvido', box).textContent = `Eu ouvi: "${r.texto}"`;
      const nota = $('#nota', box);
      nota.hidden = false;
      nota.style.setProperty('--p', pct);
      nota.textContent = pct + '%';
      const feed = pct >= 80 ? ['good', pct === 100 ? 'Perfect! Pronúncia impecável.' : 'Great job! Muito bem.']
        : pct >= 50 ? ['', 'Quase lá! Ouça de novo as palavras em vermelho e repita.']
        : ['bad', 'Vamos de novo: ouça a frase devagar e fale com calma.'];
      $('#feed', box).innerHTML = `<p class="tip ${feed[0]}">${feed[1]}</p>`;
      if (melhores[atual] == null || pct > melhores[atual]) {
        melhores[atual] = pct;
        FH.store.set('falar:best', melhores);
        lista();
      }
      if (pct >= 80) FH.gain(25, 'falar:' + atual);
      if (pct === 100) FH.confetti(40);
    }

    lista();
    tela();
  });
})();
