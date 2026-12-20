/* WHOIS — consulta de domínios e IPs (C.whois). Também expõe TecOS.whois() para o Terminal. */
(() => {
  const T = TecOS, C = T.C, esc = T.esc;
  const D = () => T.dados('whois');

  // Aceita "https://sub.dominio.com/caminho", e-mail, domínio ou IP; devolve a chave conhecida.
  function normalizar(q) {
    let s = String(q || '').trim().toLowerCase();
    if (s.includes('@')) s = s.split('@').pop();
    s = s.replace(/^[a-z]+:\/\//, '').split(/[/?#:]/)[0];
    return s;
  }
  function consultar(q) {
    const s = normalizar(q);
    if (!s) return null;
    if (C.whois[s]) return { chave: s, r: C.whois[s] };
    const pedacos = s.split('.');
    for (let i = 1; i < pedacos.length - 1; i++) {
      const k = pedacos.slice(i).join('.');
      if (C.whois[k]) return { chave: k, r: C.whois[k], de: s };
    }
    return { chave: s, r: null };
  }
  T.whois = consultar;
  T.normalizarAlvo = normalizar;

  function render(w) {
    const d = D();
    const res = d.q ? consultar(d.q) : null;
    w.corpo.innerHTML = `
      <div class="whois">
        <form class="barra-busca" id="whois-form">
          <span class="logo-app">WHOIS</span>
          <label class="sr-only" for="whois-q">Domínio ou IP</label>
          <input id="whois-q" value="${esc(d.q || '')}" placeholder="domínio ou IP, ex.: cinzalog.com.br" spellcheck="false" autocomplete="off">
          <button class="btn azul" type="submit">Consultar</button>
        </form>
        <div class="whois-res">${res ? resultado(res) : '<p class="vazio">Digite um domínio ou um endereço IP para ver quem registrou, quando e para onde ele aponta.<br><small>Domínios .br são registrados no Registro.br.</small></p>'}</div>
      </div>`;
    T.$('#whois-form', w.corpo).addEventListener('submit', e => {
      e.preventDefault();
      D().q = T.$('#whois-q', w.corpo).value; T.salvar(); render(w);
    });
  }
  function resultado({ chave, r, de }) {
    if (!r) return `<p class="vazio">% Nenhum registro encontrado para <b>${esc(chave)}</b>.<br><small>Confira se digitou certo. Dica: copie o endereço direto do e-mail.</small></p>`;
    return `
      <p class="rot">% Resultado para ${esc(chave)}${de ? ` (você pesquisou ${esc(de)})` : ''}</p>
      <table class="tabela chave-valor"><tbody>${r.linhas.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>
      ${r.alerta ? `<p class="alerta">⚠️ ${esc(r.alerta)}</p>` : ''}
      ${r.evidencia ? T.botaoEvidencia(r.evidencia) : ''}`;
  }

  T.registrarApp({
    id: 'whois', nome: 'WHOIS', desc: 'Quem registrou um domínio ou IP', cor: '#5bc0ff', cor2: '#0b4a6b', icone: '🌐',
    tamanho: [700, 480],
    abrir: render,
    receber(w, q) { D().q = q; T.salvar(); render(w); }
  });
})();
