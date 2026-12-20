/* Terminal (tecsh) — linha de comando do TecOS. Usa TecOS.fs, TecOS.whois e TecOS.nmap. */
(() => {
  const T = TecOS, C = T.C, esc = T.esc;
  const D = () => T.dados('terminal');
  let cwd = '/', historico = [], posHist = 0;

  const AJUDA = [
    ['help', 'mostra esta ajuda'],
    ['ls [pasta]', 'lista arquivos'], ['cd <pasta>', 'entra numa pasta'], ['pwd', 'mostra a pasta atual'],
    ['cat <arquivo>', 'mostra um arquivo'], ['grep <termo> <arquivo>', 'procura um termo num arquivo'],
    ['sha256sum <arquivo>', 'calcula o hash de um arquivo'],
    ['whois <domínio|ip>', 'quem registrou um domínio ou IP'], ['nslookup <domínio>', 'descobre o IP de um domínio'],
    ['ping <ip|domínio>', 'testa se uma máquina responde'], ['nmap [-A] <alvo>', 'varre portas (só alvos do mandado)'],
    ['base64 -d <texto>', 'decodifica Base64'], ['urldecode <texto>', 'decodifica %XX de URLs'],
    ['open <app|arquivo>', 'abre um app ou arquivo'], ['whoami · date · uname -a · history · clear', 'o de sempre'],
    ['tux', 'chama o Tux']
  ];

  // Hash "falso" mas estável: o mesmo conteúdo dá sempre o mesmo resultado.
  function sha256fake(txt) {
    let h = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    for (let i = 0; i < txt.length; i++) { const c = txt.charCodeAt(i); h = h.map((v, j) => (Math.imul(v ^ c, 0x01000193 + j * 2) + (v >>> 7)) >>> 0); }
    return h.map(v => v.toString(16).padStart(8, '0')).join('');
  }
  const b64d = s => { const bin = atob(s.trim()); try { return decodeURIComponent(escape(bin)); } catch { return bin; } };

  function executar(linha, out) {
    const args = linha.trim().match(/"[^"]*"|'[^']*'|\S+/g) || [];
    const limpa = args.map(a => a.replace(/^["']|["']$/g, ''));
    const [cmd, ...r] = limpa;
    if (!cmd) return;
    const fs = T.fs;
    const arq = p => { const cam = fs.resolver(p || '', cwd); return { cam, n: fs.achar(cam) }; };
    const txt = s => out(esc(s));
    switch (cmd) {
      case 'help': case 'ajuda':
        txt('Comandos do tecsh:');
        AJUDA.forEach(([c, d]) => out(`  <b class="t-ciano">${esc(c.padEnd(28))}</b> ${esc(d)}`));
        break;
      case 'clear': case 'cls': return 'limpar';
      case 'pwd': txt(cwd); break;
      case 'whoami': txt(C.login.usuario); break;
      case 'date': txt(`Fri Dec 18 ${new Date().toTimeString().slice(0, 8)} -03 2026`); break;
      case 'uname': txt('TecOS 6.8-pericia x86_64 GNU/Linux (Pinguim Noturno)'); break;
      case 'history': historico.forEach((h, i) => txt(`${String(i + 1).padStart(4)}  ${h}`)); break;
      case 'echo': txt(r.join(' ')); break;
      case 'ls': case 'dir': {
        const { cam, n } = arq(r.find(a => !a.startsWith('-')) || '.');
        if (!n) { txt(`ls: não foi possível acessar '${cam}': Arquivo ou diretório inexistente`); break; }
        if (!fs.ehPasta(n)) { txt(n.nome); break; }
        out(n.filhos.map(f => fs.ehPasta(f) ? `<b class="t-azul">${esc(f.nome)}/</b>` : esc(f.nome)).join('   ') || '(vazio)');
        break;
      }
      case 'cd': {
        const { cam, n } = arq(r[0] || '/');
        if (!n) txt(`cd: ${r[0]}: Arquivo ou diretório inexistente`);
        else if (!fs.ehPasta(n)) txt(`cd: ${r[0]}: Não é um diretório`);
        else cwd = cam;
        break;
      }
      case 'cat': case 'less': case 'more': {
        if (!r[0]) { txt('uso: cat <arquivo>'); break; }
        const { n } = arq(r[0]);
        if (!n) { txt(`cat: ${r[0]}: Arquivo ou diretório inexistente`); break; }
        if (fs.ehPasta(n)) { txt(`cat: ${r[0]}: É um diretório`); break; }
        if (n.abre) { txt(`cat: ${n.nome}: arquivo binário. Use: open ${r[0]}`); break; }
        txt(n.conteudo);
        if (n.evidencia) out(T.botaoEvidencia(n.evidencia));
        break;
      }
      case 'grep': {
        const [termo, alvo] = r.filter(a => !a.startsWith('-'));
        const semCaixa = r.includes('-i');
        if (!termo || !alvo) { txt('uso: grep [-i] <termo> <arquivo>'); break; }
        const { n } = arq(alvo);
        if (!n || fs.ehPasta(n) || n.abre) { txt(`grep: ${alvo}: não é um arquivo de texto`); break; }
        const achou = n.conteudo.split('\n').filter(l => semCaixa ? l.toLowerCase().includes(termo.toLowerCase()) : l.includes(termo));
        if (!achou.length) break;
        achou.forEach(l => out(esc(l).split(esc(termo)).join(`<b class="t-verm">${esc(termo)}</b>`)));
        if (n.evidencia) out(T.botaoEvidencia(n.evidencia));
        break;
      }
      case 'sha256sum': case 'hash': {
        if (!r[0]) { txt('uso: sha256sum <arquivo>'); break; }
        const { n } = arq(r[0]);
        if (!n || fs.ehPasta(n)) { txt(`sha256sum: ${r[0]}: Arquivo ou diretório inexistente`); break; }
        const vt = (C.virustotal || []).find(v => v.nome === n.nome && v.sha256);
        txt(`${vt ? vt.sha256 : sha256fake(n.conteudo || n.nome)}  ${n.nome}`);
        if (vt) out('<span class="t-cinza">Dica: cole esse hash no VirusTotal.</span>');
        break;
      }
      case 'whois': {
        if (!r[0]) { txt('uso: whois <domínio|ip>'); break; }
        const res = T.whois(r[0]);
        if (!res.r) { txt(`No match for "${res.chave}".`); break; }
        res.r.linhas.forEach(([k, v]) => txt(`${(k + ':').padEnd(14)}${v}`));
        if (res.r.alerta) out(`<b class="t-amarelo">⚠ ${esc(res.r.alerta)}</b>`);
        if (res.r.evidencia) out(T.botaoEvidencia(res.r.evidencia));
        break;
      }
      case 'nslookup': case 'dig': case 'host': {
        const q = T.normalizarAlvo(r.find(a => !a.startsWith('-') && !a.startsWith('+')) || '');
        if (!q) { txt(`uso: ${cmd} <domínio>`); break; }
        txt('Server:   10.0.0.1\nAddress:  10.0.0.1#53\n');
        if (C.dns[q]) txt(`Name:     ${q}\nAddress:  ${C.dns[q]}`);
        else txt(`** server can't find ${q}: NXDOMAIN`);
        break;
      }
      case 'ping': {
        const q = T.normalizarAlvo(r.find(a => !a.startsWith('-')) || '');
        if (!q) { txt('uso: ping <ip|domínio>'); break; }
        const ip = C.dns[q] || q;
        const fora = C.nmap[q] && C.nmap[q].offline;
        if (!/^\d+\.\d+\.\d+\.\d+$/.test(ip)) { txt(`ping: ${q}: Nome ou serviço desconhecido`); break; }
        txt(`PING ${q} (${ip}) 56(84) bytes of data.`);
        if (fora) { txt(`From 10.0.0.77 icmp_seq=1 Destination Host Unreachable\n\n--- ${q} ping statistics ---\n4 packets transmitted, 0 received, 100% packet loss`); out(`<span class="t-cinza">(${esc(C.nmap[q].offline)})</span>`); break; }
        const ms = ip.startsWith('10.') ? 1 : ip.startsWith('185.') ? 182 : 14;
        for (let i = 1; i <= 4; i++) txt(`64 bytes from ${ip}: icmp_seq=${i} ttl=${ip.startsWith('10.') ? 64 : 52} time=${(ms + Math.random() * ms * .1).toFixed(1)} ms`);
        txt(`\n--- ${q} ping statistics ---\n4 packets transmitted, 4 received, 0% packet loss`);
        break;
      }
      case 'nmap': {
        const alvo = r.filter(a => !a.startsWith('-')).pop();
        if (!alvo) { txt('uso: nmap [-A] [-sV] <alvo>'); break; }
        const res = T.nmap(alvo, r.filter(a => a.startsWith('-')).join(' ') || '-T4 -F');
        txt(res.linhas.join('\n'));
        if (res.r && res.r.evidencia && res.completo) out(T.botaoEvidencia(res.r.evidencia));
        break;
      }
      case 'base64': {
        const dec = r.includes('-d') || r.includes('--decode');
        const valor = r.filter(a => !a.startsWith('-')).join(' ');
        if (!valor) { txt('uso: base64 -d <texto>   |   base64 <texto>'); break; }
        try {
          const s = dec ? b64d(valor) : btoa(unescape(encodeURIComponent(valor)));
          txt(s);
          if (dec) gatilhos(s, out);
        } catch { txt('base64: entrada inválida' + (valor.includes('%') ? ' (tem %XX: rode urldecode antes)' : '')); }
        break;
      }
      case 'urldecode': {
        const valor = r.join(' ');
        try { const s = decodeURIComponent(valor); txt(s); gatilhos(s, out); } catch { txt('urldecode: entrada inválida'); }
        break;
      }
      case 'open': case 'xdg-open': case 'abrir': {
        const alvo = (r[0] || '').toLowerCase();
        const app = Object.values(T.apps).find(a => a.id === alvo || a.nome.toLowerCase().replace(/\s+/g, '') === alvo.replace(/\s+/g, ''));
        if (app) { T.abrirApp(app.id); txt(`abrindo ${app.nome}…`); break; }
        const { cam, n } = arq(r[0] || '');
        if (n) { n.abre ? T.abrirApp(n.abre, n.arg) : T.abrirApp('arquivos', cam); txt(`abrindo ${n.nome}…`); break; }
        txt(`open: "${r[0] || ''}" não encontrado. Apps: ${Object.keys(T.apps).join(', ')}`);
        break;
      }
      case 'tux': T.abrirApp('tux'); txt('🐧 O Tux abriu o chat.'); break;
      case 'sudo': out('<span class="t-amarelo">perito não está no arquivo sudoers. Este incidente será reportado… ao Tux. 🐧</span>'); break;
      case 'rm': out(r.join(' ').includes('-rf') ? '<span class="t-verm">rm: apagar evidência é crime (e o Tux fez backup de tudo). Operação negada.</span>' : '<span class="t-verm">rm: o sistema de arquivos da perícia é somente leitura.</span>'); break;
      case 'exit': case 'logout': T.fecharApp('terminal'); return 'fechou';
      case 'hack': case 'hackear': out('<span class="t-amarelo">Isso não existe. Perícia é paciência, método e muita leitura de log. 😉</span>'); break;
      default:
        if (T.apps[cmd]) { T.abrirApp(cmd); txt(`abrindo ${T.apps[cmd].nome}…`); break; }
        txt(`tecsh: ${cmd}: comando não encontrado. Digite help.`);
    }
  }
  function gatilhos(s, out) {
    const g = ((C.cyberchef || {}).gatilhos || []).find(x => s.includes(x.contem));
    if (g) out(T.botaoEvidencia(g.evidencia));
  }

  function prompt() { return `<b class="t-verde">${esc(C.login.usuario)}@${esc(C.login.maquina.toLowerCase())}</b>:<b class="t-azul">${esc(cwd === '/' ? '~' : '~' + cwd)}</b>$ `; }

  function render(w) {
    const d = D();
    w.corpo.innerHTML = `<div class="term" id="term"><div class="term-saida" id="term-saida"></div>
      <form class="term-linha" id="term-form"><label for="term-in" id="term-prompt">${prompt()}</label><input id="term-in" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Comando"></form></div>`;
    const saida = T.$('#term-saida', w.corpo), input = T.$('#term-in', w.corpo);
    const out = html => { const l = document.createElement('div'); l.className = 't-l'; l.innerHTML = html; saida.appendChild(l); };
    if (!d.iniciou) { d.iniciou = true; T.salvar(); }
    out('<span class="t-cinza">TecOS tecsh 5.2 · Delegacia de Porto Cinza</span>');
    out('Digite <b class="t-ciano">help</b> para ver os comandos. As setas ↑ ↓ repetem comandos anteriores.');
    T.$('#term', w.corpo).addEventListener('click', e => { if (!e.target.closest('button, a') && !getSelection().toString()) input.focus(); });
    T.$('#term-form', w.corpo).addEventListener('submit', e => {
      e.preventDefault();
      const linha = input.value;
      out(prompt() + esc(linha));
      input.value = '';
      if (linha.trim()) { historico.push(linha); posHist = historico.length; }
      const r = executar(linha, out);
      if (r === 'limpar') saida.innerHTML = '';
      if (r === 'fechou') return;
      T.$('#term-prompt', w.corpo).innerHTML = prompt();
      const t = T.$('#term', w.corpo); t.scrollTop = t.scrollHeight;
    });
    input.addEventListener('keydown', e => {
      if (e.key === 'ArrowUp') { e.preventDefault(); posHist = Math.max(0, posHist - 1); input.value = historico[posHist] || ''; }
      if (e.key === 'ArrowDown') { e.preventDefault(); posHist = Math.min(historico.length, posHist + 1); input.value = historico[posHist] || ''; }
      if (e.key === 'Tab') { // completa nomes de arquivos
        e.preventDefault();
        const ps = input.value.split(' '), ult = ps.pop() || '';
        const base = ult.includes('/') ? ult.slice(0, ult.lastIndexOf('/') + 1) : '';
        const pasta = T.fs.achar(T.fs.resolver(base || '.', cwd));
        if (!pasta || !T.fs.ehPasta(pasta)) return;
        const op = pasta.filhos.filter(f => f.nome.startsWith(ult.slice(base.length)));
        if (op.length === 1) { ps.push(base + op[0].nome + (T.fs.ehPasta(op[0]) ? '/' : '')); input.value = ps.join(' '); }
        else if (op.length > 1) out(op.map(f => esc(f.nome)).join('   '));
      }
    });
    setTimeout(() => input.focus(), 30);
  }

  T.registrarApp({
    id: 'terminal', nome: 'Terminal', desc: 'Linha de comando (tecsh)', cor: '#3a4a5c', cor2: '#0a0f16', icone: '<b class="ico-txt">&gt;_</b>',
    tamanho: [780, 480],
    abrir: render,
    receber(w, cmd) { const i = T.$('#term-in', w.corpo); if (i) { i.value = cmd; i.focus(); } }
  });
})();
