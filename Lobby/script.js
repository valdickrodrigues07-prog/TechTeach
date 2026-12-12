// Conecte os endereços dos jogos publicados nestas opções.
const GAME_LINKS = {
  handware: "https://valdickrodrigues07-prog.github.io/TechTeach/Digita%C3%A7%C3%A3o/",
  teachtux: "https://valdickrodrigues07-prog.github.io/TechTeach/Programmer/",
  mounthard: "",
  farheavens: ""
};

const notice = document.getElementById('notice');
const cards = [...document.querySelectorAll('.game-card')];
const tiles = [...document.querySelectorAll('.tile')];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
let noticeTimer;
let selectedCard = null;

/* ---------- Aviso ---------- */
function showNotice(message) {
  notice.textContent = message;
  notice.classList.add('show');
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => notice.classList.remove('show'), 2800);
}

/* ---------- Contadores ---------- */
(function updateCounts() {
  const pad = n => String(n).padStart(2, '0');
  const ready = cards.filter(c => !c.querySelector('.launch[aria-disabled="true"]')).length;
  document.getElementById('game-count').textContent = pad(cards.length);
  document.getElementById('ready-count').textContent = pad(ready);
  document.getElementById('soon-count').textContent = pad(cards.length - ready);
})();

/* ---------- Ligação card ↔ cartucho da pilha ---------- */
function highlightTile(key) {
  tiles.forEach(tile => tile.classList.toggle('active', tile.dataset.tile === key));
}

function selectCard(card, { scroll = false } = {}) {
  cards.forEach(item => {
    const active = item === card;
    item.classList.toggle('selected', active);
    item.setAttribute('aria-pressed', String(active));
  });
  selectedCard = card;
  highlightTile(card.dataset.card);
  if (scroll) card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  const title = card.querySelector('h3')?.textContent || 'jogo';
  showNotice(`${title} selecionado. Use o botão para entrar.`);
}

function clearSelection() {
  if (!selectedCard) return;
  selectedCard.classList.remove('selected');
  selectedCard.setAttribute('aria-pressed', 'false');
  selectedCard = null;
  highlightTile(null);
  showNotice('Seleção removida.');
}

tiles.forEach(tile => {
  tile.addEventListener('click', () => {
    const card = cards.find(c => c.dataset.card === tile.dataset.tile);
    if (card) selectCard(card, { scroll: true });
  });
  tile.addEventListener('mouseenter', () => highlightTile(tile.dataset.tile));
  tile.addEventListener('mouseleave', () => highlightTile(selectedCard?.dataset.card ?? null));
});

/* ---------- Cards: seleção, inclinação 3D e brilho ---------- */
cards.forEach(card => {
  card.setAttribute('aria-pressed', 'false');

  card.addEventListener('click', event => {
    if (event.target.closest('a')) return;
    selectCard(card);
  });

  card.addEventListener('keydown', event => {
    if ((event.key === 'Enter' || event.key === ' ') && event.target === card) {
      event.preventDefault();
      selectCard(card);
    }
  });

  card.addEventListener('pointerenter', () => highlightTile(card.dataset.card));

  // No máximo um cálculo por quadro: lê a posição antes de escrever estilos,
  // evitando recálculo de layout forçado a cada evento do mouse.
  let frame = null;
  let lastEvent = null;
  card.addEventListener('pointermove', event => {
    lastEvent = event;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = null;
      const rect = card.getBoundingClientRect();
      const x = lastEvent.clientX - rect.left;
      const y = lastEvent.clientY - rect.top;
      card.style.setProperty('--pointer-x', `${x.toFixed(0)}px`);
      card.style.setProperty('--pointer-y', `${y.toFixed(0)}px`);
      if (reduceMotion || !finePointer) return;
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;
      card.style.setProperty('--ry', `${(px * 14).toFixed(2)}deg`);
      card.style.setProperty('--rx', `${(-py * 12).toFixed(2)}deg`);
      card.classList.add('tilting');
    });
  });

  card.addEventListener('pointerleave', () => {
    if (frame) { cancelAnimationFrame(frame); frame = null; }
    card.classList.remove('tilting');
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
    highlightTile(selectedCard?.dataset.card ?? null);
  });
});

/* ---------- Teclas acendendo no card Handware ---------- */
(function keyboardLights() {
  const handware = document.querySelector('.handware');
  const keys = [...document.querySelectorAll('.keyboard-row i')];
  if (!handware || !keys.length || reduceMotion) return;
  let timer;
  handware.addEventListener('pointerenter', () => {
    clearInterval(timer);
    timer = setInterval(() => {
      const key = keys[Math.floor(Math.random() * keys.length)];
      key.classList.add('hit');
      setTimeout(() => key.classList.remove('hit'), 160);
    }, 90);
  });
  handware.addEventListener('pointerleave', () => clearInterval(timer));
})();

/* ---------- Links dos jogos ---------- */
document.querySelectorAll('[data-game]').forEach(link => {
  link.addEventListener('click', event => {
    const destination = GAME_LINKS[link.dataset.game];
    if (!destination) {
      event.preventDefault();
      const name = link.textContent.trim().replace(/^Jogar\s*/, '').replace(/\s*→$/, '');
      showNotice(`${name} chega em breve. Fique de olho!`);
      return;
    }
    link.href = destination;
  });
});

/* ---------- Atalhos: 1 a 4 selecionam, Esc limpa ---------- */
document.addEventListener('keydown', event => {
  if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const index = Number(event.key) - 1;
  if (index >= 0 && index < cards.length) selectCard(cards[index], { scroll: true });
  if (event.key === 'Escape') clearSelection();
});

/* ---------- Paralaxe do cenário com o mouse ---------- */
// As variáveis vão só no cenário e na pilha (quem as usa), não no <html>:
// assim cada movimento não obriga o navegador a recalcular a página toda.
if (finePointer && !reduceMotion) {
  const parallaxTargets = [document.querySelector('.scene'), document.getElementById('stack')].filter(Boolean);
  let frame = null;
  let lastX = 0, lastY = 0;
  window.addEventListener('pointermove', event => {
    lastX = event.clientX;
    lastY = event.clientY;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      const mx = ((lastX / innerWidth) * 2 - 1).toFixed(2);
      const my = ((lastY / innerHeight) * 2 - 1).toFixed(2);
      parallaxTargets.forEach(el => {
        el.style.setProperty('--mx', mx);
        el.style.setProperty('--my', my);
      });
      frame = null;
    });
  }, { passive: true });
}

/* ---------- Palavra digitada no hero ---------- */
(function typer() {
  const el = document.getElementById('typer-word');
  const box = el?.closest('.typer');
  if (!el) return;
  const words = [
    ['digitação', 'var(--yellow)'],
    ['programação', 'var(--teal)'],
    ['hardware', 'var(--purple)'],
    ['inglês', 'var(--pink)']
  ];
  if (reduceMotion) { el.textContent = 'tecnologia'; return; }
  let w = 0, i = words[0][0].length, deleting = true;
  box.style.setProperty('--word', words[0][1]);

  function tick() {
    const [word] = words[w];
    if (deleting) {
      i--;
      el.textContent = word.slice(0, i);
      if (i === 0) {
        deleting = false;
        w = (w + 1) % words.length;
        box.style.setProperty('--word', words[w][1]);
      }
      setTimeout(tick, 45);
    } else {
      const next = words[w][0];
      i++;
      el.textContent = next.slice(0, i);
      if (i === next.length) { deleting = true; setTimeout(tick, 1700); return; }
      setTimeout(tick, 85);
    }
  }
  setTimeout(tick, 1700);
})();
