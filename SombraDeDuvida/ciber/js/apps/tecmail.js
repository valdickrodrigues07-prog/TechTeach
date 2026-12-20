/* TecMail — caixas de e-mail entregues pela empresa. O perito clica nos trechos suspeitos
   (sinais de phishing), abre o cabeçalho completo e manda anexos e links para análise. */
(() => {
  const T = TecOS, C = T.C, esc = T.esc;
  const D = () => T.dados('tecmail');
  const contas = C.correio.contas;
  const msgPorId = id => { for (const c of contas) { const m = c.emails.find(e => e.id === id); if (m) return { conta: c, m }; } return null; };
  const marcas = (tipo, mid) => ((D()[tipo] = D()[tipo] || {})[mid] = D()[tipo][mid] || []);

  // Quebra texto comum em frases clicáveis (para o perito "testar" qualquer trecho).
  function frases(texto) {
    return texto.split(/(\n)/).map(p => p === '\n' ? '<br>' : p.split(/(?<=[.!?:,])\s+/).filter(Boolean)
      .map(f => `<button type="button" class="frase" data-frase>${esc(f)}</button>`).join(' ')).join('');
  }

  function render(w) {
    const d = D();
    d.conta = d.conta || contas[0].id;
    d.lidos = d.lidos || [];
    const conta = contas.find(c => c.id === d.conta) || contas[0];
    if (!conta.emails.some(e => e.id === d.msg)) d.msg = conta.emails[0].id;
    const atual = conta.emails.find(e => e.id === d.msg);
    if (!d.lidos.includes(atual.id)) d.lidos.push(atual.id);
    T.salvar();
    w.sub(conta.email);

    const lista = conta.emails.map(e => {
      const lido = d.lidos.includes(e.id);
      return `<button type="button" class="mail-item ${e.id === atual.id ? 'sel' : ''} ${lido ? '' : 'novo'}" data-msg="${e.id}" aria-pressed="${e.id === atual.id}">
        <b>${esc(e.de.nome)}</b><span class="mail-data">${esc(e.data.slice(0, 5))}</span>
        <span class="mail-assunto">${e.importante ? '<i class="flag">!</i>' : ''}${esc(e.assunto)}</span>
        <small>${esc(e.de.email)}</small></button>`;
    }).join('');

    w.corpo.innerHTML = `
      <div class="mail">
        <aside class="mail-contas" aria-label="Contas">
          <span class="rot">Caixas entregues</span>
          ${contas.map(c => `<button type="button" class="mail-conta ${c.id === conta.id ? 'sel' : ''}" data-conta="${c.id}" aria-pressed="${c.id === conta.id}">
            <b>${esc(c.nome)}</b><small>${esc(c.papel)}</small>
            ${c.emails.filter(e => !d.lidos.includes(e.id)).length ? `<i class="bolha">${c.emails.filter(e => !d.lidos.includes(e.id)).length}</i>` : ''}</button>`).join('')}
          <p class="mail-dica">🔍 Modo perito: clique em qualquer trecho de um e-mail para examiná-lo.</p>
        </aside>
        <div class="mail-lista" role="list" aria-label="Caixa de entrada">${lista}</div>
        <article class="mail-ler" id="mail-ler" aria-live="polite">${leitura(atual)}</article>
      </div>`;

    T.$$('[data-conta]', w.corpo).forEach(b => b.addEventListener('click', () => { D().conta = b.dataset.conta; D().msg = null; D().verCab = false; render(w); }));
    T.$$('[data-msg]', w.corpo).forEach(b => b.addEventListener('click', () => { D().msg = b.dataset.msg; D().verCab = false; render(w); }));
    ligarLeitura(w, atual);
  }

  function leitura(m) {
    const d = D();
    const sinaisM = m.sinais ? marcas('sinais', m.id) : [];
    const total = m.sinais ? Object.keys(m.sinais).length : 0;
    const de = m.deSinal
      ? `<button type="button" class="frase ${sinaisM.includes(m.deSinal) ? 'marcado' : ''}" data-sinal="${m.deSinal}">${esc(m.de.nome)} &lt;${esc(m.de.email)}&gt;</button>`
      : `<button type="button" class="frase" data-frase>${esc(m.de.nome)} &lt;${esc(m.de.email)}&gt;</button>`;
    const corpo = m.corpo.map(p => {
      if (typeof p === 'string') return frases(p);
      if (p.link) return `<button type="button" class="frase link ${p.s && sinaisM.includes(p.s) ? 'marcado' : ''}" data-link="${esc(p.link)}" ${p.s ? `data-s="${p.s}"` : ''} title="Clique para ver o destino real">${esc(p.t)}</button>`;
      return `<button type="button" class="frase ${sinaisM.includes(p.s) ? 'marcado' : ''}" data-sinal="${p.s}">${esc(p.t)}</button>`;
    }).join('');
    const anexos = (m.anexos || []).map(a => `<div class="anexo"><span>📄 <b>${esc(a.nome)}</b> <small>${esc(a.tamanho)}</small></span>
      <button type="button" class="btn mini" data-vt="${esc(a.nome)}">Analisar no VirusTotal</button></div>`).join('');

    let cab = '';
    if (m.cabecalho) {
      const cm = marcas('cab', m.id);
      const alertas = m.cabecalho.linhas.filter(l => l.alerta).length;
      cab = d.verCab ? `
        <div class="cabecalho">
          <p class="rot">Cabeçalho completo (código-fonte) · clique nas linhas suspeitas · ${cm.length}/${alertas}</p>
          <pre>${m.cabecalho.linhas.map((l, i) => `<button type="button" class="cab-linha ${cm.includes(i) ? 'marcado' : ''}" data-cab="${i}">${esc(l.t)}</button>`).join('')}</pre>
          ${cm.length ? `<ul class="sinais">${cm.map(i => `<li><b>${esc(m.cabecalho.linhas[i].t.split(':')[0])}:</b> ${T.realcar(m.cabecalho.linhas[i].alerta)}</li>`).join('')}</ul>` : ''}
          ${cm.length === alertas ? T.botaoEvidencia(m.cabecalho.evidencia) : ''}
        </div>` : '';
    }

    return `
      <div class="mail-acoes">
        ${m.cabecalho ? `<button type="button" class="btn mini" data-vercab aria-pressed="${!!d.verCab}">${d.verCab ? 'Esconder cabeçalho' : '🧾 Ver cabeçalho completo'}</button>` : '<span class="cinza">Cabeçalho completo indisponível para esta mensagem.</span>'}
      </div>
      <h3>${esc(m.assunto)}</h3>
      <dl class="mail-meta"><dt>De</dt><dd>${de}</dd><dt>Para</dt><dd>${esc(m.para)}</dd><dt>Data</dt><dd>${esc(m.data)}</dd></dl>
      ${cab}
      <div class="mail-corpo">${corpo}</div>
      ${anexos ? `<div class="anexos">${anexos}</div>` : ''}
      <p class="mail-status" id="mail-status"></p>
      ${m.sinais ? `<div class="mail-sinais">
        <p class="rot">Sinais de golpe encontrados: ${sinaisM.length}/${total}</p>
        ${sinaisM.length ? `<ol class="sinais">${sinaisM.map(s => `<li>${T.realcar(m.sinais[s])}</li>`).join('')}</ol>` : ''}
        ${sinaisM.length === total ? (m.evidencia ? T.botaoEvidencia(m.evidencia) : '<span class="evid-ok">✓ Você identificou todos os sinais deste phishing.</span>') : ''}
      </div>` : ''}`;
  }

  function ligarLeitura(w, m) {
    const ler = T.$('#mail-ler', w.corpo);
    const status = t => { const s = T.$('#mail-status', ler); if (s) { s.textContent = t; s.classList.remove('pisca'); void s.offsetWidth; s.classList.add('pisca'); } };
    const marcar = s => {
      const lista = marcas('sinais', m.id);
      if (lista.includes(s)) { status('Você já marcou esse trecho.'); return; }
      lista.push(s);
      T.salvar();
      if (lista.length === Object.keys(m.sinais).length && !m.evidencia) T.liberarFichas(['phishing', 'link']);
      redesenhar();
      status('🚩 Sinal de golpe marcado!');
    };
    const redesenhar = () => { const y = ler.scrollTop; ler.innerHTML = leitura(m); ligarLeitura(w, m); ler.scrollTop = y; };

    T.$$('[data-frase]', ler).forEach(b => b.addEventListener('click', () => status('🔍 Nada de estranho nesse trecho.')));
    T.$$('[data-sinal]', ler).forEach(b => b.addEventListener('click', () => marcar(b.dataset.sinal)));
    T.$$('[data-link]', ler).forEach(b => b.addEventListener('click', () => {
      const url = b.dataset.link, s = b.dataset.s;
      const ja = s && marcas('sinais', m.id).includes(s);
      T.dialogo({
        html: `<span class="etiqueta">🛡️ TecOS · Proteção de links</span>
          <h2 id="sis-titulo">O clique foi segurado</h2>
          <p>Em perícia, a gente <b>nunca</b> abre um link suspeito. Compare:</p>
          <dl class="comparar"><dt>Texto que aparece</dt><dd><code>${esc(b.textContent)}</code></dd><dt>Destino real</dt><dd><code class="quebra">${esc(url)}</code></dd></dl>`,
        botoes: [
          ...(s && !ja ? [{ texto: '🚩 Marcar como suspeito', classe: 'azul', acao: () => marcar(s) }] : []),
          { texto: '📋 Copiar endereço', manter: true, acao: () => T.copiar(url) },
          { texto: 'VirusTotal', acao: () => T.abrirApp('virustotal', url) },
          { texto: 'CyberChef', acao: () => T.abrirApp('cyberchef', url) },
          { texto: 'Fechar' }
        ]
      });
    }));
    T.$$('[data-cab]', ler).forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.cab, l = m.cabecalho.linhas[i];
      if (!l.alerta) { status('🔍 Linha normal: nada de estranho aqui.'); return; }
      const cm = marcas('cab', m.id);
      if (cm.includes(i)) { status('Você já marcou essa linha.'); return; }
      cm.push(i); T.salvar(); redesenhar(); status('🚩 Linha suspeita marcada!');
    }));
    const vc = T.$('[data-vercab]', ler);
    if (vc) vc.addEventListener('click', () => { D().verCab = !D().verCab; T.salvar(); redesenhar(); });
    T.$$('[data-vt]', ler).forEach(b => b.addEventListener('click', () => T.abrirApp('virustotal', b.dataset.vt)));
  }

  T.registrarApp({
    id: 'tecmail', nome: 'TecMail', desc: 'Caixas de e-mail do caso', cor: '#3d9bff', cor2: '#0b3a7a', icone: '✉️',
    tamanho: [980, 620],
    abrir: render,
    receber(w, id) { const r = msgPorId(id); if (r) { D().conta = r.conta.id; D().msg = id; render(w); } }
  });
})();
