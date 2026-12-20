/* CyberChef — "receitas" de decodificação aplicadas em sequência. As operações são reais. */
(() => {
  const T = TecOS, C = T.C, esc = T.esc;
  const D = () => T.dados('cyberchef');

  const utf8 = bin => { try { return decodeURIComponent(escape(bin)); } catch { return bin; } };
  const OPS = {
    urldec: { nome: 'URL Decode', fn: s => decodeURIComponent(s.replace(/\+/g, ' ')) },
    urlenc: { nome: 'URL Encode', fn: s => encodeURIComponent(s) },
    // Se a entrada tiver outras coisas em volta (um link inteiro), decodifica o maior trecho em Base64.
    b64dec: { nome: 'From Base64', fn: s => {
      let t = s.trim();
      if (!/^[A-Za-z0-9+/_-]+={0,2}$/.test(t)) t = (t.match(/[A-Za-z0-9+/]{16,}={0,2}/g) || []).sort((a, b) => b.length - a.length)[0] || t;
      return utf8(atob(t.replace(/-/g, '+').replace(/_/g, '/')));
    } },
    b64enc: { nome: 'To Base64', fn: s => btoa(unescape(encodeURIComponent(s))) },
    hexdec: { nome: 'From Hex', fn: s => utf8((s.replace(/[^0-9a-f]/gi, '').match(/../g) || []).map(h => String.fromCharCode(parseInt(h, 16))).join('')) },
    hexenc: { nome: 'To Hex', fn: s => [...unescape(encodeURIComponent(s))].map(c => c.charCodeAt(0).toString(16).padStart(2, '0')).join(' ') },
    params: { nome: 'Extract URL params', fn: s => { const u = new URL(s); return [...u.searchParams].map(([k, v]) => `${k} = ${v}`).join('\n') || '(sem parâmetros)'; } },
    rot13: { nome: 'ROT13', fn: s => s.replace(/[a-z]/gi, c => String.fromCharCode((c <= 'Z' ? 90 : 122) >= (c = c.charCodeAt(0) + 13) ? c : c - 26)) },
    rev: { nome: 'Reverse', fn: s => [...s].reverse().join('') }
  };

  function cozinhar(entrada, receita) {
    let s = entrada, erro = null;
    for (const id of receita) {
      try { s = OPS[id].fn(s); } catch { erro = `${OPS[id].nome}: a entrada não está nesse formato.`; break; }
    }
    return { s, erro };
  }

  function render(w) {
    const d = D();
    d.receita = d.receita || [];
    d.entrada = d.entrada ?? '';
    w.corpo.innerHTML = `
      <div class="chef">
        <section class="chef-ops" aria-label="Operações"><p class="rot">Operations</p>
          ${Object.entries(OPS).map(([id, o]) => `<button type="button" class="chef-op" data-op="${id}">${esc(o.nome)}</button>`).join('')}
          <p class="cinza chef-dica">Clique para pôr a operação na receita. A ordem importa!</p>
        </section>
        <section class="chef-receita" aria-label="Receita"><p class="rot">Recipe</p>
          <ol id="chef-rec">${d.receita.map((id, i) => `<li><span>${esc(OPS[id].nome)}</span><button type="button" data-tirar="${i}" aria-label="Tirar ${esc(OPS[id].nome)}">✕</button></li>`).join('') || '<li class="vazio">Receita vazia</li>'}</ol>
          ${d.receita.length ? '<button type="button" class="btn mini" id="chef-limpar">Limpar receita</button>' : ''}
        </section>
        <section class="chef-io">
          <label class="rot" for="chef-in">Input ${T.clip ? '<button type="button" class="btn mini" id="chef-colar">📋 Colar</button>' : ''}</label>
          <textarea id="chef-in" spellcheck="false">${esc(d.entrada)}</textarea>
          <p class="rot">Output</p>
          <pre class="chef-out" id="chef-out" aria-live="polite"></pre>
          <div id="chef-evid"></div>
        </section>
      </div>`;
    const atualizar = () => {
      const { s, erro } = cozinhar(D().entrada, D().receita);
      const out = T.$('#chef-out', w.corpo);
      out.textContent = erro ? '⚠ ' + erro : s;
      out.classList.toggle('erro', !!erro);
      const g = !erro && ((C.cyberchef || {}).gatilhos || []).find(x => s.includes(x.contem));
      T.$('#chef-evid', w.corpo).innerHTML = g ? `<p class="alerta">🔎 Destino real revelado!</p>${T.botaoEvidencia(g.evidencia)}` : '';
    };
    T.$$('[data-op]', w.corpo).forEach(b => b.addEventListener('click', () => { D().receita.push(b.dataset.op); T.salvar(); render(w); }));
    T.$$('[data-tirar]', w.corpo).forEach(b => b.addEventListener('click', () => { D().receita.splice(+b.dataset.tirar, 1); T.salvar(); render(w); }));
    const limpar = T.$('#chef-limpar', w.corpo);
    if (limpar) limpar.addEventListener('click', () => { D().receita = []; T.salvar(); render(w); });
    const colar = T.$('#chef-colar', w.corpo);
    if (colar) colar.addEventListener('click', () => { D().entrada = T.clip; T.salvar(); render(w); });
    T.$('#chef-in', w.corpo).addEventListener('input', e => { D().entrada = e.target.value; T.salvar(); atualizar(); });
    atualizar();
  }

  T.registrarApp({
    id: 'cyberchef', nome: 'CyberChef', desc: 'Decodificar Base64, URL, Hex…', cor: '#e67e22', cor2: '#4a2208', icone: '🍳',
    tamanho: [960, 560],
    abrir: render,
    receber(w, txt) { D().entrada = String(txt); T.salvar(); render(w); }
  });
})();
