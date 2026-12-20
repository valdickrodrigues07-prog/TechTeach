/* John the Ripper — testa hashes vazados contra uma lista de senhas comuns (C.senhas).
   Mostra por que senha previsível cai em segundos e hash lento (bcrypt/argon2) resiste. */
(() => {
  const T = TecOS, C = T.C, esc = T.esc;
  const D = () => T.dados('john');
  const contas = Object.keys(C.senhas);
  const LENTO = { bcrypt: true, argon2id: true };

  function render(w) {
    const d = D();
    d.conta = d.conta && C.senhas[d.conta] ? d.conta : contas[0];
    const r = C.senhas[d.conta];
    const usuario = d.conta.split('@')[0];
    w.corpo.innerHTML = `
      <div class="john">
        <form class="john-topo" id="john-form">
          <label>Hash de <select id="john-conta">${contas.map(c => `<option value="${esc(c)}" ${c === d.conta ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label>
          <label>Lista <select id="john-lista"><option>rockyou-ptbr.txt (14 milhões de senhas)</option></select></label>
          <button class="btn azul" type="submit">▶ Rodar</button>
        </form>
        <p class="nmap-cmd">Comando: <code>john --wordlist=rockyou-ptbr.txt --rules --format=${esc(r.formato)} ${esc(usuario)}.hash</code></p>
        <pre class="console" id="john-saida" aria-live="polite">${esc((d.saida || []).join('\n'))}</pre>
        <div id="john-res">${d.feito === d.conta ? fim(r) : ''}</div>
      </div>`;
    T.$('#john-conta', w.corpo).addEventListener('change', e => { D().conta = e.target.value; D().saida = []; D().feito = null; T.salvar(); render(w); });
    T.$('#john-form', w.corpo).addEventListener('submit', e => { e.preventDefault(); rodar(w); });
  }
  function rodar(w) {
    const d = D(), r = C.senhas[d.conta], usuario = d.conta.split('@')[0];
    const lento = LENTO[r.formato];
    const linhas = [
      `Using default input encoding: UTF-8`,
      `Loaded 1 password hash (${r.formato}${lento ? ' [lento de propósito]' : ''})`,
      `Proceeding with wordlist:rockyou-ptbr.txt, rules:Wordlist`,
      `Press 'q' or Ctrl-C to abort, almost any other key for status`
    ];
    if (r.senha) linhas.push(`${r.senha.padEnd(16)} (${usuario})`, `1g ${r.tempo} DONE · ${r.tentativas.toLocaleString('pt-BR')} senhas testadas · regra: ${r.regra}`, 'Session completed.');
    else linhas.push(`0g 0:02:00:00 ${lento ? '41 senhas/s' : ''} · nenhuma senha encontrada`, lento ? `Session aborted. Com ${r.formato}, testar a lista inteira levaria anos.` : 'Session completed. A senha não está na lista.');
    d.saida = linhas; d.feito = d.conta; T.salvar();
    const pre = T.$('#john-saida', w.corpo), btn = T.$('#john-form button', w.corpo);
    T.$('#john-res', w.corpo).innerHTML = '';
    pre.textContent = '';
    const terminar = () => { btn.disabled = false; T.$('#john-res', w.corpo).innerHTML = fim(r); if (r.senha) T.liberarFichas(['dicionario', 'hash']); };
    if (T.calmo) { pre.textContent = linhas.join('\n'); terminar(); return; }
    btn.disabled = true;
    let i = 0;
    const passo = () => {
      if (!pre.isConnected) return;
      if (i >= linhas.length) { terminar(); return; }
      if (i === 4) { // tela de progresso
        let k = 0;
        const giro = setInterval(() => {
          if (!pre.isConnected) { clearInterval(giro); return; }
          const tentativas = ['Verao2023', 'senha123', 'Inverno2024!', 'cinzalog', 'Porto@2024', 'Verao2024', 'qwerty!'][k % 7];
          pre.textContent = linhas.slice(0, 4).join('\n') + `\n… testando: ${tentativas}`;
          if (++k > (r.senha ? 7 : 12)) { clearInterval(giro); pre.textContent = linhas.slice(0, 4).join('\n'); i = 4; continuar(); }
        }, 120);
        return;
      }
      pre.textContent += (i ? '\n' : '') + linhas[i++];
      setTimeout(passo, 180);
    };
    const continuar = () => { pre.textContent += '\n' + linhas.slice(4).join('\n'); terminar(); };
    passo();
  }
  function fim(r) {
    if (r.senha) return `<div class="alerta forte">🔓 Senha descoberta: <code>${esc(r.senha)}</code> em ${esc(r.tempo)}.<br>
      <small>Padrão "${esc(r.regra)}": está entre as primeiras de qualquer lista. ${r.nota ? esc(r.nota) : ''}</small></div>
      ${r.evidencia ? T.botaoEvidencia(r.evidencia) : ''}`;
    return `<div class="ok-caixa">🛡️ Não quebrou. ${LENTO[r.formato] ? `O hash ${esc(r.formato)} é lento de propósito e a senha não é previsível.` : 'A senha não está nas listas comuns.'}</div>`;
  }

  T.registrarApp({
    id: 'john', nome: 'John the Ripper', curto: 'John', desc: 'Teste de força de senhas vazadas', cor: '#c0392b', cor2: '#3a0d08', icone: '🔓',
    tamanho: [760, 520],
    abrir: render,
    receber(w, conta) { if (C.senhas[conta]) { D().conta = conta; D().saida = []; D().feito = null; T.salvar(); render(w); } }
  });
})();
