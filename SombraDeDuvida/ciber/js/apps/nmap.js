/* Nmap (no visual do Zenmap) — varredura de portas, só de alvos cobertos pelo mandado (C.nmap). */
(() => {
  const T = TecOS, C = T.C, esc = T.esc;
  const D = () => T.dados('nmap');
  const PERFIS = { rapida: { nome: 'Quick scan', args: '-T4 -F' }, intensa: { nome: 'Intense scan', args: '-T4 -A -v' } };

  // Devolve as linhas de saída de uma varredura (também usado pelo Terminal).
  function varrer(alvo, args = '-T4 -F') {
    const q = T.normalizarAlvo ? T.normalizarAlvo(alvo) : String(alvo).trim();
    const ip = C.dns[q] || q;
    const r = C.nmap[q] || C.nmap[ip];
    const hora = '2026-12-18 10:' + String(10 + Math.floor(Math.random() * 40)).padStart(2, '0');
    const out = [`Starting Nmap 7.95 ( https://nmap.org ) at ${hora} -03`];
    if (!q) return { linhas: ['Uso: nmap [opções] <alvo>'], r: null };
    if (!r) {
      out.push(`⚠ Alvo "${q}" não está no mandado nº 4471/2026.`, 'Varrer sistemas sem autorização é crime (Lei 12.737/2012). Varredura cancelada.');
      return { linhas: out, r: null, negado: true };
    }
    if (r.offline) {
      out.push(`Note: Host seems down. If it is really up, but blocking our ping probes, try -Pn`, `(${r.offline})`, 'Nmap done: 1 IP address (0 hosts up) scanned in 3.04 seconds');
      return { linhas: out, r };
    }
    out.push(`Nmap scan report for ${r.host} (${ip})`, 'Host is up (0.18s latency).', 'Not shown: 994 closed tcp ports (reset)', 'PORT      STATE     SERVICE  VERSION');
    r.portas.forEach(p => out.push(`${p.porta.padEnd(10)}${p.estado.padEnd(10)}${p.servico.padEnd(9)}${args.includes('-A') || args.includes('-sV') ? p.versao : ''}`));
    if (!(args.includes('-A') || args.includes('-sV'))) out.push('', 'Dica: use o perfil "Intense scan" (ou -A / -sV) para ver as versões e os títulos das páginas.');
    out.push(`Nmap done: 1 IP address (1 host up) scanned in ${(4 + Math.random() * 9).toFixed(2)} seconds`);
    return { linhas: out, r, completo: args.includes('-A') || args.includes('-sV') };
  }
  T.nmap = varrer;

  function render(w) {
    const d = D();
    d.perfil = d.perfil || 'intensa';
    const cmd = `nmap ${PERFIS[d.perfil].args} ${d.alvo || '<alvo>'}`;
    w.corpo.innerHTML = `
      <div class="nmap">
        <form class="nmap-topo" id="nmap-form">
          <label>Alvo <input id="nmap-alvo" value="${esc(d.alvo || '')}" placeholder="IP ou domínio" spellcheck="false" autocomplete="off"></label>
          <label>Perfil <select id="nmap-perfil">${Object.entries(PERFIS).map(([k, p]) => `<option value="${k}" ${k === d.perfil ? 'selected' : ''}>${p.nome}</option>`).join('')}</select></label>
          <button class="btn azul" type="submit">Scan</button>
        </form>
        <p class="nmap-cmd">Comando: <code id="nmap-cmd">${esc(cmd)}</code></p>
        <p class="mandado">⚖️ Mandado nº 4471/2026: varreduras só nos alvos ligados à fraude.</p>
        <pre class="console" id="nmap-saida" aria-live="polite">${esc((d.saida || []).join('\n'))}</pre>
        <div id="nmap-evid">${d.evid ? T.botaoEvidencia(d.evid) : ''}</div>
      </div>`;
    const atualizarCmd = () => { T.$('#nmap-cmd', w.corpo).textContent = `nmap ${PERFIS[T.$('#nmap-perfil', w.corpo).value].args} ${T.$('#nmap-alvo', w.corpo).value || '<alvo>'}`; };
    T.$('#nmap-alvo', w.corpo).addEventListener('input', atualizarCmd);
    T.$('#nmap-perfil', w.corpo).addEventListener('change', atualizarCmd);
    T.$('#nmap-form', w.corpo).addEventListener('submit', e => {
      e.preventDefault();
      const alvo = T.$('#nmap-alvo', w.corpo).value.trim();
      if (!alvo) return;
      d.alvo = alvo; d.perfil = T.$('#nmap-perfil', w.corpo).value;
      const res = varrer(alvo, PERFIS[d.perfil].args);
      d.saida = res.linhas;
      d.evid = res.r && res.r.evidencia && res.completo ? res.r.evidencia : null;
      T.salvar();
      animar(w, res.linhas, () => { T.$('#nmap-evid', w.corpo).innerHTML = d.evid ? T.botaoEvidencia(d.evid) : ''; });
    });
  }
  function animar(w, linhas, fim) {
    const pre = T.$('#nmap-saida', w.corpo), btn = T.$('#nmap-form button', w.corpo);
    T.$('#nmap-evid', w.corpo).innerHTML = '';
    pre.textContent = '';
    if (T.calmo) { pre.textContent = linhas.join('\n'); fim(); return; }
    btn.disabled = true;
    let i = 0;
    const passo = () => {
      if (!pre.isConnected) return;
      if (i >= linhas.length) { btn.disabled = false; fim(); return; }
      pre.textContent += (i ? '\n' : '') + linhas[i++];
      pre.scrollTop = pre.scrollHeight;
      setTimeout(passo, i === 1 ? 700 : 140);
    };
    passo();
  }

  T.registrarApp({
    id: 'nmap', nome: 'Nmap', curto: 'Nmap', desc: 'Varredura de portas e serviços', cor: '#7f8cff', cor2: '#1d2470', icone: '👁️',
    tamanho: [760, 520],
    abrir: render,
    receber(w, alvo) { D().alvo = alvo; T.salvar(); render(w); }
  });
})();
