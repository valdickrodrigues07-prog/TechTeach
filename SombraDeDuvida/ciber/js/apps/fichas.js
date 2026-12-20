/* Ficha do perito — verbetes reais de cibersegurança liberados ao longo do caso (C.fichas). */
(() => {
  const T = TecOS, C = T.C, esc = T.esc;
  const D = () => T.dados('fichas');
  const ordem = Object.keys(C.fichas);

  function render(w) {
    const d = D(), S = T.S;
    const liberadas = ordem.filter(id => S.fichas.includes(id));
    if (!d.sel || !S.fichas.includes(d.sel)) d.sel = liberadas[liberadas.length - 1] || ordem[0];
    if (!S.fichasLidas.includes(d.sel)) { S.fichasLidas.push(d.sel); T.salvar(); }
    const f = C.fichas[d.sel];
    w.sub(`${liberadas.length} de ${ordem.length} fichas`);
    w.corpo.innerHTML = `
      <div class="fichas">
        <nav class="fichas-lista" aria-label="Verbetes">
          ${ordem.map(id => S.fichas.includes(id)
            ? `<button type="button" class="ficha-item ${id === d.sel ? 'sel' : ''} ${S.fichasLidas.includes(id) ? '' : 'nova'}" data-ficha="${id}" aria-pressed="${id === d.sel}">${esc(C.fichas[id].titulo)}</button>`
            : '<span class="ficha-item bloq" aria-label="Ficha ainda bloqueada">🔒 ???</span>').join('')}
        </nav>
        <article class="ficha-ler">
          <span class="etiqueta">Ficha do perito</span>
          <h2>${esc(f.titulo)}</h2>
          <p class="ficha-resumo">${esc(f.resumo)}</p>
          ${f.texto.map(p => `<p>${T.realcar(p)}</p>`).join('')}
          <div class="ficha-defesa"><b>🛡️ Como se proteger</b><p>${esc(f.defesa)}</p></div>
          <p class="cinza ficha-rodape">Descubra mais fichas registrando evidências no caso.</p>
        </article>
      </div>`;
    T.$$('[data-ficha]', w.corpo).forEach(b => b.addEventListener('click', () => { D().sel = b.dataset.ficha; T.salvar(); render(w); }));
  }

  T.registrarApp({
    id: 'fichas', nome: 'Ficha do perito', curto: 'Fichas', desc: 'Os conceitos reais por trás do caso', cor: '#8e6bff', cor2: '#24145c', icone: '📘',
    tamanho: [820, 540],
    abrir: render,
    receber(w, id) { D().sel = id; T.salvar(); render(w); }
  });
  T.on(() => { const w = T.janelas.fichas; if (w) render(w); });
})();
