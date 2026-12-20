/* Teco World RPG: vida, ouro, loja, mochila, cutscenes e batalhas contra os chefes (estilo Undertale, com inglês). */
const TecoRPG = (() => {
  const { $, $$, esc } = FH;
  const TECO = '../Menu/Teco.svg';
  const EQUIP = ['arma', 'armadura', 'acessorio'];
  const ROTULO = { consumivel: 'comida', batalha: 'batalha', passivo: 'mágico', arma: 'arma', armadura: 'armadura', acessorio: 'acessório' };
  const AW = 300, AH = 180; // tamanho da arena da batalha

  /* ---------- Status do Teco ---------- */
  const tem = (r, id) => (r.inv[id] || 0) > 0;
  const lv = r => 1 + Object.keys(r.chefes).length;
  const bonus = (r, slot, k) => (r.equip[slot] && ITENS[r.equip[slot]] ? ITENS[r.equip[slot]][k] || 0 : 0);
  const hpMax = r => 20 + 6 * (lv(r) - 1) + bonus(r, 'armadura', 'hp');
  const atk = r => 3 + 2 * (lv(r) - 1) + bonus(r, 'arma', 'atk');
  const def = r => bonus(r, 'armadura', 'def');
  const ganharOuro = (r, n) => { const v = Math.max(0, Math.round(n * (tem(r, 'trevo') ? 1.3 : 1))); r.ouro += v; return v; };
  const curar = (r, n) => { const a = r.hp; r.hp = Math.min(hpMax(r), r.hp + n); return r.hp - a; };
  function garantir(st) {
    const r = st.rpg = Object.assign({ hp: 20, ouro: 0, inv: {}, equip: {}, chefes: {}, cenas: {} }, st.rpg || {});
    ['inv', 'equip', 'chefes', 'cenas'].forEach(k => { r[k] = r[k] || {}; });
    r.ouro = Math.max(0, Number(r.ouro) || 0);
    r.hp = Math.min(Math.max(1, Number(r.hp) || 1), hpMax(r));
    return r;
  }
  const trocarArmadura = (r, id) => { const antes = hpMax(r); r.equip.armadura = id; r.hp = Math.max(1, Math.min(hpMax(r), r.hp + Math.max(0, hpMax(r) - antes))); };

  /* ---------- Loja ---------- */
  function loja(o) { // { r, nivel, pt, save, onChange, onClose }
    const vend = LOJISTAS[Math.min(o.nivel, LOJISTAS.length - 1)];
    const itens = Object.entries(ITENS).filter(([, it]) => it.nivel <= o.nivel);
    const fala = ([en, pt]) => `<div class="bubble npc"><span class="who">${esc(vend.nome)}</span>${esc(en)}${o.pt ? `<span class="pt">${esc(pt)}</span>` : ''}</div>`;
    const pintar = linha => {
      const r = o.r;
      const body = FH.modal(`<div class="npc-head"><span class="npc-big">${vend.ico}</span><div><h2>${esc(vend.nome)}</h2><span class="label">Loja do céu · nível ${o.nivel + 1}</span></div><span class="wallet">🪙 ${r.ouro}</span></div>
        ${fala(linha)}
        <div class="shop">${itens.map(([id, it]) => {
          const eq = EQUIP.includes(it.tipo), qtd = r.inv[id] || 0, cheio = eq ? qtd > 0 : qtd >= (it.tipo === 'passivo' ? 3 : 9);
          return `<div class="shop-item${eq && qtd ? ' owned' : ''}"><span class="si-ico">${it.ico}</span>
            <div class="si-txt"><b>${esc(it.nome)}</b> <span class="tag">${ROTULO[it.tipo]}</span>${!eq && qtd ? ` <span class="tag good">tem ${qtd}</span>` : ''}<small>${esc(it.desc)}</small></div>
            <button class="btn small" type="button" data-c="${id}" ${cheio || r.ouro < it.preco ? 'disabled' : ''}>${eq && qtd ? '✓ Seu' : `🪙 ${it.preco}`}</button></div>`;
        }).join('')}</div>
        <div class="row" style="margin-top:14px"><button class="btn alt" type="button" id="sair-loja">Sair da loja</button></div>`, o.onClose);
      $$('[data-c]', body).forEach(b => b.addEventListener('click', () => comprar(b.dataset.c)));
      $('#sair-loja', body).addEventListener('click', FH.closeModal);
    };
    const comprar = id => {
      const r = o.r, it = ITENS[id];
      if (r.ouro < it.preco) return;
      r.ouro -= it.preco;
      r.inv[id] = (r.inv[id] || 0) + 1;
      if (it.tipo === 'arma' && (!r.equip.arma || ITENS[r.equip.arma].atk < it.atk)) r.equip.arma = id;
      if (it.tipo === 'armadura' && (!r.equip.armadura || ITENS[r.equip.armadura].hp < it.hp)) trocarArmadura(r, id);
      o.save(); if (o.onChange) o.onChange();
      const linha = FH.pick([['Here you go! Anything else?', 'Aqui está! Mais alguma coisa?'], ['Great choice!', 'Ótima escolha!'], ['Thank you for shopping!', 'Obrigado pela compra!']]);
      FH.say(linha[0]);
      pintar(linha);
    };
    const oi = ['Welcome! What would you like to buy?', 'Bem-vindo! O que você gostaria de comprar?'];
    FH.say(oi[0]);
    pintar(oi);
  }

  /* ---------- Mochila ---------- */
  function mochila(o) { // { r, save, onChange, onClose }
    const pintar = msg => {
      const r = o.r;
      const lista = Object.entries(r.inv).filter(([id, q]) => q > 0 && ITENS[id]);
      const eq = slot => (r.equip[slot] ? `${ITENS[r.equip[slot]].ico} ${esc(ITENS[r.equip[slot]].nome)}` : '—');
      const body = FH.modal(`<div class="npc-head"><img src="${TECO}" alt="" class="npc-img"><div><h2>Mochila do Teco</h2><span class="label">LV ${lv(r)} · ${Object.keys(r.chefes).length} chefe(s) vencido(s)</span></div><span class="wallet">🪙 ${r.ouro}</span></div>
        <div class="stats-grid"><div><span>Vida</span><b>❤ ${r.hp}/${hpMax(r)}</b></div><div><span>Ataque</span><b>⚔ ${atk(r)}</b></div><div><span>Defesa</span><b>🛡 ${def(r)}</b></div><div><span>Arma</span><b>${eq('arma')}</b></div><div><span>Armadura</span><b>${eq('armadura')}</b></div></div>
        ${msg ? `<p class="tip good">${msg}</p>` : ''}
        <div class="shop">${lista.length ? lista.map(([id, q]) => {
          const it = ITENS[id];
          let acao = '<span class="tag good">protegendo</span>';
          if (it.tipo === 'consumivel') acao = `<button class="btn small" type="button" data-u="${id}" ${r.hp >= hpMax(r) ? 'disabled title="A vida já está cheia"' : ''}>Usar</button>`;
          else if (it.tipo === 'arma' || it.tipo === 'armadura') acao = r.equip[it.tipo] === id ? '<span class="tag good">equipado</span>' : `<button class="btn small alt" type="button" data-e="${id}">Equipar</button>`;
          else if (it.tipo === 'acessorio') acao = '<span class="tag good">ativo</span>';
          else if (it.tipo === 'batalha') acao = '<span class="tag">só na batalha</span>';
          return `<div class="shop-item"><span class="si-ico">${it.ico}</span><div class="si-txt"><b>${esc(it.nome)}</b>${EQUIP.includes(it.tipo) ? '' : ` <span class="tag">x${q}</span>`}<small>${esc(it.desc)}</small></div>${acao}</div>`;
        }).join('') : '<p class="muted">A mochila está vazia. Ganhe ouro respondendo aos desafios e visite a loja 🛒 do mapa.</p>'}</div>
        <div class="row" style="margin-top:14px"><button class="btn alt" type="button" id="fechar-m">Fechar</button></div>`, o.onClose);
      $$('[data-u]', body).forEach(b => b.addEventListener('click', () => {
        const it = ITENS[b.dataset.u];
        r.inv[b.dataset.u]--;
        const n = curar(r, it.cura);
        o.save(); if (o.onChange) o.onChange();
        pintar(`${it.ico} O Teco comeu: +${n} de vida.`);
      }));
      $$('[data-e]', body).forEach(b => b.addEventListener('click', () => {
        const it = ITENS[b.dataset.e];
        if (it.tipo === 'arma') r.equip.arma = b.dataset.e; else trocarArmadura(r, b.dataset.e);
        o.save(); if (o.onChange) o.onChange();
        pintar(`${it.ico} ${esc(it.nome)} equipado!`);
      }));
      $('#fechar-m', body).addEventListener('click', FH.closeModal);
    };
    pintar();
  }

  /* ---------- Cutscenes ---------- */
  let cenaN = 0;
  function cena(falas, o) { // { titulo, tema, pt, chefe, aliado, onEnd }
    const id = 'cine-' + (++cenaN);
    let i = 0, cheio = true, tipo = 0, acabou = false, mostraPt = o.pt;
    const mudo = () => FH.store.get('cine:mudo', false);
    const body = FH.modal(`<div class="cine lv-${o.tema}" id="${id}">
      <div class="cine-top"><span>🎬 ${esc(o.titulo)}</span><button type="button" class="cine-skip" id="c-pular">Pular ⏭</button></div>
      <div class="cine-stage" id="c-palco"></div>
      <div class="cine-box" id="c-box"><div class="cine-who" id="c-quem"></div><p class="cine-en" id="c-en"></p><p class="cine-pt" id="c-pt"></p>
        <div class="cine-ctrl"><button type="button" id="c-som">${mudo() ? '🔇' : '🔊'}</button>${o.pt ? '' : '<button type="button" id="c-tr">Ver tradução</button>'}
        <span class="cine-dots" id="c-dots"></span><button type="button" class="btn small" id="c-prox">Próximo ▶</button></div></div></div>`, () => terminar());
    const retrato = q => (q === 'teco' ? `<img src="${TECO}" alt="Teco">` : q === 'boss' ? `<span>${o.chefe.ico}</span>` : q === 'ally' ? `<span>${o.aliado[1]}</span>` : '<span class="narr">✨</span>');
    const nome = q => (q === 'teco' ? 'Teco' : q === 'boss' ? o.chefe.nome : q === 'ally' ? o.aliado[0] : '');
    function mostrar() {
      const [quem, en, pt] = falas[i];
      $('#c-palco', body).innerHTML = `<div class="cine-actor ${quem}">${retrato(quem)}</div>`;
      $('#c-box', body).className = 'cine-box ' + quem;
      $('#c-quem', body).textContent = nome(quem);
      $('#c-pt', body).textContent = pt;
      $('#c-pt', body).hidden = !mostraPt;
      $('#c-dots', body).textContent = `${i + 1}/${falas.length}`;
      $('#c-prox', body).textContent = i === falas.length - 1 ? 'Continuar ▶' : 'Próximo ▶';
      const el = $('#c-en', body);
      clearInterval(tipo);
      if (FH.reduceMotion) { el.textContent = en; cheio = true; } else {
        el.textContent = ''; cheio = false;
        let k = 0;
        tipo = setInterval(() => { k++; el.textContent = en.slice(0, k); if (k >= en.length) { clearInterval(tipo); cheio = true; } }, 24);
      }
      if (!mudo()) FH.say(en);
      $('#c-prox', body).focus();
    }
    function avancar() {
      if (acabou) return;
      if (!cheio) { clearInterval(tipo); $('#c-en', body).textContent = falas[i][1]; cheio = true; return; }
      i++;
      if (i >= falas.length) terminar(); else mostrar();
    }
    function terminar() {
      if (acabou) return;
      acabou = true;
      clearInterval(tipo);
      if (window.speechSynthesis) speechSynthesis.cancel();
      if (o.onEnd) o.onEnd();
      if (document.getElementById(id) && $('#modal').open) FH.closeModal();
    }
    FH.cleanup(() => clearInterval(tipo));
    $('#c-palco', body).addEventListener('click', avancar);
    $('#c-prox', body).addEventListener('click', avancar);
    $('#c-pular', body).addEventListener('click', terminar);
    $('#c-som', body).addEventListener('click', e => {
      FH.store.set('cine:mudo', !mudo());
      e.currentTarget.textContent = mudo() ? '🔇' : '🔊';
      if (mudo() && window.speechSynthesis) speechSynthesis.cancel(); else FH.say(falas[i][1]);
    });
    if (!o.pt) $('#c-tr', body).addEventListener('click', e => { mostraPt = !mostraPt; $('#c-pt', body).hidden = !mostraPt; e.currentTarget.textContent = mostraPt ? 'Esconder tradução' : 'Ver tradução'; });
    mostrar();
  }

  /* ---------- Padrões de ataque dos chefes ---------- */
  const rnd = (a, b) => a + Math.random() * (b - a);
  const cada = (S, k, dt, s, fn) => { S[k] = (S[k] === undefined ? s * .4 : S[k]) - dt; if (S[k] <= 0) { S[k] += s; fn(); } };
  const gota = a => a.add({ x: rnd(6, AW - 6), y: -8, vy: rnd(105, 150) + a.nivel * 6, r: 6, ch: '💧' });
  const cometa = a => {
    const lado = Math.floor(Math.random() * 4);
    const p = lado === 0 ? [rnd(0, AW), -10] : lado === 1 ? [AW + 10, rnd(0, AH)] : lado === 2 ? [rnd(0, AW), AH + 10] : [-10, rnd(0, AH)];
    const dx = a.alma.x - p[0], dy = a.alma.y - p[1], d = Math.hypot(dx, dy) || 1, v = 115 + a.nivel * 8;
    a.add({ x: p[0], y: p[1], vx: dx / d * v, vy: dy / d * v, r: 7, ch: '☄️' });
  };
  const quicar = (b, dt) => {
    b.x += b.vx * dt; b.y += b.vy * dt;
    if (b.x < b.r || b.x > AW - b.r) { b.vx *= -1; b.x = Math.min(AW - b.r, Math.max(b.r, b.x)); }
    if (b.y < b.r || b.y > AH - b.r) { b.vy *= -1; b.y = Math.min(AH - b.r, Math.max(b.r, b.y)); }
  };
  const faixa = (g, txt, cor) => { g.fillStyle = '#000d'; g.fillRect(0, 0, AW, 20); g.fillStyle = cor; g.font = '700 11px "JetBrains Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, AW / 2, 11); };
  const PADROES = {
    /* Grumbo: chuva e poças que avisam antes de molhar */
    rain: { tick(S, dt, t, a) { cada(S, 'g', dt, .17, () => gota(a)); } },
    puddles: { tick(S, dt, t, a) {
      cada(S, 'p', dt, .7, () => a.add({ zone: 1, x: Math.random() < .4 ? a.alma.x : rnd(20, AW - 20), y: Math.random() < .4 ? a.alma.y : rnd(20, AH - 20), r: 22, warn: .8, life: 1.9, cor: '#5fb0ff' }));
      cada(S, 'g', dt, .5, () => gota(a));
    } },
    /* Prism: bolas quicando e palavras para pegar */
    bounce: { init(S) { S.n = 0; }, tick(S, dt, t, a) {
      cada(S, 'b', dt, 1, () => {
        if (S.n >= 6) return;
        S.n++;
        const ang = rnd(.4, 2.7), v = 95 + a.nivel * 8;
        a.add({ x: rnd(15, AW - 15), y: 12, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v, r: 8, cor: FH.pick(['#ff8cc6', '#8fd3ff', '#ffd98a', '#9ff0d0', '#c4a6ff']), upd: quicar });
      });
    } },
    wordcatch: { init(S) { S.set = FH.pick(CAPTURA); }, tick(S, dt, t, a) {
      cada(S, 'w', dt, .62, () => {
        const boa = Math.random() < .5, w = FH.pick(boa ? S.set.bom : S.set.mau);
        a.add({ txt: w, boa, ma: !boa, rect: 1, w: w.length * 7.5 + 14, h: 18, x: rnd(40, AW - 40), y: 30, vy: rnd(42, 62) });
      });
    }, draw(S, g) { faixa(g, S.set.alvo, '#ffd98a'); } },
    /* Voltar: raios que avisam e vento que empurra */
    lightning: { tick(S, dt, t, a) {
      cada(S, 'l', dt, .8, () => {
        const n = Math.random() < .4 ? 2 : 1;
        for (let k = 0; k < n; k++) a.add({ zone: 1, rect: 1, x: k === 0 && Math.random() < .5 ? a.alma.x : rnd(20, AW - 20), y: AH / 2, w: 34, h: AH, warn: .7, life: 1, cor: '#ffd98a' });
      });
    } },
    wind: { init(S) { S.dir = 1; S.vento = 0; }, tick(S, dt, t, a) {
      cada(S, 'v', dt, 1.7, () => { S.dir *= -1; });
      S.vento += (S.dir * 60 - S.vento) * Math.min(1, dt * 3);
      cada(S, 'f', dt, .28, () => a.add({ x: S.dir > 0 ? -8 : AW + 8, y: rnd(8, AH - 8), vx: S.dir * rnd(110, 150), vy: rnd(-15, 15), r: 6, ch: '🍃' }));
    }, draw(S, g) { faixa(g, S.dir > 0 ? 'WIND ➜ ➜ ➜' : '⬅ ⬅ ⬅ WIND', '#9ff0d0'); } },
    /* Nebula: cometas mirando no Teco e espiral de estrelas */
    comets: { tick(S, dt, t, a) { cada(S, 'c', dt, .5 - a.nivel * .03, () => cometa(a)); } },
    rings: { init(S) { S.a = 0; }, tick(S, dt, t, a) {
      cada(S, 's', dt, .11, () => {
        S.a += .5;
        for (const k of [0, Math.PI]) { const ang = S.a + k; a.add({ x: AW / 2 + Math.cos(ang) * 12, y: AH / 2 + Math.sin(ang) * 12, vx: Math.cos(ang) * 80, vy: Math.sin(ang) * 80, r: 4, cor: '#ffd98a' }); }
      });
    }, draw(S, g) { g.font = '26px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('🌀', AW / 2, AH / 2); } },
    /* King Hush: muros de gramática (passe pela abertura certa) e chuva de cometas */
    walls: { init(S) { S.muros = []; S.m = .2; }, tick(S, dt) {
      cada(S, 'm', dt, 3.3, () => { const q = FH.pick(MUROS), ops = FH.shuffle(q.o); S.atual = { y: -8, q, ops, certo: ops.indexOf(q.o[0]), bateu: false }; S.muros.push(S.atual); });
      S.muros.forEach(m => { m.y += 52 * dt; });
      S.muros = S.muros.filter(m => m.y < AH + 20);
    }, check(S, a, hurt) {
      for (const m of S.muros) {
        if (m.bateu || Math.abs(a.alma.y - m.y) > 7 + a.alma.r * .8) continue;
        const seg = Math.min(2, Math.floor(a.alma.x / (AW / 3))), cx = (seg + .5) * AW / 3;
        if (seg !== m.certo || Math.abs(a.alma.x - cx) > 34 - a.alma.r * .5) { m.bateu = true; hurt(1); }
      }
    }, draw(S, g) {
      for (const m of S.muros) {
        g.fillStyle = m.bateu ? '#ff5d73' : '#ffd98a';
        let x = 0;
        [0, 1, 2].forEach(k => { const cx = (k + .5) * AW / 3; g.fillRect(x, m.y - 6, cx - 34 - x, 12); x = cx + 34; });
        g.fillRect(x, m.y - 6, AW - x, 12);
        g.fillStyle = '#fff'; g.font = '600 10px "JetBrains Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
        m.ops.forEach((op, k) => g.fillText(op, (k + .5) * AW / 3, m.y - 13));
      }
      if (S.atual) faixa(g, S.atual.q, '#fff');
    } },
    mix: { tick(S, dt, t, a) { cada(S, 'g', dt, .26, () => gota(a)); cada(S, 'c', dt, .75, () => cometa(a)); } }
  };
  const colide = (b, a) => {
    if (b.rect) { const dx = Math.max(Math.abs(a.x - b.x) - b.w / 2, 0), dy = Math.max(Math.abs(a.y - b.y) - b.h / 2, 0); return dx * dx + dy * dy < (a.r * .8) ** 2; }
    return Math.hypot(a.x - b.x, a.y - b.y) < b.r * .8 + a.r * .8;
  };

  /* ---------- Batalha ---------- */
  const DIRK = { ArrowUp: 'u', w: 'u', W: 'u', ArrowDown: 'd', s: 'd', S: 'd', ArrowLeft: 'l', a: 'l', A: 'l', ArrowRight: 'r', d: 'r', D: 'r' };
  function batalha(o) { // { nv, nivel, chefe, r, save, perguntas, pt, tempo, onFim }
    const c = o.chefe, r = o.r;
    let hpB = c.hp, turno = 0, paz = 0, raiva = 0, poupavel = false, acabou = false, raf = 0, modo = '';
    const timers = [], intervalos = [], teclas = {}, ef = { bolha: 0, lento: 0, dica: 0 };
    let fila = [];
    const body = FH.modal(`<div class="battle lv-${o.nv.tema}">
      <div class="b-boss"><div class="b-sprite" id="b-sprite">${c.ico}</div><div class="b-dmg" id="b-dmg"></div>
        <div class="b-name">${esc(c.nome)}<small>${esc(c.titulo)}</small></div><div class="b-bar"><i id="b-hp"></i></div></div>
      <div class="b-box" id="b-box"></div>
      <div class="b-stats"><b>TECO</b><span>LV ${lv(r)}</span><span>HP <span class="b-bar small"><i id="t-hp"></i></span> <b id="t-hpn"></b></span><span>ATK ${atk(r)}</span><span id="t-ef"></span></div>
      <div class="b-menu" id="b-menu">
        <button type="button" data-a="fight">⚔ FIGHT<small>atacar</small></button>
        <button type="button" data-a="act">💬 ACT<small>conversar</small></button>
        <button type="button" data-a="item">🎒 ITEM<small>itens</small></button>
        <button type="button" data-a="mercy" id="b-mercy">🕊 MERCY<small>poupar</small></button>
      </div></div>`, () => { if (!acabou) fim('fuga'); });
    const box = $('#b-box', body);
    const vivo = () => !acabou && $('#modal').open && document.body.contains(box);
    const T = (ms, fn) => { timers.push(setTimeout(() => { if (vivo()) fn(); }, ms)); };
    const trad = (pt, forca) => ((o.pt || forca) && pt ? `<span class="b-pt">${esc(pt)}</span>` : '');
    const menuOn = on => $$('#b-menu button', body).forEach(b => { b.disabled = !on; });

    function pintarHP() {
      $('#b-hp', body).style.width = `${Math.max(0, hpB) / c.hp * 100}%`;
      $('#t-hp', body).style.width = `${Math.max(0, r.hp) / hpMax(r) * 100}%`;
      $('#t-hpn', body).textContent = `${Math.max(0, r.hp)}/${hpMax(r)}`;
      $('#t-ef', body).textContent = [ef.bolha ? `🫧${ef.bolha}` : '', ef.lento ? '⏳' : '', ef.dica ? '🧪' : '', tem(r, 'pena') ? `🪶${r.inv.pena}` : ''].filter(Boolean).join(' ');
      $('#b-mercy', body).classList.toggle('spare', poupavel);
    }
    function golpeVisual(n, crit) {
      const s = $('#b-sprite', body), d = $('#b-dmg', body);
      s.classList.remove('hit'); void s.offsetWidth; s.classList.add('hit');
      d.textContent = (crit ? '💥 ' : '') + n;
      d.classList.remove('show'); void d.offsetWidth; d.classList.add('show');
    }
    /* linhas: [[en, pt, mostrarPtSempre], ...] */
    function texto(linhas, depois) {
      modo = '';
      menuOn(false);
      box.className = 'b-box';
      box.innerHTML = `${linhas.map(([en, pt, forca]) => `<p>* ${esc(en)}${trad(pt, forca)}</p>`).join('')}<button type="button" class="b-next" id="b-next" aria-label="Continuar">▶</button>`;
      const nx = $('#b-next', box);
      nx.addEventListener('click', () => { nx.disabled = true; depois(); });
      nx.focus();
    }
    function menu() {
      if (!vivo()) return;
      modo = '';
      const [en, pt] = poupavel ? [`${c.nome} is sparing you.`, `${c.nome} não quer mais lutar. Use 🕊 MERCY!`] : turno === 0 ? [`${c.nome} blocks the way!`, `${c.nome} bloqueia o caminho!`] : FH.pick(c.falas);
      box.className = 'b-box';
      box.innerHTML = `<p>* ${esc(en)}${trad(pt, poupavel)}</p>${turno === 0 ? '<p class="b-help">⚔ FIGHT: responda em inglês e acerte a mira · 💬 ACT: converse para fazer as pazes · 🎒 ITEM: use itens · 🕊 MERCY: poupe ou fuja.</p>' : ''}`;
      menuOn(true); pintarHP();
      $('#b-menu button', body).focus();
    }
    function sub(opcoes) {
      menuOn(false);
      box.className = 'b-box';
      box.innerHTML = `<div class="b-sub">${opcoes.map(([t, s], k) => `<button type="button" data-k="${k}">${esc(t)}<small>${esc(s)}</small></button>`).join('')}<button type="button" data-k="v">↩ Voltar</button></div>`;
      $$('.b-sub button', box).forEach(b => b.addEventListener('click', () => (b.dataset.k === 'v' ? menu() : opcoes[b.dataset.k][2]())));
      $('.b-sub button', box).focus();
    }
    function escolha(titulo, ops, certa, extra, cb) {
      menuOn(false);
      box.className = 'b-box quiz';
      box.innerHTML = `${titulo}${o.tempo ? '<div class="meter" id="b-relogio"><i></i></div>' : ''}<div class="b-opts">${FH.shuffle(ops).map(x => `<button type="button" data-o="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
      if (extra) extra();
      let feito = false;
      const responder = (ok, b, tempo) => {
        if (feito) return;
        feito = true;
        $$('.b-opts button', box).forEach(x => { x.disabled = true; if (x.dataset.o === certa) x.classList.add('ok'); });
        if (b && !ok) b.classList.add('no');
        T(ok ? 450 : 1300, () => cb(ok, tempo));
      };
      $$('.b-opts button', box).forEach(b => b.addEventListener('click', () => responder(b.dataset.o === certa, b)));
      if (o.tempo) {
        const t0 = Date.now(), tot = o.tempo * 1000, barra = $('#b-relogio i', box);
        const id = setInterval(() => {
          if (!vivo() || feito) { clearInterval(id); return; }
          const resta = Math.max(0, tot - (Date.now() - t0));
          barra.style.width = `${resta / tot * 100}%`;
          $('#b-relogio', box).classList.toggle('low', resta < 6000);
          if (resta <= 0) { clearInterval(id); responder(false, null, true); }
        }, 100);
        intervalos.push(id);
      }
      $('.b-opts button', box).focus();
    }

    /* FIGHT: acertar a pergunta libera a mira */
    function lutar() {
      if (!fila.length) fila = FH.shuffle(o.perguntas.slice());
      const d = fila.pop();
      let ops = d.o.slice();
      if (ef.dica) { ef.dica--; ops = [ops[0], ...FH.shuffle(ops.slice(1)).slice(1)]; pintarHP(); }
      const titulo = d.t === 'listen'
        ? '<p class="b-q">🎧 Listen and choose what you hear: <button class="say" type="button" id="b-say" aria-label="Ouvir">🔊</button></p>'
        : `<p class="b-q">${esc(d.q)}${trad(d.pt)}</p>`;
      escolha(titulo, ops, d.o[0], () => {
        if (d.t !== 'listen') return;
        FH.say(d.say);
        $('#b-say', box).addEventListener('click', () => FH.say(d.say));
      }, (ok, tempo) => {
        if (!ok) return texto([[tempo ? 'Time is up! MISS!' : 'Wrong answer... MISS!', `${tempo ? 'O tempo acabou' : 'Resposta errada'} e o golpe errou. Certo: "${d.o[0]}"`, true]], turnoChefe);
        mira();
      });
    }
    function mira() {
      modo = '';
      box.className = 'b-box aim';
      box.innerHTML = '<p class="b-q">Correct! Agora pare a mira no centro para um golpe forte:</p><div class="b-aim" id="b-aim"><span class="b-target"></span><i id="b-cursor"></i></div><button type="button" class="btn small" id="b-hit">⚔ ATACAR (espaço)</button>';
      const dur = Math.max(650, 1350 - o.nivel * 140), t0 = performance.now(), cur = $('#b-cursor', box);
      let parado = false;
      const loop = now => {
        if (!vivo() || parado) return;
        const p = (now - t0) / dur;
        if (p >= 1) { parado = true; return texto([['MISS! Too slow.', 'Errou! Demorou demais.', true]], turnoChefe); }
        cur.style.left = `${p * 100}%`;
        raf = requestAnimationFrame(loop);
      };
      const golpe = () => {
        if (parado) return;
        parado = true; cancelAnimationFrame(raf);
        const p = (performance.now() - t0) / dur;
        bater(Math.max(0, 1 - Math.abs(p - .5) * 2));
      };
      raf = requestAnimationFrame(loop);
      $('#b-hit', box).addEventListener('click', golpe);
      $('#b-aim', box).addEventListener('pointerdown', golpe);
      $('#b-hit', box).focus();
    }
    function bater(perto) {
      const crit = perto > .9, dano = Math.max(1, Math.round(atk(r) * (.6 + 1.4 * perto)));
      hpB -= dano;
      const roubo = bonus(r, 'arma', 'roubo'), cura = roubo ? curar(r, roubo) : 0;
      golpeVisual(dano, crit); pintarHP(); o.save();
      if (hpB <= 0) return T(700, vencer);
      T(600, () => texto([[`${crit ? 'CRITICAL! ' : ''}You dealt ${dano} damage!`, `${crit ? 'Golpe crítico! ' : ''}Você causou ${dano} de dano.${cura ? ` O Grimório curou ${cura} de vida.` : ''}`, true]], turnoChefe));
    }

    /* ACT: conversar em inglês para poupar o chefe */
    function agir() {
      sub([['🔍 Check', 'ver os pontos fracos do chefe', () => texto([
        [`${c.nome.toUpperCase()} · ATK ${c.atk + raiva} · HP ${Math.max(0, hpB)}/${c.hp}`, c.check, true],
        [`Peace: ${paz}/${c.paz}`, `Frases gentis certas: ${paz} de ${c.paz} para poder poupar.`, true]], turnoChefe)],
      ['💬 Talk', 'escolher a frase certa em inglês', falar]]);
    }
    function falar() {
      const a = c.acts[paz % c.acts.length];
      escolha(`<p class="b-q">${esc(a.q)}</p><p class="b-help">Escolha a frase correta e gentil.</p>`, a.o, a.o[0], null, ok => {
        if (!ok) { raiva++; return texto([[`${c.nome} didn't like that.`, `Frase errada! ${c.nome} ficou mais bravo (ataque +1). Certo: "${a.o[0]}"`, true]], turnoChefe); }
        FH.say(a.o[0]);
        paz++;
        if (paz >= c.paz) poupavel = true;
        texto([[`Teco: "${a.o[0]}"`, ''], poupavel
          ? [`${c.nome} doesn't want to fight anymore.`, `${c.nome} não quer mais lutar. Use 🕊 MERCY para poupar!`, true]
          : [`${c.nome} smiles a little.`, `${c.nome} sorriu um pouco (${paz}/${c.paz}).`, true]], turnoChefe);
      });
    }

    /* ITEM */
    function itens() {
      const lista = Object.entries(r.inv).filter(([id, q]) => q > 0 && ITENS[id] && ['consumivel', 'batalha'].includes(ITENS[id].tipo));
      if (!lista.length) return texto([['Your bag is empty.', 'Nenhum item para usar. Compre na loja 🛒 do mapa.', true]], menu);
      sub(lista.map(([id, q]) => [`${ITENS[id].ico} ${ITENS[id].nome} x${q}`, ITENS[id].desc, () => usar(id)]));
    }
    function usar(id) {
      const it = ITENS[id], msgs = [];
      r.inv[id]--;
      if (it.cura) msgs.push(`+${curar(r, it.cura)} de vida`);
      if (it.bolha) { ef.bolha += it.bolha; msgs.push(`escudo para ${ef.bolha} golpe(s)`); }
      if (it.dica) { ef.dica++; msgs.push('a próxima pergunta terá uma opção errada a menos'); }
      if (it.lento) { ef.lento = 1; msgs.push('o próximo ataque do chefe ficará lento'); }
      if (it.dano) { hpB -= it.dano; golpeVisual(it.dano); msgs.push(`${it.dano} de dano no chefe`); }
      o.save(); pintarHP();
      if (hpB <= 0) return T(700, vencer);
      texto([[`Teco used the ${it.ico}!`, `${it.nome}: ${msgs.join(', ')}.`, true]], turnoChefe);
    }

    /* MERCY */
    function piedade() {
      sub([['🕊 Spare', poupavel ? 'poupar o chefe e fazer as pazes' : 'ainda não dá: converse primeiro com 💬 ACT', () => {
        if (!poupavel) return texto([[`${c.nome} doesn't want to stop.`, `${c.nome} ainda quer lutar. Use 💬 ACT e escolha as frases certas.`, true]], turnoChefe);
        fim('paz');
      }], ['🏃 Flee', 'fugir e voltar ao mapa', () => fim('fuga')]]);
    }

    /* Turno do chefe: a arena */
    function turnoChefe() {
      if (!vivo()) return;
      const padrao = c.padroes[turno % c.padroes.length];
      turno++;
      arena(padrao, c.duracao, () => {
        ef.lento = 0; pintarHP();
        if (r.hp <= 0) return morrer();
        menu();
      });
    }
    function arena(nome, dur, pronto) {
      modo = 'arena';
      menuOn(false);
      box.className = 'b-box arena';
      box.innerHTML = '<canvas id="b-cv" aria-label="Arena da batalha: desvie dos ataques"></canvas><p class="b-help">Desvie com as setas, WASD ou arrastando o dedo na arena.</p>';
      const cv = $('#b-cv', box), g = cv.getContext('2d'), dpr = window.ModoLeve && ModoLeve.ativo ? 1 : Math.min(2, window.devicePixelRatio || 1);
      cv.width = AW * dpr; cv.height = AH * dpr; g.scale(dpr, dpr);
      const alma = { x: AW / 2, y: AH * .75, r: 6 };
      let alvo = null, inv = 0, balas = [];
      const lento = ef.lento ? .5 : 1;
      const ponto = e => { const b = cv.getBoundingClientRect(); alvo = { x: (e.clientX - b.left) / b.width * AW, y: (e.clientY - b.top) / b.height * AH }; };
      cv.addEventListener('pointerdown', e => { ponto(e); try { cv.setPointerCapture(e.pointerId); } catch { /* sem captura */ } });
      cv.addEventListener('pointermove', e => { if (alvo) ponto(e); });
      cv.addEventListener('pointerup', () => { alvo = null; });
      cv.addEventListener('pointercancel', () => { alvo = null; });
      Object.keys(teclas).forEach(k => { teclas[k] = 0; });
      function hurt(extra = 0) {
        if (inv > 0) return;
        if (ef.bolha > 0) { ef.bolha--; inv = .7; pintarHP(); return; }
        const dano = Math.max(1, c.atk + raiva + extra - def(r));
        r.hp = Math.max(0, r.hp - dano);
        inv = .9;
        pintarHP();
        box.classList.remove('hurt'); void box.offsetWidth; box.classList.add('hurt');
      }
      const api = { alma, nivel: o.nivel, add: b => balas.push(b), bossHit: n => { hpB -= n; golpeVisual(n); pintarHP(); } };
      const P = PADROES[nome], S = {};
      if (P.init) P.init(S, api);
      const t0 = performance.now();
      let ult = t0;
      const passo = now => {
        if (!vivo()) return;
        const dt = Math.min(.05, (now - ult) / 1000), ds = dt * lento, t = (now - t0) / 1000;
        ult = now;
        let mx = (teclas.r ? 1 : 0) - (teclas.l ? 1 : 0), my = (teclas.d ? 1 : 0) - (teclas.u ? 1 : 0);
        if (!mx && !my && alvo) {
          const dx = alvo.x - alma.x, dy = alvo.y - alma.y, dd = Math.hypot(dx, dy);
          if (dd > 2) { const f = Math.min(1, dd / 10); mx = dx / dd * f; my = dy / dd * f; }
        } else if (mx && my) { mx *= .707; my *= .707; }
        alma.x = Math.min(AW - alma.r, Math.max(alma.r, alma.x + mx * 135 * dt + (S.vento || 0) * dt));
        alma.y = Math.min(AH - alma.r, Math.max(alma.r, alma.y + my * 135 * dt));
        inv = Math.max(0, inv - dt);
        P.tick(S, ds, t, api);
        for (const b of balas) {
          if (b.upd) b.upd(b, ds); else { b.x += (b.vx || 0) * ds; b.y += (b.vy || 0) * ds; }
          if (b.life !== undefined) b.life -= ds;
          if (b.warn > 0) b.warn -= ds;
        }
        balas = balas.filter(b => !b.morta && (b.life === undefined || b.life > 0) && b.x > -60 && b.x < AW + 60 && b.y > -60 && b.y < AH + 60);
        for (const b of balas) {
          if (b.warn > 0 || b.morta || !colide(b, alma)) continue;
          if (b.boa) { b.morta = true; api.bossHit(3); } else { if (b.ma) b.morta = true; hurt(); }
        }
        if (P.check) P.check(S, api, hurt);
        /* desenho */
        g.fillStyle = '#000'; g.fillRect(0, 0, AW, AH);
        g.textAlign = 'center'; g.textBaseline = 'middle';
        for (const b of balas) {
          if (b.zone) {
            g.globalAlpha = b.warn > 0 ? .18 + .14 * Math.sin(t * 22) : .85;
            g.fillStyle = b.cor;
            if (b.rect) g.fillRect(b.x - b.w / 2, b.y - b.h / 2, b.w, b.h); else { g.beginPath(); g.arc(b.x, b.y, b.r, 0, 7); g.fill(); }
            g.globalAlpha = 1;
          } else if (b.txt) {
            g.fillStyle = '#fff'; g.fillRect(b.x - b.w / 2, b.y - b.h / 2, b.w, b.h);
            g.fillStyle = '#160f38'; g.font = '700 12px "JetBrains Mono", monospace'; g.fillText(b.txt, b.x, b.y + 1);
          } else if (b.ch) { g.font = `${b.r * 2.4}px serif`; g.fillText(b.ch, b.x, b.y); } else {
            g.fillStyle = b.cor || '#fff'; g.beginPath(); g.arc(b.x, b.y, b.r, 0, 7); g.fill();
          }
        }
        if (P.draw) P.draw(S, g, api, t);
        if (!(inv > 0 && Math.floor(t * 14) % 2)) {
          g.fillStyle = '#ff5d9e'; g.font = 'bold 17px sans-serif'; g.fillText('♥', alma.x, alma.y + 1);
        }
        if (ef.bolha) { g.strokeStyle = '#8fd3ff'; g.lineWidth = 2; g.beginPath(); g.arc(alma.x, alma.y, 11, 0, 7); g.stroke(); }
        if (r.hp <= 0 || hpB <= 0 || t * 1000 >= dur) {
          modo = '';
          if (hpB <= 0) return vencer();
          return pronto();
        }
        raf = requestAnimationFrame(passo);
      };
      raf = requestAnimationFrame(passo);
    }

    function morrer() {
      if (tem(r, 'pena')) {
        r.inv.pena--;
        r.hp = Math.ceil(hpMax(r) / 2);
        o.save(); pintarHP();
        return texto([['The Phoenix Feather glows!', `A Pena de Fênix brilhou e o Teco voltou com ${r.hp} de vida!`, true]], menu);
      }
      fim('derrota');
    }
    function vencer() {
      hpB = 0; pintarHP(); menuOn(false);
      $('#b-sprite', body).classList.add('dead');
      box.className = 'b-box';
      box.innerHTML = `<p>* YOU WON!<span class="b-pt">Você venceu ${esc(c.nome)}!</span></p>`;
      T(1200, () => fim('vitoria'));
    }
    function fim(res) {
      if (acabou) return;
      acabou = true;
      modo = '';
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout); intervalos.forEach(clearInterval);
      document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku);
      o.save();
      o.onFim(res);
    }

    const kd = e => { const k = DIRK[e.key]; if (k && modo === 'arena') { teclas[k] = 1; e.preventDefault(); } };
    const ku = e => { const k = DIRK[e.key]; if (k) teclas[k] = 0; };
    document.addEventListener('keydown', kd);
    document.addEventListener('keyup', ku);
    FH.cleanup(() => { acabou = true; cancelAnimationFrame(raf); timers.forEach(clearTimeout); intervalos.forEach(clearInterval); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); });
    $('#b-menu', body).addEventListener('click', e => {
      const b = e.target.closest('[data-a]');
      if (b && !b.disabled) ({ fight: lutar, act: agir, item: itens, mercy: piedade })[b.dataset.a]();
    });
    $('#b-menu', body).addEventListener('keydown', e => {
      const bs = $$('#b-menu button', body), i = bs.indexOf(document.activeElement);
      if (i < 0 || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
      e.preventDefault();
      bs[(i + (e.key === 'ArrowRight' ? 1 : 3)) % 4].focus();
    });
    pintarHP();
    menu();
  }

  return { garantir, tem, lv, hpMax, atk, def, ganharOuro, curar, loja, mochila, cena, batalha };
})();
