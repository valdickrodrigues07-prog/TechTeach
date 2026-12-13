/* Página inicial: apresentação, mapa da escalada e trilhas. */
(() => {
  const trilhas = [
    ['placa', '🧩', 'Explore a placa-mãe', 'Clique em cada peça de uma placa interativa e jogue o Caça-componente.', 'a-moss'],
    ['biblioteca', '📚', 'Biblioteca de componentes', 'Enciclopédia visual: CPU, GPU, RAM, SSD e HD, fontes, coolers e gabinetes.', 'a-lake'],
    ['montar', '🛠️', 'Monte seu computador', 'Escolha as peças, confira a compatibilidade e aperte o botão de ligar.', 'a-sunset'],
    ['desafio', '🎯', 'Hardware Challenge', 'Quatro modos contra o relógio: identificar, combinar, conectar e explicar.', 'a-sun'],
    ['diagnostico', '🩺', 'Diagnóstico de computadores', 'Atenda chamados: investigue pistas, ache o defeito e aprenda a resolver.', 'a-berry']
  ];
  const labs = [
    ['cpu', '⚙️', 'CPU Compare', 'Duelo de processadores.', 'a-lake'],
    ['gpu', '🎮', 'GPU Compare', 'Duelo de placas de vídeo.', 'a-sunset'],
    ['ram', '🧠', 'RAM Academy', 'Canais, frequência e latência.', 'a-moss'],
    ['bios', '🖥️', 'BIOS Explorer', 'Mexa numa BIOS sem medo.', 'a-rock'],
    ['storage', '💾', 'Storage Lab', 'Corrida entre HD e SSD.', 'a-sun'],
    ['fonte', '⚡', 'Power Supply Lab', 'Watts, selos e cabos.', 'a-berry'],
    ['quiz', '❓', 'PC Quiz', 'Quanto você sabe de PC?', 'a-moss'],
    ['glossario', '📖', 'Tech Glossary', 'Dicionário e flashcards.', 'a-lake']
  ];
  const falas = [
    'Oi! Eu sou o Teco. Vamos subir essa montanha juntos?',
    'Cada descoberta vale metros. O cume fica nos 3500 m!',
    'Dica: antes de abrir o PC, desligue da tomada.',
    'Segure a memória pelas bordas, nunca pelos contatos dourados.',
    'Ligou e não deu vídeo? Confira se o cabo está na placa de vídeo, não na placa-mãe.',
    'RAM em par? Numa placa de 4 slots, costuma ser A2 + B2.',
    'Pasta térmica: um grão de arroz resolve. Exagero só faz sujeira.'
  ];

  const tile = ([id, ico, nome, texto, cor]) =>
    `<a class="tile ${cor}" href="#/${id}"><span class="ico" aria-hidden="true">${ico}</span><h3>${nome}</h3><p>${texto}</p></a>`;

  function climb() {
    const { RANKS, state } = MH;
    const top = RANKS[RANKS.length - 1][0];
    const pts = [[40, 232], [190, 196], [330, 172], [470, 130], [620, 92], [790, 34]];
    const i = MH.rankIndex(state.metres);
    const next = RANKS[i + 1];
    const t = next ? (state.metres - RANKS[i][0]) / (next[0] - RANKS[i][0]) : 0;
    const a = pts[i], b = pts[i + 1] || a;
    const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t;
    const badges = [
      ['🧭 Explorador da placa', MH.count('placa:') >= PLACA.parts.length],
      ['📚 Rato de biblioteca', MH.count('lib:') >= 7],
      ['🔌 Montador', MH.count('boot:') >= 1],
      ['🏅 Missões de montagem', MH.count('missao:') >= 3],
      ['🩺 Técnico de plantão', MH.count('diag:') >= 10],
      ['🖥️ Domador de BIOS', MH.count('bios:') >= 5],
      ['🏔️ Cume', state.metres >= top]
    ];
    return `<div class="panel" id="escalada">
      <div class="row between"><h2>Sua escalada</h2><span class="tag good">${state.metres} m de ${top} m</span></div>
      <svg class="climb-svg" viewBox="0 0 840 260" role="img" aria-label="Você está em ${RANKS[i][1]}, com ${state.metres} metros">
        <path d="M0 260L90 205l60 14 130-70 60 30 160-92 45 24 130-86 40 10 75-28 50 50v203z" fill="#2f6b4a" opacity=".55"/>
        <path d="M790 7l28 28-12-3-9 9-10-10-18 4z" fill="#f1f5ec"/>
        <polyline points="${pts.join(' ')}" fill="none" stroke="#f2d277" stroke-width="3" stroke-dasharray="7 8"/>
        ${pts.map(([px, py], k) => `<circle cx="${px}" cy="${py}" r="7" fill="${k <= i ? '#9fd67a' : '#152a21'}" stroke="#f1f5ec" stroke-width="2"/>
          <text x="${px}" y="${py + 24}" text-anchor="${k === 0 ? 'start' : k === 5 ? 'end' : 'middle'}">${RANKS[k][1]}</text>`).join('')}
        <g transform="translate(${x} ${y})"><path d="M0 -6v-30" stroke="#f1f5ec" stroke-width="3"/><path d="M1 -36l24 7-24 9z" fill="#f4a259" stroke="#0b1510" stroke-width="2"/></g>
      </svg>
      <p class="muted small-text">${next ? `Faltam ${next[0] - state.metres} m para <b>${next[1]}</b>.` : 'Você chegou ao cume. Lenda!'}</p>
      <div class="badges">${badges.map(([n, ok]) => `<span class="badge ${ok ? 'on' : ''}">${n}<span class="sr">${ok ? ' conquistada' : ' bloqueada'}</span></span>`).join('')}</div>
    </div>`;
  }

  MH.route('', 'Início', el => {
    const faixa = ['Placa-mãe', 'Processadores', 'Placas de vídeo', 'Memória RAM', 'BIOS / UEFI', 'Diagnóstico', 'SSD & HD', 'Fontes']
      .map(t => `<span>${t}</span><span aria-hidden="true">▲</span>`).join('');
    el.innerHTML = `
      <section class="hero">
        <div>
          <div class="eyebrow"><span class="pulse"></span>A montanha do hardware</div>
          <h1>Suba do parafuso ao <span>cume do PC.</span></h1>
          <p class="lead">Explore peças, monte máquinas, conserte defeitos e ganhe altitude a cada conquista.</p>
          <div class="typer"><span class="muted">Hoje você explora</span><b id="typer">a placa-mãe</b><span class="caret" aria-hidden="true"></span></div>
          <div class="row" style="margin-top:24px">
            <a class="btn" href="#/placa">Começar a escalada →</a>
            <button class="btn alt" type="button" id="surpresa">🎲 Me surpreenda</button>
          </div>
        </div>
        <div class="teco-box">
          <div class="speech" id="fala" aria-live="polite">${falas[0]}</div>
          <button class="teco" type="button" id="teco" aria-label="Pedir outra dica ao Teco"><img src="../Menu/Teco.svg" alt=""></button>
          <span class="label">clique no Teco</span>
        </div>
      </section>
      <div class="ticker" aria-hidden="true"><div>${faixa.repeat(4)}</div></div>
      <div class="section-head"><h2>Trilhas principais</h2><span class="label">5 expedições</span></div>
      <div class="grid main-trails">${trilhas.map(tile).join('')}</div>
      <div class="section-head"><h2>Laboratórios da floresta</h2><span class="label">8 estações</span></div>
      <div class="grid">${labs.map(tile).join('')}</div>
      <div class="section-head"><h2>Mapa</h2></div>
      ${climb()}`;

    let fala = 0;
    MH.$('#teco', el).addEventListener('click', () => {
      fala = (fala + 1) % falas.length;
      MH.$('#fala', el).textContent = falas[fala];
    });
    MH.$('#surpresa', el).addEventListener('click', () => { location.hash = '#/' + MH.pick([...trilhas, ...labs])[0]; });

    if (MH.finePointer && !MH.reduceMotion) {
      MH.$$('.tile', el).forEach(t => {
        t.addEventListener('pointermove', e => {
          const r = t.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          t.style.setProperty('--px', `${x * 100}%`);
          t.style.setProperty('--py', `${y * 100}%`);
          t.style.setProperty('--ry', `${(x - .5) * 9}deg`);
          t.style.setProperty('--rx', `${(.5 - y) * 9}deg`);
        });
        t.addEventListener('pointerleave', () => { t.style.setProperty('--rx', '0deg'); t.style.setProperty('--ry', '0deg'); });
      });
    }

    const palavras = ['a placa-mãe', 'o processador', 'a placa de vídeo', 'a BIOS', 'um defeito misterioso'];
    if (MH.reduceMotion) return;
    const alvo = MH.$('#typer', el);
    let p = 0, n = palavras[0].length, apagando = true;
    (function tick() {
      const palavra = palavras[p];
      n += apagando ? -1 : 1;
      alvo.textContent = palavra.slice(0, n);
      let espera = apagando ? 45 : 80;
      if (apagando && n <= 0) { apagando = false; p = (p + 1) % palavras.length; n = 0; }
      else if (!apagando && n >= palavra.length) { apagando = true; espera = 1600; }
      MH.after(espera, tick);
    })();
  });
})();
