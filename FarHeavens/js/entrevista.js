/* Entrevista com o Teco: ele pergunta, você responde (digitando ou falando) e recebe dicas. Em inglês ou português. */
(() => {
  const { $, $$, esc } = FH;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  const semAcento = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, '');
  const palavras = s => semAcento(s).match(/[a-z0-9]+/g) || [];
  const contar = (texto, lista) => lista.reduce((n, t) => n + (texto.split(` ${t} `).length - 1), 0);

  const SINAIS = {
    pt: {
      vicios: ['tipo', 'ne', 'ahn', 'hum', 'sei la', 'ta ligado'],
      fracas: ['nao sei', 'acho que', 'mais ou menos', 'talvez'],
      negativas: ['odeio', 'detesto', 'chato', 'pessimo', 'horrivel'],
      exemplo: ['por exemplo', 'uma vez', 'quando', 'no projeto', 'num projeto', 'no curso', 'na escola', 'no trabalho'],
      resultado: ['resultado', 'consegui', 'conseguimos', 'aprendi', 'resolvi', 'entreguei', 'entregamos', 'melhorou', 'no final', 'desde entao']
    },
    en: {
      vicios: ['um', 'uh', 'you know', 'kind of', 'kinda', 'stuff'],
      fracas: ['i dont know', 'i guess', 'maybe', 'i think so'],
      negativas: ['hate', 'boring', 'terrible', 'awful', 'stupid'],
      exemplo: ['for example', 'for instance', 'once', 'when', 'in a project', 'in my', 'at school', 'at work'],
      resultado: ['result', 'we delivered', 'i delivered', 'i learned', 'we learned', 'solved', 'fixed', 'improved', 'finished', 'in the end', 'since then']
    }
  };

  /** Análise automática da resposta: confere tamanho, exemplo, resultado e expressões. Não entende o sentido da frase. */
  function avaliar(q, lang, resposta) {
    const s = SINAIS[lang];
    const lista = palavras(resposta);
    const texto = ` ${lista.join(' ')} `;
    const bons = [], melhorar = [];
    let nota = 100;
    const perde = (pontos, msg) => { nota -= pontos; melhorar.push(msg); };

    if (lang === 'en' && contar(texto, ['eu', 'nao', 'uma', 'que', 'para', 'meu', 'minha', 'voce']) >= 2) {
      return { nota: 20, bons, melhorar: ['Parece que você respondeu em português. Tente em inglês: olhe a resposta modelo e adapte para a sua história.'] };
    }
    const minimo = q.fecha ? 6 : 20;
    if (lista.length < minimo / 2) perde(45, 'Resposta curta demais. O recrutador precisa de mais informação: fale pelo menos 2 ou 3 frases.');
    else if (lista.length < minimo) perde(20, 'Dá para desenvolver um pouco mais, com um detalhe concreto.');
    else if (lista.length > 150) perde(15, 'Ficou longa. Corte o que não responde à pergunta e mire em 1 a 2 minutos.');
    else bons.push('Bom tamanho: nem curta nem cansativa.');

    const chaves = q[lang][3].split(',');
    const tocou = chaves.some(k => (k === '?' ? resposta.includes('?') : texto.includes(` ${k}`)));
    if (tocou) bons.push(q.fecha ? 'Ótimo fazer uma pergunta: mostra interesse.' : 'Você tocou em pontos que o recrutador espera ouvir.');
    else perde(20, q.fecha ? 'Aproveite e faça uma pergunta sobre a vaga ou o time.' : 'Não encontrei os pontos mais esperados nesta pergunta. Leia a dica e compare com a resposta modelo.');

    if (q.ex) {
      if (contar(texto, s.exemplo) || /\d/.test(resposta)) bons.push('Trouxe uma situação concreta.');
      else perde(20, 'Dê um exemplo real. Comece com "' + (lang === 'pt' ? 'Por exemplo, quando...' : 'For example, when...') + '"');
    }
    if (q.res) {
      if (contar(texto, s.resultado)) bons.push('Mostrou o resultado.');
      else perde(15, 'Feche com o resultado: o que aconteceu no fim e o que você aprendeu.');
    }
    if (contar(texto, s.vicios) >= 2) perde(10, 'Cuidado com os vícios de linguagem (' + s.vicios.filter(v => texto.includes(` ${v} `)).join(', ') + '). Prefira uma pequena pausa.');
    if (contar(texto, s.fracas)) perde(10, 'Troque expressões de dúvida (' + s.fracas.filter(v => texto.includes(` ${v} `)).join(', ') + ') por afirmações seguras.');
    if (contar(texto, s.negativas)) perde(15, 'Evite palavras negativas. Diga o que você busca, não o que detesta.');

    return { nota: Math.max(10, nota), bons, melhorar };
  }

  FH.route('entrevista', 'Entrevista com o Teco', el => {
    let lang = FH.store.get('entrevista:lang', 'pt');
    let tamanho = 6;
    let fila = [], i = 0, respostas = [], rec = null;

    el.innerHTML = `
      ${FH.head('Simulador', 'Entrevista com o', 'Teco', 'O Teco vestiu o paletó e virou recrutador. Responda como numa entrevista de verdade, em português ou em inglês, e receba dicas a cada pergunta.')}
      <div class="panel quiz-box" id="jogo"></div>`;
    const box = $('#jogo', el);

    function parar() {
      if (!rec) return;
      const r = rec; rec = null;
      try { r.abort(); } catch { /* já parado */ }
    }
    FH.cleanup(parar);

    const falar = (texto, ritmo) => FH.say(texto, ritmo, lang === 'en' ? 'en-US' : 'pt-BR');

    const teco = fala => `
      <div class="recruiter">
        <img src="teco-recrutador.svg" alt="Teco vestido de recrutador, com óculos, gravata e prancheta">
        <div class="bubble npc"><span class="who">Teco · recrutador</span>${fala}</div>
      </div>`;

    function inicio() {
      parar();
      box.innerHTML = `
        ${teco('Olá! Hoje eu sou o recrutador. Escolha o idioma e o tamanho da entrevista. Respire fundo, sente direito e vamos lá!')}
        <span class="label">Idioma da entrevista</span>
        <div class="filters" id="idioma">
          <button class="chip" type="button" data-tab="pt" aria-pressed="${lang === 'pt'}">🇧🇷 Português</button>
          <button class="chip" type="button" data-tab="en" aria-pressed="${lang === 'en'}">🇺🇸 English</button>
        </div>
        <span class="label">Quantas perguntas</span>
        <div class="filters" id="tamanho">
          ${[[6, 'Rápida · 6'], [10, 'Média · 10'], [ENTREVISTA.length, 'Completa · ' + ENTREVISTA.length]].map(([n, t]) => `<button class="chip" type="button" data-tab="${n}" aria-pressed="${n === tamanho}">${t}</button>`).join('')}
        </div>
        <ul class="tips-list">
          <li>Pesquise a empresa e releia a descrição da vaga antes.</li>
          <li>Chegue 10 minutos antes (ou teste câmera e microfone, se for online).</li>
          <li>Tenha 2 ou 3 histórias prontas no formato Situação, Tarefa, Ação e Resultado.</li>
        </ul>
        <div class="row center"><button class="btn" type="button" id="comecar">Começar entrevista →</button></div>`;
      FH.tabs($('#idioma', box), v => { lang = v; FH.store.set('entrevista:lang', v); });
      FH.tabs($('#tamanho', box), v => { tamanho = Number(v); });
      $('#comecar', box).addEventListener('click', () => {
        const meio = FH.shuffle(ENTREVISTA.filter(q => !q.abre && !q.fecha)).slice(0, tamanho - 2);
        fila = [ENTREVISTA.find(q => q.abre), ...meio, ENTREVISTA.find(q => q.fecha)];
        i = 0; respostas = [];
        pergunta();
      });
    }

    function pergunta() {
      parar();
      const q = fila[i];
      const [texto, dica, modelo] = q[lang];
      const en = lang === 'en';
      box.innerHTML = `
        <div class="hud"><span>Pergunta <b>${i + 1}/${fila.length}</b></span><span>${en ? 'English' : 'Português'}</span></div>
        ${teco(`<span class="question-text">${esc(texto)}</span>${en ? `<span class="pt" id="traducao" hidden>${esc(q.pt[0])}</span>` : ''}`)}
        <div class="row">
          <button class="btn small alt" type="button" id="ouvir">🔊 Ouvir</button>
          ${en ? '<button class="btn small alt" type="button" id="ver">Ver tradução</button>' : ''}
          <button class="btn small alt" type="button" id="ajuda">💡 Dica antes de responder</button>
        </div>
        <p class="tip" id="dica" hidden>${esc(dica)}</p>
        <label class="label answer-label" for="resposta">${en ? 'Sua resposta em inglês' : 'Sua resposta'}</label>
        <textarea id="resposta" rows="5" placeholder="${en ? 'Type or speak your answer...' : 'Digite ou fale a sua resposta...'}"></textarea>
        <p class="heard" id="status" aria-live="polite">${SR ? '' : 'Este navegador não reconhece voz: digite a resposta.'}</p>
        <div class="row">
          ${SR ? '<button class="btn small alt" type="button" id="mic" aria-pressed="false">🎙️ Falar resposta</button>' : ''}
          <button class="btn" type="button" id="enviar">Responder</button>
          <button class="link-btn" type="button" id="sair">Encerrar entrevista</button>
        </div>
        <div id="feed" aria-live="polite"></div>`;
      const campo = $('#resposta', box);
      $('#ouvir', box).addEventListener('click', () => { parar(); falar(texto); });
      $('#ver', box)?.addEventListener('click', e => {
        const t = $('#traducao', box);
        t.hidden = !t.hidden;
        e.currentTarget.textContent = t.hidden ? 'Ver tradução' : 'Esconder tradução';
      });
      $('#ajuda', box).addEventListener('click', () => { $('#dica', box).hidden = !$('#dica', box).hidden; });
      $('#mic', box)?.addEventListener('click', () => (rec ? rec.stop() : escutar()));
      $('#sair', box).addEventListener('click', () => (respostas.length ? resumo() : inicio()));
      $('#enviar', box).addEventListener('click', () => {
        const resposta = campo.value.trim();
        if (!resposta) { $('#status', box).textContent = 'Escreva ou fale uma resposta primeiro.'; campo.focus(); return; }
        parar();
        responder(q, resposta, modelo, dica);
      });
      falar(texto);
    }

    function escutar() {
      if (FH.canSpeak) speechSynthesis.cancel();
      const mic = $('#mic', box), status = $('#status', box), campo = $('#resposta', box);
      const r = new SR();
      r.lang = lang === 'en' ? 'en-US' : 'pt-BR';
      r.interimResults = false;
      let erro = '';
      r.onresult = e => {
        const dito = e.results[e.results.length - 1][0].transcript.trim();
        campo.value = `${campo.value.trim()} ${dito}`.trim();
      };
      r.onerror = e => {
        erro = ['not-allowed', 'service-not-allowed'].includes(e.error) ? 'O microfone foi bloqueado. Libere o acesso no cadeado ao lado do endereço.'
          : e.error === 'network' ? 'O reconhecimento de voz precisa de internet.' : 'Não consegui ouvir. Tente de novo ou digite.';
      };
      r.onend = () => {
        rec = null;
        mic.textContent = '🎙️ Falar mais';
        mic.setAttribute('aria-pressed', 'false');
        status.textContent = erro || 'Confira o texto. Toque de novo para continuar falando.';
      };
      try { r.start(); } catch { status.textContent = 'Não consegui ligar o microfone. Digite a resposta.'; return; }
      rec = r;
      mic.textContent = '⏹️ Parar';
      mic.setAttribute('aria-pressed', 'true');
      status.textContent = 'Ouvindo... pode falar.';
    }

    function responder(q, resposta, modelo, dica) {
      const r = avaliar(q, lang, resposta);
      respostas.push({ q, resposta, nota: r.nota });
      $$('#resposta, #enviar, #mic, #sair', box).forEach(b => { b.disabled = true; });
      $('#status', box).textContent = '';
      const itens = l => `<ul>${l.map(m => `<li>${esc(m)}</li>`).join('')}</ul>`;
      $('#feed', box).innerHTML = `
        <div class="score-ring" style="--p:${r.nota}">${r.nota}</div>
        ${r.bons.length ? `<div class="tip good"><b>Mandou bem</b>${itens(r.bons)}</div>` : ''}
        ${r.melhorar.length ? `<div class="tip bad"><b>Para melhorar</b>${itens(r.melhorar)}</div>` : ''}
        <div class="tip"><b>Dica do Teco:</b> ${esc(dica)}</div>
        <div class="tip"><b>Resposta modelo:</b> <i>${esc(modelo)}</i> <button class="say mini" type="button" id="ouvir-modelo" aria-label="Ouvir a resposta modelo">🔊</button></div>
        <p class="muted small-text">A nota é uma análise automática (tamanho, exemplo, resultado e expressões). O Teco não entende o sentido da frase: compare também com a resposta modelo.</p>
        <div class="row center">
          <button class="btn small alt" type="button" id="denovo">↺ Responder de novo</button>
          <button class="btn" type="button" id="prox">${i === fila.length - 1 ? 'Ver resultado' : 'Próxima pergunta →'}</button>
        </div>`;
      $('#ouvir-modelo', box).addEventListener('click', () => falar(modelo));
      $('#denovo', box).addEventListener('click', () => { respostas.pop(); pergunta(); });
      $('#prox', box).addEventListener('click', () => {
        FH.gain(15, `entrevista:${lang}:${q.id}`);
        i++;
        if (i < fila.length) pergunta(); else resumo();
        box.scrollIntoView({ block: 'start' });
      });
      $('#feed', box).scrollIntoView({ block: 'nearest' });
    }

    function resumo() {
      parar();
      if (FH.canSpeak) speechSynthesis.cancel();
      const media = Math.round(respostas.reduce((n, r) => n + r.nota, 0) / respostas.length);
      const veredito = media >= 80 ? 'Ótima entrevista! Você passou para a próxima fase.'
        : media >= 55 ? 'Bom começo! Reforce os exemplos e os resultados.'
        : 'Vamos treinar mais: leia as respostas modelo e tente de novo.';
      box.innerHTML = `
        ${teco(esc(veredito))}
        <div class="result"><span class="label">Nota média · ${respostas.length} pergunta(s)</span><div class="big-result">${media}</div></div>
        ${respostas.map(r => `<details class="review"><summary><b>${r.nota}</b> ${esc(r.q[lang][0])}</summary>
          <p><span class="label">Você disse</span>${esc(r.resposta)}</p>
          <p><span class="label">Resposta modelo</span><i>${esc(r.q[lang][2])}</i></p></details>`).join('')}
        <p class="tip">Depois da entrevista: agradeça, anote o que perguntaram e, se fizer sentido, envie uma mensagem curta de agradecimento.</p>
        <div class="row center"><button class="btn" type="button" id="nova">Nova entrevista</button></div>`;
      $('#nova', box).addEventListener('click', inicio);
      if (media >= 80) FH.confetti();
    }

    inicio();
  });
})();
