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
/* Núcleo do MountHard: rotas, utilidades, progresso (metros de altitude) e avisos. */
const MH = (() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const routes = {};
  let timers = [], cleanups = [], noticeTimer;

  /* ---------- Armazenamento local (tolera modo privado) ---------- */
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem('mounthard:' + key); return v === null ? fallback : JSON.parse(v); }
      catch { return fallback; }
    },
    set(key, value) { try { localStorage.setItem('mounthard:' + key, JSON.stringify(value)); } catch { /* sem armazenamento */ } }
  };

  /* ---------- Escalada ---------- */
  const RANKS = [
    [0, 'Acampamento Base'], [200, 'Trilheiro'], [600, 'Escalador'],
    [1200, 'Alpinista'], [2200, 'Guia da Montanha'], [3500, 'Lenda do Cume']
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
    if (rankIndex(state.metres) > before) {
      toast(`🏔️ Nova altitude: você agora é ${RANKS[rankIndex(state.metres)][1]}!`);
      confetti();
    }
    return true;
  }
  const count = prefix => Object.keys(state.done).filter(k => k.startsWith(prefix)).length;

  /* ---------- Avisos, confete e janela ---------- */
  function toast(message) {
    const el = $('#notice');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => el.classList.remove('show'), 3200);
  }

  function confetti(n = 70) {
    if (reduceMotion) return;
    const colors = ['#9fd67a', '#f4a259', '#7cc8d8', '#f2d277', '#f1f5ec', '#e5907c'];
    const layer = document.createElement('div');
    layer.className = 'confetti';
    layer.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i');
      p.style.cssText = `left:${Math.random() * 100}%;background:${colors[i % colors.length]};animation-delay:${Math.random() * .5}s;animation-duration:${1.6 + Math.random() * 1.4}s;--drift:${(Math.random() - .5) * 220}px`;
      if (i % 3 === 0) p.className = 'leaf';
      layer.append(p);
    }
    // dentro de um <dialog> aberto o confete precisa ficar na mesma camada
    ($('#modal').open ? $('#modal') : document.body).append(layer);
    setTimeout(() => layer.remove(), 3600);
  }

  function modal(html) {
    const d = $('#modal');
    $('#modal-body').innerHTML = html;
    if (!d.open) d.showModal();
    d.scrollTop = 0;
    return $('#modal-body');
  }
  const closeModal = () => { if ($('#modal').open) $('#modal').close(); };

  /* ---------- Tempo e eventos que morrem ao trocar de página ---------- */
  const after = (ms, fn) => { const id = setTimeout(fn, ms); timers.push(() => clearTimeout(id)); return id; };
  const every = (ms, fn) => { const id = setInterval(fn, ms); timers.push(() => clearInterval(id)); return id; };
  function on(target, type, fn, opts) {
    target.addEventListener(type, fn, opts);
    cleanups.push(() => target.removeEventListener(type, fn, opts));
  }

  /** Registra uma limpeza para quando a página for trocada. */
  const cleanup = fn => { cleanups.push(fn); };

  const shuffle = list => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const pick = list => list[Math.floor(Math.random() * list.length)];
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

  /* ---------- Rotas por hash ---------- */
  const route = (id, title, render) => { routes[id] = { title, render }; };
  function navigate() {
    timers.forEach(stop => stop()); cleanups.forEach(stop => stop());
    timers = []; cleanups = [];
    closeModal();
    const [id = '', param] = location.hash.replace(/^#\/?/, '').split('/');
    const page = routes[id] || routes[''];
    const app = $('#app');
    const fresh = app.cloneNode(false); // descarta ouvintes presos no <main> anterior
    app.replaceWith(fresh);
    fresh.className = 'view';
    page.render(fresh, param);
    document.title = `${page.title} — MountHard · TECH TEACH`;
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

  /* ---------- Cenário: pinheiros, vaga-lumes e paralaxe ---------- */
  function scenery() {
    let pines = '';
    for (let x = -10; x < 1460; x += 26) {
      const h = 46 + ((x * 37) % 61 + 61) % 61;
      pines += `<path d="M${x} ${160 - h}l13 ${h * .4}h-6l13 ${h * .3}h-7l11 ${h * .3}h-48l11 -${h * .3}h-7l13 -${h * .3}h-6z"/>`;
    }
    $('#pines').innerHTML = pines + '<rect x="0" y="152" width="1440" height="10"/>';
    if (reduceMotion) return;
    $('#fireflies').innerHTML = Array.from({ length: 16 }, () =>
      `<i style="left:${Math.random() * 100}%;top:${25 + Math.random() * 70}%;animation-delay:-${Math.random() * 9}s;animation-duration:${7 + Math.random() * 8}s"></i>`).join('');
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
    $('#altimeter').addEventListener('click', () => {
      if (location.hash && location.hash !== '#/') location.hash = '#/';
      setTimeout(() => $('#escalada')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' }), 60);
    });
    $('#modal-close').addEventListener('click', closeModal);
    $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
    $('#reset-progress').addEventListener('click', () => {
      if (!confirm('Apagar seus metros, descobertas e recordes neste navegador?')) return;
      try { Object.keys(localStorage).filter(k => k.startsWith('mounthard:')).forEach(k => localStorage.removeItem(k)); } catch { /* sem armazenamento */ }
      state.metres = 0; state.done = {};
      paintAltimeter();
      navigate();
      toast('Escalada reiniciada. Bora subir de novo!');
    });
    $('.skip').addEventListener('click', e => { e.preventDefault(); $('#app').focus(); });
    addEventListener('hashchange', navigate);
    navigate();
  }

  return { $, $$, store, state, RANKS, rankIndex, gain, count, toast, confetti, modal, closeModal,
    after, every, on, cleanup, shuffle, pick, head, tabs, route, start, reduceMotion, finePointer };
})();
