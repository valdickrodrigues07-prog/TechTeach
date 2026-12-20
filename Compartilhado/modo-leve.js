/* Modo leve da TECH TEACH: um botão em todas as páginas que deixa o site mais leve em computadores e celulares fracos.
   Quando ligado:
   - animações e transições terminam na hora (o elemento já aparece no estado final, sem ficar invisível);
   - desfoques de fundo (backdrop-filter) e filtros de blur são desligados;
   - os scripts das páginas passam a enxergar "prefers-reduced-motion: reduce", então param partículas, efeitos de mouse e fundos animados;
   - as regras @media (prefers-reduced-motion: reduce) que cada seção já tem passam a valer;
   - o 3D (MountHard) e os canvas usam menos pixels e sem sombras (leem window.ModoLeve.ativo).
   A escolha fica salva no navegador (localStorage) e vale para todas as seções.
   Se o visitante nunca escolheu e o navegador pede economia de dados, já começa ligado.
   Uso: <script src="../Compartilhado/modo-leve.js"></script> no <head>, ANTES dos outros scripts.
   Posição do botão: data-pos="topo" no <script> põe o botão no canto de cima (útil onde há barra embaixo). */
(function () {
  'use strict';
  var CHAVE = 'techteach-modo-leve';
  var salvo = null;
  try { salvo = localStorage.getItem(CHAVE); } catch (e) { /* navegação privada sem storage */ }
  var economia = !!(navigator.connection && navigator.connection.saveData);
  var ativo = salvo === null ? economia : salvo === '1';
  var script = document.currentScript;
  var noTopo = script && script.getAttribute('data-pos') === 'topo';

  window.ModoLeve = { ativo: ativo };
  if (!ativo) { document.addEventListener('DOMContentLoaded', montarBotao); return; }

  document.documentElement.classList.add('modo-leve');

  /* 1. Os scripts das páginas perguntam matchMedia('(prefers-reduced-motion: reduce)'): responder "sim". */
  var mmOriginal = window.matchMedia ? window.matchMedia.bind(window) : null;
  if (mmOriginal) {
    window.matchMedia = function (q) {
      var m = /prefers-reduced-motion\s*:\s*(reduce|no-preference)/i.exec(String(q));
      if (!m) return mmOriginal(q);
      var resposta = m[1].toLowerCase() === 'reduce';
      var nada = function () {};
      return { matches: resposta, media: String(q), onchange: null, addListener: nada, removeListener: nada,
        addEventListener: nada, removeEventListener: nada, dispatchEvent: function () { return false; } };
    };
  }

  /* 2. CSS geral do modo leve. */
  var css = document.createElement('style');
  css.id = 'modo-leve-css';
  css.textContent =
    'html.modo-leve *,html.modo-leve *::before,html.modo-leve *::after{' +
      'animation-duration:.001ms!important;animation-delay:0s!important;animation-iteration-count:1!important;' +
      'transition-duration:.001ms!important;transition-delay:0s!important;scroll-behavior:auto!important;' +
      'backdrop-filter:none!important;-webkit-backdrop-filter:none!important;will-change:auto!important}' +
    'html.modo-leve{scroll-behavior:auto!important}';
  document.head.appendChild(css);

  /* 3. Ativar as regras @media (prefers-reduced-motion: reduce) que as folhas de estilo já têm. */
  function ativarRegrasCalmas(lista) {
    for (var i = 0; i < lista.length; i++) {
      var r = lista[i];
      if (r.media && r.cssRules) {
        var texto = r.media.mediaText;
        if (/prefers-reduced-motion\s*:\s*reduce/i.test(texto) && !/\ball\b/.test(texto)) {
          try { r.media.appendMedium('all'); } catch (e) { }
        }
      }
      if (r.cssRules) { try { ativarRegrasCalmas(r.cssRules); } catch (e) { } }
    }
  }
  function varrerFolhas() {
    for (var i = 0; i < document.styleSheets.length; i++) {
      var f = document.styleSheets[i], regras = null;
      try { regras = f.cssRules; } catch (e) { continue; } /* folhas de outro site (Google Fonts) não podem ser lidas */
      if (regras) ativarRegrasCalmas(regras);
    }
  }
  document.addEventListener('DOMContentLoaded', function () { varrerFolhas(); montarBotao(); });
  window.addEventListener('load', varrerFolhas);

  /* ---------- Botão ---------- */
  function montarBotao() {
    if (document.getElementById('modo-leve-btn')) return;
    var estilo = document.createElement('style');
    estilo.textContent =
      '#modo-leve-btn{position:fixed;' + (noTopo ? 'top:12px' : 'bottom:14px') + ';left:14px;z-index:2147483000;' +
        'display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 12px 0 10px;border-radius:999px;' +
        'border:1px solid rgba(201,162,75,.55);background:rgba(10,9,7,.88);color:#f4ecdc;' +
        'font:600 13px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;letter-spacing:.01em;cursor:pointer;' +
        'box-shadow:0 2px 10px rgba(0,0,0,.35);opacity:.72;transition:opacity .2s,border-color .2s}' +
      '#modo-leve-btn:hover,#modo-leve-btn:focus-visible{opacity:1}' +
      '#modo-leve-btn:focus-visible{outline:2px solid #c9a24b;outline-offset:2px}' +
      '#modo-leve-btn svg{width:16px;height:16px;flex:none}' +
      '#modo-leve-btn .ml-luz{width:8px;height:8px;border-radius:50%;background:#6b6458;flex:none}' +
      '#modo-leve-btn[aria-pressed="true"]{opacity:1;border-color:#c9a24b;color:#ffd97a}' +
      '#modo-leve-btn[aria-pressed="true"] .ml-luz{background:#4fd67a}' +
      '@media print{#modo-leve-btn{display:none}}' +
      '@media (max-width:520px){#modo-leve-btn .ml-txt{display:none}#modo-leve-btn{padding:0 10px}}';
    document.head.appendChild(estilo);

    var b = document.createElement('button');
    b.id = 'modo-leve-btn';
    b.type = 'button';
    b.setAttribute('aria-pressed', ativo ? 'true' : 'false');
    b.title = ativo
      ? 'Modo leve ligado: animações e efeitos pesados desligados. Clique para voltar ao modo completo.'
      : 'Deixar o site mais leve: desliga animações e efeitos pesados (bom para computador ou celular lento).';
    b.setAttribute('aria-label', ativo ? 'Modo leve ligado. Desligar' : 'Ligar modo leve');
    b.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>' +
      '<span class="ml-txt">Modo leve</span><span class="ml-luz" aria-hidden="true"></span>';
    b.addEventListener('click', function () {
      try { localStorage.setItem(CHAVE, ativo ? '0' : '1'); } catch (e) { }
      location.reload(); /* recarrega para os scripts da página começarem já no modo escolhido */
    });
    document.body.appendChild(b);
  }
})();
