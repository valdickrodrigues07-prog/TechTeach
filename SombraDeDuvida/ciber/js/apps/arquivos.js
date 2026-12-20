/* Arquivos — explorador do sistema de arquivos falso do caso (C.arquivos).
   Também expõe TecOS.fs, usado pelo Terminal. */
(() => {
  const T = TecOS, C = T.C, esc = T.esc;
  const D = () => T.dados('arquivos');
  const RAIZ = C.arquivos;
  const ehPasta = n => Array.isArray(n.filhos);

  /* ---------- Sistema de arquivos ---------- */
  const partes = caminho => String(caminho || '/').split('/').filter(Boolean);
  function resolver(caminho, base = '/') {
    const ps = caminho.startsWith('/') ? [] : partes(base);
    for (const p of partes(caminho)) {
      if (p === '.') continue;
      if (p === '..') ps.pop(); else ps.push(p);
    }
    return '/' + ps.join('/');
  }
  function achar(caminho) {
    let n = RAIZ;
    for (const p of partes(caminho)) {
      if (!ehPasta(n)) return null;
      n = n.filhos.find(f => f.nome === p);
      if (!n) return null;
    }
    return n;
  }
  T.fs = { resolver, achar, ehPasta, raiz: RAIZ };

  /* ---------- Explorador ---------- */
  function render(w) {
    const d = D();
    d.pasta = d.pasta && ehPasta(achar(d.pasta) || {}) ? d.pasta : '/';
    const pasta = achar(d.pasta);
    const migalhas = ['/', ...partes(d.pasta)];
    let acum = '';
    w.sub(d.pasta);
    const arquivoSel = d.arquivo && achar(d.arquivo);
    w.corpo.innerHTML = `
      <div class="arq">
        <nav class="arq-trilha" aria-label="Caminho">
          <button type="button" class="btn mini" data-subir ${d.pasta === '/' ? 'disabled' : ''} aria-label="Pasta acima">↑</button>
          ${migalhas.map((p, i) => { acum = i === 0 ? '/' : (acum === '/' ? '' : acum) + '/' + p; return `<button type="button" class="migalha" data-ir="${esc(acum)}">${i === 0 ? '🖥️ perito' : esc(p)}</button>`; }).join('<span>›</span>')}
        </nav>
        <div class="arq-lista" role="list">
          ${pasta.filhos.map(f => {
            const cam = resolver(f.nome, d.pasta);
            const ico = ehPasta(f) ? '📁' : f.abre ? (f.abre === 'wireshark' ? '🦈' : f.abre === 'splunk' ? '📊' : '📄') : f.nome.endsWith('.csv') ? '📑' : '📝';
            const ok = f.evidencia && T.S.evid.includes(f.evidencia);
            return `<button type="button" class="arq-item ${arquivoSel === f ? 'sel' : ''}" data-cam="${esc(cam)}" role="listitem">
              <span class="arq-ico" aria-hidden="true">${ico}</span><span>${esc(f.nome)}</span>${ok ? '<i class="ok" title="Evidência registrada">📎</i>' : ''}</button>`;
          }).join('')}
        </div>
        <div class="arq-ver" id="arq-ver">${arquivoSel && !ehPasta(arquivoSel) ? visualizar(arquivoSel, d.arquivo) : '<p class="vazio">Selecione um arquivo para ver o conteúdo.</p>'}</div>
      </div>`;
    T.$$('[data-ir]', w.corpo).forEach(b => b.addEventListener('click', () => { D().pasta = b.dataset.ir; D().arquivo = null; T.salvar(); render(w); }));
    T.$('[data-subir]', w.corpo).addEventListener('click', () => { D().pasta = resolver('..', D().pasta); D().arquivo = null; T.salvar(); render(w); });
    T.$$('[data-cam]', w.corpo).forEach(b => b.addEventListener('click', () => abrirCaminho(w, b.dataset.cam)));
    T.$$('[data-abre]', w.corpo).forEach(b => b.addEventListener('click', () => T.abrirApp(b.dataset.abre, b.dataset.arg || undefined)));
  }
  function visualizar(f, cam) {
    if (f.abre) {
      const nome = T.apps[f.abre] ? T.apps[f.abre].nome : f.abre;
      return `<p class="rot">${esc(cam)}</p><p>Arquivo binário. Abra com a ferramenta certa:</p>
        <button type="button" class="btn azul" data-abre="${f.abre}" ${f.arg ? `data-arg="${esc(f.arg)}"` : ''}>Abrir no ${esc(nome)}</button>`;
    }
    return `<p class="rot">${esc(cam)}</p>
      ${f.nome.endsWith('.csv') ? tabelaCsv(f.conteudo) : `<pre class="arq-texto">${esc(f.conteudo)}</pre>`}
      ${f.evidencia ? T.botaoEvidencia(f.evidencia) : ''}`;
  }
  function tabelaCsv(txt) {
    const [cab, ...linhas] = txt.split('\n').map(l => l.split(','));
    return `<div class="tabela-rolar"><table class="tabela"><thead><tr>${cab.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead>
      <tbody>${linhas.map(l => `<tr>${l.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  function abrirCaminho(w, cam) {
    const n = achar(cam);
    if (!n) return;
    if (ehPasta(n)) { D().pasta = cam; D().arquivo = null; }
    else D().arquivo = cam;
    T.salvar();
    render(w);
  }

  T.registrarApp({
    id: 'arquivos', nome: 'Arquivos', desc: 'Pastas do caso e da empresa', cor: '#f2c46b', cor2: '#6b4a12', icone: '📁',
    tamanho: [860, 540],
    abrir: render,
    receber(w, cam) {
      const n = achar(cam);
      if (!n) return;
      if (ehPasta(n)) { D().pasta = cam; D().arquivo = null; }
      else { D().pasta = resolver('..', cam); D().arquivo = cam; }
      T.salvar(); render(w);
    }
  });
})();
