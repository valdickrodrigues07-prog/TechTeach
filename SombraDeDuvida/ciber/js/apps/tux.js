/* TuxChat — o perito digital Tux dá as dicas do caso (C.dicas): primeiro vaga, depois direta.
   Quatro dicas ou mais custam um distintivo no final, como no Modo Casos. */
(() => {
  const T = TecOS, C = T.C, esc = T.esc;
  const P = C.perito;
  const AVATAR = `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="#0c1a2e"/>
    <ellipse cx="50" cy="60" rx="27" ry="32" fill="#10141c"/><ellipse cx="50" cy="66" rx="18" ry="24" fill="#f1efe8"/>
    <circle cx="50" cy="32" r="21" fill="#10141c"/><ellipse cx="43" cy="30" rx="6" ry="7.5" fill="#fff"/><ellipse cx="57" cy="30" rx="6" ry="7.5" fill="#fff"/>
    <circle cx="44.5" cy="31" r="3" fill="#10141c"/><circle cx="55.5" cy="31" r="3" fill="#10141c"/>
    <path d="M40 40 Q50 35 60 40 Q50 49 40 40Z" fill="#f2b63c"/><path d="M33 90 q8 -7 15 0 M52 90 q8 -7 15 0" fill="#f2b63c" stroke="#f2b63c" stroke-width="4"/>
    <path d="M30 24 h40" stroke="#3d9bff" stroke-width="3"/><circle cx="43" cy="30" r="9" fill="none" stroke="#3d9bff" stroke-width="2.2"/><circle cx="57" cy="30" r="9" fill="none" stroke="#3d9bff" stroke-width="2.2"/></svg>`;
  T.avatarTux = AVATAR;

  const J = { tem: T.tem, resolvido: () => T.S.resolvido };
  const atual = () => C.dicas.findIndex(d => { try { return !d.feito(J); } catch { return true; } });

  function falar(de, t) { T.S.chat.push({ de, t }); T.salvar(); }

  function pedir(w, direto) {
    const S = T.S, i = atual();
    if (i < 0) { falar('eu', 'Alguma dica?'); falar('tux', 'Caso resolvido, parceiro! Agora é só café. ☕'); render(w); return; }
    const d = C.dicas[i], nivel = S.dicaNivel[i] || 0;
    if (direto) {
      falar('eu', 'Mais direto, por favor.');
      if (nivel < 2) { S.dicaNivel[i] = 2; S.dicas++; }
      falar('tux', d.direto);
    } else {
      falar('eu', 'Tux, me dá uma luz?');
      if (nivel === 0) { S.dicaNivel[i] = 1; S.dicas++; }
      falar('tux', nivel >= 2 ? d.direto : d.vago);
    }
    T.salvar();
    render(w);
  }

  function render(w) {
    const S = T.S;
    if (!S.chat.length) falar('tux', P.boasVindas);
    const i = atual();
    const podeDireto = i >= 0 && (S.dicaNivel[i] || 0) === 1;
    w.sub('online');
    w.corpo.innerHTML = `
      <div class="chat">
        <header class="chat-topo">${AVATAR}<div><b>${esc(P.nome)}</b><small>${esc(P.papel)} · online</small></div></header>
        <div class="chat-msgs" id="chat-msgs" aria-live="polite">
          ${S.chat.map(m => `<p class="msg ${m.de}">${T.realcar(m.t)}</p>`).join('')}
        </div>
        <div class="chat-acoes">
          <button type="button" class="btn azul" id="chat-dica">💡 Pedir uma dica</button>
          ${podeDireto ? '<button type="button" class="btn" id="chat-direto">Mais direto, por favor</button>' : ''}
          <small class="cinza">Dicas usadas: ${S.dicas}. Usar 4 ou mais custa um distintivo.</small>
        </div>
      </div>`;
    const msgs = T.$('#chat-msgs', w.corpo);
    msgs.scrollTop = msgs.scrollHeight;
    T.$('#chat-dica', w.corpo).addEventListener('click', () => pedir(w, false));
    const dir = T.$('#chat-direto', w.corpo);
    if (dir) dir.addEventListener('click', () => pedir(w, true));
  }

  T.registrarApp({
    id: 'tux', nome: 'TuxChat', curto: 'Tux', desc: 'Peça dicas ao perito Tux', cor: '#f2b63c', cor2: '#5a3d06', icone: '🐧',
    tamanho: [420, 540], minimo: [300, 320],
    abrir: render
  });
  T.on(tipo => { const w = T.janelas.tux; if (w && tipo !== 'evidencia') render(w); });
})();
