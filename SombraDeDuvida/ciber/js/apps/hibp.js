/* Have I Been Pwned — em quais vazamentos um e-mail apareceu (C.senhas). */
(() => {
  const T = TecOS, C = T.C, esc = T.esc;
  const D = () => T.dados('hibp');

  function render(w) {
    const d = D();
    const email = (d.q || '').trim().toLowerCase();
    const r = email ? C.senhas[email] : null;
    let res = '<p class="vazio">Digite um e-mail das pessoas do caso. Ex.: o do diretor, que está no TecMail.</p>';
    if (email && !email.includes('@')) res = '<p class="alerta">Digite um endereço de e-mail completo.</p>';
    else if (email && (!r || !r.vazamentos.length)) res = `<div class="hibp-ok"><b>Good news — no pwnage found!</b><p>${esc(email)} não aparece em nenhum vazamento conhecido.</p></div>`;
    else if (r) {
      res = `<div class="hibp-mal"><b>Oh no — pwned!</b><p>${esc(email)} apareceu em <b>${r.vazamentos.length}</b> vazamento${r.vazamentos.length > 1 ? 's' : ''} de dados.</p></div>
        <ul class="hibp-lista">${r.vazamentos.map(v => `<li><b>${esc(v.nome)}</b> <small>${esc(v.data)}</small><br>Dados vazados: ${esc(v.dados)}</li>`).join('')}</ul>
        <p class="cinza">Na perícia, o hash da senha vazada foi recuperado: <code>${esc(r.hash)}</code> (${esc(r.formato)}).</p>
        <button type="button" class="btn azul" data-john="${esc(email)}">🔓 Testar no John the Ripper</button>`;
      T.liberarFichas(['vazamento']);
    }
    w.corpo.innerHTML = `
      <div class="hibp">
        <h3 class="hibp-titulo"><span>';--</span>have i been pwned?</h3>
        <p class="cinza">Descubra se um e-mail apareceu em vazamentos de dados.</p>
        <form class="barra-busca" id="hibp-form">
          <label class="sr-only" for="hibp-q">E-mail</label>
          <input id="hibp-q" type="email" value="${esc(d.q || '')}" placeholder="email@exemplo.com" spellcheck="false" autocomplete="off">
          <button class="btn azul" type="submit">pwned?</button>
        </form>
        <div class="hibp-res" aria-live="polite">${res}</div>
      </div>`;
    T.$('#hibp-form', w.corpo).addEventListener('submit', e => { e.preventDefault(); D().q = T.$('#hibp-q', w.corpo).value; T.salvar(); render(w); });
    const j = T.$('[data-john]', w.corpo);
    if (j) j.addEventListener('click', () => T.abrirApp('john', j.dataset.john));
  }

  T.registrarApp({
    id: 'hibp', nome: 'Have I Been Pwned', curto: 'HIBP', desc: 'E-mails em vazamentos de dados', cor: '#2a7dd1', cor2: '#0a2b52', icone: '<b class="ico-txt">;--</b>',
    tamanho: [680, 520],
    abrir: render,
    receber(w, q) { D().q = q; T.salvar(); render(w); }
  });
})();
