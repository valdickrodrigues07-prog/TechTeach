/* Wireshark — captura de rede do caso (C.wireshark), com filtro de exibição no estilo real:
   ip.addr == X, ip.src == X, ip.dst == X, tcp.port == N, nomes de protocolo, && / || / and / or / !. */
(() => {
  const T = TecOS, C = T.C, esc = T.esc;
  const D = () => T.dados('wireshark');
  const W = C.wireshark;
  const PROTOS = [...new Set(W.pacotes.map(p => p.proto.toLowerCase()))];

  // Compila o filtro. Devolve uma função (pacote → bool) ou null se for inválido.
  function compilar(txt) {
    const f = String(txt || '').trim();
    if (!f) return () => true;
    const termo = t => {
      t = t.trim();
      let neg = false;
      if (t.startsWith('!') || t.startsWith('not ')) { neg = true; t = t.replace(/^!|^not\s+/, '').trim(); }
      if (t.startsWith('(') && t.endsWith(')')) t = t.slice(1, -1).trim();
      let fn = null;
      let m = t.match(/^(ip\.addr|ip\.src|ip\.dst|tcp\.port|udp\.port|frame\.number)\s*(==|eq|!=)\s*([\w.]+)$/i);
      if (m) {
        const [, campo, op, v] = m;
        const igual = {
          'ip.addr': p => p.origem === v || p.destino === v,
          'ip.src': p => p.origem === v,
          'ip.dst': p => p.destino === v,
          'tcp.port': p => String(p.porta) === v && !['DHCP', 'DNS', 'SNMP', 'NBNS'].includes(p.proto),
          'udp.port': p => String(p.porta) === v && ['DHCP', 'DNS', 'SNMP', 'NBNS'].includes(p.proto),
          'frame.number': p => String(p.n) === v
        }[campo.toLowerCase()];
        fn = op === '!=' ? p => !igual(p) : igual;
      } else if (PROTOS.includes(t.toLowerCase()) || ['smb', 'tcp', 'udp', 'ip'].includes(t.toLowerCase())) {
        const q = t.toLowerCase();
        fn = p => q === 'ip' || p.proto.toLowerCase() === q || (q === 'smb' && p.proto === 'SMB2') ||
          (q === 'tcp' && ['SSH', 'SMB2', 'TLS'].includes(p.proto)) || (q === 'udp' && ['DHCP', 'DNS', 'SNMP', 'NBNS'].includes(p.proto));
      } else if ((m = t.match(/^frame\s+contains\s+"?([^"]+)"?$/i))) {
        const s = m[1].toLowerCase();
        fn = p => p.info.toLowerCase().includes(s);
      }
      if (!fn) return null;
      return neg ? p => !fn(p) : fn;
    };
    const ous = f.split(/\s*(?:\|\||\bor\b)\s*/i).map(parte => {
      const es = parte.split(/\s*(?:&&|\band\b)\s*/i).map(termo);
      return es.includes(null) ? null : p => es.every(fn => fn(p));
    });
    return ous.includes(null) ? null : p => ous.some(fn => fn(p));
  }

  function render(w) {
    const d = D();
    const fn = compilar(d.filtro);
    const lista = fn ? W.pacotes.filter(fn) : W.pacotes;
    const sel = W.pacotes.find(p => p.n === d.sel);
    w.sub(W.arquivo);
    w.corpo.innerHTML = `
      <div class="ws">
        <form class="ws-filtro" id="ws-form">
          <label class="sr-only" for="ws-in">Filtro de exibição</label>
          <span aria-hidden="true">🔖</span>
          <input id="ws-in" class="${!d.filtro ? '' : fn ? 'valido' : 'invalido'}" value="${esc(d.filtro || '')}" placeholder="Aplicar um filtro de exibição… (ex.: ip.addr == 10.0.0.5, dns, tcp.port == 22)" spellcheck="false" autocomplete="off">
          <button class="btn mini azul" type="submit">Aplicar</button>
          <button class="btn mini" type="button" id="ws-limpar">Limpar</button>
        </form>
        <p class="ws-info">${esc(W.descricao)} · Exibidos: <b>${lista.length}</b> de ${W.pacotes.length}${d.filtro && !fn ? ' · <b class="t-verm">filtro inválido</b>' : ''}</p>
        <div class="ws-tabela tabela-rolar">
          <table class="tabela pacotes">
            <thead><tr><th>No.</th><th>Time</th><th>Source</th><th>Destination</th><th>Protocol</th><th>Info</th></tr></thead>
            <tbody>${lista.map(p => `<tr class="p-${p.proto.toLowerCase()} ${p.n === d.sel ? 'sel' : ''}" data-n="${p.n}" tabindex="0" aria-selected="${p.n === d.sel}">
              <td>${p.n}</td><td>${esc(p.hora)}</td><td>${esc(p.origem)}</td><td>${esc(p.destino)}</td><td>${esc(p.proto)}</td><td>${esc(p.info)}</td></tr>`).join('')}</tbody>
          </table>
        </div>
        <div class="ws-detalhe" aria-live="polite">${sel ? detalhe(sel) : '<p class="vazio">Clique num pacote para ver os detalhes.</p>'}</div>
      </div>`;
    const input = T.$('#ws-in', w.corpo);
    input.addEventListener('input', () => { input.className = !input.value.trim() ? '' : compilar(input.value) ? 'valido' : 'invalido'; });
    T.$('#ws-form', w.corpo).addEventListener('submit', e => { e.preventDefault(); D().filtro = input.value.trim(); T.salvar(); render(w); T.$('#ws-in', w.corpo).focus(); });
    T.$('#ws-limpar', w.corpo).addEventListener('click', () => { D().filtro = ''; T.salvar(); render(w); });
    T.$$('[data-n]', w.corpo).forEach(tr => {
      const escolher = () => { D().sel = +tr.dataset.n; T.salvar(); render(w); const n = T.$(`[data-n="${tr.dataset.n}"]`, w.corpo); n && n.focus(); };
      tr.addEventListener('click', escolher);
      tr.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); escolher(); } });
    });
  }
  function detalhe(p) {
    const tcp = ['SSH', 'SMB2', 'TLS'].includes(p.proto);
    return `
      <ul class="arvore">
        <li>▸ Frame ${p.n}: capturado em 16/12/2026 ${esc(p.hora)}</li>
        <li>▸ Internet Protocol Version 4, Src: <b>${esc(p.origem)}</b>, Dst: <b>${esc(p.destino)}</b></li>
        <li>▸ ${tcp ? 'Transmission Control Protocol' : 'User Datagram Protocol'}, Dst Port: ${p.porta}</li>
        <li>▾ ${esc(p.proto)}: ${esc(p.info)}</li>
      </ul>
      ${p.nota ? `<p class="alerta">🔎 ${T.realcar(p.nota)}</p>` : ''}
      ${p.evidencia ? T.botaoEvidencia(p.evidencia) : ''}`;
  }

  T.registrarApp({
    id: 'wireshark', nome: 'Wireshark', desc: 'Análise da captura de rede', cor: '#4aa3ff', cor2: '#0d2f5c', icone: '🦈',
    tamanho: [980, 600],
    abrir: render,
    receber(w, filtro) { if (typeof filtro === 'string') { D().filtro = filtro; T.salvar(); } render(w); }
  });
})();
