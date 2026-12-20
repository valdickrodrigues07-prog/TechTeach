/* ==========================================================
   SOMBRA DE DÚVIDA — motor de investigação
   Lê window.CASO (dados de um caso) e monta: cenas com pontos de busca, interrogatório,
   mural com fio vermelho, linha do tempo, acusação, dicas e progresso salvo.
   Não tem nada de um caso específico: casos novos são só arquivos de dados.
   ========================================================== */
(() => {
  'use strict';
  const C = window.CASO;
  if (!C) return;

  /* ---------- Utilidades ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const VB = { w: 160, h: 90 }; // tamanho do desenho das cenas

  const store = {
    get(k, padrao) { try { const v = localStorage.getItem('sombra:' + k); return v === null ? padrao : JSON.parse(v); } catch { return padrao; } },
    set(k, v) { try { localStorage.setItem('sombra:' + k, JSON.stringify(v)); } catch { /* sem armazenamento */ } }
  };

  /* ---------- Estado salvo ---------- */
  const novoEstado = () => ({
    intro: false, aba: 'cenas', cena: C.cenas[0].id, susp: C.suspeitos[0].id,
    pistas: [], deducoes: [], hotspots: [], vistos: [], falas: {}, insistidas: {},
    ordem: null, linhaOk: false, cred: 3, erros: 0, dicas: 0, dicaNivel: {},
    novosMural: 0, resolvido: false, distintivos: 0
  });
  let S = Object.assign(novoEstado(), store.get('caso:' + C.id, {}));
  const salvar = () => store.set('caso:' + C.id, S);

  const PISTAS = C.pistas;
  const DED = Object.fromEntries(C.deducoes.map(d => [d.id, d]));
  const tem = id => S.pistas.includes(id) || S.deducoes.includes(id);
  const item = id => PISTAS[id] ? { id, ...PISTAS[id] } : DED[id] ? { id, ...DED[id], tipo: 'deducao' } : null;
  const hotspotsTodos = C.cenas.flatMap(c => c.hotspots.map(h => ({ ...h, cena: c.id })));
  const hotspotVisivel = h => !h.oculto || S.hotspots.includes(h.id);
  const nomeCena = id => (C.cenas.find(c => c.id === id) || {}).nome || '';
  const suspeito = id => C.suspeitos.find(s => s.id === id);

  // API que as dicas do caso usam
  const J = { tem, quebrou: id => !!S.falas[id], linhaOk: () => S.linhaOk, resolvido: () => S.resolvido, estado: () => S };

  /* ---------- Aviso flutuante ---------- */
  let avisoTimer;
  function aviso(msg) {
    const el = $('#aviso');
    el.textContent = msg;
    el.classList.add('mostrar');
    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(() => el.classList.remove('mostrar'), 3400);
  }

  /* ---------- Janela (dialog) ---------- */
  const janela = $('#janela');
  let aoFechar = null;
  function abrir({ html, botoes = [{ texto: 'Fechar', classe: 'ambar' }], depois }) {
    $('#janela-corpo').innerHTML = html;
    const caixa = $('#janela-botoes');
    caixa.innerHTML = '';
    botoes.forEach(b => {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'btn ' + (b.classe || '');
      el.textContent = b.texto;
      el.addEventListener('click', () => {
        if (b.manter) { b.acao && b.acao(); return; }
        fechar();
        b.acao && b.acao();
      });
      caixa.appendChild(el);
    });
    aoFechar = depois || null;
    if (!janela.open) janela.showModal();
    const alvo = $('[data-foco]', janela) || caixa.querySelector('.btn.ambar') || caixa.querySelector('.btn');
    alvo && alvo.focus();
    janela.scrollTop = 0;
  }
  // Roda o "depois" da janela na hora de fechar. O evento 'close' chega atrasado: se outra janela
  // já abriu nesse meio-tempo, ele é ignorado para não disparar o "depois" da janela nova.
  function fechar() {
    if (!janela.open) return;
    const f = aoFechar; aoFechar = null;
    janela.close();
    f && f();
  }
  janela.addEventListener('close', () => {
    if (janela.open) return;
    const f = aoFechar; aoFechar = null; f && f();
  });
  janela.addEventListener('click', e => { if (e.target === janela) fechar(); }); // clique fora fecha

  /* ---------- Desenhos: retratos e ícones ---------- */
  let uid = 0;
  function retrato(r = {}) {
    const id = 'rt' + (++uid), cor = r.cor || '#5a6b85';
    const cabeca = '<ellipse cx="50" cy="46" rx="15" ry="18" fill="#0d0f14"/>';
    const extras = {
      chapeu: '<path d="M33 37 Q34 17 50 16 Q66 17 67 37 Z" fill="#0b0d12"/><rect x="34" y="31" width="32" height="4" fill="#2e2b26"/><path d="M18 38 Q50 29 82 38 Q50 45 18 38 Z" fill="#090a0e"/><path d="M60 62 l12 -4" stroke="#e9dcbc" stroke-width="2.4" stroke-linecap="round"/><circle cx="73" cy="57.5" r="1.6" fill="#ff6a3c"/>',
      cabelo: '<path d="M30 48 Q28 22 50 22 Q72 22 70 48 Q74 70 64 78 L60 54 Q50 36 40 54 L36 78 Q26 70 30 48Z" fill="#14070f"/><circle cx="64" cy="52" r="1.8" fill="#f2c46b"/>',
      bigode: '<ellipse cx="44" cy="34" rx="5" ry="2.5" fill="#fff" opacity=".12"/><path d="M41 55 Q50 51 59 55 Q50 58 41 55Z" fill="#c9c1ad"/><path d="M33 72 h34 v6 h-34z" fill="#e9dcbc" opacity=".8"/><path d="M47 72 l3 5 l3 -5" fill="#1b1712"/>',
      jovem: '<path d="M34 40 L36 26 L42 32 L46 22 L51 30 L56 21 L59 31 L66 26 L66 40 Q50 30 34 40Z" fill="#0a0b10"/>',
      sargento: '<path d="M33 34 Q50 22 67 34 L66 38 H34Z" fill="#1d2a44"/><rect x="31" y="36" width="38" height="4" rx="1" fill="#0c1220"/><circle cx="50" cy="30" r="3" fill="#f2c46b"/><path d="M44 58 Q50 61 56 58" stroke="#c9c1ad" stroke-width="1.6" fill="none"/>',
      oculos: '<path d="M35 40 Q36 27 50 27 Q64 27 65 40 Q58 32 50 33 Q42 32 35 40Z" fill="#090a0e"/><circle cx="44" cy="46" r="4.6" fill="none" stroke="#c9c1ad" stroke-width="1.4"/><circle cx="56" cy="46" r="4.6" fill="none" stroke="#c9c1ad" stroke-width="1.4"/><path d="M48.6 46 h2.8" stroke="#c9c1ad" stroke-width="1.2"/>',
      coque: '<path d="M34 44 Q33 27 50 26 Q67 27 66 44 Q60 33 50 33 Q40 33 34 44Z" fill="#0a0b10"/><circle cx="50" cy="22" r="7" fill="#0a0b10"/><circle cx="58" cy="76" r="1.6" fill="#e9dcbc"/><circle cx="52" cy="78" r="1.6" fill="#e9dcbc"/><circle cx="46" cy="77" r="1.6" fill="#e9dcbc"/>',
      lenco: '<path d="M31 50 Q29 25 50 25 Q71 25 69 50 Q71 64 64 70 L61 50 Q50 36 39 50 L36 70 Q29 64 31 50Z" fill="#100a0c"/><path d="M37 68 Q50 76 63 68 L59 80 Q50 84 41 80Z" fill="#b8332c"/><path d="M50 78 l-5 12 l6 -3z" fill="#8f2721"/>',
      bone: '<path d="M34 38 Q35 25 50 25 Q65 25 66 38Z" fill="#1d2a44"/><path d="M34 38 H70 Q72 42 62 41 H34Z" fill="#0c1220"/><rect x="45" y="29" width="10" height="4" rx="1" fill="#f2c46b" opacity=".85"/><path d="M50 72 v18" stroke="#0c1220" stroke-width="3"/>',
      barba: '<path d="M36 40 Q38 28 50 28 Q62 28 64 40 Q57 34 50 34 Q43 34 36 40Z" fill="#0a0b10"/><path d="M36 50 Q37 66 50 67 Q63 66 64 50 Q60 60 50 60 Q40 60 36 50Z" fill="#26201b"/><ellipse cx="45" cy="37" rx="4" ry="1.6" fill="#fff" opacity=".1"/>'
    };
    return `<svg viewBox="0 0 100 100" aria-hidden="true">
      <defs><radialGradient id="${id}" cx="50%" cy="38%" r="70%"><stop offset="0" stop-color="${cor}"/><stop offset="1" stop-color="#0a0d13"/></radialGradient></defs>
      <rect width="100" height="100" fill="url(#${id})"/>
      <path d="M10 100 C14 79 30 70 50 70 C70 70 86 79 90 100 Z" fill="#0d0f14"/>
      <path d="M38 72 L50 92 L62 72" fill="${cor}" opacity=".55"/>
      ${cabeca}${extras[r.tipo] || ''}
    </svg>`;
  }
  function icone(tipo) {
    const icones = {
      documento: '<rect x="22" y="12" width="56" height="76" rx="3" fill="#efe7d3" stroke="#1b1712" stroke-width="4"/><path d="M32 30h36M32 42h36M32 54h26" stroke="#9d9380" stroke-width="5" stroke-linecap="round"/><path d="M32 68h18" stroke="#b8332c" stroke-width="5" stroke-linecap="round"/>',
      objeto: '<circle cx="42" cy="42" r="24" fill="rgba(159,192,232,.25)" stroke="#1b1712" stroke-width="8"/><path d="M60 60 L84 84" stroke="#1b1712" stroke-width="12" stroke-linecap="round"/><path d="M60 60 L84 84" stroke="#8a6a2c" stroke-width="6" stroke-linecap="round"/><path d="M30 34 q6 -8 16 -6" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>',
      depoimento: '<path d="M14 20 h72 a6 6 0 0 1 6 6 v38 a6 6 0 0 1 -6 6 H44 l-18 16 v-16 H14 a6 6 0 0 1 -6 -6 V26 a6 6 0 0 1 6 -6z" fill="#cdd8e6" stroke="#1b1712" stroke-width="4"/><path d="M24 36h52M24 50h36" stroke="#5a6b85" stroke-width="5" stroke-linecap="round"/>',
      deducao: '<path d="M50 10 a26 26 0 0 1 16 46 v10 h-32 v-10 a26 26 0 0 1 16 -46z" fill="#f2cf5b" stroke="#1b1712" stroke-width="4"/><path d="M38 74h24M40 84h20" stroke="#1b1712" stroke-width="5" stroke-linecap="round"/><path d="M42 40 l8 10 l8 -10" stroke="#8a6a2c" stroke-width="3" fill="none"/>'
    };
    return `<svg class="icone-pista" viewBox="0 0 100 100" aria-hidden="true">${icones[tipo] || icones.objeto}</svg>`;
  }
  const TIPO_NOME = { documento: 'Documento', objeto: 'Objeto', depoimento: 'Depoimento', deducao: 'Dedução' };

  /* ---------- Progresso ---------- */
  function ganharPista(id) {
    if (S.pistas.includes(id) || !PISTAS[id]) return false;
    S.pistas.push(id);
    S.novosMural++;
    salvar();
    atualizarTopo();
    return true;
  }
  function aplicar(efeito) {
    if (!efeito) return [];
    const notas = [];
    if (efeito.hotspot && !S.hotspots.includes(efeito.hotspot)) {
      S.hotspots.push(efeito.hotspot);
      const h = hotspotsTodos.find(x => x.id === efeito.hotspot);
      if (h) notas.push(`Novo ponto para examinar em: ${nomeCena(h.cena)} (${h.rotulo}).`);
    }
    if (efeito.pista && ganharPista(efeito.pista)) notas.push(`Nova pista no mural: ${PISTAS[efeito.pista].nome}.`);
    salvar();
    return notas;
  }

  function mostrarPista(id, nova) {
    const p = item(id);
    abrir({
      html: `${icone(p.tipo)}
        <span class="etiqueta">${nova ? 'Nova pista · ' : ''}${TIPO_NOME[p.tipo]}</span>
        <h2 id="janela-titulo">${esc(p.nome)}</h2>
        <div class="papel-texto"><p>${esc(p.texto)}</p></div>
        ${nova ? '<p style="font-size:13px;color:#5a4a2e">A pista foi presa no mural. Tente ligá-la a outra com o fio vermelho.</p>' : ''}`,
      botoes: [{ texto: 'Guardar no caderno', classe: 'ambar' }]
    });
  }

  /* ---------- Topo: contadores, credibilidade, abas ---------- */
  function atualizarTopo() {
    $('#cont-pistas').textContent = S.pistas.length;
    $('#cont-total').textContent = '/' + Object.keys(PISTAS).length;
    $('#cont-ded').textContent = S.deducoes.length;
    $('#cont-ded-total').textContent = '/' + C.deducoes.length;
    const cred = $('#credito');
    cred.innerHTML = [0, 1, 2].map(i => `<i class="${i < S.cred ? '' : 'perdida'}"></i>`).join('');
    cred.setAttribute('aria-label', `Credibilidade: ${S.cred} de 3`);
    cred.title = `Credibilidade: ${S.cred} de 3. Cada acusação errada custa uma.`;

    const linhaPronta = linhaLiberada();
    $$('.aba').forEach(b => {
      const aba = b.dataset.aba;
      b.querySelectorAll('.bolha, .cadeado').forEach(x => x.remove());
      if (aba === 'mural' && S.novosMural > 0 && S.aba !== 'mural') b.insertAdjacentHTML('beforeend', `<span class="bolha" aria-label="${S.novosMural} novas">${S.novosMural}</span>`);
      if (aba === 'linha' && !linhaPronta) b.insertAdjacentHTML('beforeend', '<span class="cadeado" aria-label="bloqueada">🔒</span>');
      if (aba === 'acusar' && !S.linhaOk) b.insertAdjacentHTML('beforeend', '<span class="cadeado" aria-label="bloqueada">🔒</span>');
    });
  }

  const PAINEIS = { cenas: renderCenas, suspeitos: renderSuspeitos, mural: renderMural, linha: renderLinha, acusar: renderAcusar };
  function irPara(aba, focar) {
    if (!PAINEIS[aba]) aba = 'cenas';
    S.aba = aba;
    if (aba === 'mural') S.novosMural = 0;
    salvar();
    $$('.aba').forEach(b => {
      const ativa = b.dataset.aba === aba;
      b.setAttribute('aria-selected', String(ativa));
      b.tabIndex = ativa ? 0 : -1;
      if (ativa && focar) b.focus();
    });
    $$('.painel').forEach(p => { p.hidden = p.id !== 'painel-' + aba; });
    PAINEIS[aba]();
    atualizarTopo();
  }
  $$('.aba').forEach(b => b.addEventListener('click', () => irPara(b.dataset.aba)));
  $('.abas').addEventListener('keydown', e => {
    const abas = $$('.aba'), i = abas.findIndex(b => b.dataset.aba === S.aba);
    let n = null;
    if (e.key === 'ArrowRight') n = (i + 1) % abas.length;
    if (e.key === 'ArrowLeft') n = (i - 1 + abas.length) % abas.length;
    if (e.key === 'Home') n = 0;
    if (e.key === 'End') n = abas.length - 1;
    if (n !== null) { e.preventDefault(); irPara(abas[n].dataset.aba, true); }
  });

  /* ==========================================================
     CENAS
     ========================================================== */
  function renderCenas() {
    const painel = $('#painel-cenas');
    const cena = C.cenas.find(c => c.id === S.cena) || C.cenas[0];
    const locais = C.cenas.map(c => {
      const vis = c.hotspots.filter(hotspotVisivel);
      const feitos = vis.filter(h => tem(h.pista)).length;
      const novo = vis.some(h => !tem(h.pista) && h.oculto);
      return `<button class="btn local" type="button" data-cena="${c.id}" aria-pressed="${c.id === cena.id}">
        ${esc(c.nome)} <span class="feitas">${feitos}/${vis.length}${novo ? ' • novo' : ''}</span></button>`;
    }).join('');
    const pontos = cena.hotspots.filter(hotspotVisivel).map(h => {
      const visto = tem(h.pista);
      const estilo = `left:${(h.x / VB.w * 100).toFixed(2)}%;top:${(h.y / VB.h * 100).toFixed(2)}%;width:${(h.w / VB.w * 100).toFixed(2)}%;height:${(h.h / VB.h * 100).toFixed(2)}%`;
      return `<button class="ponto ${visto ? 'visto' : ''} ${h.oculto && !visto ? 'novo' : ''}" type="button" data-ponto="${h.id}" style="${estilo}"
        aria-label="${esc(h.rotulo)}${visto ? ' (já examinado)' : ''}"><span class="rotulo">${esc(h.rotulo)}</span></button>`;
    }).join('');
    const faltam = cena.hotspots.filter(h => hotspotVisivel(h) && !tem(h.pista)).length;

    painel.innerHTML = `
      <p class="dica-painel">Passe a lanterna pela cena e clique nos <b>pontos dourados</b> para examinar. ${faltam ? `Ainda há <b>${faltam}</b> ${faltam > 1 ? 'coisas' : 'coisa'} para ver aqui.` : 'Você já examinou tudo o que está à vista aqui.'}</p>
      <div class="locais" role="group" aria-label="Locais">${locais}</div>
      <div class="palco" id="palco">${cena.arte}<div class="lanterna" aria-hidden="true"></div>${pontos}</div>
      <p class="cena-texto">${esc(cena.texto)}</p>`;

    $$('[data-cena]', painel).forEach(b => b.addEventListener('click', () => { S.cena = b.dataset.cena; salvar(); renderCenas(); }));
    $$('[data-ponto]', painel).forEach(b => b.addEventListener('click', () => examinar(b.dataset.ponto)));
    const palco = $('#palco', painel);
    if (!calmo) {
      palco.addEventListener('pointermove', e => {
        const r = palco.getBoundingClientRect();
        palco.style.setProperty('--lx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
        palco.style.setProperty('--ly', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
      });
    }
  }
  function examinar(hid) {
    const h = hotspotsTodos.find(x => x.id === hid);
    if (!h) return;
    const nova = ganharPista(h.pista);
    mostrarPista(h.pista, nova);
    if (nova) renderCenas();
  }

  /* ==========================================================
     SUSPEITOS — insistir e apresentar pista
     ========================================================== */
  let ultimaResposta = null; // { fala, texto } — réplica a uma pista errada (não fica salva)
  function renderSuspeitos() {
    const painel = $('#painel-suspeitos');
    const s = suspeito(S.susp) || C.suspeitos[0];
    const lista = C.suspeitos.map(x => {
      const quebradas = x.falas.filter(f => S.falas[f.id]).length;
      const comContra = x.falas.filter(f => f.contra).length;
      return `<button class="susp" type="button" data-susp="${x.id}" aria-pressed="${x.id === s.id}">
        ${retrato(x.retrato)}
        <span><b>${esc(x.nome)}</b><small>${esc(x.papel)}</small>
        <span class="marcas">${quebradas ? '✗'.repeat(quebradas) + ` ${quebradas} mentira${quebradas > 1 ? 's' : ''} exposta${quebradas > 1 ? 's' : ''}` : ''}</span></span>
      </button>`;
    }).join('');

    const falas = s.falas.map(f => {
      const quebrada = !!S.falas[f.id];
      const insistiu = !!S.insistidas[f.id];
      let respostas = '';
      if (insistiu && f.insistir) respostas += `<p class="resposta calma"><b>${esc(s.nome.split(' ')[0])}:</b> ${esc(f.insistir.texto)}</p>`;
      if (quebrada) respostas += `<p class="resposta"><b>Contradição!</b> ${esc(f.contra.resposta)}</p>`;
      else if (ultimaResposta && ultimaResposta.fala === f.id) respostas += `<p class="resposta calma"><b>${esc(s.nome.split(' ')[0])}:</b> ${esc(ultimaResposta.texto)}</p>`;
      return `<li class="fala ${quebrada ? 'quebrada' : ''}">
        <q>${esc(f.texto)}</q>
        <div class="acoes">
          ${f.insistir && !insistiu ? `<button class="btn" type="button" data-insistir="${f.id}">🔎 Insistir</button>` : ''}
          ${!quebrada ? `<button class="btn ambar" type="button" data-apresentar="${f.id}">📎 Apresentar pista</button>` : ''}
        </div>
        ${respostas}
      </li>`;
    }).join('');

    painel.innerHTML = `
      <p class="dica-painel">Escolha um suspeito. <b>Insistir</b> faz a pessoa contar mais. <b>Apresentar pista</b> confronta uma fala com uma pista ou dedução que a desmente.</p>
      <div class="interrogatorio">
        <div class="susp-lista" role="group" aria-label="Suspeitos">${lista}</div>
        <article class="ficha" aria-live="polite">
          <div class="ficha-topo">${retrato(s.retrato)}
            <div><span class="papel">${esc(s.papel)}</span><h3>${esc(s.nome)}</h3><p class="bio">${esc(s.bio)}</p></div>
          </div>
          <ul class="falas">${falas}</ul>
        </article>
      </div>`;

    $$('[data-susp]', painel).forEach(b => b.addEventListener('click', () => { S.susp = b.dataset.susp; ultimaResposta = null; salvar(); renderSuspeitos(); }));
    $$('[data-insistir]', painel).forEach(b => b.addEventListener('click', () => insistir(s, b.dataset.insistir)));
    $$('[data-apresentar]', painel).forEach(b => b.addEventListener('click', () => escolherPista(
      `Qual pista desmente esta fala de ${s.nome.split(' ')[0]}?`,
      id => apresentar(s, b.dataset.apresentar, id),
      true
    )));
  }
  function insistir(s, fid) {
    const f = s.falas.find(x => x.id === fid);
    if (!f || !f.insistir) return;
    S.insistidas[fid] = true;
    const notas = aplicar(f.insistir.efeito);
    salvar();
    renderSuspeitos();
    if (notas.length) aviso(notas.join(' '));
  }
  function apresentar(s, fid, pid) {
    const f = s.falas.find(x => x.id === fid);
    if (!f) return;
    if (f.contra && f.contra.pistas.includes(pid)) {
      S.falas[fid] = true;
      ultimaResposta = null;
      const notas = aplicar(f.contra.efeito);
      salvar();
      renderSuspeitos();
      abrir({
        html: `<span class="etiqueta">Interrogatório · ${esc(s.nome)}</span>
          <span class="carimbo-grande">Contradição!</span>
          <div class="papel-texto"><p><i>“${esc(f.texto)}”</i></p><p>${esc(f.contra.resposta)}</p></div>
          ${notas.map(n => `<p><b>${esc(n)}</b></p>`).join('')}`,
        botoes: [{ texto: 'Continuar', classe: 'ambar' }]
      });
    } else {
      ultimaResposta = { fala: fid, texto: s.desvios[Math.floor(Math.random() * s.desvios.length)] };
      renderSuspeitos();
      aviso('Essa pista não desmente essa fala. Sem problema: tente outra.');
    }
  }
  function escolherPista(titulo, aoEscolher, comDeducoes) {
    const pistas = S.pistas.map(item);
    const deds = comDeducoes ? S.deducoes.map(item) : [];
    if (!pistas.length && !deds.length) { aviso('Você ainda não tem pistas. Examine as cenas primeiro.'); return; }
    const linha = p => `<li><button type="button" data-escolha="${p.id}"><b>${esc(p.nome)}</b><small>${esc(p.texto)}</small></button></li>`;
    abrir({
      html: `<span class="etiqueta">Caderno do detetive</span><h2 id="janela-titulo">${esc(titulo)}</h2>
        <ul class="lista-escolha">
          ${deds.length ? '<li class="grupo">Deduções</li>' + deds.map(linha).join('') : ''}
          <li class="grupo">Pistas</li>${pistas.map(linha).join('')}
        </ul>`,
      botoes: [{ texto: 'Cancelar' }]
    });
    $$('[data-escolha]', janela).forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.escolha;
      fechar();
      aoEscolher(id);
    }));
  }

  /* ==========================================================
     MURAL — fio vermelho entre duas pistas gera deduções
     ========================================================== */
  let selecionado = null, fiosNovos = new Set(), observador = null;
  function renderMural() {
    const painel = $('#painel-mural');
    const giro = id => { let h = 0; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) | 0; return ((Math.abs(h) % 7) - 3) * 0.6; };
    const cartao = p => `<button class="cartao ${p.tipo === 'deducao' ? 'deducao' : p.tipo === 'depoimento' ? 'depoimento' : ''}" type="button"
        data-cartao="${p.id}" aria-pressed="${selecionado === p.id}" style="--r:${giro(p.id)}deg">
        <span class="tipo">${TIPO_NOME[p.tipo]}</span><strong>${esc(p.nome)}</strong><span>${esc(p.texto)}</span></button>`;
    const cartoes = [...S.pistas.map(item), ...S.deducoes.map(item)];

    painel.innerHTML = `
      <p class="mural-ajuda">Clique em um cartão e depois em outro para ligá-los com o <b style="color:#ff6b62">fio vermelho</b>. Se as duas coisas se relacionam, nasce uma <b style="color:#f2cf5b">dedução</b>. Deduções também podem ser ligadas a pistas. Ligação errada não tem castigo.</p>
      <div class="mural" id="mural">
        <svg class="fios" id="fios" aria-hidden="true"></svg>
        ${cartoes.length ? cartoes.map(cartao).join('') : '<p class="mural-vazio">O mural está vazio. Examine as cenas para conseguir pistas.</p>'}
      </div>`;

    $$('[data-cartao]', painel).forEach(b => b.addEventListener('click', () => clicarCartao(b.dataset.cartao)));
    desenharFios();
    if (observador) observador.disconnect();
    if ('ResizeObserver' in window) { observador = new ResizeObserver(() => desenharFios(true)); observador.observe($('#mural')); }
  }
  function desenharFios(semAnimar) {
    const mural = $('#mural'), svg = $('#fios');
    if (!mural || !svg) return;
    const base = mural.getBoundingClientRect();
    const ponto = id => {
      const el = mural.querySelector(`[data-cartao="${id}"]`);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: r.left - base.left + r.width / 2, y: r.top - base.top + 2 };
    };
    svg.setAttribute('viewBox', `0 0 ${base.width} ${base.height}`);
    svg.innerHTML = S.deducoes.flatMap(did => {
      const d = DED[did], fim = ponto(did);
      return [d.a, d.b].map(o => {
        const ini = ponto(o);
        if (!ini || !fim) return '';
        const meioX = (ini.x + fim.x) / 2, meioY = Math.max(ini.y, fim.y) + Math.min(60, Math.abs(ini.x - fim.x) * .18 + 24);
        const novo = !semAnimar && fiosNovos.has(did) && !calmo;
        return `<path class="${novo ? 'novo' : ''}" data-de="${o}" data-para="${did}" d="M${ini.x.toFixed(1)} ${ini.y.toFixed(1)} Q${meioX.toFixed(1)} ${meioY.toFixed(1)} ${fim.x.toFixed(1)} ${fim.y.toFixed(1)}"/>`;
      });
    }).join('');
    if (!semAnimar) fiosNovos.clear();
    realcarFios();
  }
  function realcarFios() {
    const svg = $('#fios');
    if (!svg) return;
    svg.classList.toggle('foco', !!selecionado);
    $$('path', svg).forEach(p => p.classList.toggle('ativo', !!selecionado && (p.dataset.de === selecionado || p.dataset.para === selecionado)));
  }
  function clicarCartao(id) {
    if (!selecionado) { selecionado = id; marcarSelecao(); return; }
    if (selecionado === id) { selecionado = null; marcarSelecao(); return; }
    const a = selecionado, b = id;
    selecionado = null;
    const d = C.deducoes.find(x => (x.a === a && x.b === b) || (x.a === b && x.b === a));
    if (d && S.deducoes.includes(d.id)) { marcarSelecao(); aviso('Você já ligou essas duas. Veja a dedução no mural.'); return; }
    if (d) {
      S.deducoes.push(d.id);
      fiosNovos.add(d.id);
      salvar();
      renderMural();
      atualizarTopo();
      const novo = $(`[data-cartao="${d.id}"]`);
      if (novo) { novo.classList.add('brilho'); novo.scrollIntoView({ block: 'nearest', behavior: calmo ? 'auto' : 'smooth' }); }
      abrir({
        html: `${icone('deducao')}<span class="etiqueta">Nova dedução</span><h2 id="janela-titulo">${esc(d.nome)}</h2>
          <div class="papel-texto"><p>${esc(d.texto)}</p></div>
          <p style="font-size:13px;color:#5a4a2e">${esc(item(d.a).nome)} + ${esc(item(d.b).nome)}</p>`,
        botoes: [{ texto: 'Anotar', classe: 'ambar' }],
        depois: () => { if (linhaLiberada() && !S.linhaOk && !S.avisouLinha) { S.avisouLinha = true; salvar(); aviso('A Linha do tempo foi liberada! Organize os fatos.'); } }
      });
      return;
    }
    marcarSelecao();
    [a, b].forEach(x => {
      const el = $(`[data-cartao="${x}"]`);
      if (!el) return;
      el.classList.remove('treme'); void el.offsetWidth; el.classList.add('treme');
    });
    aviso('Essas duas não se ligam… pelo menos não ainda.');
  }
  function marcarSelecao() { $$('[data-cartao]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.cartao === selecionado))); realcarFios(); }

  /* ==========================================================
     LINHA DO TEMPO
     ========================================================== */
  const EVENTOS = C.linha.eventos;
  const linhaLiberada = () => C.linha.requer.every(tem);
  function embaralhar() {
    const ids = EVENTOS.map(e => e.id);
    do {
      for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
    } while (ids.every((id, i) => id === EVENTOS[i].id));
    return ids;
  }
  function renderLinha() {
    const painel = $('#painel-linha');
    if (!linhaLiberada() && !S.linhaOk) {
      painel.innerHTML = `<div class="trava"><strong>🔒 Ainda faltam peças</strong>
        Para montar a linha do tempo você precisa de:
        <ul>${C.linha.requer.map(id => { const p = item(id), ok = tem(id); return `<li class="${ok ? 'ok' : ''}">${ok ? '✓' : '○'} ${ok ? esc(p.nome) : (DED[id] ? 'Uma dedução sobre o horário' : 'Uma pista ainda escondida')}</li>`; }).join('')}</ul></div>`;
      return;
    }
    if (!S.ordem || S.ordem.length !== EVENTOS.length) { S.ordem = embaralhar(); salvar(); }
    const ev = id => EVENTOS.find(e => e.id === id);
    painel.innerHTML = `
      <p class="linha-ajuda">${S.linhaOk ? 'Linha do tempo resolvida. Agora você sabe exatamente o que aconteceu, e quando.' : 'Ponha os acontecimentos na ordem em que aconteceram, do primeiro (em cima) ao último. Arraste os cartões ou use as setas. Use as horas que você descobriu nas pistas.'}</p>
      <ol class="linha ${S.linhaOk ? 'resolvida' : ''}" id="linha">
        ${S.ordem.map((id, i) => `<li class="evento" data-ev="${id}" ${S.linhaOk ? '' : 'draggable="true"'}>
          ${S.linhaOk ? `<span class="hora">${esc(ev(id).hora)}</span>` : '<span class="alca" aria-hidden="true">⠿</span>'}
          <span class="txt">${esc(ev(id).texto)}</span>
          ${S.linhaOk ? '' : `<span class="mover">
            <button type="button" data-mover="-1" data-i="${i}" aria-label="Subir: ${esc(ev(id).texto)}" ${i === 0 ? 'disabled' : ''}>▲</button>
            <button type="button" data-mover="1" data-i="${i}" aria-label="Descer: ${esc(ev(id).texto)}" ${i === S.ordem.length - 1 ? 'disabled' : ''}>▼</button></span>`}
        </li>`).join('')}
      </ol>
      <div class="linha-acoes">
        ${S.linhaOk ? '<button class="btn ambar" type="button" data-ir="acusar">Ir para a acusação →</button>' : '<button class="btn ambar" type="button" id="conferir">Conferir a ordem</button>'}
      </div>`;

    $$('[data-mover]', painel).forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.i, j = i + (+b.dataset.mover);
      [S.ordem[i], S.ordem[j]] = [S.ordem[j], S.ordem[i]];
      salvar(); renderLinha();
      const alvo = $(`[data-i="${j}"][data-mover="${b.dataset.mover}"]`) || $(`[data-i="${j}"]`);
      alvo && !alvo.disabled ? alvo.focus() : ($(`[data-i="${j}"]:not([disabled])`) || {}).focus?.();
    }));
    const ir = $('[data-ir]', painel);
    if (ir) ir.addEventListener('click', () => irPara('acusar'));
    const conf = $('#conferir', painel);
    if (conf) conf.addEventListener('click', conferirLinha);

    // arrastar e soltar (mouse)
    let arrastado = null;
    $$('.evento[draggable]', painel).forEach(el => {
      el.addEventListener('dragstart', e => { arrastado = el.dataset.ev; el.classList.add('arrastando'); e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', arrastado); } catch { /* ok */ } });
      el.addEventListener('dragend', () => { el.classList.remove('arrastando'); $$('.evento').forEach(x => x.classList.remove('sobre')); });
      el.addEventListener('dragover', e => { e.preventDefault(); el.classList.add('sobre'); });
      el.addEventListener('dragleave', () => el.classList.remove('sobre'));
      el.addEventListener('drop', e => {
        e.preventDefault();
        const alvo = el.dataset.ev;
        if (!arrastado || arrastado === alvo) return;
        const de = S.ordem.indexOf(arrastado), para = S.ordem.indexOf(alvo);
        S.ordem.splice(de, 1);
        S.ordem.splice(para, 0, arrastado);
        salvar(); renderLinha();
      });
    });
  }
  function conferirLinha() {
    const certos = S.ordem.filter((id, i) => id === EVENTOS[i].id).length;
    if (certos === EVENTOS.length) {
      S.linhaOk = true;
      salvar();
      renderLinha();
      atualizarTopo();
      abrir({
        html: `<span class="etiqueta">Linha do tempo</span><span class="carimbo-grande ok">Confere!</span>
          <div class="papel-texto">${EVENTOS.map(e => `<p><b>${esc(e.hora)}</b> · ${esc(e.texto)}</p>`).join('')}</div>
          <p>A aba <b>Acusar</b> está liberada. Quando tiver certeza, aponte o culpado.</p>`,
        botoes: [{ texto: 'Revisar' }, { texto: 'Ir para a acusação', classe: 'ambar', acao: () => irPara('acusar') }]
      });
    } else {
      aviso(`${certos} de ${EVENTOS.length} acontecimentos estão no lugar certo. Revise as horas nas pistas.`);
    }
  }

  /* ==========================================================
     ACUSAÇÃO
     ========================================================== */
  function renderAcusar() {
    const painel = $('#painel-acusar');
    if (S.resolvido) {
      painel.innerHTML = `<div class="trava"><strong>✓ Caso resolvido</strong>
        <div class="distintivos" style="justify-content:center">${[0, 1, 2].map(i => `<i class="${i < S.distintivos ? '' : 'apagado'}"></i>`).join('')}</div>
        Você ganhou ${S.distintivos} de 3 distintivos.<div class="linha-acoes" style="justify-content:center">
        <button class="btn ambar" type="button" id="ver-final">Reler o desfecho</button>
        <button class="btn" type="button" id="recomecar">Jogar de novo</button>
        <a class="btn" href="./">Voltar ao arquivo</a></div></div>`;
      $('#ver-final').addEventListener('click', mostrarFinal);
      $('#recomecar').addEventListener('click', confirmarRecomeco);
      return;
    }
    if (S.cred <= 0) {
      painel.innerHTML = `<div class="trava"><strong>Caso arquivado</strong>
        Depois de três acusações erradas, o caso saiu das suas mãos. Recomece e investigue com mais calma.
        <div class="linha-acoes" style="justify-content:center"><button class="btn ambar" type="button" id="recomecar">Recomeçar o caso</button>
        <a class="btn" href="./">Voltar ao arquivo</a></div></div>`;
      $('#recomecar').addEventListener('click', confirmarRecomeco);
      return;
    }
    if (!S.linhaOk) {
      painel.innerHTML = `<div class="trava"><strong>🔒 Cedo demais para acusar</strong>
        Um bom detetive só aponta o dedo quando entende a história inteira.<br>Monte a <b>Linha do tempo</b> primeiro.</div>`;
      return;
    }
    const A = C.acusacao;
    const provas = S.pistas.map(item);
    painel.innerHTML = `
      <p class="dica-painel">Escolha <b>quem</b>, <b>como</b> e <b>a prova decisiva</b>. Cada acusação errada custa uma estrela de credibilidade (você tem <b id="cred-restante">${S.cred}</b>).</p>
      <form class="acusar" id="form-acusar">
        <fieldset><legend>1. ${esc(A.pergunta || `Quem matou ${C.vitima || 'a vítima'}?`)}</legend>
          <div class="opcoes">${C.suspeitos.map(s => `<label class="opcao"><input type="radio" name="quem" value="${s.id}">${retrato(s.retrato)}<span><b>${esc(s.nome)}</b><br><small>${esc(s.papel)}</small></span></label>`).join('')}</div>
        </fieldset>
        <fieldset><legend>2. Como foi?</legend>
          <div class="opcoes largas">${ordemComo().map(k => `<label class="opcao"><input type="radio" name="como" value="${k.id}"><span>${esc(k.texto)}</span></label>`).join('')}</div>
        </fieldset>
        <fieldset><legend>3. Qual é a prova decisiva?</legend>
          <div class="opcoes">${provas.map(p => `<label class="opcao"><input type="radio" name="prova" value="${p.id}"><span><b>${esc(p.nome)}</b></span></label>`).join('')}</div>
        </fieldset>
        <div class="linha-acoes"><button class="btn perigo" type="submit">⚖️ Fazer a acusação</button></div>
      </form>`;
    $('#form-acusar').addEventListener('submit', e => {
      e.preventDefault();
      const f = new FormData(e.target);
      const quem = f.get('quem'), como = f.get('como'), prova = f.get('prova');
      if (!quem || !como || !prova) { aviso('Escolha uma opção em cada uma das três partes.'); return; }
      acusar(quem, como, prova);
    });
  }
  // As versões de "como foi" aparecem embaralhadas (a certa não pode ser sempre a primeira).
  function ordemComo() {
    const ids = C.acusacao.como.map(k => k.id);
    if (!S.ordemComo || S.ordemComo.length !== ids.length || !ids.every(id => S.ordemComo.includes(id))) {
      S.ordemComo = ids.slice();
      for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [S.ordemComo[i], S.ordemComo[j]] = [S.ordemComo[j], S.ordemComo[i]]; }
      salvar();
    }
    return S.ordemComo.map(id => C.acusacao.como.find(k => k.id === id));
  }
  function acusar(quem, como, prova) {
    const A = C.acusacao;
    const k = A.como.find(x => x.id === como);
    let erro = null;
    if (quem !== A.culpado) erro = A.errosSuspeito[quem] || 'Essa pessoa tem álibi para a hora do crime.';
    else if (!k.certo) erro = k.erro;
    else if (prova !== A.prova) erro = A.erroProva;

    if (!erro) {
      const dicasPesadas = S.dicas >= 4 ? 1 : 0;
      S.distintivos = Math.max(1, 3 - S.erros - dicasPesadas);
      S.resolvido = true;
      const resolvidos = store.get('resolvidos', {});
      resolvidos[C.id] = Math.max(resolvidos[C.id] || 0, S.distintivos);
      store.set('resolvidos', resolvidos);
      salvar();
      renderAcusar();
      atualizarTopo();
      mostrarFinal();
      return;
    }
    S.cred--;
    S.erros++;
    salvar();
    atualizarTopo();
    const restante = $('#cred-restante');
    if (restante) restante.textContent = S.cred;
    if (S.cred <= 0) {
      abrir({
        html: `<span class="etiqueta">Tribunal de Porto Cinza</span><span class="carimbo-grande">Caso arquivado</span>
          <div class="papel-texto"><p>${esc(erro)}</p><p>Depois de três acusações erradas, o delegado tira o caso das suas mãos. O culpado continua lá fora, na chuva.</p></div>`,
        botoes: [{ texto: 'Voltar ao arquivo', acao: () => { location.href = './'; } }, { texto: 'Recomeçar o caso', classe: 'ambar', acao: recomecar }]
      });
      renderAcusar();
      return;
    }
    abrir({
      html: `<span class="etiqueta">Tribunal de Porto Cinza</span><span class="carimbo-grande">Não se sustenta</span>
        <div class="papel-texto"><p>${esc(erro)}</p></div>
        <p>Credibilidade restante: <b>${S.cred} de 3</b>. Revise o mural e tente de novo.</p>`,
      botoes: [{ texto: 'Voltar à investigação', classe: 'ambar' }]
    });
  }
  function mostrarFinal() {
    const F = C.final;
    abrir({
      html: `<span class="etiqueta">Caso Nº ${esc(C.id)} · ${esc(C.titulo)}</span>
        <h2 id="janela-titulo">${esc(F.titulo)}</h2>
        <span class="carimbo-grande ok">Resolvido</span>
        <div class="distintivos">${[0, 1, 2].map(i => `<i class="${i < S.distintivos ? '' : 'apagado'}"></i>`).join('')}</div>
        <div class="papel-texto">${F.paragrafos.map(p => `<p>${esc(p)}</p>`).join('')}</div>
        <p><b>${esc(F.licao)}</b></p>
        <p style="font-size:13px;color:#5a4a2e">Distintivos: ${S.distintivos} de 3 · acusações erradas: ${S.erros} · dicas usadas: ${S.dicas}${S.distintivos < 3 ? ' · Para 3 distintivos: nenhuma acusação errada e no máximo 3 dicas.' : ''}</p>`,
      botoes: [{ texto: 'Jogar de novo', acao: confirmarRecomeco }, { texto: 'Voltar ao arquivo', classe: 'ambar', acao: () => { location.href = './'; } }]
    });
  }

  /* ==========================================================
     DICAS, INTRODUÇÃO E RECOMEÇO
     ========================================================== */
  function dica() {
    const P = C.parceiro;
    const i = C.dicas.findIndex(d => !d.feito(J));
    if (i < 0) { aviso('Caso resolvido! Nada mais a sugerir, detetive.'); return; }
    const d = C.dicas[i];
    const nivel = S.dicaNivel[i] || 0;
    if (nivel === 0) { S.dicaNivel[i] = 1; S.dicas++; salvar(); }
    const mostrar = () => {
      const direto = (S.dicaNivel[i] || 0) >= 2;
      abrir({
        html: `<div class="parceiro">${retrato(P.retrato)}<div>
            <span class="etiqueta">${esc(P.nome)}</span>
            <h2 id="janela-titulo">${direto ? 'Vou ser direto' : 'Uma ideia…'}</h2>
            <div class="papel-texto"><p>${esc(direto ? d.direto : d.vago)}</p></div></div></div>
          <p style="font-size:12.5px;color:#5a4a2e">Dicas usadas: ${S.dicas}. Usar 4 ou mais custa um distintivo no final.</p>`,
        botoes: direto ? [{ texto: 'Valeu, sargento', classe: 'ambar' }] : [
          { texto: 'Mais direto, por favor', manter: true, acao: () => { S.dicaNivel[i] = 2; S.dicas++; salvar(); mostrar(); } },
          { texto: 'Entendi', classe: 'ambar' }
        ]
      });
    };
    mostrar();
  }
  function mostrarIntro() {
    const I = C.introducao, P = C.parceiro;
    abrir({
      html: `<span class="etiqueta">Caso Nº ${esc(C.id)} · ${esc(C.cidade)}</span>
        <h2 id="janela-titulo">${esc(I.titulo)}</h2>
        <div class="papel-texto">${I.paragrafos.map(p => `<p>${esc(p)}</p>`).join('')}</div>
        <div class="parceiro" style="margin-top:10px">${retrato(P.retrato)}<p><b>${esc(P.nome)}:</b> “${esc(P.boasVindas)}”</p></div>
        <p style="font-size:13px;color:#5a4a2e">Como jogar: examine as <b>Cenas</b>, interrogue os <b>Suspeitos</b>, ligue pistas no <b>Mural</b>, monte a <b>Linha do tempo</b> e faça a <b>Acusação</b>. O progresso é salvo neste navegador.</p>`,
      botoes: S.intro
        ? [{ texto: 'Recomeçar o caso', classe: 'perigo', acao: confirmarRecomeco }, { texto: 'Voltar ao caso', classe: 'ambar' }]
        : [{ texto: 'Começar a investigação', classe: 'ambar' }],
      depois: () => { if (!S.intro) { S.intro = true; salvar(); } }
    });
  }
  function confirmarRecomeco() {
    abrir({
      html: `<span class="etiqueta">Recomeçar</span><h2 id="janela-titulo">Começar o caso do zero?</h2>
        <p>Todas as pistas, deduções e respostas deste caso serão apagadas. Os distintivos que você já ganhou no arquivo continuam lá.</p>`,
      botoes: [{ texto: 'Cancelar' }, { texto: 'Sim, recomeçar', classe: 'perigo', acao: recomecar }]
    });
  }
  function recomecar() {
    S = novoEstado();
    salvar();
    selecionado = null; ultimaResposta = null;
    irPara('cenas');
    mostrarIntro();
  }

  /* ---------- Som de chuva (Web Audio, ruído filtrado) ---------- */
  let audio = null;
  function alternarSom() {
    const btn = $('#btn-som');
    if (!audio) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) { aviso('Este navegador não toca o som da chuva.'); return; }
      const ctx = new Ctx();
      const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const dados = buf.getChannelData(0);
      let ultimo = 0;
      for (let i = 0; i < dados.length; i++) { const b = Math.random() * 2 - 1; ultimo = (ultimo + 0.04 * b) / 1.04; dados[i] = ultimo * 3.2 + b * 0.05; }
      const fonte = ctx.createBufferSource(); fonte.buffer = buf; fonte.loop = true;
      const filtro = ctx.createBiquadFilter(); filtro.type = 'lowpass'; filtro.frequency.value = 1400;
      const ganho = ctx.createGain(); ganho.gain.value = 0;
      fonte.connect(filtro).connect(ganho).connect(ctx.destination);
      fonte.start();
      audio = { ctx, ganho, ligado: false };
    }
    audio.ligado = !audio.ligado;
    if (audio.ctx.state === 'suspended') audio.ctx.resume();
    audio.ganho.gain.setTargetAtTime(audio.ligado ? 0.35 : 0, audio.ctx.currentTime, 0.4);
    btn.setAttribute('aria-pressed', String(audio.ligado));
    btn.textContent = audio.ligado ? '🔊 Chuva' : '🔇 Chuva';
  }

  /* ---------- Início ---------- */
  document.title = `Caso Nº ${C.id}: ${C.titulo} | Sombra de Dúvida | TECH TEACH`;
  $('#caso-num').textContent = `Caso Nº ${C.id} · ${C.dificuldade}`;
  $('#caso-titulo').textContent = C.titulo;
  $('#btn-dica').addEventListener('click', dica);
  $('#btn-som').addEventListener('click', alternarSom);
  $('#btn-reler').addEventListener('click', mostrarIntro);
  irPara(S.aba);
  if (!S.intro) mostrarIntro();
})();
