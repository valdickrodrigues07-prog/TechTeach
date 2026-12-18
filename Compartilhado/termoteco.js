/* TermoTeco: jogo de adivinhar palavras de 5 letras, usado no MountHard (hardware) e no FarHeavens (inglês).
   Modos: Médio (1 palavra, 6 tentativas), Difícil (2 palavras, 7) e Quarteto (4 palavras, 9).
   Tipos: Palavra do dia (igual para todos, uma partida por dia em cada modo) e Treino (ilimitado).
   Uso: TermoTeco(el, cfg). cfg = { app: MH ou FH, id, secao, idioma: 'pt' | 'en', palavras: [[palavra, explicação, tradução?]], falar? } */
window.TermoTeco = function (el, cfg) {
  const A = cfg.app;
  const MODOS = {
    medio: { n: 1, t: 6, nome: 'Médio', desc: '1 palavra · 6 tentativas', metros: 40 },
    dificil: { n: 2, t: 7, nome: 'Difícil', desc: '2 palavras · 7 tentativas', metros: 70 },
    quarteto: { n: 4, t: 9, nome: 'Quarteto', desc: '4 palavras · 9 tentativas', metros: 110 }
  };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
  const LISTA = cfg.palavras.filter(p => /^[A-Z]{5}$/.test(norm(p[0])));
  const calmo = A.reduceMotion;
  const $ = s => el.querySelector(s);

  /* ---------- Sorteio determinístico da palavra do dia ---------- */
  function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function hash(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
  function permutacao(chave) {
    const r = rng(hash(chave)), a = LISTA.map((_, i) => i);
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const hoje = () => { const d = new Date(); return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 0, 1)) / 864e5) + 1; };
  function palavrasDoDia(modo, dia) {
    const n = MODOS[modo].n, p = permutacao(cfg.id + ':' + modo);
    return Array.from({ length: n }, (_, k) => p[(dia * n + k) % p.length]);
  }
  function palavrasTreino(modo) {
    const n = MODOS[modo].n, out = [];
    while (out.length < n) { const i = Math.floor(Math.random() * LISTA.length); if (!out.includes(i)) out.push(i); }
    return out;
  }

  /* ---------- Avaliação: verde (c), amarelo (p), cinza (a) ---------- */
  function avaliar(chute, alvo) {
    const r = Array(5).fill('a'), sobra = {};
    for (let i = 0; i < 5; i++) { if (chute[i] === alvo[i]) r[i] = 'c'; else sobra[alvo[i]] = (sobra[alvo[i]] || 0) + 1; }
    for (let i = 0; i < 5; i++) if (r[i] !== 'c' && sobra[chute[i]]) { r[i] = 'p'; sobra[chute[i]]--; }
    return r;
  }

  /* ---------- Estado e armazenamento ---------- */
  const prefs = Object.assign({ modo: 'medio', tipo: 'dia' }, A.store.get('termo:prefs', {}));
  const stats = A.store.get('termo:stats', {});
  let jogo = null, ocupado = false, cronometro = 0;

  function novoJogo() {
    const dia = hoje();
    if (prefs.tipo === 'dia') {
      const salvo = A.store.get('termo:dia:' + prefs.modo, null);
      if (salvo && salvo.dia === dia && salvo.versao === LISTA.length) { jogo = Object.assign(salvo, { atual: Array(5).fill(''), cursor: 0 }); return; }
      jogo = { tipo: 'dia', modo: prefs.modo, dia, versao: LISTA.length, alvos: palavrasDoDia(prefs.modo, dia), linhas: [], fim: false };
    } else jogo = { tipo: 'treino', modo: prefs.modo, alvos: palavrasTreino(prefs.modo), linhas: [], fim: false };
    jogo.atual = Array(5).fill(''); jogo.cursor = 0;
  }
  function salvar() {
    if (jogo.tipo !== 'dia') return;
    const { atual, cursor, ...resto } = jogo; void atual; void cursor;
    A.store.set('termo:dia:' + jogo.modo, resto);
  }
  const alvo = k => norm(LISTA[jogo.alvos[k]][0]);
  /** Em que tentativa cada quadro foi resolvido (-1 = ainda não) */
  const resolvido = k => jogo.linhas.findIndex(l => l === alvo(k));

  /* ---------- Tela ---------- */
  el.innerHTML = `
    ${A.head(cfg.secao, 'Termo', 'Teco', cfg.idioma === 'en'
      ? 'Descubra a palavra em <b>inglês</b> de 5 letras. A cada tentativa, as cores mostram o quanto você chegou perto. No fim, aprenda o que ela significa e como se fala.'
      : 'Descubra a palavra de <b>hardware e informática</b> com 5 letras. A cada tentativa, as cores mostram o quanto você chegou perto. No fim, aprenda o que ela significa.')}
    <div class="tt">
      <div class="tt-barra">
        <div class="tt-grupo" role="group" aria-label="Tipo de partida" id="tt-tipo"></div>
        <div class="tt-acoes"><button type="button" class="btn alt small" id="tt-ajuda">❓ Como jogar</button><button type="button" class="btn alt small" id="tt-stats">📊 Estatísticas</button></div>
      </div>
      <div class="tt-modos" role="group" aria-label="Modo" id="tt-modos"></div>
      <div class="tt-msg" id="tt-msg" aria-live="polite"></div>
      <div class="tt-quadros" id="tt-quadros"></div>
      <div class="tt-teclado" id="tt-teclado" aria-label="Teclado"></div>
      <div class="tt-fim" id="tt-fim" aria-live="polite"></div>
    </div>`;

  /* o título fica junto: TermoTeco */
  const h1 = el.querySelector('h1');
  if (h1) h1.innerHTML = 'Termo<span>Teco</span>';

  function barra() {
    const n = hoje();
    $('#tt-tipo').innerHTML = [['dia', `📅 Palavra do dia <small>#${n}</small>`], ['treino', '🔁 Treino <small>ilimitado</small>']]
      .map(([v, t]) => `<button type="button" class="tt-tab" data-tipo="${v}" aria-pressed="${prefs.tipo === v}">${t}</button>`).join('');
    $('#tt-modos').innerHTML = Object.entries(MODOS).map(([v, m]) => {
      const feito = A.store.get('termo:dia:' + v, null), ok = feito && feito.dia === n && feito.fim;
      return `<button type="button" class="tt-modo m-${v}" data-modo="${v}" aria-pressed="${prefs.modo === v}"><b>${m.nome}${prefs.tipo === 'dia' && ok ? ' ✓' : ''}</b><small>${m.desc}</small><span class="tt-mini">${'<i></i>'.repeat(m.n)}</span></button>`;
    }).join('');
  }

  function quadros() {
    const m = MODOS[jogo.modo], box = $('#tt-quadros');
    box.className = 'tt-quadros q' + m.n;
    box.innerHTML = jogo.alvos.map((_, k) => {
      const r = resolvido(k);
      let html = '';
      for (let l = 0; l < m.t; l++) {
        let cls = 'tt-linha', cel = '';
        if (l < jogo.linhas.length && (r === -1 || l <= r)) {
          const g = jogo.linhas[l], av = avaliar(g, alvo(k)), certo = g === alvo(k);
          const letras = certo ? [...LISTA[jogo.alvos[k]][0].toUpperCase()] : [...g];
          cel = av.map((s, i) => `<span class="tt-c s-${s}" style="--i:${i}">${esc(letras[i])}</span>`).join('');
          if (l === jogo.linhas.length - 1 && jogo.animar) cls += ' vira';
          if (certo) cls += ' acerto';
        } else if (l === jogo.linhas.length && !jogo.fim && r === -1) {
          cls += ' agora';
          cel = jogo.atual.map((c, i) => `<span class="tt-c e${c ? ' cheia' : ''}${i === jogo.cursor ? ' cur' : ''}" data-pos="${i}">${esc(c)}</span>`).join('');
        } else cel = '<span class="tt-c v"></span>'.repeat(5);
        html += `<div class="${cls}">${cel}</div>`;
      }
      const est = r > -1 ? `<span class="tt-ok">✓ ${r + 1}/${m.t}</span>` : jogo.fim ? '<span class="tt-x">✗</span>' : '';
      return `<div class="tt-quadro${r > -1 ? ' feito' : ''}" aria-label="Palavra ${k + 1}"><div class="tt-qtopo"><span>${m.n > 1 ? 'Palavra ' + (k + 1) : ''}</span>${est}</div>${html}</div>`;
    }).join('');
    jogo.animar = false;
  }

  const LINHAS = ['QWERTYUIOP', 'ASDFGHJKL⌫', 'ZXCVBNM↵'];
  const COR = { c: 'var(--tt-c)', p: 'var(--tt-p)', a: 'var(--tt-a)' };
  function teclado() {
    const m = MODOS[jogo.modo];
    /* para cada quadro ainda aberto, o melhor resultado de cada letra */
    const est = jogo.alvos.map((_, k) => {
      const r = resolvido(k), mapa = {};
      jogo.linhas.forEach((g, l) => {
        if (r > -1 && l > r) return;
        avaliar(g, alvo(k)).forEach((s, i) => {
          const at = mapa[g[i]];
          if (s === 'c' || (s === 'p' && at !== 'c') || (s === 'a' && !at)) mapa[g[i]] = s;
        });
      });
      return r > -1 ? null : mapa;
    });
    $('#tt-teclado').innerHTML = LINHAS.map(l => `<div class="tt-tl">${[...l].map(t => {
      if (t === '⌫') return '<button type="button" class="tt-k esp" data-k="Backspace" aria-label="Apagar">⌫</button>';
      if (t === '↵') return '<button type="button" class="tt-k esp enter" data-k="Enter">ENTER</button>';
      const cores = est.map(mp => (mp && mp[t] ? COR[mp[t]] : 'transparent'));
      let bg = '';
      if (m.n === 1) bg = cores[0] !== 'transparent' ? `background:${cores[0]}` : '';
      else if (m.n === 2) bg = `background:linear-gradient(90deg,${cores[0]} 50%,${cores[1]} 50%),var(--tt-k)`;
      else bg = `background:linear-gradient(90deg,${cores[0]} 50%,${cores[1]} 50%) top/100% 50% no-repeat,linear-gradient(90deg,${cores[2]} 50%,${cores[3]} 50%) bottom/100% 50% no-repeat,var(--tt-k)`;
      const todas = est.filter(Boolean), cinza = todas.length && todas.every(mp => mp[t] === 'a');
      return `<button type="button" class="tt-k${cinza ? ' morta' : ''}${m.n === 1 && cores[0] !== 'transparent' ? ' pintada' : ''}" data-k="${t}" style="${bg}">${t}</button>`;
    }).join('')}</div>`).join('');
  }

  function aviso(txt, ruim) {
    const m = $('#tt-msg');
    m.textContent = txt; m.className = 'tt-msg show' + (ruim ? ' ruim' : '');
    clearTimeout(aviso.t); aviso.t = setTimeout(() => { m.className = 'tt-msg'; m.textContent = ''; }, 2200);
  }
  function tremer() {
    if (calmo) return;
    el.querySelectorAll('.tt-linha.agora').forEach(r => { r.classList.remove('treme'); void r.offsetWidth; r.classList.add('treme'); });
  }

  /* ---------- Fim de partida: resultado, aprender, compartilhar ---------- */
  function contagem() {
    clearInterval(cronometro);
    const alvoEl = $('#tt-cont');
    if (!alvoEl) return;
    const tick = () => {
      const d = new Date(), am = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1), s = Math.max(0, Math.floor((am - d) / 1000));
      alvoEl.textContent = [s / 3600, s / 60 % 60, s % 60].map(v => String(Math.floor(v)).padStart(2, '0')).join(':');
      if (!s) { clearInterval(cronometro); render(); }
    };
    tick(); cronometro = setInterval(tick, 1000);
  }
  function fim() {
    const box = $('#tt-fim');
    if (!jogo.fim) { box.innerHTML = ''; clearInterval(cronometro); return; }
    const m = MODOS[jogo.modo], r = jogo.alvos.map((_, k) => resolvido(k)), venceu = r.every(x => x > -1);
    const tent = Math.max(...r) + 1, titulo = venceu ? ['Genial!', 'Incrível!', 'Mandou bem!', 'Muito bom!', 'Boa!', 'Ufa, por pouco!'][Math.round((tent - 1) / (m.t - 1) * 5)] : 'Não foi dessa vez';
    box.innerHTML = `
      <div class="tt-res ${venceu ? 'ganhou' : 'perdeu'}">
        <div class="tt-rtopo"><h2>${titulo}</h2><p>${venceu ? `Você acertou ${m.n > 1 ? 'todas as ' + m.n + ' palavras' : 'a palavra'} em <b>${Math.max(...r) + 1}/${m.t}</b> tentativas.` : `Você acertou <b>${r.filter(x => x > -1).length} de ${m.n}</b>. Veja as respostas e aprenda com elas!`}</p></div>
        <h3 class="tt-ap">📘 Aprenda ${m.n > 1 ? 'as palavras' : 'a palavra'}</h3>
        <div class="tt-cards">${jogo.alvos.map((i, k) => {
          const p = LISTA[i];
          return `<article class="tt-card${r[k] > -1 ? ' ok' : ''}"><div class="tt-pal">${[...p[0].toUpperCase()].map(c => `<span>${esc(c)}</span>`).join('')}</div>
            ${cfg.idioma === 'en' ? `<p class="tt-trad">🇧🇷 ${esc(p[2] || '')}</p>` : ''}<p>${esc(p[1])}</p>
            ${cfg.falar ? `<button type="button" class="btn small cool" data-falar="${esc(p[0])}">🔊 Ouvir a pronúncia</button>` : ''}</article>`;
        }).join('')}</div>
        <div class="tt-racoes">
          <button type="button" class="btn" id="tt-share">📤 Compartilhar resultado</button>
          ${jogo.tipo === 'dia' ? '<button type="button" class="btn alt" id="tt-treinar">🔁 Treinar mais</button>' : '<button type="button" class="btn alt" id="tt-denovo">🔁 Jogar de novo</button>'}
          <button type="button" class="btn alt" id="tt-ver-stats">📊 Estatísticas</button>
        </div>
        ${jogo.tipo === 'dia' ? '<p class="tt-prox">Nova palavra do dia em <b id="tt-cont">--:--:--</b></p>' : ''}
      </div>`;
    contagem();
  }

  function compartilhar() {
    const m = MODOS[jogo.modo], r = jogo.alvos.map((_, k) => resolvido(k));
    const emo = { c: '🟩', p: '🟨', a: '⬛' };
    let txt = `TermoTeco · ${cfg.nome} ${jogo.tipo === 'dia' ? '#' + jogo.dia : '(treino)'} · ${m.nome}\n`;
    txt += r.map(x => (x > -1 ? x + 1 : 'X') + '/' + m.t).join(' · ') + '\n\n';
    if (m.n === 1) txt += jogo.linhas.map(g => avaliar(g, alvo(0)).map(s => emo[s]).join('')).join('\n');
    else txt += jogo.alvos.map((_, k) => 'Palavra ' + (k + 1) + ': ' + (r[k] > -1 ? '✅ ' + (r[k] + 1) + ' tentativas' : '❌ não saiu')).join('\n');
    txt += '\n\nJogue em ' + location.href.split('#')[0] + '#/termo';
    if (navigator.share && matchMedia('(pointer:coarse)').matches) { navigator.share({ text: txt }).catch(() => {}); return; }
    const ok = () => A.toast('📋 Resultado copiado! Cole no WhatsApp ou onde quiser.');
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(ok, () => A.modal(`<h2>Seu resultado</h2><pre class="tt-pre">${esc(txt)}</pre>`));
    else A.modal(`<h2>Seu resultado</h2><pre class="tt-pre">${esc(txt)}</pre>`);
  }

  function registrar(venceu, tentativas) {
    const s = stats[jogo.modo] || (stats[jogo.modo] = { j: 0, v: 0, seq: 0, max: 0, dist: {} });
    s.j++;
    if (venceu) { s.v++; s.seq++; s.max = Math.max(s.max, s.seq); s.dist[tentativas] = (s.dist[tentativas] || 0) + 1; }
    else s.seq = 0;
    A.store.set('termo:stats', stats);
  }
  function verStats() {
    A.modal(`<h2>📊 Estatísticas do TermoTeco</h2><p class="muted">Contam as partidas do dia e de treino neste navegador.</p>
      ${Object.entries(MODOS).map(([v, m]) => {
        const s = stats[v] || { j: 0, v: 0, seq: 0, max: 0, dist: {} }, maior = Math.max(1, ...Object.values(s.dist));
        return `<section class="tt-st"><h3>${m.nome} <small>${m.desc}</small></h3>
          <div class="tt-nums"><div><b>${s.j}</b><span>jogos</span></div><div><b>${s.j ? Math.round(s.v / s.j * 100) : 0}%</b><span>vitórias</span></div><div><b>${s.seq}</b><span>sequência</span></div><div><b>${s.max}</b><span>melhor sequência</span></div></div>
          <div class="tt-dist">${Array.from({ length: m.t }, (_, i) => { const q = s.dist[i + 1] || 0; return `<div><span>${i + 1}</span><i style="width:${Math.max(6, q / maior * 100)}%">${q}</i></div>`; }).join('')}</div></section>`;
      }).join('')}`);
  }
  function ajuda() {
    const ex = (w, s) => `<div class="tt-linha ex">${[...w].map((c, i) => `<span class="tt-c s-${s[i] || 'a'}">${c}</span>`).join('')}</div>`;
    const [a, b, c] = cfg.idioma === 'en' ? ['CLOUD', 'HEART', 'MUSIC'] : ['PLACA', 'FONTE', 'MOUSE'];
    A.modal(`<h2>❓ Como jogar o TermoTeco</h2>
      <p>Descubra a palavra de 5 letras. Digite pelo teclado do computador ou pelo da tela e aperte <b>Enter</b>. Clique numa casinha para escolher onde a próxima letra vai.</p>
      <div class="tt-ajuda">${ex(a, 'caaaa')}<p>O <b>${a[0]}</b> está na palavra e no lugar certo (<b>verde</b>).</p>
      ${ex(b, 'apaaa')}<p>O <b>${b[1]}</b> está na palavra, mas em outro lugar (<b>amarelo</b>).</p>
      ${ex(c, 'aaaaa')}<p>Nenhuma dessas letras está na palavra (<b>cinza</b>).</p></div>
      <p>${cfg.idioma === 'en' ? 'As palavras são em inglês e não têm acento.' : 'Os acentos aparecem sozinhos no final: digite sem acento.'} Letras podem se repetir.</p>
      <h3>Modos</h3><ul><li><b>Médio</b>: 1 palavra, 6 tentativas.</li><li><b>Difícil</b>: 2 palavras ao mesmo tempo, 7 tentativas. Cada palavra que você digita vale para os dois quadros.</li><li><b>Quarteto</b>: 4 palavras, 9 tentativas. No teclado, cada canto da tecla mostra a cor de um quadro.</li></ul>
      <h3>Palavra do dia × Treino</h3><p>A <b>Palavra do dia</b> é a mesma para todo mundo e muda à meia-noite: uma partida por modo, vale altitude e dá para compartilhar o resultado. O <b>Treino</b> é ilimitado, com palavras sorteadas.</p>`);
  }

  /* ---------- Jogar ---------- */
  function enviar() {
    if (jogo.fim || ocupado) return;
    if (jogo.atual.some(c => !c)) { aviso('Faltam letras: a palavra tem 5.', true); tremer(); return; }
    const g = jogo.atual.join('');
    jogo.linhas.push(g); jogo.atual = Array(5).fill(''); jogo.cursor = 0; jogo.animar = !calmo;
    const m = MODOS[jogo.modo], r = jogo.alvos.map((_, k) => resolvido(k));
    const venceu = r.every(x => x > -1), acabou = venceu || jogo.linhas.length >= m.t;
    if (acabou) jogo.fim = true;
    salvar();
    ocupado = true;
    quadros();
    const espera = calmo ? 0 : 5 * 110 + 350;
    setTimeout(() => {
      ocupado = false;
      teclado();
      if (r.some((x, k) => x === jogo.linhas.length - 1 && jogo.alvos[k] != null)) aviso(venceu ? '🎉 Acertou!' : '✓ Uma palavra resolvida!');
      if (acabou) {
        registrar(venceu, Math.max(...r) + 1);
        if (venceu) {
          A.confetti();
          const metros = jogo.tipo === 'dia' ? m.metros : 5;
          if (A.gain(metros, jogo.tipo === 'dia' ? `termo:${jogo.modo}:${jogo.dia}` : null)) A.toast(`⛰️ +${metros} m de altitude no TermoTeco!`);
        } else aviso('As respostas estão logo abaixo.', true);
        barra(); fim();
        const f = $('#tt-fim'); if (f && f.scrollIntoView) setTimeout(() => f.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth', block: 'start' }), 250);
      } else quadros();
    }, espera);
  }
  function tecla(k) {
    if (!jogo || jogo.fim || ocupado) return;
    if (k === 'Enter') return enviar();
    if (k === 'Backspace') {
      if (jogo.atual[jogo.cursor]) jogo.atual[jogo.cursor] = '';
      else if (jogo.cursor > 0) { jogo.cursor--; jogo.atual[jogo.cursor] = ''; }
    } else if (k === 'ArrowLeft') jogo.cursor = Math.max(0, jogo.cursor - 1);
    else if (k === 'ArrowRight') jogo.cursor = Math.min(4, jogo.cursor + 1);
    else if (/^[A-Z]$/.test(k)) {
      jogo.atual[jogo.cursor] = k;
      const vazia = jogo.atual.findIndex((c, i) => i > jogo.cursor && !c);
      jogo.cursor = vazia > -1 ? vazia : Math.min(4, jogo.cursor + 1);
    } else return;
    quadros();
  }

  function render() {
    novoJogo(); barra(); quadros(); teclado(); fim();
  }

  /* ---------- Eventos ---------- */
  el.addEventListener('click', e => {
    const t = e.target.closest('button,[data-pos]');
    if (!t) return;
    if (t.dataset.tipo) { prefs.tipo = t.dataset.tipo; A.store.set('termo:prefs', prefs); render(); }
    else if (t.dataset.modo) { prefs.modo = t.dataset.modo; A.store.set('termo:prefs', prefs); render(); }
    else if (t.dataset.k) tecla(t.dataset.k);
    else if (t.dataset.pos != null) { jogo.cursor = +t.dataset.pos; quadros(); }
    else if (t.dataset.falar && cfg.falar) cfg.falar(t.dataset.falar);
    else if (t.id === 'tt-ajuda') ajuda();
    else if (t.id === 'tt-stats' || t.id === 'tt-ver-stats') verStats();
    else if (t.id === 'tt-share') compartilhar();
    else if (t.id === 'tt-treinar') { prefs.tipo = 'treino'; A.store.set('termo:prefs', prefs); render(); el.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth' }); }
    else if (t.id === 'tt-denovo') { render(); el.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth' }); }
    if (t.matches('.tt-k')) t.blur();
  });
  const teclas = e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const modal = document.querySelector('#modal');
    if (modal && modal.open) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement && document.activeElement.tagName)) return;
    let k = e.key;
    if (k.length === 1) k = norm(k);
    if (k === 'Enter' && document.activeElement && document.activeElement.matches('button:not(.tt-k)')) return;
    if (/^[A-Z]$/.test(k) || ['Enter', 'Backspace', 'ArrowLeft', 'ArrowRight'].includes(k)) {
      if (!jogo || jogo.fim) return;
      e.preventDefault(); tecla(k);
    }
  };
  document.addEventListener('keydown', teclas);
  A.cleanup(() => { document.removeEventListener('keydown', teclas); clearInterval(cronometro); });

  if (!A.store.get('termo:viu-ajuda', false)) { A.store.set('termo:viu-ajuda', true); setTimeout(ajuda, 400); }
  render();
};
