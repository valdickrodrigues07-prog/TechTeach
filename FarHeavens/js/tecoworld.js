/* Teco World: mundo virtual em níveis. Cada nível tem 3 ilhas, moradores com desafios em inglês e regras mais duras. */
(() => {
  const { $, $$, esc } = FH;

  /* Tipos de desafio: choice (a 1ª opção é a certa), type (respostas aceitas), listen (ouvir e escolher),
     dictado (ouvir e digitar) e order (montar a frase). */
  const L1 = {
    id: 'L1', nome: 'Cloud Village', pt: 'Vila das Nuvens', cefr: 'A1', tema: 0, metros: 60, ceu: 300,
    regras: { vidas: 0, tempo: 0, dicas: true, traducao: true },
    ilhas: [['Cloud Village', 'Vila das Nuvens'], ['Rainbow Town', 'Cidade Arco-íris'], ['Star Garden', 'Jardim das Estrelas']],
    pontes: [3, 3],
    zonas: [
      ['..T....', '.1..h..', '.S.....', '...2...', '..T....', '.3...h.', '.......'],
      ['..T..', '.4...', '.....', '..5..', '.T...', '...6.', '.....'],
      ['..*...', '.7..T.', '......', '..8...', '....9.', '.T....', '......']],
    moradores: {
      1: { nome: 'Fairy Mia', ico: '🧚', oi: "Hi, Teco! I'm Mia. Let's start with some easy words!", pt: 'Oi, Teco! Eu sou a Mia. Vamos começar com palavras fáceis!', desafios: [
        { t: 'choice', q: 'What color is the sky on a sunny day?', pt: 'De que cor é o céu num dia de sol?', o: ['Blue', 'Green', 'Black'] },
        { t: 'type', q: 'Escreva em inglês: "nuvem"', a: ['cloud'], h: 'Começa com C e tem 5 letras.' },
        { t: 'choice', q: 'How do you say "quinze" in English?', o: ['fifteen', 'fifty', 'five'], h: 'Fifty é 50 e five é 5.' }] },
      2: { nome: 'Baker Bob', ico: '🧑‍🍳', oi: 'Hello there! I need help in my bakery.', pt: 'Olá! Preciso de ajuda na minha padaria.', desafios: [
        { t: 'listen', say: 'bread', o: ['bread', 'bed', 'break'], h: 'Ouça de novo: é algo que se come.' },
        { t: 'choice', q: 'I ___ hungry.', pt: 'Eu estou com fome.', o: ['am', 'is', 'are'], h: 'Com "I", o verbo to be é sempre o mesmo.' },
        { t: 'order', a: 'I would like a cake.', pt: 'Eu gostaria de um bolo.' }] },
      3: { nome: 'Shelly the Sheep', ico: '🐑', oi: 'Baa! Do you know the animals?', pt: 'Béé! Você conhece os animais?', desafios: [
        { t: 'choice', q: 'Which animal says "meow"?', pt: 'Qual animal faz "miau"?', o: ['cat', 'dog', 'cow'] },
        { t: 'type', q: 'Escreva em inglês: "pássaro"', a: ['bird'], h: 'Tem 4 letras e começa com B.' },
        { t: 'listen', say: 'The sheep is white.', o: ['The sheep is white.', 'The ship is white.', 'The sheep is wide.'], h: '"Sheep" tem o "i" longo; "ship" tem o "i" curto.' }] },
      4: { nome: 'Painter Pablo', ico: '🎨', oi: 'My rainbow needs the right words. Can you help?', pt: 'Meu arco-íris precisa das palavras certas. Pode ajudar?', desafios: [
        { t: 'choice', q: 'She ___ to school every day.', pt: 'Ela vai à escola todo dia.', o: ['goes', 'go', 'going'], h: 'Com she, o verbo no presente ganha -s ou -es.' },
        { t: 'order', a: 'Where do you live?', pt: 'Onde você mora?' },
        { t: 'choice', q: 'Yesterday we ___ a movie.', pt: 'Ontem nós assistimos a um filme.', o: ['watched', 'watch', 'watching'], h: '"Yesterday" pede o passado.' }] },
      5: { nome: 'Professor Owl', ico: '🦉', oi: 'Hoo! It is grammar time, young robot.', pt: 'Hu-hu! É hora da gramática, jovem robô.', desafios: [
        { t: 'choice', q: 'There ___ three birds on the tree.', pt: 'Há três pássaros na árvore.', o: ['are', 'is', 'be'], h: 'Três pássaros é plural.' },
        { t: 'type', q: 'Escreva o passado de "go":', a: ['went'], h: 'É irregular e tem 4 letras.' },
        { t: 'choice', q: 'This is ___ umbrella.', pt: 'Este é um guarda-chuva.', o: ['an', 'a', 'some'], h: '"Umbrella" começa com som de vogal.' }] },
      6: { nome: 'Robo Ray', ico: '🤖', oi: 'Beep boop! Complete my sentences, friend.', pt: 'Bip bop! Complete minhas frases, amigo.', desafios: [
        { t: 'order', a: 'I have never been to London.', pt: 'Eu nunca fui a Londres.' },
        { t: 'choice', q: 'If it rains, I ___ stay home.', pt: 'Se chover, eu vou ficar em casa.', o: ['will', 'would', 'am'], h: 'Uma condição real no futuro usa will.' },
        { t: 'listen', say: 'Could you help me, please?', o: ['Could you help me, please?', 'Would you hold me, please?', 'Could you tell me, please?'], h: 'Preste atenção no verbo do meio.' }] },
      7: { nome: 'Star Keeper Stella', ico: '🌟', oi: 'Only good listeners can reach the Heaven Gate.', pt: 'Só quem escuta bem chega ao Portão do Céu.', desafios: [
        { t: 'listen', say: 'I am looking forward to seeing you.', o: ['I am looking forward to seeing you.', 'I am looking for words to see you.', 'I was looking forward to see you.'], h: '"Looking forward to" = estar ansioso por.' },
        { t: 'type', q: 'Traduza para o inglês: "Obrigado pela ajuda!"', a: ['thank you for the help', 'thanks for the help', 'thank you for your help', 'thanks for your help'], h: 'Comece com "Thank you for..." ou "Thanks for...".' },
        { t: 'choice', q: 'What does "break a leg" mean?', pt: 'O que significa "break a leg"?', o: ['Good luck!', 'Be careful!', 'Go to the hospital.'], h: 'É dito para artistas antes de entrar no palco.' }] },
      8: { nome: 'Pilot Pam', ico: '👩‍✈️', oi: 'Welcome aboard! Ready for takeoff?', pt: 'Bem-vindo a bordo! Pronto para decolar?', desafios: [
        { t: 'choice', q: '"Would you like a window or an aisle seat?" The best answer is:', pt: 'Prefere janela ou corredor?', o: ['A window seat, please.', 'Yes, please.', 'I am a seat.'], h: 'A pergunta oferece duas opções.' },
        { t: 'order', a: 'How much does this ticket cost?', pt: 'Quanto custa esta passagem?' },
        { t: 'type', q: 'Escreva em inglês: "passaporte"', a: ['passport'], h: 'É bem parecido com o português.' }] },
      9: { nome: 'Angel Ana', ico: '👼', oi: 'You are almost there, Teco! One last test.', pt: 'Você está quase lá, Teco! Um último teste.', desafios: [
        { t: 'choice', q: "I've been studying English ___ two years.", pt: 'Estudo inglês há dois anos.', o: ['for', 'since', 'during'], h: '"For" + período de tempo; "since" + ponto de início.' },
        { t: 'listen', say: 'English opens many doors.', o: ['English opens many doors.', 'English opens any doors.', 'English is many doors.'], h: 'É o lema da FarHeavens!' },
        { t: 'order', a: 'Dreams can take you far.', pt: 'Sonhos podem levar você longe.' }] }
    }
  };
  const NIVEIS = [L1, ...(typeof NIVEIS_EXTRA !== 'undefined' ? NIVEIS_EXTRA : [])];
  const DECO = { T: ['🌳', '🌷', '🪨', '🌲', '🏛️'], h: ['🏡', '🏪', '⛺', '🔭', '⛲'], c: ['🏰', '🏰', '🏰', '🏰', '🏰'] };
  const chaveMorador = (nv, id) => (nv.id === 'L1' ? 'world:' + id : `world:${nv.id}:${id}`);
  const chaveCeu = nv => (nv.id === 'L1' ? 'heaven:world' : 'heaven:world:' + nv.id);

  /* Monta o mapa: ' ' céu, '.' nuvem, '=' ponte, '~' tempestade, 'T'/'h'/'c' enfeites, 'S' início, 'A'/'B' portões, '*' Portão do Céu, dígitos = moradores. */
  function construir(nv) {
    const [z1, z2, z3] = nv.zonas, [p1, p2] = nv.pontes;
    const linhas = z1.map((_, r) => ' ' + z1[r] + (r === p1 ? 'A====' : '     ') + z2[r] + (r === p2 ? 'B====' : '     ') + z3[r] + ' ');
    const W = linhas[0].length;
    const mapa = [' '.repeat(W), ...linhas, ' '.repeat(W)];
    const b1 = 1 + z1[0].length + 5, b2 = b1 + z2[0].length + 5;
    let start = { x: 2, y: 3 };
    const npcs = {};
    mapa.forEach((row, y) => [...row].forEach((ch, x) => {
      if (ch === 'S') start = { x, y };
      if (nv.moradores[ch]) npcs[ch] = { x, y };
    }));
    const ilhaDe = x => (x >= b2 ? 2 : x >= b1 ? 1 : 0);
    return {
      mapa, W, H: mapa.length, start, npcs, ilhaDe,
      at: (x, y) => (mapa[y] && mapa[y][x]) || ' ',
      volta: [start, { x: b1, y: p1 + 1 }, { x: b2, y: p2 + 1 }],
      tempestades: mapa.join('').split('~').length - 1
    };
  }

  /* Progresso: nível atual, nível liberado, posição em cada nível e moradores ajudados. */
  function carregarProgresso() {
    let st = FH.store.get('world2', null);
    if (!st) {
      st = { nivel: 0, liberado: 0, pos: {}, done: {} };
      const antigo = FH.store.get('world', null); // versão de um nível só
      if (antigo) {
        Object.keys(antigo.done || {}).forEach(k => { st.done['L1:' + k] = 1; });
        if (Number.isInteger(antigo.x)) st.pos.L1 = { x: antigo.x, y: antigo.y };
      }
      if (FH.state.done['heaven:world']) st.liberado = 1;
    }
    st.liberado = Math.max(0, Math.min(st.liberado || 0, NIVEIS.length - 1));
    st.nivel = Math.max(0, Math.min(st.nivel || 0, st.liberado));
    st.pos = st.pos || {}; st.done = st.done || {};
    return st;
  }

  FH.route('mundo', 'Teco World', el => {
    const st = carregarProgresso();
    const save = () => FH.store.set('world2', st);
    let nv, M, T = 56, lado = 'right', ultimo = 0, caindo = false, execucao = 0, relogio = null;
    const pos = () => st.pos[nv.id];
    const feito = id => !!st.done[`${nv.id}:${id}`];
    const ids = () => Object.keys(nv.moradores);
    const feitos = () => ids().filter(feito).length;
    const ilhaFeita = n => ids().filter(id => M.ilhaDe(M.npcs[id].x) === n).every(feito);
    const aberto = ch => (ch === 'A' && ilhaFeita(0)) || (ch === 'B' && ilhaFeita(1));
    const pararRelogio = () => { if (relogio) { clearInterval(relogio); relogio = null; } };
    FH.cleanup(pararRelogio);

    el.innerHTML = `
      ${FH.head('Mundo virtual', 'Teco', 'World', 'Ande com o Teco pelas ilhas do céu. Encoste em cada morador para receber desafios em inglês, abra as pontes arco-íris e chegue ao Portão do Céu. Cada nível é mais difícil que o anterior.')}
      <div class="filters levels" id="niveis"></div>
      <div class="panel world-panel">
        <div class="rules" id="regras"></div>
        <div class="hud"><span>Ilha <b id="w-ilha">—</b></span><span>Desafios <b id="w-feitos">0</b></span><span class="muted">Setas ou WASD para andar</span></div>
        <div class="world-view" id="view" tabindex="0" aria-label="Mapa do Teco World. Use as setas para andar.">
          <div class="world" id="world"></div>
        </div>
        <div class="dpad" aria-label="Controles">
          <button type="button" data-d="0,-1" aria-label="Cima">▲</button>
          <button type="button" data-d="-1,0" aria-label="Esquerda">◀</button>
          <button type="button" data-d="0,1" aria-label="Baixo">▼</button>
          <button type="button" data-d="1,0" aria-label="Direita">▶</button>
        </div>
        <p class="muted small-text center" id="w-dica" aria-live="polite"></p>
      </div>`;
    const view = $('#view', el), world = $('#world', el);
    const dica = txt => { $('#w-dica', el).textContent = txt; };

    function nivelChips() {
      $('#niveis', el).innerHTML = NIVEIS.map((n, i) => {
        const travado = i > st.liberado;
        const completo = !!FH.state.done[chaveCeu(n)];
        return `<button class="chip lvl" type="button" data-i="${i}" aria-pressed="${i === st.nivel}" ${travado ? 'disabled title="Complete o nível anterior para liberar"' : ''}>
          ${travado ? '🔒' : completo ? '👑' : '☁️'} ${i + 1} · ${esc(n.nome)} <small>${n.cefr}</small></button>`;
      }).join('');
    }
    $('#niveis', el).addEventListener('click', e => {
      const b = e.target.closest('[data-i]');
      if (!b || b.disabled) return;
      st.nivel = Number(b.dataset.i); save();
      abrirNivel();
    });

    function abrirNivel() {
      nv = NIVEIS[st.nivel];
      M = construir(nv);
      const p = pos();
      if (!p || !'.=S~'.includes(M.at(p.x, p.y)) && !'AB'.includes(M.at(p.x, p.y))) st.pos[nv.id] = { ...M.start };
      if (M.at(pos().x, pos().y) === '~') st.pos[nv.id] = { ...M.start };
      const r = nv.regras, n = nv.moradores[ids()[0]].desafios.length;
      $('#regras', el).innerHTML = `<span class="tag pink">Nível ${st.nivel + 1} · ${nv.cefr}</span>
        <span class="tag">${n} desafios por morador</span>
        <span class="tag ${r.vidas ? 'warn' : ''}">${r.vidas ? `${'♥'.repeat(r.vidas)} ${r.vidas} corações` : 'tentativas livres'}</span>
        <span class="tag ${r.tempo ? 'warn' : ''}">${r.tempo ? `⏱️ ${r.tempo} s por pergunta` : 'sem tempo'}</span>
        <span class="tag ${r.dicas ? 'good' : 'warn'}">${r.dicas ? '💡 com dicas' : 'sem dicas'}</span>
        <span class="tag ${r.traducao ? 'good' : 'warn'}">${r.traducao ? 'com tradução' : 'sem tradução'}</span>
        ${M.tempestades ? '<span class="tag warn">⛈️ tempestades</span>' : ''}`;
      view.className = `world-view lv-${nv.tema}`;
      nivelChips();
      save();
      desenhar();
      dica(feitos() === 0
        ? `👋 Bem-vindo a ${nv.nome} (${nv.pt})! Encoste num morador com "!" para começar.${M.tempestades ? ' Cuidado: pisar numa tempestade ⛈️ manda o Teco de volta ao começo da ilha.' : ''}`
        : `Bem-vindo de volta! ${feitos()} de ${ids().length} moradores ajudados.`);
    }

    function desenhar() {
      let html = '';
      for (let y = 0; y < M.H; y++) for (let x = 0; x < M.W; x++) {
        const ch = M.at(x, y);
        if (ch === ' ') continue;
        let cls = 'tile-w floor', conteudo = '';
        if (ch === '=') cls = 'tile-w bridge';
        else if (ch === '~') { cls += ' storm'; conteudo = '<span class="deco">⛈️</span>'; }
        else if (DECO[ch]) conteudo = `<span class="deco">${DECO[ch][nv.tema] || DECO[ch][0]}</span>`;
        else if (ch === 'A' || ch === 'B') { cls += aberto(ch) ? ' gate open' : ' gate'; conteudo = `<span class="deco">${aberto(ch) ? '🌈' : '🔒'}</span>`; }
        else if (ch === '*') { cls += ' heaven'; conteudo = `<span class="deco">${st.nivel === NIVEIS.length - 1 ? '👑' : '⛩️'}</span>`; }
        else if (nv.moradores[ch]) {
          const m = nv.moradores[ch];
          cls += ' npc';
          conteudo = `<span class="deco">${m.ico}</span><span class="npc-flag ${feito(ch) ? 'ok' : ''}">${feito(ch) ? '✓' : '!'}</span><span class="npc-name">${esc(m.nome)}</span>`;
        }
        html += `<div class="${cls}" style="left:${x * T}px;top:${y * T}px;width:${T}px;height:${T}px">${conteudo}</div>`;
      }
      html += `<div class="teco-sprite ${lado}" id="teco" style="width:${T}px;height:${T}px"><img src="../Menu/Teco.svg" alt="Teco"></div>`;
      world.style.width = M.W * T + 'px';
      world.style.height = M.H * T + 'px';
      world.innerHTML = html;
      $('#w-feitos', el).textContent = `${feitos()}/${ids().length}`;
      posicionar();
    }

    function posicionar() {
      const p = pos(), teco = $('#teco', world);
      teco.style.transform = `translate(${p.x * T}px, ${p.y * T}px)`;
      teco.className = `teco-sprite ${lado}${caindo ? ' zap' : ''}`;
      const vw = view.clientWidth, vh = view.clientHeight;
      const cam = (q, size, v) => (size <= v ? (size - v) / 2 : Math.min(Math.max(q * T + T / 2 - v / 2, 0), size - v));
      world.style.transform = `translate(${-cam(p.x, M.W * T, vw)}px, ${-cam(p.y, M.H * T, vh)}px)`;
      const [nome, pt] = nv.ilhas[M.ilhaDe(p.x)];
      $('#w-ilha', el).textContent = `${nome} · ${pt}`;
    }

    function andar(dx, dy) {
      if ($('#modal').open || caindo) return;
      const agora = Date.now();
      if (agora - ultimo < 120) return;
      ultimo = agora;
      if (dx) lado = dx < 0 ? 'left' : 'right';
      const p = pos(), nx = p.x + dx, ny = p.y + dy, ch = M.at(nx, ny);
      if ('.=S'.includes(ch) || ('AB'.includes(ch) && aberto(ch))) {
        st.pos[nv.id] = { x: nx, y: ny }; save(); posicionar();
        if (ch === '=') dica('🌈 Atravessando a ponte arco-íris...');
        return;
      }
      if (ch === '~') {
        st.pos[nv.id] = { x: nx, y: ny };
        caindo = true; posicionar();
        dica('⛈️ Raio! A tempestade mandou o Teco de volta ao começo da ilha.');
        FH.after(450, () => {
          st.pos[nv.id] = { ...M.volta[M.ilhaDe(nx)] };
          caindo = false; save(); posicionar();
        });
        return;
      }
      posicionar();
      if (nv.moradores[ch]) conversar(ch);
      else if (ch === 'A' || ch === 'B') dica(`🔒 A ponte está fechada. Ajude todos os moradores de ${nv.ilhas[ch === 'A' ? 0 : 1][0]} para abrir.`);
      else if (ch === '*') portao();
      else if (DECO[ch]) dica('O Teco não atravessa esse obstáculo. Dê a volta!');
      else dica('☁️ Cuidado! Ali não tem nuvem, é só céu.');
    }

    /* ----- Desafios ----- */
    const fechar = () => { execucao++; pararRelogio(); view.focus(); };
    const vivo = run => run === execucao && $('#modal').open;

    function conversar(id) {
      const m = nv.moradores[id], r = nv.regras;
      const cab = `<div class="npc-head"><span class="npc-big">${m.ico}</span><div><h2>${esc(m.nome)}</h2><span class="label">${esc(nv.ilhas[M.ilhaDe(M.npcs[id].x)][0])} · ${nv.cefr}</span></div></div>`;
      const pt = r.traducao ? `<span class="pt">${esc(m.pt)}</span>` : '';
      if (feito(id)) {
        const body = FH.modal(`${cab}<div class="bubble npc"><span class="who">${esc(m.nome)}</span>Thank you, Teco! You are a star. ⭐${r.traducao ? '<span class="pt">Obrigado, Teco! Você é uma estrela.</span>' : ''}</div>
          <div class="row" style="margin-top:16px"><button class="btn" type="button" id="treinar">Treinar de novo</button><button class="btn alt" type="button" id="sair">Voltar a andar</button></div>`, fechar);
        $('#treinar', body).addEventListener('click', () => desafio(id, 0, true));
        $('#sair', body).addEventListener('click', FH.closeModal);
        return;
      }
      const n = m.desafios.length;
      const avisos = [r.vidas ? `você tem ${r.vidas} corações` : '', r.tempo ? `${r.tempo} segundos por pergunta` : '', !r.dicas ? 'sem dicas' : ''].filter(Boolean);
      const body = FH.modal(`${cab}<div class="bubble npc"><span class="who">${esc(m.nome)}</span>${esc(m.oi)}<div class="row"><button class="say" type="button" id="oi" aria-label="Ouvir">🔊</button></div>${pt}</div>
        <p class="muted">São ${n} desafios${avisos.length ? ': ' + avisos.join(', ') : ''}. ${r.vidas ? 'Se os corações acabarem, você recomeça este morador.' : 'Acerte todos para ajudar o Teco a seguir viagem.'}</p>
        <button class="btn" type="button" id="aceitar">Aceitar desafio →</button>`, fechar);
      FH.say(m.oi);
      $('#oi', body).addEventListener('click', () => FH.say(m.oi));
      $('#aceitar', body).addEventListener('click', () => desafio(id, 0, false));
    }

    function desafio(id, n, treino, vidasIn) {
      pararRelogio();
      const run = execucao;
      const m = nv.moradores[id], r = nv.regras, d = m.desafios[n];
      let vidas = vidasIn === undefined ? r.vidas : vidasIn;
      const coracoes = () => (r.vidas ? `<span class="lives" id="vidas">${'♥'.repeat(vidas)}${'♡'.repeat(r.vidas - vidas)}</span>` : '');
      const trad = txt => (r.traducao && txt ? `<p class="muted small-text">${esc(txt)}</p>` : '');
      const topo = `<div class="npc-head"><span class="npc-big">${m.ico}</span><div><h2>Desafio ${n + 1}/${m.desafios.length}</h2><span class="label">${esc(m.nome)}${treino ? ' · treino' : ''}</span></div><span style="margin-left:auto">${coracoes()}</span></div>
        <div class="steps-dots">${m.desafios.map((_, k) => `<i class="${k < n ? 'on' : k === n ? 'now' : ''}"></i>`).join('')}</div>
        ${r.tempo ? '<div class="meter" id="relogio"><i></i></div>' : ''}`;
      const opcoes = () => `<div class="answers" style="margin-top:14px">${FH.shuffle(d.o).map(o => `<button class="answer" type="button" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
      const ouvir = '<div class="row"><button class="say" type="button" id="ouvir" aria-label="Ouvir">🔊</button><button class="btn small alt" type="button" id="devagar">🐢 devagar</button></div>';
      const campo = '<form id="f" class="row" autocomplete="off" style="margin-top:12px"><input type="text" id="r" aria-label="Sua resposta" autocapitalize="off" spellcheck="false" style="flex:1"><button class="btn" type="submit">Conferir</button></form>';
      let corpo = '';
      if (d.t === 'choice') corpo = `<p class="question">${esc(d.q)}</p>${trad(d.pt)}${opcoes()}`;
      if (d.t === 'listen') corpo = `<p class="question">🎧 Ouça e escolha o que foi dito:</p>${ouvir}${opcoes()}`;
      if (d.t === 'type') corpo = `<p class="question">${esc(d.q)}</p>${campo}`;
      if (d.t === 'dictado') corpo = `<p class="question">✍️ Ouça e escreva a frase em inglês:</p>${ouvir}${campo}`;
      if (d.t === 'order') corpo = `<p class="question">Monte a frase em inglês:</p>${r.traducao ? trad(d.pt) : '<p class="muted small-text">Sem tradução neste nível: use a gramática.</p>'}
        <div class="built" id="montada" aria-live="polite"></div><div class="tokens" id="pecas"></div>
        <div class="row" style="margin-top:12px"><button class="btn small alt" type="button" id="limpar">Limpar</button></div>`;
      const body = FH.modal(`${topo}${corpo}<div id="fb" aria-live="polite" style="margin-top:14px"></div>`, fechar);
      const travar = () => $$('button.answer, #f button, #f input, .tokens button, .built button, #limpar', body).forEach(b => { b.disabled = true; });

      const acertou = () => {
        pararRelogio();
        $('#fb', body).innerHTML = '<p class="tip good"><b>Correct!</b> Muito bem.</p>';
        travar();
        FH.after(900, () => { if (vivo(run)) (n + 1 < m.desafios.length ? desafio(id, n + 1, treino, vidas) : vitoria(id, treino)); });
      };
      const errou = extra => {
        if (r.vidas) {
          vidas--;
          const v = $('#vidas', body);
          if (v) { v.textContent = '♥'.repeat(Math.max(vidas, 0)) + '♡'.repeat(r.vidas - Math.max(vidas, 0)); v.classList.remove('hit'); void v.offsetWidth; v.classList.add('hit'); }
          if (vidas <= 0) { pararRelogio(); travar(); FH.after(700, () => { if (vivo(run)) perdeu(id, treino); }); return false; }
        }
        $('#fb', body).innerHTML = `<p class="tip bad"><b>Not quite!</b> Tente de novo.${r.dicas && d.h ? ' Dica: ' + esc(d.h) : ''}${extra || ''}</p>`;
        return true;
      };

      if (r.tempo) {
        const inicio = Date.now(), total = r.tempo * 1000, barra = $('#relogio i', body);
        relogio = setInterval(() => {
          if (!vivo(run)) { pararRelogio(); return; }
          const resta = Math.max(0, total - (Date.now() - inicio));
          barra.style.width = `${(resta / total) * 100}%`;
          $('#relogio', body).classList.toggle('low', resta < 6000);
          if (resta <= 0) {
            pararRelogio();
            travar();
            if (errou(' ⏱️ O tempo acabou!')) FH.after(1300, () => { if (vivo(run)) desafio(id, n, treino, vidas); });
          }
        }, 100);
      }

      if (d.t === 'listen' || d.t === 'dictado') {
        FH.say(d.say);
        $('#ouvir', body).addEventListener('click', () => FH.say(d.say));
        $('#devagar', body).addEventListener('click', () => FH.say(d.say, .6));
      }
      if (d.t === 'choice' || d.t === 'listen') {
        $$('.answer', body).forEach(b => b.addEventListener('click', () => {
          if (b.dataset.o === d.o[0]) { b.classList.add('ok'); acertou(); }
          else { b.classList.add('no'); b.disabled = true; errou(); }
        }));
      }
      if (d.t === 'type' || d.t === 'dictado') {
        let erros = 0;
        $('#r', body).focus();
        $('#f', body).addEventListener('submit', e => {
          e.preventDefault();
          const v = FH.norm($('#r', body).value);
          if (!v) return;
          const certas = d.a.map(FH.norm);
          const quase = d.t === 'dictado' && certas.some(c => c.length > 12 && FH.distance(v, c) === 1);
          if (certas.includes(v) || quase) { acertou(); if (quase) $('#fb', body).innerHTML = `<p class="tip good"><b>Correct!</b> Só confira a grafia: <i>${esc(d.say)}</i></p>`; return; }
          erros++;
          const revela = r.dicas && erros >= 2 ? ` <br>Resposta: <b>${esc(d.t === 'dictado' ? d.say : d.a[0])}</b>` : '';
          if (errou(revela)) { const i = $('#r', body); i.classList.remove('err'); void i.offsetWidth; i.classList.add('err'); }
        });
      }
      if (d.t === 'order') {
        const certa = d.a.replace(/[?.!,;:]/g, '').split(/\s+/);
        let pecas = FH.shuffle(certa.map((w, k) => ({ w, k })));
        if (pecas.every((p, k) => p.k === k)) pecas = pecas.reverse();
        let montada = [];
        const pintar = () => {
          $('#montada', body).innerHTML = montada.length ? montada.map((p, k) => `<button type="button" data-k="${k}">${esc(p.w)}</button>`).join('') : '<span class="muted">Toque nas palavras abaixo, na ordem certa.</span>';
          $('#pecas', body).innerHTML = pecas.map((p, k) => `<button type="button" data-k="${k}">${esc(p.w)}</button>`).join('');
        };
        $('#pecas', body).addEventListener('click', e => {
          const b = e.target.closest('button'); if (!b || b.disabled) return;
          montada.push(pecas.splice(Number(b.dataset.k), 1)[0]);
          pintar();
          if (!pecas.length) {
            if (montada.map(p => p.w).join(' ') === certa.join(' ')) { FH.say(d.a); $('#montada', body).classList.add('right'); acertou(); }
            else if (errou(' Toque numa palavra montada para devolvê-la.') && r.vidas) { pecas = pecas.concat(montada); montada = []; pintar(); }
          }
        });
        $('#montada', body).addEventListener('click', e => {
          const b = e.target.closest('button'); if (!b || b.disabled) return;
          pecas.push(montada.splice(Number(b.dataset.k), 1)[0]);
          pintar();
        });
        $('#limpar', body).addEventListener('click', () => { pecas = pecas.concat(montada); montada = []; pintar(); });
        pintar();
      }
    }

    function perdeu(id, treino) {
      const m = nv.moradores[id];
      const body = FH.modal(`<div class="result"><span class="npc-big">${m.ico}</span><div class="big-result">💔</div>
        <p>Os corações acabaram! ${esc(m.nome)} pede para você recomeçar os desafios.</p>
        <div class="row"><button class="btn" type="button" id="denovo">Tentar de novo</button><button class="btn alt" type="button" id="sair">Voltar a andar</button></div></div>`, fechar);
      $('#denovo', body).addEventListener('click', () => desafio(id, 0, treino));
      $('#sair', body).addEventListener('click', FH.closeModal);
    }

    function vitoria(id, treino) {
      const m = nv.moradores[id];
      const novo = !feito(id);
      const ilha = M.ilhaDe(M.npcs[id].x);
      st.done[`${nv.id}:${id}`] = 1; save();
      const abriu = novo && ilha < 2 && ilhaFeita(ilha);
      const tudo = novo && feitos() === ids().length;
      const body = FH.modal(`<div class="result"><span class="npc-big">${m.ico}</span><div class="big-result">✓</div>
        <p>${treino ? 'Treino completo!' : `${esc(m.nome)} ficou feliz: <i>"Thank you, Teco!"</i>`}</p>
        ${abriu ? '<p class="tip good">🌈 A ponte arco-íris para a próxima ilha abriu!</p>' : ''}
        ${tudo ? `<p class="tip good">${st.nivel === NIVEIS.length - 1 ? '👑' : '⛩️'} Todos os moradores ajudados! Vá até o portão no alto da última ilha.</p>` : ''}
        <div class="row"><button class="btn" type="button" id="ok">Continuar andando</button></div></div>`, fechar);
      $('#ok', body).addEventListener('click', FH.closeModal);
      if (novo) { FH.gain(nv.metros, chaveMorador(nv, id)); FH.confetti(40); }
      desenhar();
    }

    function portao() {
      const faltam = ids().length - feitos();
      if (faltam > 0) { dica(`⛩️ O portão só abre depois de ajudar todos os moradores. Faltam ${faltam}.`); return; }
      const ultimoNivel = st.nivel === NIVEIS.length - 1;
      const prox = NIVEIS[st.nivel + 1];
      if (prox) st.liberado = Math.max(st.liberado, st.nivel + 1);
      save();
      const body = FH.modal(`<div class="result"><img src="../Menu/Teco.svg" alt="" style="width:110px"><div class="big-result">${ultimoNivel ? 'Legend!' : 'Level up!'}</div>
        <p>${ultimoNivel
          ? 'O Teco conquistou a <b>Coroa do Céu</b>: você completou todos os níveis do Teco World, do A1 ao C1. <i>English opens doors!</i>'
          : `Nível ${st.nivel + 1} completo! Próximo: <b>${esc(prox.nome)}</b> (${esc(prox.pt)}), nível ${prox.cefr}. Ele é mais difícil.`}</p>
        <div class="row">${prox ? `<button class="btn" type="button" id="prox">Ir para o nível ${st.nivel + 2} →</button>` : '<a class="btn" href="#/expressoes">Aprender expressões</a>'}
        <button class="btn alt" type="button" id="denovo">Recomeçar este nível</button></div></div>`, fechar);
      FH.say(ultimoNivel ? 'Congratulations! You are a legend!' : 'Level up! Well done!');
      FH.confetti(ultimoNivel ? 140 : 90);
      FH.gain(nv.ceu, chaveCeu(nv));
      nivelChips();
      $('#prox', body)?.addEventListener('click', () => { st.nivel++; save(); FH.closeModal(); abrirNivel(); });
      $('#denovo', body).addEventListener('click', () => {
        ids().forEach(i => { delete st.done[`${nv.id}:${i}`]; });
        st.pos[nv.id] = { ...M.start }; save();
        FH.closeModal(); abrirNivel();
        FH.toast('Nível reiniciado. Sua altitude continua guardada.');
      });
    }

    /* ----- Controles ----- */
    const teclas = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0], W: [0, -1], S: [0, 1], A: [-1, 0], D: [1, 0] };
    const onKey = e => {
      if ($('#modal').open || e.target.closest('input, textarea, select') || e.ctrlKey || e.metaKey || e.altKey) return;
      const dir = teclas[e.key];
      if (!dir) return;
      e.preventDefault();
      andar(dir[0], dir[1]);
    };
    document.addEventListener('keydown', onKey);
    FH.cleanup(() => document.removeEventListener('keydown', onKey));
    $$('.dpad button', el).forEach(b => b.addEventListener('click', () => {
      const [dx, dy] = b.dataset.d.split(',').map(Number);
      ultimo = 0;
      andar(dx, dy);
    }));
    const ajustar = () => { T = view.clientWidth < 560 ? 44 : 56; desenhar(); };
    addEventListener('resize', ajustar);
    FH.cleanup(() => removeEventListener('resize', ajustar));
    abrirNivel();
    T = view.clientWidth < 560 ? 44 : 56;
    desenhar();
  });
})();
