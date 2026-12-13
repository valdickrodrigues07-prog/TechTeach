/* Compatibilidade: navegadores antigos (Safari antes do 15.4) não têm <dialog>. Este trecho imita o básico. */
(() => {
  if (typeof document.createElement('dialog').showModal === 'function') return;
  document.querySelectorAll('dialog').forEach(el => {
    const fechar = () => {
      if (!el.hasAttribute('open')) return;
      el.removeAttribute('open'); el.style.display = 'none';
      el.dispatchEvent(new Event('close'));
    };
    Object.defineProperty(el, 'open', { get: () => el.hasAttribute('open'), configurable: true });
    el.showModal = el.show = () => {
      el.setAttribute('open', '');
      Object.assign(el.style, { display: 'block', position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', zIndex: 1000, maxHeight: '90vh', overflow: 'auto' });
    };
    el.close = fechar;
    el.style.display = 'none';
    document.addEventListener('keydown', e => { if (e.key === 'Escape') fechar(); });
  });
})();
/* Núcleo do FarHeavens: rotas, utilidades, altitude, voz, caderno de revisão e avisos. */
const FH = (() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const routes = {};
  let timers = [], cleanups = [], noticeTimer;

  /* ---------- Armazenamento local (tolera modo privado) ---------- */
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem('farheavens:' + key); return v === null ? fallback : JSON.parse(v); }
      catch { return fallback; }
    },
    set(key, value) { try { localStorage.setItem('farheavens:' + key, JSON.stringify(value)); } catch { /* sem armazenamento */ } }
  };

  /* ---------- Altitude: cada nível pinta o céu de um jeito ---------- */
  const RANKS = [
    [0, 'Ground', 'Chão'], [200, 'Breeze', 'Brisa'], [600, 'Clouds', 'Nuvens'],
    [1200, 'Rainbow', 'Arco-íris'], [2200, 'Stars', 'Estrelas'], [3500, 'Heaven', 'Paraíso']
  ];
  const state = { metres: store.get('metres', 0), done: store.get('done', {}) };
  const rankIndex = m => RANKS.reduce((acc, [min], i) => (m >= min ? i : acc), 0);

  function paintAltimeter() {
    const i = rankIndex(state.metres);
    const [min, name] = RANKS[i];
    const next = RANKS[i + 1];
    $('#alt-rank').textContent = name;
    $('#alt-value').textContent = state.metres;
    $('#alt-bar').style.width = next ? `${((state.metres - min) / (next[0] - min)) * 100}%` : '100%';
    document.body.dataset.rank = i;
  }

  /** Soma metros. Com `key`, a recompensa vale uma única vez. */
  function gain(metres, key) {
    if (key) {
      if (state.done[key]) return false;
      state.done[key] = 1;
      store.set('done', state.done);
    }
    const before = rankIndex(state.metres);
    state.metres += metres;
    store.set('metres', state.metres);
    paintAltimeter();
    const box = $('#altimeter');
    box.classList.remove('bump'); void box.offsetWidth; box.classList.add('bump');
    const now = rankIndex(state.metres);
    if (now > before) {
      toast(`☁️ Nova altitude: ${RANKS[now][1]} (${RANKS[now][2]})! Olhe como o céu mudou.`);
      confetti();
    } else toast(`+${metres} m de altitude ✦`);
    return true;
  }
  const count = prefix => Object.keys(state.done).filter(k => k.startsWith(prefix)).length;

  /* ---------- Dias seguidos ---------- */
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  function markToday() {
    const days = store.get('days', []);
    const today = dayKey();
    if (!days.includes(today)) { days.push(today); store.set('days', days.slice(-60)); }
  }
  function streak() {
    const days = new Set(store.get('days', []));
    let n = 0;
    const d = new Date();
    while (days.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function lastWeek() {
    const days = new Set(store.get('days', []));
    return Array.from({ length: 7 }, (_, k) => {
      const d = new Date(); d.setDate(d.getDate() - (6 - k));
      return { letter: 'DSTQQSS'[d.getDay()], on: days.has(dayKey(d)) };
    });
  }

  /* ---------- Caderno: o que você errou volta para revisão ---------- */
  const notebook = () => store.get('caderno', {});
  function miss(item) {
    if (!item || !item.en) return;
    const book = notebook();
    const old = book[item.en];
    book[item.en] = { en: item.en, pt: item.pt, e: item.e || '📝', n: (old ? old.n : 0) + 1, ok: 0 };
    store.set('caderno', book);
  }
  function saveNotebook(book) { store.set('caderno', book); }

  /* ---------- Voz (inglês por padrão) ---------- */
  const canSpeak = 'speechSynthesis' in window;
  let voice = null;
  function pickVoice() {
    if (!canSpeak) return;
    const all = speechSynthesis.getVoices();
    const us = all.filter(v => /^en[-_]US/i.test(v.lang));
    voice = us.find(v => /natural|neural|google|aria|jenny|samantha/i.test(v.name)) || us[0] || all.find(v => /^en/i.test(v.lang)) || null;
  }
  const android = /android/i.test(navigator.userAgent);
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let falaAtual = null, avisouSemVoz = false;

  function semVoz() {
    if (avisouSemVoz) return;
    avisouSemVoz = true;
    toast(`🔇 Este navegador não tocou a voz. Abra o site no ${ios ? 'Safari e confira o volume e o modo silencioso' : 'Chrome e confira o volume de mídia'}.`);
  }

  function say(text, rate = .95, lang = 'en-US') {
    if (!canSpeak) { semVoz(); return null; }
    // no celular, cancelar sem nada tocando pode engolir a próxima fala
    if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    // no Android, forçar uma voz específica pode deixar mudo: o idioma já basta
    if (voice && !android && lang === 'en-US') u.voice = voice;
    u.rate = rate;
    u.onerror = e => { if (!['canceled', 'interrupted', 'not-allowed'].includes(e.error)) semVoz(); };
    falaAtual = u; // guarda a referência: alguns navegadores descartam a fala no meio
    speechSynthesis.speak(u);
    speechSynthesis.resume(); // destrava o motor de voz quando ele fica pausado
    return u;
  }

  /** O iPhone só deixa falar sozinho (sem toque) depois de uma primeira fala dentro de um toque. */
  function liberarVoz() {
    if (!canSpeak || !ios) return;
    addEventListener('click', () => {
      const u = new SpeechSynthesisUtterance(' ');
      u.volume = 0;
      speechSynthesis.speak(u);
    }, { once: true, capture: true });
  }

  /* ---------- Avisos e confete ---------- */
  function toast(message) {
    const el = $('#notice');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => el.classList.remove('show'), 3200);
  }

  function confetti(n = 70) {
    if (reduceMotion) return;
    const colors = ['#ff8cc6', '#8fd3ff', '#c4a6ff', '#ffd98a', '#fff4fb', '#9ff0d0'];
    const layer = document.createElement('div');
    layer.className = 'confetti';
    layer.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i');
      p.style.cssText = `left:${Math.random() * 100}%;background:${colors[i % colors.length]};animation-delay:${Math.random() * .5}s;animation-duration:${1.6 + Math.random() * 1.4}s;--drift:${(Math.random() - .5) * 220}px`;
      if (i % 3 === 0) p.className = 'star';
      layer.append(p);
    }
    // dentro de um <dialog> aberto o confete precisa ficar na mesma camada
    ($('#modal').open ? $('#modal') : document.body).append(layer);
    setTimeout(() => layer.remove(), 3600);
  }

  let onModalClose = null;
  /** Abre a janela; `onClose` roda uma vez quando ela fechar. */
  function modal(html, onClose) {
    const d = $('#modal');
    $('#modal-body').innerHTML = html;
    onModalClose = onClose || null;
    if (!d.open) d.showModal();
    d.scrollTop = 0;
    return $('#modal-body');
  }
  const closeModal = () => { if ($('#modal').open) $('#modal').close(); };

  /* ---------- Tempo e eventos que morrem ao trocar de página ---------- */
  const after = (ms, fn) => { const id = setTimeout(fn, ms); timers.push(() => clearTimeout(id)); return id; };
  const every = (ms, fn) => { const id = setInterval(fn, ms); timers.push(() => clearInterval(id)); return id; };
  const cleanup = fn => { cleanups.push(fn); };

  const shuffle = list => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /** Compara respostas sem ligar para maiúsculas, pontuação ou apóstrofos. */
  const norm = s => String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/'/g, '').replace(/[^a-z0-9\s-]/g, ' ').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
  function distance(a, b) {
    const row = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      let prev = row[0]; row[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const tmp = row[j];
        row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
        prev = tmp;
      }
    }
    return row[b.length];
  }
  const head = (eyebrow, title, accent, text) => `
    <header class="page-head">
      <div class="eyebrow"><span class="pulse"></span>${eyebrow}</div>
      <h1>${title} <span>${accent}</span></h1>
      <p>${text}</p>
    </header>`;

  /** Liga um grupo de botões [data-tab]; chama fn(valor) no clique. */
  function tabs(root, fn) {
    root.addEventListener('click', e => {
      const btn = e.target.closest('[data-tab]');
      if (!btn) return;
      $$('[data-tab]', root).forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      fn(btn.dataset.tab);
    });
  }

  /** Inclinação com brilho nos cartões (só com mouse). */
  function tilt(root) {
    if (!finePointer || reduceMotion) return;
    $$('.tile', root).forEach(t => {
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

  /* ---------- Rotas por hash ---------- */
  const route = (id, title, render) => { routes[id] = { title, render }; };
  function navigate() {
    timers.forEach(stop => stop()); cleanups.forEach(stop => stop());
    timers = []; cleanups = [];
    if (canSpeak) speechSynthesis.cancel();
    onModalClose = null;
    closeModal();
    const [id = '', param] = location.hash.replace(/^#\/?/, '').split('/');
    const page = routes[id] || routes[''];
    const app = $('#app');
    const fresh = app.cloneNode(false); // descarta ouvintes presos no <main> anterior
    app.replaceWith(fresh);
    fresh.className = 'view';
    page.render(fresh, param ? decodeURIComponent(param) : undefined);
    document.title = `${page.title} — FarHeavens · TECH TEACH`;
    $$('.trail-nav a').forEach(a => {
      const active = a.dataset.route === (routes[id] ? id : '');
      if (active) {
        a.setAttribute('aria-current', 'page');
        const nav = a.parentElement;
        nav.scrollLeft = a.offsetLeft - nav.clientWidth / 2 + a.clientWidth / 2;
      } else a.removeAttribute('aria-current');
    });
    scrollTo({ top: 0, behavior: 'instant' });
  }

  /* ---------- Cenário: bancos de nuvens, brilhos e paralaxe ---------- */
  function cloudPath(w, h, base, step, seed) {
    let d = `M0 ${h}V${base}`;
    for (let x = 0; x < w; x += step) {
      const r = step * (.55 + (((x + seed) * 37) % 23) / 46);
      d += `a${(step / 2).toFixed(1)} ${r.toFixed(1)} 0 0 1 ${step} 0`;
    }
    return `<path d="${d}V${h}z"/>`;
  }
  function scenery() {
    $('#cb-back').innerHTML = cloudPath(1440, 320, 170, 120, 7);
    $('#cb-mid').innerHTML = cloudPath(1440, 320, 220, 90, 3);
    $('#cb-front').innerHTML = cloudPath(1440, 160, 90, 70, 11);
    if (reduceMotion) return;
    $('#sparkles').innerHTML = Array.from({ length: 18 }, () =>
      `<i style="left:${Math.random() * 100}%;top:${20 + Math.random() * 75}%;animation-delay:-${Math.random() * 10}s;animation-duration:${7 + Math.random() * 8}s"></i>`).join('');
    if (!finePointer) return;
    const scene = $('.scene');
    let frame = null, x = 0, y = 0;
    addEventListener('pointermove', e => {
      x = e.clientX; y = e.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        scene.style.setProperty('--mx', ((x / innerWidth) * 2 - 1).toFixed(2));
        scene.style.setProperty('--my', ((y / innerHeight) * 2 - 1).toFixed(2));
        frame = null;
      });
    }, { passive: true });
  }

  function start() {
    scenery();
    paintAltimeter();
    markToday();
    if (canSpeak) { pickVoice(); speechSynthesis.addEventListener?.('voiceschanged', pickVoice); }
    liberarVoz();
    $('#altimeter').addEventListener('click', () => {
      if (location.hash && location.hash !== '#/') location.hash = '#/';
      setTimeout(() => $('#subida')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' }), 60);
    });
    $('#modal-close').addEventListener('click', closeModal);
    $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
    $('#modal').addEventListener('close', () => {
      if (canSpeak) speechSynthesis.cancel();
      const fn = onModalClose; onModalClose = null;
      if (fn) fn();
    });
    $('#reset-progress').addEventListener('click', () => {
      if (!confirm('Apagar sua altitude, recordes e caderno de revisão neste navegador?')) return;
      try { Object.keys(localStorage).filter(k => k.startsWith('farheavens:')).forEach(k => localStorage.removeItem(k)); } catch { /* sem armazenamento */ }
      state.metres = 0; state.done = {};
      markToday();
      paintAltimeter();
      navigate();
      toast('Subida reiniciada. Bora voar de novo!');
    });
    $('.skip').addEventListener('click', e => { e.preventDefault(); $('#app').focus(); });
    addEventListener('hashchange', navigate);
    navigate();
  }

  return { $, $$, store, state, RANKS, rankIndex, gain, count, streak, lastWeek, dayKey,
    notebook, miss, saveNotebook, canSpeak, say, toast, confetti, modal, closeModal, after, every, cleanup,
    shuffle, pick, esc, norm, distance, head, tabs, tilt, route, start, reduceMotion, finePointer };
})();
