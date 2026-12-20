/* ==========================================================
   TecOS — o computador da perícia digital (Sombra de Dúvida · Modo Cibersegurança)
   Núcleo: boot, login, área de trabalho, janelas, barra de tarefas, menu Tec,
   notificações, diálogo do sistema, estado salvo, evidências e fichas.
   Os apps ficam em js/apps/ e se registram com TecOS.registrarApp().
   Nada aqui é de um caso específico: os dados vêm de window.CASO_CIBER.
   ========================================================== */
window.TecOS = (() => {
  'use strict';
  const C = window.CASO_CIBER;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* Escapa e põe domínios, e-mails e IPs em fonte mono (na fonte normal, "1" e "l" se confundem). */
  const realcar = s => esc(s).replace(/\b[\w.-]+@[\w-]+(?:\.[\w-]+)+\b|\b(?:[a-z0-9-]+\.)+(?:com|net|org|br)\b(?:\/\S*)?|\b\d{1,3}(?:\.\d{1,3}){3}\b/gi, m => `<code class="dom">${m}</code>`);
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const celular = () => matchMedia('(max-width: 760px)').matches;

  /* ---------- Armazenamento ---------- */
  const store = {
    get(k, padrao) { try { const v = localStorage.getItem('sombra:ciber:' + k); return v === null ? padrao : JSON.parse(v); } catch { return padrao; } },
    set(k, v) { try { localStorage.setItem('sombra:ciber:' + k, JSON.stringify(v)); } catch { /* sem armazenamento */ } }
  };
  const novoEstado = () => ({
    logado: false, intro: false, evid: [], concl: [], fichas: [...(C.fichasIniciais || [])], fichasLidas: [],
    cred: 3, erros: 0, dicas: 0, dicaNivel: {}, resolvido: false, distintivos: 0, chat: [], apps: {}
  });
  let S = Object.assign(novoEstado(), store.get('caso:' + C.id, {}));
  const salvar = () => store.set('caso:' + C.id, S);
  /* Cada app guarda o que quiser em TecOS.dados('id') — também é salvo. */
  const dados = id => (S.apps[id] = S.apps[id] || {});

  /* ---------- Eventos simples ---------- */
  const ouvintes = [];
  const on = fn => ouvintes.push(fn);
  const avisar = tipo => ouvintes.forEach(fn => { try { fn(tipo); } catch (e) { console.error(e); } });

  /* ---------- Evidências, conclusões e fichas ---------- */
  const EV = C.evidencias, CONC = Object.fromEntries(C.conclusoes.map(c => [c.id, c]));
  const tem = id => S.evid.includes(id) || S.concl.includes(id);
  const item = id => EV[id] ? { id, tipo: 'evidencia', ...EV[id] } : CONC[id] ? { id, tipo: 'conclusao', ...CONC[id] } : null;

  function liberarFichas(ids) {
    (ids || []).forEach(f => {
      if (!C.fichas[f] || S.fichas.includes(f)) return;
      S.fichas.push(f);
      notificar({ icone: '📘', titulo: 'Nova ficha do perito', texto: C.fichas[f].titulo, app: 'fichas', arg: f });
    });
  }
  function evidencia(id) {
    if (!EV[id]) return false;
    if (S.evid.includes(id)) { notificar({ icone: '📎', titulo: 'Já registrada', texto: EV[id].nome }); return false; }
    S.evid.push(id);
    salvar();
    notificar({ icone: '📎', titulo: 'Evidência registrada', texto: EV[id].nome, app: 'relatorio', destaque: true });
    liberarFichas(EV[id].fichas);
    salvar();
    atualizarBandeja();
    avisar('evidencia');
    return true;
  }
  function conclusao(id) {
    if (!CONC[id] || S.concl.includes(id)) return false;
    S.concl.push(id);
    salvar();
    atualizarBandeja();
    avisar('conclusao');
    return true;
  }
  /* Botão padrão "Registrar evidência" que os apps colocam no HTML. */
  const botaoEvidencia = id => !EV[id] ? '' : S.evid.includes(id)
    ? `<span class="evid-ok">✓ Evidência registrada: ${esc(EV[id].nome)}</span>`
    : `<button class="btn evid" type="button" data-evid="${id}">📎 Registrar evidência</button>`;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-evid]');
    if (!b) return;
    evidencia(b.dataset.evid);
    b.outerHTML = botaoEvidencia(b.dataset.evid);
  });

  /* ---------- Área de transferência do TecOS ---------- */
  let clip = '';
  function copiar(texto) {
    clip = String(texto);
    try { navigator.clipboard && navigator.clipboard.writeText(clip).catch(() => {}); } catch { /* ok */ }
    notificar({ icone: '📋', titulo: 'Copiado', texto: clip.length > 60 ? clip.slice(0, 57) + '…' : clip });
  }

  /* ---------- Notificações ---------- */
  function notificar({ icone = 'ℹ️', titulo = '', texto = '', app, arg, destaque }) {
    const caixa = $('#notificacoes');
    if (!caixa) return;
    const el = document.createElement(app ? 'button' : 'div');
    if (app) el.type = 'button';
    el.className = 'notif' + (destaque ? ' destaque' : '');
    el.innerHTML = `<span class="notif-ico" aria-hidden="true">${icone}</span><span><b>${esc(titulo)}</b><small>${realcar(texto)}</small></span>`;
    if (app) el.addEventListener('click', () => { abrirApp(app, arg); el.remove(); });
    caixa.appendChild(el);
    while (caixa.children.length > 4) caixa.firstElementChild.remove();
    setTimeout(() => { el.classList.add('saindo'); setTimeout(() => el.remove(), 400); }, 4600);
  }

  /* ---------- Diálogo do sistema ---------- */
  const sis = $('#sis');
  let aoFechar = null;
  function dialogo({ html, botoes = [{ texto: 'OK', classe: 'azul' }], depois, classe = '' }) {
    sis.className = 'sis ' + classe;
    $('#sis-corpo').innerHTML = html;
    const caixa = $('#sis-botoes');
    caixa.innerHTML = '';
    botoes.forEach(b => {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'btn ' + (b.classe || '');
      el.textContent = b.texto;
      el.addEventListener('click', () => {
        if (b.manter) { b.acao && b.acao(); return; }
        fecharDialogo();
        b.acao && b.acao();
      });
      caixa.appendChild(el);
    });
    aoFechar = depois || null;
    if (!sis.open) sis.showModal();
    const alvo = $('[data-foco]', sis) || caixa.querySelector('.btn.azul') || caixa.querySelector('.btn');
    alvo && alvo.focus();
    sis.scrollTop = 0;
  }
  function fecharDialogo() {
    if (!sis.open) return;
    const f = aoFechar; aoFechar = null;
    sis.close();
    f && f();
  }
  sis.addEventListener('close', () => { if (sis.open) return; const f = aoFechar; aoFechar = null; f && f(); });
  sis.addEventListener('click', e => { if (e.target === sis) fecharDialogo(); });

  /* ---------- Apps e janelas ---------- */
  const apps = {}, ordemApps = [];
  const janelas = {};
  let zTopo = 10, cascata = 0;

  function registrarApp(def) {
    apps[def.id] = def;
    ordemApps.push(def.id);
  }
  const icone = app => `<span class="ico" style="--c1:${app.cor || '#3d9bff'};--c2:${app.cor2 || '#123'}" aria-hidden="true">${app.icone || '▣'}</span>`;

  function abrirApp(id, arg) {
    const app = apps[id];
    if (!app) return null;
    fecharMenu();
    let w = janelas[id];
    if (w) {
      w.el.hidden = false;
      w.min = false;
      focar(w);
      if (arg !== undefined && app.receber) app.receber(w, arg);
      atualizarBarra();
      return w;
    }
    const el = document.createElement('section');
    el.className = 'win';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', app.nome);
    el.innerHTML = `
      <header class="win-barra">
        ${icone(app)}<span class="win-titulo">${esc(app.nome)}</span><span class="win-sub"></span>
        <span class="win-ctrl">
          <button type="button" data-ctrl="min" aria-label="Minimizar">─</button>
          <button type="button" data-ctrl="max" aria-label="Maximizar">▢</button>
          <button type="button" data-ctrl="fechar" aria-label="Fechar ${esc(app.nome)}">✕</button>
        </span>
      </header>
      <div class="win-corpo"></div>
      <span class="win-redim" aria-hidden="true"></span>`;
    const area = $('#area');
    const [lw, lh] = app.tamanho || [760, 500];
    const A = area.getBoundingClientRect();
    const larg = Math.min(lw, A.width - 20), alt = Math.min(lh, A.height - 20);
    const x = Math.max(8, Math.min(A.width - larg - 8, (A.width - larg) / 2 + (cascata % 6) * 28 - 70));
    const y = Math.max(8, Math.min(A.height - alt - 8, (A.height - alt) / 2 + (cascata % 6) * 24 - 50));
    cascata++;
    Object.assign(el.style, { left: x + 'px', top: y + 'px', width: larg + 'px', height: alt + 'px' });
    area.appendChild(el);
    w = { id, app, el, corpo: $('.win-corpo', el), min: false, max: false, sub: t => { $('.win-sub', el).textContent = t ? ' · ' + t : ''; } };
    janelas[id] = w;
    ligarJanela(w);
    focar(w);
    try {
      app.abrir(w);
      if (arg !== undefined && app.receber) app.receber(w, arg);
    } catch (e) { console.error(e); w.corpo.innerHTML = `<p class="vazio">Erro ao abrir ${esc(app.nome)}.</p>`; }
    if (!calmo) el.classList.add('abrindo');
    atualizarBarra();
    return w;
  }
  function fecharApp(id) {
    const w = janelas[id];
    if (!w) return;
    w.app.fechar && w.app.fechar(w);
    w.el.remove();
    delete janelas[id];
    atualizarBarra();
    const resto = Object.values(janelas).filter(j => !j.min).sort((a, b) => b.el.style.zIndex - a.el.style.zIndex)[0];
    resto && focar(resto);
  }
  function focar(w) {
    Object.values(janelas).forEach(j => j.el.classList.toggle('ativa', j === w));
    w.el.style.zIndex = ++zTopo;
    atualizarBarra();
  }
  function minimizar(w) { w.min = true; w.el.hidden = true; w.el.classList.remove('ativa'); atualizarBarra(); }
  function maximizar(w) { w.max = !w.max; w.el.classList.toggle('max', w.max); w.app.redimensionou && w.app.redimensionou(w); }
  const ativa = () => Object.values(janelas).find(j => j.el.classList.contains('ativa') && !j.min);

  function ligarJanela(w) {
    const el = w.el, barra = $('.win-barra', el);
    el.addEventListener('pointerdown', () => { if (!el.classList.contains('ativa')) focar(w); }, true);
    $$('[data-ctrl]', el).forEach(b => b.addEventListener('click', e => {
      e.stopPropagation();
      const c = b.dataset.ctrl;
      if (c === 'fechar') fecharApp(w.id);
      if (c === 'min') minimizar(w);
      if (c === 'max') maximizar(w);
    }));
    barra.addEventListener('dblclick', e => { if (!e.target.closest('button')) maximizar(w); });
    // arrastar pela barra de título
    barra.addEventListener('pointerdown', e => {
      if (e.button !== 0 || e.target.closest('button') || w.max || celular()) return;
      const A = $('#area').getBoundingClientRect();
      const ox = e.clientX - el.offsetLeft, oy = e.clientY - el.offsetTop;
      barra.setPointerCapture(e.pointerId);
      el.classList.add('movendo');
      const mover = ev => {
        el.style.left = Math.max(-el.offsetWidth + 80, Math.min(A.width - 80, ev.clientX - ox)) + 'px';
        el.style.top = Math.max(0, Math.min(A.height - 36, ev.clientY - oy)) + 'px';
      };
      const soltar = () => { el.classList.remove('movendo'); barra.removeEventListener('pointermove', mover); barra.removeEventListener('pointerup', soltar); barra.removeEventListener('pointercancel', soltar); };
      barra.addEventListener('pointermove', mover);
      barra.addEventListener('pointerup', soltar);
      barra.addEventListener('pointercancel', soltar);
    });
    // redimensionar pelo canto
    const canto = $('.win-redim', el);
    canto.addEventListener('pointerdown', e => {
      if (w.max || celular()) return;
      e.preventDefault();
      canto.setPointerCapture(e.pointerId);
      const x0 = e.clientX, y0 = e.clientY, w0 = el.offsetWidth, h0 = el.offsetHeight;
      const mover = ev => {
        el.style.width = Math.max(w.app.minimo?.[0] || 320, w0 + ev.clientX - x0) + 'px';
        el.style.height = Math.max(w.app.minimo?.[1] || 220, h0 + ev.clientY - y0) + 'px';
      };
      const soltar = () => { canto.removeEventListener('pointermove', mover); canto.removeEventListener('pointerup', soltar); w.app.redimensionou && w.app.redimensionou(w); };
      canto.addEventListener('pointermove', mover);
      canto.addEventListener('pointerup', soltar);
    });
  }

  /* ---------- Barra de tarefas e bandeja ---------- */
  function atualizarBarra() {
    const caixa = $('#barra-janelas');
    if (!caixa) return;
    const atual = ativa();
    caixa.innerHTML = Object.values(janelas).map(w =>
      `<button type="button" class="barra-win ${w === atual ? 'ativa' : ''} ${w.min ? 'min' : ''}" data-win="${w.id}" aria-pressed="${w === atual}" title="${esc(w.app.nome)}">${icone(w.app)}<span>${esc(w.app.curto || w.app.nome)}</span></button>`
    ).join('');
    $$('[data-win]', caixa).forEach(b => b.addEventListener('click', () => {
      const w = janelas[b.dataset.win];
      if (!w) return;
      if (w.min) { w.min = false; w.el.hidden = false; focar(w); }
      else if (w === ativa()) minimizar(w);
      else focar(w);
    }));
  }
  function atualizarBandeja() {
    const total = Object.keys(EV).length;
    $('#cont-evid').textContent = S.evid.length;
    $('#cont-evid-total').textContent = '/' + total;
    const cred = $('#cred');
    cred.innerHTML = [0, 1, 2].map(i => `<i class="${i < S.cred ? '' : 'perdida'}"></i>`).join('');
    cred.setAttribute('aria-label', `Credibilidade: ${S.cred} de 3`);
    cred.title = `Credibilidade: ${S.cred} de 3. Cada relatório errado custa uma.`;
  }
  function relogio() {
    const d = new Date();
    $('#relogio').innerHTML = `<b>${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}</b><small>${esc(C.dataCaso)}</small>`;
  }

  /* ---------- Menu Tec ---------- */
  function montarMenu() {
    const menu = $('#menu-tec');
    menu.innerHTML = `
      <div class="menu-topo"><span class="menu-avatar" aria-hidden="true">👤</span><span><b>${esc(C.login.usuario)}</b><small>Delegacia de Porto Cinza · Crimes Digitais</small></span></div>
      <div class="menu-apps">${ordemApps.map(id => `<button type="button" role="menuitem" data-app="${id}">${icone(apps[id])}<span><b>${esc(apps[id].nome)}</b><small>${esc(apps[id].desc || '')}</small></span></button>`).join('')}</div>
      <div class="menu-sis">
        <button type="button" role="menuitem" data-acao="caso">📄 Reler o caso</button>
        <button type="button" role="menuitem" data-acao="recomecar">↺ Recomeçar o caso</button>
        <a role="menuitem" href="./">⏻ Sair para o arquivo</a>
      </div>`;
    $$('[data-app]', menu).forEach(b => b.addEventListener('click', () => abrirApp(b.dataset.app)));
    $('[data-acao="caso"]', menu).addEventListener('click', () => { fecharMenu(); mostrarIntro(); });
    $('[data-acao="recomecar"]', menu).addEventListener('click', () => { fecharMenu(); confirmarRecomeco(); });
  }
  function abrirMenu() { const m = $('#menu-tec'); m.hidden = false; $('#btn-tec').setAttribute('aria-expanded', 'true'); const p = $('button', m); p && p.focus(); }
  function fecharMenu() { const m = $('#menu-tec'); if (!m || m.hidden) return; m.hidden = true; $('#btn-tec').setAttribute('aria-expanded', 'false'); }

  /* ---------- Área de trabalho ---------- */
  function montarDesktop() {
    $('#icones').innerHTML = ordemApps.filter(id => apps[id].desktop !== false).map(id =>
      `<button type="button" class="icone" data-abrir="${id}">${icone(apps[id])}<span>${esc(apps[id].curto || apps[id].nome)}</span></button>`
    ).join('');
    $$('[data-abrir]').forEach(b => b.addEventListener('click', () => abrirApp(b.dataset.abrir)));
    montarMenu();
    $('#btn-tec').addEventListener('click', e => { e.stopPropagation(); $('#menu-tec').hidden ? abrirMenu() : fecharMenu(); });
    document.addEventListener('click', e => { if (!e.target.closest('#menu-tec') && !e.target.closest('#btn-tec')) fecharMenu(); });
    $('#btn-evid').addEventListener('click', () => abrirApp('relatorio'));
    $('#btn-tux').addEventListener('click', () => abrirApp('tux'));
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape' || sis.open) return;
      if (!$('#menu-tec').hidden) { fecharMenu(); $('#btn-tec').focus(); return; }
      const w = ativa();
      if (w && !e.target.closest('input, textarea, select')) fecharApp(w.id);
    });
    atualizarBandeja();
    relogio();
    setInterval(relogio, 15000);
  }

  /* ---------- Boot e login ---------- */
  function boot(depois) {
    const log = $('#boot-log');
    const linhas = [
      'TecOS 3.1 "Pinguim Noturno" · kernel 6.8-pericia',
      '[ ok ] Montando disco cifrado /dev/pericia0',
      '[ ok ] Rede da delegacia: isolada (modo perícia)',
      `[ ok ] Carregando evidências do caso ${C.id}: ${C.empresa}`,
      '[ ok ] Iniciando ferramentas: Wireshark, Nmap, WHOIS, VirusTotal, Splunk, John the Ripper, HIBP, CyberChef',
      '[ ok ] Verificando mandado judicial… válido',
      '[ ok ] Iniciando sessão gráfica'
    ];
    let i = 0, acabou = false, t;
    const fim = () => {
      if (acabou) return;
      acabou = true; clearTimeout(t);
      $('#boot').classList.add('saindo');
      setTimeout(() => { $('#boot').hidden = true; depois(); }, calmo ? 0 : 450);
    };
    $('#boot-pular').addEventListener('click', fim);
    if (calmo || S.logado) { log.textContent = linhas.join('\n'); t = setTimeout(fim, S.logado ? 700 : 1200); return; }
    const passo = () => {
      if (i >= linhas.length) { t = setTimeout(fim, 500); return; }
      log.textContent += (i ? '\n' : '') + linhas[i++];
      t = setTimeout(passo, 260 + Math.random() * 240);
    };
    passo();
  }
  function login(depois) {
    if (S.logado) { depois(); return; }
    const L = C.login;
    $('#login').hidden = false;
    $('#login-nome').textContent = L.usuario;
    $('#login-maquina').textContent = L.maquina;
    $('#postit-senha').textContent = L.senha;
    const campo = $('#login-senha');
    campo.focus();
    $('#login-form').addEventListener('submit', e => {
      e.preventDefault();
      if (campo.value.trim() !== L.senha) {
        $('#login-erro').textContent = 'Senha incorreta. (Olhe o post-it… e prometa nunca fazer isso na vida real.)';
        $('.login-caixa').classList.remove('treme'); void $('.login-caixa').offsetWidth; $('.login-caixa').classList.add('treme');
        return;
      }
      S.logado = true; salvar();
      $('#login').classList.add('saindo');
      setTimeout(() => { $('#login').hidden = true; depois(); }, calmo ? 0 : 400);
    });
  }

  /* ---------- Introdução, recomeço ---------- */
  function mostrarIntro() {
    const I = C.introducao;
    dialogo({
      classe: 'papel',
      html: `<span class="etiqueta">Caso ${esc(C.id)} · ${esc(C.empresa)}</span>
        <h2 id="sis-titulo">${esc(C.titulo)}</h2>
        <p class="sub">${esc(I.titulo)}</p>
        <div class="papel-texto">${I.paragrafos.map(p => `<p>${esc(p)}</p>`).join('')}</div>
        <p class="como">Como jogar: use as ferramentas do TecOS para achar <b>evidências</b> e registrá-las (📎). No <b>Relatório</b>, ligue duas evidências para tirar <b>conclusões</b>. Com as conclusões principais, preencha o relatório final: quem, como, a prova e o que teria evitado. O progresso fica salvo neste navegador.</p>`,
      botoes: S.intro
        ? [{ texto: 'Recomeçar o caso', classe: 'perigo', acao: confirmarRecomeco }, { texto: 'Voltar à perícia', classe: 'azul' }]
        : [{ texto: 'Começar a perícia', classe: 'azul' }],
      depois: () => {
        if (S.intro) return;
        S.intro = true; salvar();
        abrirApp('tux');
        setTimeout(() => abrirApp('tecmail'), calmo ? 0 : 250);
      }
    });
  }
  function confirmarRecomeco() {
    dialogo({
      html: `<span class="etiqueta">Recomeçar</span><h2 id="sis-titulo">Começar a perícia do zero?</h2>
        <p>Evidências, conclusões, fichas e conversas deste caso serão apagadas. Os distintivos que você já ganhou no arquivo continuam lá.</p>`,
      botoes: [{ texto: 'Cancelar' }, { texto: 'Sim, recomeçar', classe: 'perigo', acao: recomecar }]
    });
  }
  function recomecar() {
    const logado = S.logado;
    S = novoEstado();
    S.logado = logado;
    salvar();
    Object.keys(janelas).forEach(fecharApp);
    atualizarBandeja();
    avisar('recomeco');
    mostrarIntro();
  }

  /* ---------- Início ---------- */
  function iniciar() {
    document.title = `Caso ${C.id}: ${C.titulo} | TecOS | Sombra de Dúvida`;
    boot(() => login(() => {
      $('#desktop').hidden = false;
      montarDesktop();
      if (!S.intro) mostrarIntro();
      else if (S.resolvido) abrirApp('relatorio');
    }));
  }

  /* ---------- API pública ---------- */
  return {
    C, esc, realcar, $, $$, calmo, celular, store,
    get S() { return S; },
    salvar, dados, on, avisar, tem, item, evidencia, conclusao, botaoEvidencia, liberarFichas,
    copiar, get clip() { return clip; },
    notificar, dialogo, fecharDialogo, registrarApp, abrirApp, fecharApp, apps, janelas,
    atualizarBandeja, mostrarIntro, confirmarRecomeco, iniciar
  };
})();
