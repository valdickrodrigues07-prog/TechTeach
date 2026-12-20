/* Splunk — busca nos registros de login (C.splunk). Sintaxe: campo=valor (aceita *), palavras soltas,
   NOT campo=valor. O índice já vem fixo: index=tecmail_auth. */
(() => {
  const T = TecOS, C = T.C, esc = T.esc;
  const D = () => T.dados('splunk');
  const SP = C.splunk;

  function compilar(q) {
    const toks = String(q || '').replace(/index\s*=\s*\S+/i, '').match(/NOT\s+\S+|\S+/gi) || [];
    const fns = toks.map(t => {
      let neg = false;
      if (/^NOT\s+/i.test(t)) { neg = true; t = t.replace(/^NOT\s+/i, ''); }
      const m = t.match(/^(\w+)\s*(!?=)\s*"?([^"]*)"?$/);
      let fn;
      if (m) {
        const [, campo, op, valor] = m;
        if (!SP.campos.includes(campo)) return { erro: `Campo desconhecido: ${campo}. Campos: ${SP.campos.join(', ')}` };
        const re = new RegExp('^' + valor.toLowerCase().replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$');
        fn = l => re.test(String(l[campo]).toLowerCase());
        if (op === '!=') neg = !neg;
      } else {
        const s = t.toLowerCase().replace(/^"|"$/g, '');
        fn = l => SP.campos.some(c => String(l[c]).toLowerCase().includes(s)) || (l.nota || '').toLowerCase().includes(s);
      }
      return { fn: neg ? l => !fn(l) : fn };
    });
    const erro = fns.find(f => f.erro);
    if (erro) return { erro: erro.erro };
    return { fn: l => fns.every(f => f.fn(l)) };
  }

  function render(w) {
    const d = D();
    const q = d.q ?? '';
    const c = compilar(q);
    const res = c.fn ? SP.linhas.filter(c.fn) : [];
    // histograma por dia
    const dias = [...new Set(SP.linhas.map(l => l.hora.slice(0, 5)))];
    const cont = dias.map(dd => res.filter(l => l.hora.startsWith(dd)).length);
    const max = Math.max(1, ...cont);
    w.corpo.innerHTML = `
      <div class="splunk">
        <form class="sp-busca" id="sp-form">
          <span class="logo-app sp-logo">splunk&gt;</span>
          <code class="sp-idx">index=${esc(SP.indice)}</code>
          <label class="sr-only" for="sp-q">Busca</label>
          <input id="sp-q" value="${esc(q)}" placeholder='ex.: usuario=henrique.valenca  ·  evento=login_falha  ·  ip=185.*' spellcheck="false" autocomplete="off">
          <button class="btn azul" type="submit">🔍 Pesquisar</button>
        </form>
        <p class="sp-ajuda">Campos: ${SP.campos.map(c => `<button type="button" class="chip" data-campo="${c}">${c}</button>`).join(' ')} · use <code>*</code> como curinga e <code>NOT</code> para excluir.</p>
        ${c.erro ? `<p class="alerta">${esc(c.erro)}</p>` : `
        <div class="sp-hist" aria-label="Eventos por dia">${dias.map((dd, i) => `<span><i style="height:${(cont[i] / max * 100).toFixed(0)}%"></i><small>${dd}</small><b>${cont[i]}</b></span>`).join('')}</div>
        <p class="sp-total"><b>${res.length}</b> eventos ${q ? 'encontrados' : '(todos)'} · clique num evento para abrir</p>
        <div class="tabela-rolar sp-tab">
          <table class="tabela">
            <thead><tr>${SP.campos.map(c => `<th>${c}</th>`).join('')}</tr></thead>
            <tbody>${res.map(l => { const i = SP.linhas.indexOf(l); return `<tr class="ev-${l.evento} ${d.sel === i ? 'sel' : ''}" data-i="${i}" tabindex="0">${SP.campos.map(c => `<td>${esc(l[c])}</td>`).join('')}</tr>`; }).join('')}</tbody>
          </table>
        </div>`}
        <div class="sp-detalhe" aria-live="polite">${d.sel != null && SP.linhas[d.sel] ? detalhe(SP.linhas[d.sel]) : ''}</div>
      </div>`;
    const input = T.$('#sp-q', w.corpo);
    T.$('#sp-form', w.corpo).addEventListener('submit', e => { e.preventDefault(); D().q = input.value; D().sel = null; T.salvar(); render(w); T.$('#sp-q', w.corpo).focus(); });
    T.$$('[data-campo]', w.corpo).forEach(b => b.addEventListener('click', () => { input.value = (input.value ? input.value + ' ' : '') + b.dataset.campo + '='; input.focus(); }));
    T.$$('[data-i]', w.corpo).forEach(tr => {
      const escolher = () => { D().sel = +tr.dataset.i; T.salvar(); render(w); const d2 = T.$('.sp-detalhe', w.corpo); d2 && d2.scrollIntoView({ block: 'nearest' }); };
      tr.addEventListener('click', escolher);
      tr.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); escolher(); } });
    });
  }
  function detalhe(l) {
    return `<p class="rot">Evento</p>
      <pre class="console">{ ${SP.campos.map(c => `"${c}": "${esc(l[c])}"`).join(',\n  ')} }</pre>
      ${l.nota ? `<p class="alerta">🔎 ${T.realcar(l.nota)}</p>` : '<p class="cinza">Nada de anormal neste evento.</p>'}
      ${l.evidencia ? T.botaoEvidencia(l.evidencia) : ''}`;
  }

  T.registrarApp({
    id: 'splunk', nome: 'Splunk', desc: 'Busca nos registros de login', cor: '#65a637', cor2: '#1e3a10', icone: '📊',
    tamanho: [980, 600],
    abrir: render,
    receber(w, q) { if (typeof q === 'string') { D().q = q; T.salvar(); } render(w); }
  });
})();
