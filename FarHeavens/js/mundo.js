/* Teco World (mundo virtual com desafios) e Open Doors (diálogos). */
(() => {
  const { $, $$, esc } = FH;

  /* ================= Teco World ================= */
  /* Tipos de desafio: choice (a 1ª opção é a certa), type (respostas aceitas), listen (ouvir e escolher), order (montar a frase). */
  const MORADORES = {
    1: { nome: 'Fairy Mia', ico: '🧚', ilha: 0, oi: "Hi, Teco! I'm Mia. Let's start with some easy words!", pt: 'Oi, Teco! Eu sou a Mia. Vamos começar com palavras fáceis!', desafios: [
      { t: 'choice', q: 'What color is the sky on a sunny day?', pt: 'De que cor é o céu num dia de sol?', o: ['Blue', 'Green', 'Black'] },
      { t: 'type', q: 'Escreva em inglês: "nuvem"', a: ['cloud'], h: 'Começa com C e tem 5 letras.' },
      { t: 'choice', q: 'How do you say "quinze" in English?', o: ['fifteen', 'fifty', 'five'], h: 'Fifty é 50 e five é 5.' }] },
    2: { nome: 'Baker Bob', ico: '🧑‍🍳', ilha: 0, oi: 'Hello there! I need help in my bakery.', pt: 'Olá! Preciso de ajuda na minha padaria.', desafios: [
      { t: 'listen', say: 'bread', o: ['bread', 'bed', 'break'], h: 'Ouça de novo: é algo que se come.' },
      { t: 'choice', q: 'I ___ hungry.', pt: 'Eu estou com fome.', o: ['am', 'is', 'are'], h: 'Com "I", o verbo to be é sempre o mesmo.' },
      { t: 'order', a: 'I would like a cake.', pt: 'Eu gostaria de um bolo.' }] },
    3: { nome: 'Shelly the Sheep', ico: '🐑', ilha: 0, oi: 'Baa! Do you know the animals?', pt: 'Béé! Você conhece os animais?', desafios: [
      { t: 'choice', q: 'Which animal says "meow"?', pt: 'Qual animal faz "miau"?', o: ['cat', 'dog', 'cow'] },
      { t: 'type', q: 'Escreva em inglês: "pássaro"', a: ['bird'], h: 'Tem 4 letras e começa com B.' },
      { t: 'listen', say: 'The sheep is white.', o: ['The sheep is white.', 'The ship is white.', 'The sheep is wide.'], h: '"Sheep" tem o "i" longo; "ship" tem o "i" curto.' }] },
    4: { nome: 'Painter Pablo', ico: '🎨', ilha: 1, oi: 'My rainbow needs the right words. Can you help?', pt: 'Meu arco-íris precisa das palavras certas. Pode ajudar?', desafios: [
      { t: 'choice', q: 'She ___ to school every day.', pt: 'Ela vai à escola todo dia.', o: ['goes', 'go', 'going'], h: 'Com she, o verbo no presente ganha -s ou -es.' },
      { t: 'order', a: 'Where do you live?', pt: 'Onde você mora?' },
      { t: 'choice', q: 'Yesterday we ___ a movie.', pt: 'Ontem nós assistimos a um filme.', o: ['watched', 'watch', 'watching'], h: '"Yesterday" pede o passado.' }] },
    5: { nome: 'Professor Owl', ico: '🦉', ilha: 1, oi: 'Hoo! It is grammar time, young robot.', pt: 'Hu-hu! É hora da gramática, jovem robô.', desafios: [
      { t: 'choice', q: 'There ___ three birds on the tree.', pt: 'Há três pássaros na árvore.', o: ['are', 'is', 'be'], h: 'Três pássaros é plural.' },
      { t: 'type', q: 'Escreva o passado de "go":', a: ['went'], h: 'É irregular e tem 4 letras.' },
      { t: 'choice', q: 'This is ___ umbrella.', pt: 'Este é um guarda-chuva.', o: ['an', 'a', 'some'], h: '"Umbrella" começa com som de vogal.' }] },
    6: { nome: 'Robo Ray', ico: '🤖', ilha: 1, oi: 'Beep boop! Complete my sentences, friend.', pt: 'Bip bop! Complete minhas frases, amigo.', desafios: [
      { t: 'order', a: 'I have never been to London.', pt: 'Eu nunca fui a Londres.' },
      { t: 'choice', q: 'If it rains, I ___ stay home.', pt: 'Se chover, eu vou ficar em casa.', o: ['will', 'would', 'am'], h: 'Uma condição real no futuro usa will.' },
      { t: 'listen', say: 'Could you help me, please?', o: ['Could you help me, please?', 'Would you hold me, please?', 'Could you tell me, please?'], h: 'Preste atenção no verbo do meio.' }] },
    7: { nome: 'Star Keeper Stella', ico: '🌟', ilha: 2, oi: 'Only good listeners can reach the Heaven Gate.', pt: 'Só quem escuta bem chega ao Portão do Céu.', desafios: [
      { t: 'listen', say: 'I am looking forward to seeing you.', o: ['I am looking forward to seeing you.', 'I am looking for words to see you.', 'I was looking forward to see you.'], h: '"Looking forward to" = estar ansioso por.' },
      { t: 'type', q: 'Traduza para o inglês: "Obrigado pela ajuda!"', a: ['thank you for the help', 'thanks for the help', 'thank you for your help', 'thanks for your help'], h: 'Comece com "Thank you for..." ou "Thanks for...".' },
      { t: 'choice', q: 'What does "break a leg" mean?', pt: 'O que significa "break a leg"?', o: ['Good luck!', 'Be careful!', 'Go to the hospital.'], h: 'É dito para artistas antes de entrar no palco.' }] },
    8: { nome: 'Pilot Pam', ico: '👩‍✈️', ilha: 2, oi: 'Welcome aboard! Ready for takeoff?', pt: 'Bem-vindo a bordo! Pronto para decolar?', desafios: [
      { t: 'choice', q: '"Would you like a window or an aisle seat?" The best answer is:', pt: 'Prefere janela ou corredor?', o: ['A window seat, please.', 'Yes, please.', 'I am a seat.'], h: 'A pergunta oferece duas opções.' },
      { t: 'order', a: 'How much does this ticket cost?', pt: 'Quanto custa esta passagem?' },
      { t: 'type', q: 'Escreva em inglês: "passaporte"', a: ['passport'], h: 'É bem parecido com o português.' }] },
    9: { nome: 'Angel Ana', ico: '👼', ilha: 2, oi: 'You are almost there, Teco! One last test.', pt: 'Você está quase lá, Teco! Um último teste.', desafios: [
      { t: 'choice', q: "I've been studying English ___ two years.", pt: 'Estudo inglês há dois anos.', o: ['for', 'since', 'during'], h: '"For" + período de tempo; "since" + ponto de início.' },
      { t: 'listen', say: 'English opens many doors.', o: ['English opens many doors.', 'English opens any doors.', 'English is many doors.'], h: 'É o lema da FarHeavens!' },
      { t: 'order', a: 'Dreams can take you far.', pt: 'Sonhos podem levar você longe.' }] }
  };
  const ILHAS = [
    { nome: 'Cloud Village', pt: 'Vila das Nuvens' },
    { nome: 'Rainbow Town', pt: 'Cidade Arco-íris' },
    { nome: 'Star Garden', pt: 'Jardim das Estrelas' }
  ];

  /* Mapa: ' ' céu, '.' nuvem, '=' ponte, 'T' árvore, 'h' casa, 'S' início, 'A'/'B' portões, '*' Portão do Céu, 1–9 moradores. */
  const Z1 = ['..T....', '.1..h..', '.S.....', '...2...', '..T....', '.3...h.', '.......'];
  const Z2 = ['..T..', '.4...', '.....', '..5..', '.T...', '...6.', '.....'];
  const Z3 = ['..*...', '.7..T.', '......', '..8...', '....9.', '.T....', '......'];
  const MAPA = ['                              ',
    ...Z1.map((z1, r) => ' ' + z1 + (r === 3 ? 'A====' : '     ') + Z2[r] + (r === 3 ? 'B====' : '     ') + Z3[r] + ' '),
    '                              '];
  const W = 30, H = MAPA.length;
  const at = (x, y) => (MAPA[y] && MAPA[y][x]) || ' ';
  const START = (() => { for (let y = 0; y < H; y++) { const x = MAPA[y].indexOf('S'); if (x >= 0) return { x, y }; } return { x: 2, y: 3 }; })();

  FH.route('mundo', 'Teco World', el => {
    const salvo = FH.store.get('world', null);
    const st = { x: START.x, y: START.y, done: {}, ...(salvo || {}) };
    if (!'.=S'.includes(at(st.x, st.y)) && !'AB'.includes(at(st.x, st.y))) { st.x = START.x; st.y = START.y; }
    const save = () => FH.store.set('world', st);
    const ilhaFeita = n => Object.entries(MORADORES).filter(([, m]) => m.ilha === n).every(([id]) => st.done[id]);
    const aberto = ch => (ch === 'A' && ilhaFeita(0)) || (ch === 'B' && ilhaFeita(1));
    const total = Object.keys(MORADORES).length;
    const feitos = () => Object.keys(st.done).length;
    let T = 56, lado = 'right', ultimo = 0;

    el.innerHTML = `
      ${FH.head('Mundo virtual', 'Teco', 'World', 'Ande com o Teco pelas ilhas do céu. Encoste em cada morador para receber um desafio em inglês. Complete os desafios de uma ilha para abrir a ponte arco-íris e chegue ao Portão do Céu.')}
      <div class="panel world-panel">
        <div class="hud"><span>Ilha <b id="w-ilha">—</b></span><span>Desafios <b id="w-feitos">0/${total}</b></span><span class="muted">Setas ou WASD para andar</span></div>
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

    function desenhar() {
      let html = '';
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const ch = at(x, y);
        if (ch === ' ') continue;
        let cls = 'tile-w floor', conteudo = '';
        if (ch === '=') cls = 'tile-w bridge';
        else if (ch === 'T') conteudo = '<span class="deco">🌳</span>';
        else if (ch === 'h') conteudo = '<span class="deco">🏡</span>';
        else if (ch === 'A' || ch === 'B') { cls += aberto(ch) ? ' gate open' : ' gate'; conteudo = `<span class="deco">${aberto(ch) ? '🌈' : '🔒'}</span>`; }
        else if (ch === '*') { cls += ' heaven'; conteudo = '<span class="deco">⛩️</span>'; }
        else if (MORADORES[ch]) {
          const m = MORADORES[ch];
          cls += ' npc';
          conteudo = `<span class="deco">${m.ico}</span><span class="npc-flag ${st.done[ch] ? 'ok' : ''}">${st.done[ch] ? '✓' : '!'}</span><span class="npc-name">${esc(m.nome)}</span>`;
        }
        html += `<div class="${cls}" style="left:${x * T}px;top:${y * T}px;width:${T}px;height:${T}px">${conteudo}</div>`;
      }
      html += `<div class="teco-sprite ${lado}" id="teco" style="width:${T}px;height:${T}px"><img src="../Menu/Teco.svg" alt="Teco"></div>`;
      world.style.width = W * T + 'px';
      world.style.height = H * T + 'px';
      world.innerHTML = html;
      $('#w-feitos', el).textContent = `${feitos()}/${total}`;
      posicionar();
    }

    function posicionar() {
      const teco = $('#teco', world);
      teco.style.transform = `translate(${st.x * T}px, ${st.y * T}px)`;
      teco.className = `teco-sprite ${lado}`;
      const vw = view.clientWidth, vh = view.clientHeight;
      const cam = (p, size, v) => (size <= v ? (size - v) / 2 : Math.min(Math.max(p * T + T / 2 - v / 2, 0), size - v));
      world.style.transform = `translate(${-cam(st.x, W * T, vw)}px, ${-cam(st.y, H * T, vh)}px)`;
      const ilha = st.x <= 8 ? 0 : st.x <= 18 ? 1 : 2;
      $('#w-ilha', el).textContent = `${ILHAS[ilha].nome} · ${ILHAS[ilha].pt}`;
    }

    function dica(txt) { $('#w-dica', el).textContent = txt; }

    function andar(dx, dy) {
      if ($('#modal').open) return;
      const agora = Date.now();
      if (agora - ultimo < 120) return;
      ultimo = agora;
      if (dx) lado = dx < 0 ? 'left' : 'right';
      const nx = st.x + dx, ny = st.y + dy, ch = at(nx, ny);
      if ('.=S'.includes(ch) || (('AB').includes(ch) && aberto(ch))) {
        st.x = nx; st.y = ny; save(); posicionar();
        if (ch === '=') dica('🌈 Atravessando a ponte arco-íris...');
        return;
      }
      posicionar();
      if (MORADORES[ch]) conversar(ch);
      else if (ch === 'A' || ch === 'B') dica(`🔒 A ponte está fechada. Complete os 3 desafios de ${ILHAS[ch === 'A' ? 0 : 1].nome} para abrir.`);
      else if (ch === '*') portao();
      else if (ch === 'T' || ch === 'h') dica('O Teco não atravessa árvores e casas. Dê a volta!');
      else dica('☁️ Cuidado! Ali não tem nuvem, é só céu.');
    }

    /* ----- Desafios ----- */
    function conversar(id) {
      const m = MORADORES[id];
      const cab = `<div class="npc-head"><span class="npc-big">${m.ico}</span><div><h2 id="modal-title">${esc(m.nome)}</h2><span class="label">${ILHAS[m.ilha].nome}</span></div></div>`;
      if (st.done[id]) {
        const body = FH.modal(`${cab}<div class="bubble npc"><span class="who">${esc(m.nome)}</span>Thank you, Teco! You are a star. ⭐<span class="pt">Obrigado, Teco! Você é uma estrela.</span></div>
          <div class="row" style="margin-top:16px"><button class="btn" type="button" id="treinar">Treinar de novo</button><button class="btn alt" type="button" id="sair">Voltar a andar</button></div>`);
        $('#treinar', body).addEventListener('click', () => desafio(id, 0, true));
        $('#sair', body).addEventListener('click', FH.closeModal);
        return;
      }
      const body = FH.modal(`${cab}<div class="bubble npc"><span class="who">${esc(m.nome)}</span>${esc(m.oi)}<div class="row"><button class="say" type="button" id="oi">🔊</button></div><span class="pt">${esc(m.pt)}</span></div>
        <p class="muted">São 3 desafios. Acerte todos para ajudar o Teco a seguir viagem.</p>
        <button class="btn" type="button" id="aceitar">Aceitar desafio →</button>`, () => view.focus());
      FH.say(m.oi);
      $('#oi', body).addEventListener('click', () => FH.say(m.oi));
      $('#aceitar', body).addEventListener('click', () => desafio(id, 0, false));
    }

    function desafio(id, n, treino) {
      const m = MORADORES[id];
      const d = m.desafios[n];
      const topo = `<div class="npc-head"><span class="npc-big">${m.ico}</span><div><h2 id="modal-title">Desafio ${n + 1}/3</h2><span class="label">${esc(m.nome)}</span></div></div>
        <div class="steps-dots">${m.desafios.map((_, k) => `<i class="${k < n ? 'on' : k === n ? 'now' : ''}"></i>`).join('')}</div>`;
      let corpo = '';
      if (d.t === 'choice') corpo = `<p class="question">${esc(d.q)}</p>${d.pt ? `<p class="muted small-text">${esc(d.pt)}</p>` : ''}
        <div class="answers">${FH.shuffle(d.o).map(o => `<button class="answer" type="button" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
      if (d.t === 'listen') corpo = `<p class="question">🎧 Ouça e escolha o que foi dito:</p><div class="row"><button class="say" type="button" id="ouvir">🔊</button><button class="btn small alt" type="button" id="devagar">🐢 devagar</button></div>
        <div class="answers" style="margin-top:14px">${FH.shuffle(d.o).map(o => `<button class="answer" type="button" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
      if (d.t === 'type') corpo = `<p class="question">${esc(d.q)}</p><form id="f" class="row" autocomplete="off"><input type="text" id="r" aria-label="Sua resposta" autocapitalize="off" spellcheck="false" style="flex:1"><button class="btn" type="submit">Conferir</button></form>`;
      if (d.t === 'order') corpo = `<p class="question">Monte a frase em inglês:</p><p class="muted">${esc(d.pt)}</p>
        <div class="built" id="montada" aria-live="polite"></div><div class="tokens" id="pecas"></div>
        <div class="row" style="margin-top:12px"><button class="btn small alt" type="button" id="limpar">Limpar</button></div>`;
      const body = FH.modal(`${topo}${corpo}<div id="fb" aria-live="polite" style="margin-top:14px"></div>`, () => view.focus());

      const acertou = () => {
        $('#fb', body).innerHTML = '<p class="tip good"><b>Correct!</b> Muito bem.</p>';
        $$('button.answer, #f button, .tokens button, .built button', body).forEach(b => { b.disabled = true; });
        FH.after(900, () => (n + 1 < m.desafios.length ? desafio(id, n + 1, treino) : vitoria(id, treino)));
      };
      const errou = extra => {
        $('#fb', body).innerHTML = `<p class="tip bad"><b>Not quite!</b> Tente de novo.${d.h ? ' Dica: ' + esc(d.h) : ''}${extra || ''}</p>`;
      };

      if (d.t === 'choice' || d.t === 'listen') {
        if (d.t === 'listen') {
          FH.say(d.say);
          $('#ouvir', body).addEventListener('click', () => FH.say(d.say));
          $('#devagar', body).addEventListener('click', () => FH.say(d.say, .6));
        }
        $$('.answer', body).forEach(b => b.addEventListener('click', () => {
          if (b.dataset.o === d.o[0]) { b.classList.add('ok'); acertou(); }
          else { b.classList.add('no'); b.disabled = true; errou(); }
        }));
      }
      if (d.t === 'type') {
        let erros = 0;
        $('#r', body).focus();
        $('#f', body).addEventListener('submit', e => {
          e.preventDefault();
          const v = FH.norm($('#r', body).value);
          if (!v) return;
          if (d.a.some(a => FH.norm(a) === v)) acertou();
          else { erros++; errou(erros >= 2 ? ` <br>Resposta: <b>${esc(d.a[0])}</b>` : ''); }
        });
      }
      if (d.t === 'order') {
        const certa = d.a.replace(/[?.!,]/g, '').split(' ');
        let pecas = FH.shuffle(certa.map((w, k) => ({ w, k })));
        if (pecas.every((p, k) => p.k === k)) pecas = pecas.reverse();
        let montada = [];
        const pintar = () => {
          $('#montada', body).innerHTML = montada.length ? montada.map((p, k) => `<button type="button" data-k="${k}">${esc(p.w)}</button>`).join('') : '<span class="muted">Toque nas palavras abaixo, na ordem certa.</span>';
          $('#pecas', body).innerHTML = pecas.map((p, k) => `<button type="button" data-k="${k}">${esc(p.w)}</button>`).join('');
        };
        $('#pecas', body).addEventListener('click', e => {
          const b = e.target.closest('button'); if (!b) return;
          montada.push(pecas.splice(Number(b.dataset.k), 1)[0]);
          pintar();
          if (!pecas.length) {
            if (montada.map(p => p.w).join(' ') === certa.join(' ')) { FH.say(d.a); $('#montada', body).classList.add('right'); acertou(); }
            else errou(' Toque numa palavra montada para devolvê-la.');
          }
        });
        $('#montada', body).addEventListener('click', e => {
          const b = e.target.closest('button'); if (!b) return;
          pecas.push(montada.splice(Number(b.dataset.k), 1)[0]);
          pintar();
        });
        $('#limpar', body).addEventListener('click', () => { pecas = pecas.concat(montada); montada = []; pintar(); });
        pintar();
      }
    }

    function vitoria(id, treino) {
      const m = MORADORES[id];
      const novo = !st.done[id];
      st.done[id] = 1; save();
      const ilhaAntes = m.ilha;
      const abriu = novo && ilhaFeita(ilhaAntes) && ilhaAntes < 2;
      const body = FH.modal(`<div class="result"><span class="npc-big">${m.ico}</span><div class="big-result">✓</div>
        <p>${treino ? 'Treino completo!' : `${esc(m.nome)} ficou feliz: <i>"Thank you, Teco!"</i>`}</p>
        ${abriu ? '<p class="tip good">🌈 A ponte arco-íris para a próxima ilha abriu!</p>' : ''}
        ${novo && ilhaFeita(2) && ilhaFeita(1) && ilhaFeita(0) ? '<p class="tip good">⛩️ Todos os moradores ajudados! Vá até o Portão do Céu, no alto da última ilha.</p>' : ''}
        <div class="row"><button class="btn" type="button" id="ok">Continuar andando</button></div></div>`, () => view.focus());
      $('#ok', body).addEventListener('click', FH.closeModal);
      if (novo) { FH.gain(60, 'world:' + id); FH.confetti(40); }
      desenhar();
    }

    function portao() {
      if (feitos() < total) { dica(`⛩️ O Portão do Céu só abre depois dos ${total} desafios. Faltam ${total - feitos()}.`); return; }
      const body = FH.modal(`<div class="result"><img src="../Menu/Teco.svg" alt="" style="width:110px"><div class="big-result">Heaven!</div>
        <p>O Teco atravessou todas as ilhas e chegou ao Portão do Céu. <i>English opens doors!</i></p>
        <div class="row"><a class="btn" href="#/expressoes">Aprender expressões</a><button class="btn alt" type="button" id="denovo">Recomeçar o mundo</button></div></div>`);
      FH.say('Congratulations! Welcome to heaven!');
      FH.confetti(110);
      FH.gain(300, 'heaven:world');
      $('#denovo', body).addEventListener('click', () => {
        st.done = {}; st.x = START.x; st.y = START.y; save();
        FH.closeModal(); desenhar();
        FH.toast('Mundo reiniciado. Sua altitude continua guardada.');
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
    const ajustar = () => {
      T = view.clientWidth < 560 ? 44 : 56;
      desenhar();
    };
    addEventListener('resize', ajustar);
    FH.cleanup(() => removeEventListener('resize', ajustar));
    ajustar();
    dica(feitos() === 0 ? '👋 Comece pela Fairy Mia, logo acima do Teco. Encoste nela para conversar.' : `Bem-vindo de volta! ${feitos()} de ${total} desafios concluídos.`);
  });

  /* ================= Open Doors ================= */
  const porta = cor => `<svg class="door-art" viewBox="0 0 64 84" aria-hidden="true">
    <path d="M6 82V30a26 26 0 0 1 52 0v52z" fill="#160f38" stroke="${cor}" stroke-width="3"/>
    <path d="M12 80V31a20 20 0 0 1 40 0v49z" fill="url(#ceu)"/>
    <defs><linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#ff8cc6"/></linearGradient></defs>
    <g class="leaf"><path d="M12 80V31a20 20 0 0 1 40 0v49z" fill="#fff4fb" stroke="#160f38" stroke-width="2"/><circle cx="44" cy="56" r="3" fill="${cor}"/></g>
  </svg>`;

  FH.route('portas', 'Open Doors', (el, param) => {
    const cena = PORTAS.find(p => p.id === param);
    const estrelas = FH.store.get('portas:stars', {});
    if (!cena) {
      const cores = { 'a-sky': '#8fd3ff', 'a-gold': '#ffd98a', 'a-lilac': '#c4a6ff', 'a-pink': '#ff8cc6', 'a-mint': '#9ff0d0' };
      el.innerHTML = `
        ${FH.head('Conversação', 'Open', 'Doors', 'Cada porta leva a uma situação real. Leia (ou ouça) o que a pessoa diz e escolha a melhor resposta. Errar não tira você da conversa: você tenta de novo e aprende o porquê.')}
        <div class="grid">${PORTAS.map(p => `<a class="tile ${p.cor}" href="#/portas/${p.id}">${porta(cores[p.cor])}<h3>${p.ico} ${p.nome}</h3><p>Fale com: ${p.quem}</p><span class="stars-mini">${'★'.repeat(estrelas[p.id] || 0)}${'☆'.repeat(3 - (estrelas[p.id] || 0))}</span></a>`).join('')}</div>`;
      FH.tilt(el);
      return;
    }

    el.innerHTML = `
      ${FH.head(`Open Doors · ${cena.ico}`, cena.nome, '', `Você está conversando com: ${cena.quem}. Escolha a melhor resposta em inglês.`)}
      <div class="panel quiz-box">
        <div class="hud"><span>Fala <b id="pf">1/${cena.falas.length}</b></span><span>Tentativas erradas <b id="pe">0</b></span><a class="link-btn" href="#/portas">← Outras portas</a></div>
        <div class="chat" id="chat"></div>
        <div id="opts"></div>
        <div id="fb" aria-live="polite" style="margin-top:12px"></div>
      </div>`;
    const chat = $('#chat', el), opts = $('#opts', el), fb = $('#fb', el);
    let k = 0, erros = 0;

    function fala() {
      const f = cena.falas[k];
      $('#pf', el).textContent = `${k + 1}/${cena.falas.length}`;
      const b = document.createElement('div');
      b.className = 'bubble npc';
      b.innerHTML = `<span class="who">${esc(cena.quem)}</span>${esc(f.npc)}<div class="row"><button class="say" type="button" aria-label="Ouvir">🔊</button><button class="link-btn small-text" type="button">ver tradução</button></div><span class="pt" hidden>${esc(f.pt)}</span>`;
      b.querySelector('.say').addEventListener('click', () => FH.say(f.npc));
      b.querySelector('.link-btn').addEventListener('click', e => { b.querySelector('.pt').hidden = false; e.target.remove(); });
      chat.append(b);
      chat.scrollTop = chat.scrollHeight;
      FH.say(f.npc);
      fb.innerHTML = '';
      opts.innerHTML = `<div class="answers">${FH.shuffle(f.r.map((r, i) => ({ r, i }))).map(({ r, i }) => `<button class="answer" type="button" data-i="${i}">${esc(r[0])}</button>`).join('')}</div>`;
      $$('.answer', opts).forEach(btn => btn.addEventListener('click', () => {
        const i = Number(btn.dataset.i);
        if (i === 0) {
          $$('.answer', opts).forEach(x => { x.disabled = true; });
          btn.classList.add('ok');
          fb.innerHTML = `<p class="tip good">${esc(f.r[0][1])}</p>`;
          const eu = document.createElement('div');
          eu.className = 'bubble me';
          eu.innerHTML = `<span class="who">Você</span>${esc(f.r[0][0])}`;
          FH.after(500, () => { chat.append(eu); chat.scrollTop = chat.scrollHeight; FH.say(f.r[0][0]); });
          FH.after(1900, () => { k++; k < cena.falas.length ? fala() : fim(); });
        } else {
          btn.classList.add('no'); btn.disabled = true;
          erros++;
          $('#pe', el).textContent = erros;
          fb.innerHTML = `<p class="tip bad"><b>Hmm...</b> ${esc(f.r[i][1])}</p>`;
        }
      }));
    }

    function fim() {
      const n = erros === 0 ? 3 : erros <= 2 ? 2 : 1;
      if (n > (estrelas[cena.id] || 0)) { estrelas[cena.id] = n; FH.store.set('portas:stars', estrelas); }
      opts.innerHTML = '';
      fb.innerHTML = `<div class="result"><span class="label">Porta aberta!</span><div class="stars-earned">${'★'.repeat(n)}${'☆'.repeat(3 - n)}</div>
        <p class="muted">${erros === 0 ? 'Conversa perfeita!' : `${erros} tentativa(s) errada(s).`}</p>
        <div class="row"><button class="btn" type="button" id="again">Conversar de novo</button><a class="btn alt" href="#/portas">Outra porta</a></div></div>`;
      $('#again', el).addEventListener('click', () => { chat.innerHTML = ''; k = 0; erros = 0; $('#pe', el).textContent = 0; fala(); });
      FH.gain(150, 'porta:' + cena.id);
      if (n === 3) FH.confetti(50);
    }
    fala();
  });
})();
