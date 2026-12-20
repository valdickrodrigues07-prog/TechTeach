/* VirusTotal — análise de arquivos, links, IPs e domínios (C.virustotal). */
(() => {
  const T = TecOS, C = T.C, esc = T.esc;
  const D = () => T.dados('virustotal');
  const VT = C.virustotal || [];

  function achar(q) {
    const s = String(q || '').trim().toLowerCase();
    if (!s) return null;
    return VT.find(v => v.chaves.some(k => s.includes(k.toLowerCase())) || (v.sha256 && s === v.sha256)) || null;
  }

  function render(w) {
    const d = D();
    const r = d.q ? achar(d.q) : null;
    w.corpo.innerHTML = `
      <div class="vt">
        <div class="vt-topo"><span class="vt-logo" aria-hidden="true">∑</span><b>VIRUSTOTAL</b></div>
        <p class="vt-sub">Analise arquivos, links, IPs e domínios com dezenas de antivírus e serviços de segurança.</p>
        <form class="barra-busca" id="vt-form">
          <label class="sr-only" for="vt-q">Arquivo, URL, IP, domínio ou hash</label>
          <input id="vt-q" value="${esc(d.q || '')}" placeholder="Nome do arquivo, URL, IP, domínio ou hash" spellcheck="false" autocomplete="off">
          <button class="btn azul" type="submit">Analisar</button>
          ${T.clip ? '<button class="btn mini" type="button" id="vt-colar">📋 Colar</button>' : ''}
        </form>
        <div class="vt-res" aria-live="polite">${d.q ? (r ? resultado(r) : `<p class="vazio">Nada encontrado para <b>${esc(d.q)}</b>.<br><small>Tente o nome exato do anexo, o link completo, o IP ou o hash.</small></p>`) : '<p class="vazio">Dica: no TecMail, os anexos e os links têm atalho para cá.</p>'}</div>
      </div>`;
    T.$('#vt-form', w.corpo).addEventListener('submit', e => { e.preventDefault(); analisar(w, T.$('#vt-q', w.corpo).value); });
    const colar = T.$('#vt-colar', w.corpo);
    if (colar) colar.addEventListener('click', () => { T.$('#vt-q', w.corpo).value = T.clip; });
  }
  function analisar(w, q) {
    const d = D();
    d.q = String(q || '').trim(); T.salvar();
    if (!d.q) return render(w);
    if (T.calmo) return render(w);
    T.$('.vt-res', w.corpo).innerHTML = '<div class="carregando"><i></i> Analisando com 90 mecanismos…</div>';
    setTimeout(() => { if (w.corpo.isConnected) render(w); }, 900);
  }
  function resultado(r) {
    const [det, tot] = r.deteccoes.split('/').map(Number);
    const ang = det / tot * 360;
    return `
      <div class="vt-card nivel-${r.nivel}">
        <div class="vt-anel" style="--ang:${ang}deg"><b>${det}</b><small>/${tot}</small></div>
        <div>
          <p class="vt-veredito">${r.nivel === 'perigo' ? '⛔' : r.nivel === 'alerta' ? '⚠️' : '✅'} ${esc(r.veredito)}</p>
          <p class="cinza">${esc(r.tipo)} · ${esc(r.nome)}</p>
          ${r.sha256 ? `<p class="hash">SHA-256: <code>${esc(r.sha256)}</code></p>` : ''}
        </div>
      </div>
      <ul class="vt-detalhes">${r.detalhes.map(x => `<li>${T.realcar(x)}</li>`).join('')}</ul>
      ${r.evidencia ? T.botaoEvidencia(r.evidencia) : ''}`;
  }

  T.registrarApp({
    id: 'virustotal', nome: 'VirusTotal', desc: 'Análise de arquivos e links', cor: '#3b61ff', cor2: '#0c1c6b', icone: '<b class="ico-txt">∑</b>',
    tamanho: [760, 560],
    abrir: render,
    receber(w, q) { analisar(w, q); }
  });
})();
