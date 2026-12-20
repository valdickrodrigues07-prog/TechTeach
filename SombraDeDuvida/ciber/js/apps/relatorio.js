/* Relatório Pericial — quadro de evidências (ligar duas gera uma conclusão) e relatório final:
   quem, vetor de ataque, prova decisiva e as medidas que teriam evitado o golpe. */
(() => {
  const T = TecOS, C = T.C, esc = T.esc;
  const D = () => T.dados('relatorio');
  const R = C.relatorio;
  let selecionado = null;

  const embaralhar = ids => { const a = ids.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function ordem(chave, lista) {
    const d = D(), ids = lista.map(x => x.id);
    if (!d[chave] || d[chave].length !== ids.length || !ids.every(id => d[chave].includes(id))) { d[chave] = embaralhar(ids); T.salvar(); }
    return d[chave].map(id => lista.find(x => x.id === id));
  }
  const liberado = () => R.requer.every(T.tem);
  const iniciais = n => n.split(' ').map(p => p[0]).slice(0, 2).join('');

  function render(w) {
    const d = D();
    d.aba = d.aba || 'quadro';
    w.sub(`${T.S.evid.length} evidências · ${T.S.concl.length} conclusões`);
    w.corpo.innerHTML = `
      <div class="rel">
        <nav class="rel-abas" role="tablist">
          <button type="button" role="tab" data-aba="quadro" aria-selected="${d.aba === 'quadro'}">📌 Quadro de evidências</button>
          <button type="button" role="tab" data-aba="final" aria-selected="${d.aba === 'final'}">⚖️ Relatório final ${liberado() ? '' : '🔒'}</button>
        </nav>
        <div class="rel-corpo">${d.aba === 'quadro' ? quadro() : final()}</div>
      </div>`;
    T.$$('[data-aba]', w.corpo).forEach(b => b.addEventListener('click', () => { D().aba = b.dataset.aba; T.salvar(); render(w); }));
    if (d.aba === 'quadro') ligarQuadro(w); else ligarFinal(w);
  }

  /* ---------- Quadro ---------- */
  function quadro() {
    const S = T.S;
    const cartao = id => {
      const it = T.item(id);
      const conc = it.tipo === 'conclusao';
      return `<button type="button" class="cartao ${conc ? 'conc' : ''}" data-cartao="${id}" aria-pressed="${selecionado === id}">
        <span class="tipo">${conc ? '💡 Conclusão' : '📎 ' + esc(it.fonte)}</span><strong>${esc(it.nome)}</strong><span>${T.realcar(it.texto)}</span>
        ${conc ? `<small class="origem">${esc(T.item(it.a).nome)} + ${esc(T.item(it.b).nome)}</small>` : ''}</button>`;
    };
    if (!S.evid.length) return `<p class="vazio">Nenhuma evidência ainda. Use as ferramentas do TecOS e clique em <b>📎 Registrar evidência</b> quando achar algo importante.</p>`;
    return `
      <p class="rel-ajuda">Clique numa evidência e depois em outra para ligá-las. Se as duas se relacionam, nasce uma <b>conclusão</b>. Conclusões também podem ser ligadas. Ligação errada não tem castigo.</p>
      <div class="rel-requer"><b>Para liberar o relatório final:</b>
        ${R.requer.map(id => T.tem(id) ? `<span class="ok">✓ ${esc(T.item(id).nome)}</span>` : '<span>○ conclusão ainda não tirada</span>').join('')}
        <span class="cinza">· Conclusões: ${S.concl.length}/${C.conclusoes.length}</span></div>
      <div class="quadro">${[...S.evid, ...S.concl].map(cartao).join('')}</div>`;
  }
  function ligarQuadro(w) {
    T.$$('[data-cartao]', w.corpo).forEach(b => b.addEventListener('click', () => clicar(w, b.dataset.cartao)));
  }
  function clicar(w, id) {
    if (!selecionado || selecionado === id) { selecionado = selecionado === id ? null : id; marcar(w); return; }
    const a = selecionado, b = id;
    selecionado = null;
    const c = C.conclusoes.find(x => (x.a === a && x.b === b) || (x.a === b && x.b === a));
    if (c && T.S.concl.includes(c.id)) { marcar(w); T.notificar({ icone: '💡', titulo: 'Já ligadas', texto: c.nome }); return; }
    if (c) {
      T.conclusao(c.id);
      render(w);
      const novo = T.$(`[data-cartao="${c.id}"]`, w.corpo);
      if (novo) { novo.classList.add('brilho'); novo.scrollIntoView({ block: 'nearest', behavior: T.calmo ? 'auto' : 'smooth' }); }
      T.dialogo({
        html: `<span class="etiqueta">Nova conclusão</span><h2 id="sis-titulo">💡 ${esc(c.nome)}</h2>
          <p>${T.realcar(c.texto)}</p><p class="cinza">${esc(T.item(c.a).nome)} + ${esc(T.item(c.b).nome)}</p>`,
        botoes: [{ texto: 'Anotar', classe: 'azul' }],
        depois: () => { if (liberado() && !T.S.avisouFinal) { T.S.avisouFinal = true; T.salvar(); T.notificar({ icone: '⚖️', titulo: 'Relatório final liberado', texto: 'Você já pode apontar o culpado.', app: 'relatorio', destaque: true }); } }
      });
      return;
    }
    marcar(w);
    [a, b].forEach(x => { const el = T.$(`[data-cartao="${x}"]`, w.corpo); if (el) { el.classList.remove('treme'); void el.offsetWidth; el.classList.add('treme'); } });
    T.notificar({ icone: '🧵', titulo: 'Não se ligam', texto: 'Essas duas não levam a uma conclusão… pelo menos não ainda.' });
  }
  function marcar(w) { T.$$('[data-cartao]', w.corpo).forEach(el => el.setAttribute('aria-pressed', String(el.dataset.cartao === selecionado))); }

  /* ---------- Relatório final ---------- */
  function final() {
    const S = T.S;
    const estrelas = n => `<div class="distintivos">${[0, 1, 2].map(i => `<i class="${i < n ? '' : 'apagado'}"></i>`).join('')}</div>`;
    if (S.resolvido) return `<div class="trava"><strong>✓ Incidente resolvido</strong>${estrelas(S.distintivos)}
      Você ganhou ${S.distintivos} de 3 distintivos.
      <div class="linha-acoes"><button class="btn azul" type="button" id="rel-ver">Reler o desfecho</button>
      <button class="btn" type="button" id="rel-recomecar">Jogar de novo</button><a class="btn" href="./">Voltar ao arquivo</a></div></div>`;
    if (S.cred <= 0) return `<div class="trava"><strong>Caso retirado</strong>
      Depois de três relatórios errados, o delegado passou o caso para outro perito. Recomece e investigue com calma.
      <div class="linha-acoes"><button class="btn azul" type="button" id="rel-recomecar">Recomeçar o caso</button><a class="btn" href="./">Voltar ao arquivo</a></div></div>`;
    if (!liberado()) return `<div class="trava"><strong>🔒 Ainda faltam peças</strong>
      Para escrever o relatório final você precisa destas conclusões no quadro:
      <ul>${R.requer.map(id => T.tem(id) ? `<li class="ok">✓ ${esc(T.item(id).nome)}</li>` : '<li>○ uma conclusão ainda escondida</li>').join('')}</ul>
      <small class="cinza">Peça uma dica ao Tux se travar.</small></div>`;
    const provas = [...S.evid, ...S.concl].map(T.item);
    return `
      <p class="rel-ajuda">Preencha as quatro partes. Cada relatório errado custa uma estrela de credibilidade (você tem <b>${S.cred}</b>).</p>
      <form class="rel-form" id="rel-form">
        <fieldset><legend>1. Quem está por trás do golpe?</legend>
          <div class="opcoes">${C.suspeitos.map(s => `<label class="opcao"><input type="radio" name="quem" value="${s.id}">
            <span class="avatar" style="--c:${s.cor}">${esc(iniciais(s.nome))}</span><span><b>${esc(s.nome)}</b><br><small>${esc(s.papel)}</small></span></label>`).join('')}</div>
        </fieldset>
        <fieldset><legend>2. Como o ataque foi feito?</legend>
          <div class="opcoes largas">${ordem('ordemVet', R.vetores).map(v => `<label class="opcao"><input type="radio" name="vetor" value="${v.id}"><span>${esc(v.texto)}</span></label>`).join('')}</div>
        </fieldset>
        <fieldset><legend>3. Qual é a prova decisiva que liga o culpado ao ataque?</legend>
          <div class="opcoes">${provas.map(p => `<label class="opcao"><input type="radio" name="prova" value="${p.id}"><span><b>${esc(p.nome)}</b><br><small>${p.tipo === 'conclusao' ? 'Conclusão' : esc(p.fonte)}</small></span></label>`).join('')}</div>
        </fieldset>
        <fieldset><legend>4. Marque TODAS as medidas que teriam evitado o golpe</legend>
          <div class="opcoes largas">${ordem('ordemMed', R.medidas).map(m => `<label class="opcao"><input type="checkbox" name="medida" value="${m.id}"><span>${esc(m.texto)}</span></label>`).join('')}</div>
        </fieldset>
        <div class="linha-acoes"><button class="btn perigo" type="submit">⚖️ Enviar relatório ao delegado</button></div>
      </form>`;
  }
  function ligarFinal(w) {
    const ver = T.$('#rel-ver', w.corpo); if (ver) ver.addEventListener('click', mostrarFinal);
    const rec = T.$('#rel-recomecar', w.corpo); if (rec) rec.addEventListener('click', T.confirmarRecomeco);
    const form = T.$('#rel-form', w.corpo);
    if (!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const f = new FormData(form);
      const quem = f.get('quem'), vetor = f.get('vetor'), prova = f.get('prova'), medidas = f.getAll('medida');
      if (!quem || !vetor || !prova || !medidas.length) { T.notificar({ icone: '✍️', titulo: 'Relatório incompleto', texto: 'Responda as quatro partes antes de enviar.' }); return; }
      enviar(w, quem, vetor, prova, medidas);
    });
  }
  function enviar(w, quem, vetor, prova, medidas) {
    const S = T.S;
    const v = R.vetores.find(x => x.id === vetor);
    const certas = R.medidas.filter(m => m.certo).map(m => m.id);
    const erradaMarcada = R.medidas.find(m => !m.certo && medidas.includes(m.id));
    let erro = null;
    if (quem !== R.culpado) erro = R.errosSuspeito[quem] || 'Essa pessoa não tem ligação com o servidor do golpe.';
    else if (!v.certo) erro = v.erro;
    else if (!R.prova.includes(prova)) erro = R.erroProva;
    else if (erradaMarcada) erro = erradaMarcada.erro;
    else if (!certas.every(id => medidas.includes(id))) erro = `Falta medida: ${certas.length - certas.filter(id => medidas.includes(id)).length} das medidas certas ficou sem marcar. Pense em senha, 2FA, remetente e confirmação por outro canal.`;

    if (!erro) {
      S.distintivos = Math.max(1, 3 - S.erros - (S.dicas >= 4 ? 1 : 0));
      S.resolvido = true;
      const resolvidos = T.store.get('resolvidos', {});
      resolvidos[C.id] = Math.max(resolvidos[C.id] || 0, S.distintivos);
      T.store.set('resolvidos', resolvidos);
      T.salvar();
      render(w);
      T.avisar('resolvido');
      mostrarFinal();
      return;
    }
    S.cred--; S.erros++;
    T.salvar(); T.atualizarBandeja();
    render(w);
    T.dialogo({
      html: `<span class="etiqueta">Delegacia de Porto Cinza</span><span class="carimbo-grande">${S.cred <= 0 ? 'Caso retirado' : 'Não se sustenta'}</span>
        <p>${T.realcar(erro)}</p>
        ${S.cred <= 0 ? '<p>Depois de três relatórios errados, o delegado passa o caso para outro perito.</p>' : `<p>Credibilidade restante: <b>${S.cred} de 3</b>. Revise o quadro e tente de novo.</p>`}`,
      botoes: S.cred <= 0
        ? [{ texto: 'Voltar ao arquivo', acao: () => { location.href = './'; } }, { texto: 'Recomeçar', classe: 'azul', acao: T.confirmarRecomeco }]
        : [{ texto: 'Voltar à perícia', classe: 'azul' }]
    });
  }
  function mostrarFinal() {
    const F = C.final, S = T.S;
    T.dialogo({
      classe: 'papel',
      html: `<span class="etiqueta">Caso ${esc(C.id)} · ${esc(C.titulo)}</span>
        <h2 id="sis-titulo">${esc(F.titulo)}</h2>
        <span class="carimbo-grande ok">Resolvido</span>
        <div class="distintivos">${[0, 1, 2].map(i => `<i class="${i < S.distintivos ? '' : 'apagado'}"></i>`).join('')}</div>
        <div class="papel-texto">${F.paragrafos.map(p => `<p>${esc(p)}</p>`).join('')}</div>
        <p><b>${esc(F.licao)}</b></p>
        <p class="como">Distintivos: ${S.distintivos} de 3 · relatórios errados: ${S.erros} · dicas usadas: ${S.dicas}${S.distintivos < 3 ? ' · Para 3 distintivos: nenhum relatório errado e no máximo 3 dicas.' : ''}</p>`,
      botoes: [{ texto: 'Jogar de novo', acao: T.confirmarRecomeco }, { texto: 'Voltar ao arquivo', classe: 'azul', acao: () => { location.href = './'; } }]
    });
  }

  T.registrarApp({
    id: 'relatorio', nome: 'Relatório Pericial', curto: 'Relatório', desc: 'Evidências, conclusões e relatório final', cor: '#e74c3c', cor2: '#4a0f08', icone: '📌',
    tamanho: [1000, 640],
    abrir: render
  });
  T.on(tipo => { const w = T.janelas.relatorio; if (w && tipo !== 'conclusao') render(w); });
})();
