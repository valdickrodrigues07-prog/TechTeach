/* Trilhas principais: Cloud Pop, Listen & Write e Sky Stairs. */
(() => {
  const { $, $$, esc } = FH;

  /** Atalhos 1–4 para escolher respostas enquanto a página estiver aberta. */
  function numberKeys(root, selector) {
    const fn = e => {
      if (e.target.closest('input, textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
      const n = Number(e.key);
      if (n >= 1 && n <= 4) { const b = $$(selector, root)[n - 1]; if (b && !b.disabled) b.click(); }
    };
    document.addEventListener('keydown', fn);
    FH.cleanup(() => document.removeEventListener('keydown', fn));
  }

  const resultBox = (title, big, extra, again, other) => `
    <div class="result">
      <span class="label">${title}</span>
      <div class="big-result">${big}</div>
      ${extra}
      <div class="row"><button class="btn" type="button" id="again">${again}</button>${other || ''}</div>
    </div>`;

  /* ================= Cloud Pop ================= */
  FH.route('nuvens', 'Cloud Pop', (el, param) => {
    const temas = Object.keys(TEMAS);
    let tema = temas.includes(param) ? param : temas[0];
    el.innerHTML = `
      ${FH.head('Vocabulário', 'Cloud', 'Pop', 'Uma palavra em inglês aparece na nuvem. Escolha o significado certo antes que o tempo acabe. Acertos seguidos multiplicam os pontos. Atalho: teclas 1 a 4.')}
      <div class="filters" id="temas">${temas.map(t => `<button class="chip" type="button" data-tab="${t}" aria-pressed="${t === tema}">${TEMAS[t].ico} ${TEMAS[t].nome} <small>· ${FH.store.get('rec:vocab:' + t, 0)}</small></button>`).join('')}</div>
      <div class="panel quiz-box" id="jogo"></div>`;
    const box = $('#jogo', el);
    FH.tabs($('#temas', el), t => { tema = t; intro(); });
    numberKeys(el, '#jogo .answer');

    function intro() {
      box.innerHTML = resultBox(`${TEMAS[tema].ico} ${TEMAS[tema].nome}`, '10', `<p class="muted">palavras, 8 segundos cada. Recorde: <b>${FH.store.get('rec:vocab:' + tema, 0)}</b> pontos.</p>`, 'Começar ☁️');
      $('#again', box).addEventListener('click', start);
    }

    function start() {
      const lista = FH.shuffle(TEMAS[tema].palavras).slice(0, 10);
      let i = 0, pontos = 0, combo = 1, acertos = 0, timer = null;

      function pergunta() {
        const [en, pt, e] = lista[i];
        const erradas = FH.shuffle(TEMAS[tema].palavras.filter(p => p[0] !== en)).slice(0, 3).map(p => p[1]);
        const opcoes = FH.shuffle([pt, ...erradas]);
        box.innerHTML = `
          <div class="hud"><span>Palavra <b>${i + 1}/10</b></span><span>Pontos <b>${pontos}</b></span><span class="combo">Combo <b>x${combo}</b></span></div>
          <div class="meter" id="tempo"><i></i></div>
          <div class="sky-word pop"><span class="emo" aria-hidden="true">${e}</span><span class="en">${esc(en)}</span><button class="say" type="button" id="ouvir" aria-label="Ouvir ${esc(en)}">🔊</button></div>
          <div class="answers cloud-answers">${opcoes.map((o, k) => `<button class="answer" type="button" data-pt="${esc(o)}">${k + 1}. ${esc(o)}</button>`).join('')}</div>`;
        $('#ouvir', box).addEventListener('click', () => FH.say(en));
        FH.say(en);
        const total = 8000, inicio = Date.now();
        const barra = $('#tempo i', box);
        timer = FH.every(100, () => {
          const resta = Math.max(0, total - (Date.now() - inicio));
          barra.style.width = `${(resta / total) * 100}%`;
          $('#tempo', box).classList.toggle('low', resta < 2500);
          if (resta <= 0) responder(null, 0);
        });
        $$('.answer', box).forEach(b => b.addEventListener('click', () => responder(b, Math.max(0, total - (Date.now() - inicio)))));

        function responder(btn, resta) {
          clearInterval(timer);
          $$('.answer', box).forEach(b => { b.disabled = true; if (b.dataset.pt === pt) b.classList.add('ok'); });
          if (btn && btn.dataset.pt === pt) {
            acertos++;
            pontos += (50 + Math.round(resta / 80)) * combo;
            combo = Math.min(combo + 1, 5);
          } else {
            if (btn) btn.classList.add('no');
            combo = 1;
            FH.miss({ en, pt, e });
          }
          FH.after(1100, () => { i++; i < lista.length ? pergunta() : fim(); });
        }
      }

      function fim() {
        const chave = 'rec:vocab:' + tema;
        const recorde = pontos > FH.store.get(chave, 0);
        if (recorde) FH.store.set(chave, pontos);
        box.innerHTML = resultBox(`${acertos}/10 acertos`, pontos,
          `<p class="muted">${recorde ? '🏆 Novo recorde!' : 'pontos'}${acertos < 10 ? ' · As palavras que você errou foram para o <a href="#/caderno">Caderno</a>.' : ''}</p>`,
          'Jogar de novo', '<a class="btn alt" href="#/memoria">Treinar na memória</a>');
        $('#again', box).addEventListener('click', start);
        if (acertos >= 7) FH.gain(150, 'vocab:' + tema);
        if (acertos === 10) { FH.gain(100, 'vocab-perfect:' + tema); FH.confetti(); }
      }
      pergunta();
    }
    intro();
  });

  /* ================= Listen & Write ================= */
  FH.route('ouvir', 'Listen & Write', el => {
    const niveis = Object.keys(OUVIR);
    let nivel = niveis[0];
    el.innerHTML = `
      ${FH.head('Escuta', 'Listen &', 'Write', 'Aperte o alto-falante, ouça e escreva em inglês o que escutou. Maiúsculas e pontuação não contam. A dica revela uma letra, mas custa pontos.')}
      ${FH.canSpeak ? '' : '<p class="tip bad nosupport">Seu navegador não tem voz em inglês. Abra no Chrome ou no Edge para jogar.</p>'}
      <div class="filters" id="niveis">${niveis.map(n => `<button class="chip" type="button" data-tab="${n}" aria-pressed="${n === nivel}">${OUVIR[n].nome} <small>· ${FH.store.get('rec:ouvir:' + n, 0)}</small></button>`).join('')}</div>
      <div class="panel quiz-box" id="jogo"></div>`;
    const box = $('#jogo', el);
    FH.tabs($('#niveis', el), n => { nivel = n; intro(); });

    function intro() {
      box.innerHTML = resultBox(OUVIR[nivel].nome, '8', `<p class="muted">itens para ouvir e escrever. Recorde: <b>${FH.store.get('rec:ouvir:' + nivel, 0)}</b> pontos.</p>`, 'Começar 🎧');
      $('#again', box).addEventListener('click', start);
    }

    function start() {
      const lista = FH.shuffle(OUVIR[nivel].palavras).slice(0, 8);
      let i = 0, pontos = 0, acertos = 0;

      function item() {
        const [en, pt] = lista[i];
        let dicas = 0, tentativas = 0, resolvido = false;
        const alvo = FH.norm(en);
        box.innerHTML = `
          <div class="hud"><span>Item <b>${i + 1}/${lista.length}</b></span><span>Pontos <b>${pontos}</b></span></div>
          <div class="listen-stage">
            <button class="big-say" type="button" id="play" aria-label="Ouvir de novo">🔊</button>
            <div class="row center"><button class="btn small alt" type="button" id="slow">🐢 Mais devagar</button><button class="btn small alt" type="button" id="dica">💡 Dica (−20)</button></div>
            <p class="mask" id="mask" aria-live="polite"></p>
            <form id="form" autocomplete="off"><input type="text" id="resp" placeholder="Escreva o que ouviu" aria-label="Escreva o que ouviu" autocapitalize="off" spellcheck="false"><button class="btn" type="submit">Conferir</button></form>
            <div id="feed" aria-live="polite"></div>
          </div>`;
        const play = rate => {
          const u = FH.say(en, rate);
          if (!u) return;
          const b = $('#play', box);
          b.classList.add('playing');
          u.onend = () => b.classList.remove('playing');
        };
        const mascara = () => {
          let shown = 0;
          return en.split('').map(ch => /[a-z]/i.test(ch) ? (shown++ < dicas ? ch : '_') : ch).join('');
        };
        $('#mask', box).textContent = mascara();
        $('#play', box).addEventListener('click', () => play(.95));
        $('#slow', box).addEventListener('click', () => play(.6));
        $('#dica', box).addEventListener('click', () => {
          if (resolvido) return;
          dicas++;
          $('#mask', box).textContent = mascara();
          $('#resp', box).focus();
        });
        $('#form', box).addEventListener('submit', e => {
          e.preventDefault();
          if (resolvido) { proximo(); return; }
          const input = $('#resp', box);
          const dito = FH.norm(input.value);
          if (!dito) return;
          const quase = alvo.length > 4 && FH.distance(dito, alvo) === 1;
          if (dito === alvo || quase) {
            acertos++;
            const ganho = Math.max(20, (quase ? 70 : 100) - dicas * 20);
            pontos += ganho;
            fechar(`<p class="tip good">${quase ? 'Quase perfeito! Confira a grafia: ' : 'Correct! '}<b>${esc(en)}</b> · ${esc(pt)} <span class="mono">(+${ganho})</span></p>`);
          } else if (++tentativas < 2) {
            input.classList.remove('err'); void input.offsetWidth; input.classList.add('err');
            $('#feed', box).innerHTML = '<p class="tip">Ainda não. Ouça de novo e tente mais uma vez.</p>';
          } else {
            FH.miss({ en, pt, e: '🎧' });
            fechar(`<p class="tip bad">A resposta era <b>${esc(en)}</b> · ${esc(pt)}. Foi para o seu Caderno.</p>`);
          }
        });
        function fechar(html) {
          resolvido = true;
          $('#mask', box).textContent = en;
          $('#feed', box).innerHTML = html;
          const btn = $('#form button', box);
          btn.textContent = i + 1 < lista.length ? 'Próximo →' : 'Ver resultado';
          $('#resp', box).readOnly = true;
          btn.focus();
        }
        function proximo() { i++; i < lista.length ? item() : fim(); }
        play(.95);
        $('#resp', box).focus();
      }

      function fim() {
        const chave = 'rec:ouvir:' + nivel;
        const recorde = pontos > FH.store.get(chave, 0);
        if (recorde) FH.store.set(chave, pontos);
        box.innerHTML = resultBox(`${acertos}/${lista.length} acertos`, pontos, `<p class="muted">${recorde ? '🏆 Novo recorde!' : 'pontos'}</p>`,
          'Jogar de novo', '<a class="btn alt" href="#/falar">Agora fale você →</a>');
        $('#again', box).addEventListener('click', start);
        if (acertos >= 6) FH.gain(200, 'ouvir:' + nivel);
      }
      item();
    }
    intro();
  });

  /* ================= Sky Stairs ================= */
  FH.route('escada', 'Sky Stairs', el => {
    el.innerHTML = `
      ${FH.head('Gramática', 'Sky', 'Stairs', 'Complete a frase com a palavra certa. Cada acerto sobe um degrau; no 10º você chega ao portão do céu. Você tem 3 vidas, e cada resposta vem com a explicação.')}
      <div class="panel" id="jogo"></div>`;
    const box = $('#jogo', el);
    numberKeys(el, '#jogo .answer');

    const degraus = n => {
      let s = '';
      for (let k = 0; k < 10; k++) s += `<rect class="step ${k < n ? 'done' : ''}" x="${10 + k * 18}" y="${300 - (k + 1) * 24}" width="40" height="12" rx="6"/>`;
      const cx = n === 0 ? 20 : 30 + (n - 1) * 18, cy = n === 0 ? 300 : 300 - n * 24;
      return `<svg class="stairs-svg" viewBox="0 0 220 310" aria-hidden="true">
        <text x="192" y="12" text-anchor="middle" font-size="11" font-weight="700" fill="#ffd98a">HEAVEN</text>
        <path class="gate" d="M174 56v-22a18 18 0 0 1 36 0v22"/>
        ${s}<g class="climber" style="transform:translate(${cx}px, ${cy - 10}px)"><circle r="9" fill="#ff8cc6" stroke="#160f38" stroke-width="2"/><circle cx="-3" cy="-2" r="1.6" fill="#160f38"/><circle cx="3" cy="-2" r="1.6" fill="#160f38"/></g>
      </svg>`;
    };

    function intro() {
      box.innerHTML = resultBox('10 degraus · 3 vidas', '🪜', `<p class="muted">Melhor marca: <b>${FH.store.get('rec:escada', 0)}</b> degraus.</p>`, 'Subir a escada');
      $('#again', box).addEventListener('click', start);
    }

    function start() {
      const fila = FH.shuffle(GRAMATICA);
      let q = 0, subiu = 0, vidas = 3;

      function pergunta() {
        const item = fila[q % fila.length];
        const certa = item.o[0];
        const frase = esc(item.s).replace('___', '<span class="blank" id="blank">?</span>');
        box.innerHTML = `
          <div class="hud"><span>Degrau <b>${subiu}/10</b></span><span>Vidas <b class="lives">${'♥'.repeat(vidas)}${'♡'.repeat(3 - vidas)}</b></span></div>
          <div class="stairs-wrap">${degraus(subiu)}
            <div>
              <p class="sentence">${frase}</p>
              <div class="answers">${FH.shuffle(item.o).map((o, k) => `<button class="answer" type="button" data-o="${esc(o)}">${k + 1}. ${esc(o)}</button>`).join('')}</div>
              <div id="why" aria-live="polite" style="margin-top:14px"></div>
            </div>
          </div>`;
        $$('.answer', box).forEach(b => b.addEventListener('click', () => {
          $$('.answer', box).forEach(x => { x.disabled = true; if (x.dataset.o === certa) x.classList.add('ok'); });
          const ok = b.dataset.o === certa;
          $('#blank', box).textContent = certa;
          if (ok) subiu++;
          else { b.classList.add('no'); vidas--; }
          FH.say(item.s.replace('___', certa));
          $('#why', box).innerHTML = `<p class="tip ${ok ? 'good' : 'bad'}"><b>${ok ? 'Correct!' : 'Ops!'}</b> ${esc(item.why)}<br><span class="muted">${esc(item.pt)}</span></p>
            <button class="btn" type="button" id="next" style="margin-top:12px">${subiu >= 10 || vidas <= 0 ? 'Ver resultado' : 'Próxima →'}</button>`;
          $('#next', box).addEventListener('click', () => { q++; subiu >= 10 || vidas <= 0 ? fim() : pergunta(); });
          $('#next', box).focus();
        }));
      }

      function fim() {
        if (subiu > FH.store.get('rec:escada', 0)) FH.store.set('rec:escada', subiu);
        const topo = subiu >= 10;
        box.innerHTML = `<div class="stairs-wrap">${degraus(subiu)}${resultBox(topo ? 'Você chegou ao portão do céu!' : 'Fim da subida', `${subiu}/10`,
          `<p class="muted">${topo ? (vidas === 3 ? 'Sem perder nenhuma vida. Perfeito!' : 'Welcome to heaven!') : 'Tente de novo: cada partida embaralha as frases.'}</p>`, 'Subir de novo')}</div>`;
        $('#again', box).addEventListener('click', start);
        if (topo) { FH.confetti(); FH.gain(300, 'escada:top'); if (vidas === 3) FH.gain(200, 'escada:perfect'); }
      }
      pergunta();
    }
    intro();
  });
})();
