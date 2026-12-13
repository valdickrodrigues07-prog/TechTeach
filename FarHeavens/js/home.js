/* Página inicial: apresentação, palavra do dia, dias seguidos, trilhas e mapa do céu. */
(() => {
  const trilhas = [
    ['mundo', '🏝️', 'Teco World', 'RPG em 5 níveis (A1 a C1): ganhe ouro com o inglês, compre equipamentos e enfrente um chefe no fim de cada fase.', 'a-gold', true],
    ['nuvens', '☁️', 'Cloud Pop', 'Estoure a nuvem com o significado certo antes que o tempo acabe. Combo vale mais!', 'a-pink'],
    ['ouvir', '🎧', 'Listen & Write', 'Ouça a voz em inglês e escreva o que escutou: palavras, frases curtas e longas.', 'a-sky'],
    ['falar', '🎙️', 'Speak Up', 'Fale no microfone e o Teco confere sua pronúncia, palavra por palavra.', 'a-rose', true],
    ['entrevista', '👔', 'Entrevista com o Teco', 'O Teco vira recrutador: responda em português ou inglês e receba dicas.', 'a-gold', true],
    ['escada', '🪜', 'Sky Stairs', 'Complete frases com a gramática certa e suba 10 degraus até o portão do céu.', 'a-lilac'],
    ['portas', '🚪', 'Open Doors', 'Aeroporto, hotel, restaurante, entrevista: escolha a melhor resposta e abra a porta.', 'a-mint']
  ];
  const labs = [
    ['alfabeto', '🔤', 'Alfabeto', 'As letras em inglês: ouça, adivinhe e soletre.', 'a-mint', true],
    ['dicionario', '📖', 'Dicionário', 'Milhares de palavras, e busca online de qualquer outra.', 'a-sky'],
    ['expressoes', '💬', 'Expressões', 'Mais de 1000 expressões, onde usar e o que significam.', 'a-pink'],
    ['memoria', '🧠', 'Memory Clouds', 'Jogo da memória inglês ↔ português.', 'a-lilac'],
    ['verbos', '⚡', 'Verb Rush', '60 segundos de verbos irregulares.', 'a-gold'],
    ['caderno', '📒', 'Caderno', 'Revise o que você errou.', 'a-rose']
  ];

  const tile = ([id, ico, nome, texto, cor, novo]) =>
    `<a class="tile ${cor}" href="#/${id}">${novo ? '<span class="new-flag">NOVO</span>' : ''}<span class="ico" aria-hidden="true">${ico}</span><h3>${nome}</h3><p>${texto}</p></a>`;

  function palavraDoDia() {
    const d = new Date();
    const n = Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 864e5);
    return TODAS_PALAVRAS[n % TODAS_PALAVRAS.length];
  }

  function subida() {
    const { RANKS, state } = FH;
    const top = RANKS[RANKS.length - 1][0];
    const pts = [[60, 226], [200, 186], [345, 160], [490, 116], [640, 80], [790, 34]];
    const i = FH.rankIndex(state.metres);
    const next = RANKS[i + 1];
    const t = next ? (state.metres - RANKS[i][0]) / (next[0] - RANKS[i][0]) : 0;
    const a = pts[i], b = pts[i + 1] || a;
    const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t;
    const badges = [
      ['🏝️ Explorador do Teco World', FH.count('world:') >= 9],
      ['👑 Coroa do Céu', !!state.done['heaven:world:L5']],
      ['⚔️ Caçador de Chefes', FH.count('boss:') >= 1],
      ['🕊️ Coração Pacifista', FH.count('paz:') >= 5],
      ['☁️ Cloud Popper', FH.count('vocab:') >= 6],
      ['🎧 Bom ouvinte', FH.count('ouvir:') >= 3],
      ['🎙️ Voz no céu', FH.count('falar:') >= 6],
      ['🪜 Topo da escada', !!state.done['escada:top']],
      ['🚪 Abre-portas', FH.count('porta:') >= PORTAS.length],
      ['🧠 Memória de nuvem', FH.count('mem:') >= 6],
      ['⚡ Verb Rush 20', !!state.done['verbo:20']],
      ['👼 Heaven', state.metres >= top]
    ];
    const cloud = (cx, cy, on) => `<path d="M${cx - 30} ${cy + 8}a12 12 0 0 1 6-20a16 16 0 0 1 28-6a14 14 0 0 1 26 10a10 10 0 0 1-4 16z" fill="${on ? '#fff4fb' : '#ffffff30'}" stroke="${on ? '#ff8cc6' : '#5d4fa3'}" stroke-width="2"/>`;
    return `<div class="panel" id="subida">
      <div class="row between"><h2>Sua subida ao céu</h2><span class="tag good">${state.metres} m de ${top} m</span></div>
      <svg class="climb-svg" viewBox="0 0 840 260" role="img" aria-label="Você está em ${RANKS[i][1]}, com ${state.metres} metros">
        <polyline points="${pts.join(' ')}" fill="none" stroke="#ffd98a" stroke-width="3" stroke-dasharray="7 8"/>
        ${pts.map(([px, py], k) => `${cloud(px, py, k <= i)}
          <text x="${px}" y="${py + 30}" text-anchor="${k === 0 ? 'start' : k === 5 ? 'end' : 'middle'}">${RANKS[k][1]} · ${RANKS[k][2]}</text>`).join('')}
        <g transform="translate(${x} ${y - 22})">
          <path d="M0 18v-6" stroke="#fff4fb" stroke-width="2"/>
          <ellipse cx="0" cy="0" rx="13" ry="16" fill="#ff8cc6" stroke="#160f38" stroke-width="2"/>
          <path d="M-5 -6q4-5 9-2" stroke="#fff4fb" stroke-width="2" fill="none"/>
          <rect x="-5" y="18" width="10" height="7" rx="2" fill="#ffd98a" stroke="#160f38" stroke-width="2"/>
        </g>
      </svg>
      <p class="muted small-text">${next ? `Faltam ${next[0] - state.metres} m para <b>${next[1]} (${next[2]})</b>. A cada nível o céu do site muda de cor.` : 'Você chegou ao Paraíso. Legend!'}</p>
      <div class="badges">${badges.map(([n, ok]) => `<span class="badge ${ok ? 'on' : ''}">${n}<span class="sr">${ok ? ' conquistada' : ' bloqueada'}</span></span>`).join('')}</div>
    </div>`;
  }

  FH.route('', 'Início', el => {
    const faixa = ['Vocabulary', 'Listening', 'Speaking', 'Grammar', 'Travel', 'Work', 'Idioms', 'Phrasal verbs']
      .map(t => `<span>${t}</span><span aria-hidden="true">✦</span>`).join('');
    const dia = palavraDoDia();
    const seq = FH.streak();
    el.innerHTML = `
      <section class="hero">
        <div>
          <div class="eyebrow"><span class="pulse"></span>O inglês abre as portas do céu</div>
          <h1>Suba até o paraíso <span>falando inglês.</span></h1>
          <p class="lead">Ouça, fale, escreva e converse. Cada desafio vale altitude, e o céu muda de cor enquanto você sobe.</p>
          <div class="typer"><span class="muted">Hoje você treina</span><b id="typer">vocabulary</b><span class="caret" aria-hidden="true"></span></div>
          <div class="row" style="margin-top:24px">
            <a class="btn" href="#/mundo">Entrar no Teco World →</a>
            <button class="btn alt" type="button" id="surpresa">🎲 Me surpreenda</button>
          </div>
        </div>
        <div class="teco-box">
          <div class="speech" id="fala" aria-live="polite">${FALAS[0]}</div>
          <button class="teco" type="button" id="teco" aria-label="Pedir outra dica ao Teco"><img src="../Menu/Teco.svg" alt=""></button>
          <span class="label">clique no Teco</span>
        </div>
      </section>
      <div class="ticker" aria-hidden="true"><div>${faixa.repeat(4)}</div></div>
      <div class="daily">
        <div class="panel wotd">
          <span class="emo" aria-hidden="true">${dia.e}</span>
          <div>
            <span class="label">Word of the day · palavra do dia</span>
            <div class="row"><span class="en">${dia.en}</span><button class="say" type="button" id="say-dia" aria-label="Ouvir ${dia.en}">🔊</button></div>
            <span class="muted">${dia.pt} · tema ${TEMAS[dia.tema].nome}</span>
          </div>
        </div>
        <div class="panel streak">
          <span class="label">Dias seguidos</span>
          <b>${seq}</b>
          <span class="muted small-text">${seq > 1 ? 'Keep going! Não quebre a sequência.' : 'Volte amanhã para começar uma sequência.'}</span>
          <div class="week">${FH.lastWeek().map(d => `<i class="${d.on ? 'on' : ''}">${d.letter}</i>`).join('')}</div>
        </div>
      </div>
      <div class="section-head"><h2>Trilhas principais</h2><span class="label">7 jogos</span></div>
      <div class="grid main-trails">${trilhas.map(tile).join('')}</div>
      <div class="section-head"><h2>Estações das nuvens</h2><span class="label">consulta e treino</span></div>
      <div class="grid">${labs.map(tile).join('')}</div>
      <div class="section-head"><h2>Mapa</h2></div>
      ${subida()}`;

    let fala = 0;
    FH.$('#teco', el).addEventListener('click', () => {
      fala = (fala + 1) % FALAS.length;
      FH.$('#fala', el).innerHTML = FALAS[fala];
    });
    FH.$('#say-dia', el).addEventListener('click', () => FH.say(dia.en));
    FH.$('#surpresa', el).addEventListener('click', () => { location.hash = '#/' + FH.pick([...trilhas, ...labs])[0]; });
    FH.tilt(el);

    const palavras = ['vocabulary', 'listening', 'speaking', 'grammar', 'phrasal verbs', 'idioms'];
    if (FH.reduceMotion) return;
    const alvo = FH.$('#typer', el);
    let p = 0, n = palavras[0].length, apagando = true;
    (function tick() {
      const palavra = palavras[p];
      n += apagando ? -1 : 1;
      alvo.textContent = palavra.slice(0, n);
      let espera = apagando ? 45 : 80;
      if (apagando && n <= 0) { apagando = false; p = (p + 1) % palavras.length; n = 0; }
      else if (!apagando && n >= palavra.length) { apagando = true; espera = 1600; }
      FH.after(espera, tick);
    })();
  });
})();
