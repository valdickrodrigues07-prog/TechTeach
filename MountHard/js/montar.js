/* Simulador de montagem com verificação de compatibilidade. */
const MONTAR = (() => {
  const passos = [
    ['cpu', 'Processador', DADOS.cpus, c => `${c.socket} · ${c.nucleos}N/${c.threads}T · até ${c.turbo} GHz · ${c.ig ? 'com vídeo' : 'sem vídeo'}`],
    ['placa', 'Placa-mãe', DADOS.placas, p => `${p.socket} · ${p.ram} · ${p.slots} slots · ${p.formato} · ${p.m2}× M.2`],
    ['ram', 'Memória RAM', DADOS.rams, r => `${r.tipo} · ${r.modulos} módulo(s) · CL${r.cl}`],
    ['gpu', 'Placa de vídeo', [{ id: 'nenhuma', nome: 'Sem placa dedicada' }, ...DADOS.gpus], g => g.tdp ? `${g.vram} GB · ${g.tdp} W · ${g.len} mm` : 'Usa o vídeo do processador'],
    ['discos', 'Armazenamento', DADOS.discos, d => `${d.porta === 'm2' ? 'M.2' : 'SATA'} · ~${d.mbs} MB/s`],
    ['fonte', 'Fonte', DADOS.fontes, f => `${f.selo} · ${f.w} W reais`],
    ['cooler', 'Cooler', DADOS.coolers, c => c.rad ? `radiador ${c.rad} mm · até ~${c.cap} W` : `${c.alt} mm · até ~${c.cap} W`],
    ['gabinete', 'Gabinete', DADOS.gabinetes, g => `${g.formatos.join('/')} · GPU ${g.gpu} mm · cooler ${g.cooler} mm`]
  ];
  const missoes = [
    ['estudo', '📘 PC de estudos', 'Sem placa dedicada, 16 GB ou mais e SSD.', b => b.gpu.id === 'nenhuma' && b.ram.gb >= 16 && b.discos.some(d => !d.id.startsWith('hdd'))],
    ['gamer', '🎮 PC gamer', 'GPU com índice 50+, CPU com índice de jogo 70+, RAM em 2 módulos.', b => b.gpu.idx >= 50 && b.cpu.jogo >= 70 && b.ram.modulos >= 2],
    ['criador', '🎬 Estação de criação', '14+ núcleos, 32 GB+, GPU com 12 GB+ e 2 unidades de disco.', b => b.cpu.nucleos >= 14 && b.ram.gb >= 32 && b.gpu.vram >= 12 && b.discos.length >= 2]
  ];
  /* botões de filtro de cada etapa: [rótulo, teste] */
  const amd = x => x.socket.startsWith('AM'), intel = x => x.socket.startsWith('LGA');
  const filtros = {
    cpu: [['AMD', amd], ['Intel', intel]],
    placa: [['AMD', amd], ['Intel', intel]],
    ram: [['DDR3', r => r.tipo === 'DDR3'], ['DDR4', r => r.tipo === 'DDR4'], ['DDR5', r => r.tipo === 'DDR5']],
    gpu: [['NVIDIA', g => g.nome.startsWith('NVIDIA')], ['AMD', g => g.nome.startsWith('AMD')], ['Intel', g => g.nome.startsWith('Intel')]],
    discos: [['NVMe', d => d.porta === 'm2'], ['SSD SATA', d => d.id.startsWith('ssd')], ['HD', d => d.id.startsWith('hdd')]],
    fonte: [['Bronze', f => f.selo === 'Bronze'], ['Gold', f => f.selo === 'Gold'], ['Platinum', f => f.selo === 'Platinum']],
    cooler: [['A ar', c => !c.rad], ['Water cooler', c => c.rad > 0]],
    gabinete: [['Aceita ATX', g => g.formatos.includes('ATX')], ['Só mATX', g => !g.formatos.includes('ATX')]]
  };
  const vazio = () => ({ cpu: null, placa: null, ram: null, gpu: null, discos: [], fonte: null, cooler: null, gabinete: null });

  /** Analisa a montagem (parcial ou completa). Devolve { itens: [[nivel, texto]], watts, recomendada }. */
  function analisar(b) {
    const itens = [];
    const erro = t => itens.push(['bad', t]), aviso = t => itens.push(['warn', t]), bom = t => itens.push(['good', t]);
    const { cpu, placa, ram, gpu, discos, fonte, cooler, gabinete } = b;
    const temGpu = gpu && gpu.id !== 'nenhuma';
    const watts = (cpu ? cpu.max : 0) + (temGpu ? gpu.tdp : 0) + (cpu || temGpu ? 75 : 0);
    let recomendada = watts ? Math.ceil(watts * 1.35 / 50) * 50 : 0;
    if (temGpu) recomendada = Math.max(recomendada, gpu.psu);

    if (cpu && placa) {
      if (cpu.socket !== placa.socket) erro(`Socket diferente: o processador é ${cpu.socket} e a placa é ${placa.socket}. Não encaixa.`);
      else if (!DADOS.suporta(placa, cpu)) erro(`A placa ${placa.nome} usa ${placa.socket}, mas o chipset não aceita o ${cpu.nome}.`);
      else {
        bom(`Processador e placa usam ${cpu.socket}.`);
        if ((placa.id === 'b350' || placa.id === 'b450') && /^r[35]\d{3}|^r[79]5/.test(cpu.id) && !DADOS.arqAntigos[cpu.id])
          aviso('Processador mais novo que a placa: confira se a BIOS foi atualizada.');
        if (cpu.id === 'r5800x3d' || (cpu.id.startsWith('r9') && placa.id !== 'x870e') || (cpu.id.startsWith('i514') || cpu.id.startsWith('i714') || cpu.id.startsWith('i914')))
          aviso('Este processador é mais novo que alguns lotes da placa: pode exigir atualização de BIOS.');
        if (placa.vrm === 1 && cpu.max > 120) aviso('VRM de entrada com CPU forte: pode esquentar e reduzir o desempenho.');
      }
    }
    if (ram && placa) {
      if (ram.tipo !== placa.ram) erro(`A memória é ${ram.tipo}, mas a placa só aceita ${placa.ram}.`);
      else if (ram.modulos > placa.slots) erro('Há mais módulos do que slots.');
      else bom(`Memória ${ram.tipo} compatível.`);
      if (ram.gb > placa.maxRam) erro(`A placa aceita no máximo ${placa.maxRam} GB.`);
    }
    if (ram && cpu && !cpu.ram.includes(ram.tipo)) erro(`O ${cpu.nome} não trabalha com ${ram.tipo}.`);
    if (ram && ram.modulos === 1) aviso('Um único módulo funciona em single channel. Dois módulos dobram a largura de banda.');
    if (cpu && gpu) {
      if (!temGpu && !cpu.ig) erro('Sem vídeo: este processador não tem vídeo integrado e você não escolheu placa de vídeo.');
      else if (!temGpu) bom('O vídeo integrado vai gerar a imagem pela saída da placa-mãe.');
      else if (gpu.idx >= 55 && cpu.jogo <= 50) aviso('Gargalo provável: a CPU é fraca para essa placa de vídeo em jogos.');
    }
    if (discos.length) {
      const m2 = discos.filter(d => d.porta === 'm2').length, sata = discos.length - m2;
      if (placa && m2 > placa.m2) erro(`Você escolheu ${m2} SSDs M.2, mas a placa tem ${placa.m2} slot(s).`);
      if (placa && sata > placa.sata) erro(`Faltam portas SATA: a placa tem ${placa.sata}.`);
      if (discos.every(d => d.id.startsWith('hdd'))) aviso('Só com HD o sistema fica lento. Coloque o Windows/Linux num SSD.');
    }
    if (fonte && watts) {
      if (fonte.id === 'gen500') erro('Fonte sem certificação: a potência da etiqueta não é confiável e ela põe o PC em risco.');
      else if (fonte.w < watts) erro(`Fonte insuficiente: o consumo estimado é ${watts} W.`);
      else if (fonte.w < recomendada) aviso(`A fonte liga, mas com pouca folga. Recomendado: ${recomendada} W.`);
      else bom(`Fonte com folga para ~${watts} W de consumo.`);
    }
    if (cooler && cpu) {
      if (cooler.id === 'box' && !cpu.box) erro('Este processador não vem com cooler na caixa.');
      else if (cooler.cap < cpu.max) aviso(`Cooler no limite: a CPU pode chegar a ${cpu.max} W e perder clock por calor.`);
      else bom('O cooler dá conta do processador.');
    }
    if (gabinete) {
      if (placa && !gabinete.formatos.includes(placa.formato)) erro(`A placa ${placa.formato} não cabe no gabinete ${gabinete.nome}.`);
      if (temGpu && gpu.len > gabinete.gpu) erro(`A placa de vídeo tem ${gpu.len} mm e o gabinete aceita ${gabinete.gpu} mm.`);
      if (cooler && !cooler.rad && cooler.alt > gabinete.cooler) erro('O cooler é mais alto que o espaço do gabinete.');
      if (cooler && cooler.rad > gabinete.rad) erro(`O gabinete não comporta radiador de ${cooler.rad} mm.`);
    }
    return { itens, watts, recomendada };
  }

  const faltando = b => passos.filter(([k]) => k === 'discos' ? !b.discos.length : !b[k]).map(p => p[1]);

  function torre(b) {
    const slot = (ok, svg) => `<g class="slot ${ok ? 'in' : ''}">${svg}</g>`;
    const vent = (x, y, r = 18) => `<g class="fan"><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#7cc8d8" stroke-width="2"/><path d="M${x - r} ${y}h${r * 2}M${x} ${y - r}v${r * 2}M${x - r * .7} ${y - r * .7}l${r * 1.4} ${r * 1.4}M${x + r * .7} ${y - r * .7}l-${r * 1.4} ${r * 1.4}" stroke="#7cc8d8" stroke-width="3"/></g>`;
    return `<svg class="pc-case" viewBox="0 0 220 260" aria-hidden="true">
      <rect x="6" y="6" width="208" height="246" rx="12" fill="#0c1a14" stroke="${b.gabinete ? '#9fd67a' : '#3f6651'}" stroke-width="4"/>
      ${slot(b.placa, '<rect x="22" y="22" width="136" height="170" rx="5" fill="#123526" stroke="#5c8a6b"/>')}
      ${slot(b.cpu, '<rect x="62" y="48" width="44" height="44" fill="#cfd8d5"/>')}
      ${slot(b.ram, `<rect x="120" y="36" width="9" height="74" fill="#9fd67a"/>${b.ram && b.ram.modulos > 1 ? '<rect x="136" y="36" width="9" height="74" fill="#9fd67a"/>' : ''}`)}
      ${slot(b.cooler, vent(84, 70))}
      ${slot(b.gpu && b.gpu.id !== 'nenhuma', '<rect x="22" y="126" width="164" height="30" rx="4" fill="#24463a" stroke="#f4a259" stroke-width="2"/>' + vent(66, 141, 12))}
      ${slot(b.discos.length, '<rect x="166" y="170" width="38" height="26" rx="3" fill="#f2d277"/>')}
      ${slot(b.fonte, '<rect x="18" y="200" width="96" height="42" rx="4" fill="#22332c" stroke="#e5907c"/>' + vent(66, 221))}
      <circle class="led" cx="196" cy="24" r="6" fill="#3b4b47"/></svg>`;
  }

  MH.route('montar', 'Monte seu computador', el => {
    let b = vazio(), passo = 0, filtro = '', marca = 'Todos', compativeis = false;
    const salvo = MH.store.get('montagem', null);
    if (salvo) passos.forEach(([k, , lista]) => {
      if (k === 'discos') b.discos = (salvo.discos || []).map(id => lista.find(x => x.id === id)).filter(Boolean);
      else b[k] = lista.find(x => x.id === salvo[k]) || null;
    });

    el.innerHTML = `${MH.head('Expedição 03', 'Monte seu', 'computador', 'Escolha as peças. O verificador aponta o que combina e o que não encaixa. No fim, aperte o botão de ligar.')}
      <div class="panel" style="margin-bottom:22px"><span class="label">Missões (+80 m cada)</span><div class="row" id="missoes"></div></div>
      <div class="oficina">
        <div class="oficina-pecas"><div class="steps" id="passos"></div><div class="panel"><div class="row between"><h2 id="titulo"></h2><span class="label" id="dica"></span></div><div class="filters" id="marcas" role="group" aria-label="Filtros desta etapa"></div><input type="search" id="filtro" aria-label="Filtrar peças desta lista" placeholder="Filtrar: AMD, AM5, 16 GB, RTX…" style="margin-bottom:14px"><div class="options" id="opcoes"></div>
          <div class="row between" style="margin-top:18px"><button type="button" class="btn alt small" id="voltar">← Voltar</button><button type="button" class="btn small" id="avancar">Próximo →</button></div></div>
          <section class="panel" id="resumo" style="margin-top:22px"></section></div>
        <div class="oficina-3d">
          <div class="pc3d" id="palco">
            <p class="pc3d-aviso" id="aviso3d">Carregando a bancada 3D…</p>
            <div class="pc3d-dica" hidden></div>
            <div class="pc3d-status mono" id="status3d"></div>
            <pre class="pc3d-boot" id="boot3d" aria-live="polite" hidden></pre>
            <div class="pc3d-barra" id="barra3d" hidden>
              <button type="button" class="chip" data-cam="geral">Visão geral</button>
              <button type="button" class="chip" data-cam="peca">Ver a peça</button>
              <button type="button" class="chip" data-cam="explodir" aria-pressed="false">Explodir</button>
              <button type="button" class="chip" data-cam="vidro">Vidro</button>
              <button type="button" class="chip" data-cam="girar" aria-pressed="false">Girar</button>
              <button type="button" class="chip" data-cam="tela">⛶ Tela cheia</button>
            </div>
          </div>
          <p class="muted small-text">Arraste para girar · rolagem para aproximar · botão direito para mover · clique numa peça para vê-la de perto. Peça que não encaixa fica em vermelho.</p>
        </div>
      </div>`;
    const $ = s => MH.$(s, el);

    /* ---------- bancada 3D ---------- */
    let cena3d = null, sem3d = false, bootId = [];
    const palco = $('#palco');
    PC3D.criar(palco, { onPick: i => { if (i !== passo) { filtro = ''; marca = 'Todos'; $('#filtro').value = ''; } passo = i; pintar(); } }).then(api => {
      if (!el.isConnected) return api.destruir();
      cena3d = api;
      MH.cleanup(api.destruir);
      $('#aviso3d').remove();
      $('#barra3d').hidden = false;
      api.atualizar(b);
      api.geral();
    }).catch(erro => {
      console.warn('Bancada 3D indisponível:', erro);
      sem3d = true;
      if (!el.isConnected) return;
      $('#aviso3d').textContent = 'O 3D não pôde ser carregado (é preciso internet e um navegador com WebGL). A montagem continua funcionando.';
      pintar();
    });
    function pararBoot() {
      bootId.forEach(clearTimeout); bootId = [];
      $('#boot3d').hidden = true;
      cena3d?.desligar();
    }
    $('#barra3d').addEventListener('click', e => {
      const t = e.target.closest('[data-cam]');
      if (!t || !cena3d) return;
      const acao = t.dataset.cam;
      if (acao === 'geral') cena3d.geral();
      else if (acao === 'peca') cena3d.focar(passos[passo][0]);
      else if (acao === 'vidro') cena3d.vidro();
      else if (acao === 'girar') t.setAttribute('aria-pressed', String(cena3d.girar()));
      else if (acao === 'explodir') {
        const sim = t.getAttribute('aria-pressed') !== 'true';
        t.setAttribute('aria-pressed', String(sim));
        cena3d.explodir(sim);
      } else if (document.fullscreenElement) document.exitFullscreen();
      else palco.requestFullscreen?.();
    });

    function salvar() {
      MH.store.set('montagem', Object.fromEntries(passos.map(([k]) => [k, k === 'discos' ? b.discos.map(d => d.id) : b[k]?.id || null])));
    }

    function pintar() {
      const [chave, titulo, lista, desc] = passos[passo];
      $('#passos').innerHTML = passos.map(([k, n], i) => {
        const feito = k === 'discos' ? b.discos.length : b[k];
        return `<button type="button" class="chip ${feito ? 'done' : ''}" data-p="${i}" aria-pressed="${i === passo}">${feito ? '✓ ' : ''}${n}</button>`;
      }).join('');
      $('#titulo').textContent = titulo;
      $('#dica').textContent = chave === 'discos' ? 'pode escolher até 3 · clique para marcar' : '';
      const norm = s => s.toLowerCase();
      const testes = filtros[chave];
      const passa = testes.find(f => f[0] === marca)?.[1];
      const visiveis = lista.filter(x => (!passa || (x.id !== 'nenhuma' && passa(x))) && norm(`${x.nome} ${desc(x)}`).includes(norm(filtro.trim())));
      const cartoes = visiveis.map(item => {
        const sel = chave === 'discos' ? b.discos.includes(item) : b[chave] === item;
        const teste = analisar({ ...b, [chave]: chave === 'discos' ? (sel ? b.discos : [...b.discos, item]) : item });
        const erros = r => r.itens.filter(x => x[0] === 'bad').length;
        const ruim = erros(teste) > erros(analisar({ ...b, [chave]: chave === 'discos' ? [] : null }));
        if (compativeis && ruim && !sel) return '';
        return `<button type="button" class="option" data-id="${item.id}" aria-pressed="${sel}"><b>${item.nome}</b><small>${desc(item)}</small>${ruim ? '<span class="tag bad">⚠ conflito</span>' : ''}</button>`;
      }).filter(Boolean);
      $('#opcoes').innerHTML = cartoes.join('') || '<p class="muted">Nenhuma peça com esse filtro.</p>';
      $('#marcas').innerHTML = ['Todos', ...testes.map(f => f[0])].map(n => `<button type="button" class="chip" data-marca="${n}" aria-pressed="${n === marca}">${n}</button>`).join('')
        + `<button type="button" class="chip" data-compativeis aria-pressed="${compativeis}">✔ Só compatíveis</button>
          <span class="label" style="margin:0 0 0 auto;align-self:center">${cartoes.length} de ${lista.length}</span>`;
      $('#voltar').disabled = passo === 0;
      $('#avancar').disabled = passo === passos.length - 1;

      const { itens, watts, recomendada } = analisar(b);
      const falta = faltando(b);
      const erros = itens.filter(x => x[0] === 'bad').length;
      $('#resumo').innerHTML = `<h2>Seu PC</h2>${sem3d ? torre(b) : ''}
        <div class="build-list">${passos.map(([k, n]) => `<div><span>${n}</span><span>${k === 'discos' ? b.discos.map(d => d.nome).join(' + ') || '—' : b[k]?.nome || '—'}</span></div>`).join('')}</div>
        <span class="label">Consumo estimado ${watts} W · fonte indicada ${recomendada || '—'} W</span>
        <div class="meter"><i style="width:${b.fonte ? Math.min(100, watts / b.fonte.w * 100) : 0}%;background:${b.fonte && watts > b.fonte.w * .8 ? 'var(--berry)' : 'var(--moss)'}"></i></div>
        <div class="stack" style="gap:6px;margin:14px 0" aria-live="polite">${itens.map(([n, t]) => `<div class="tip ${n === 'warn' ? '' : n}">${n === 'bad' ? '✖' : n === 'warn' ? '!' : '✔'} ${t}</div>`).join('') || '<p class="muted small-text">Escolha peças para verificar a compatibilidade.</p>'}</div>
        <p class="mono small-text">${falta.length ? `Faltam ${falta.length}: ${falta.join(', ')}` : erros ? `${erros} problema(s) para resolver` : '✔ Tudo pronto para ligar!'}</p>
        <div class="row"><button type="button" class="btn warm" id="ligar" ${falta.length ? 'disabled' : ''}>⏻ Ligar o PC</button>
          <button type="button" class="btn alt small" id="sortear">🎲 Aleatório</button>
          <button type="button" class="btn alt small" id="copiar">Copiar lista</button>
          <button type="button" class="btn alt small" id="limpar">Limpar</button></div>`;
      $('#status3d').textContent = erros ? `✖ ${erros} problema(s)` : falta.length ? `${passos.length - falta.length}/${passos.length} peças` : '✔ pronto para ligar';
      $('#status3d').classList.toggle('ruim', erros > 0);
      $('#missoes').innerHTML = missoes.map(([id, n, d]) => `<span class="badge ${MH.state.done['missao:' + id] ? 'on' : ''}" title="${d}">${n}: <span style="font-weight:400">${d}</span></span>`).join('');
    }

    $('#filtro').addEventListener('input', e => { filtro = e.target.value; pintar(); });

    function ligar() {
      const { itens } = analisar(b);
      const erros = itens.filter(x => x[0] === 'bad');
      const linhas = erros.length
        ? ['> power on…', '> ventoinhas tentam girar…', ...erros.map(e => '✖ ' + e[1]), '', 'BOOT FALHOU. Ajuste as peças e tente de novo.']
        : ['> power on…', `> CPU: ${b.cpu.nome} ... OK`, `> Memória: ${b.ram.gb} GB ${b.ram.tipo} ... OK`, `> Vídeo: ${b.gpu.id === 'nenhuma' ? 'integrado' : b.gpu.nome} ... OK`, `> Discos: ${b.discos.length} encontrado(s) ... OK`, '> UEFI POST concluído', '', '🏔️ BOOT COM SUCESSO!'];
      pararBoot();
      let tela;
      if (cena3d) {
        tela = $('#boot3d');
        tela.textContent = '';
        tela.hidden = false;
        tela.classList.toggle('fail', erros.length > 0);
        cena3d.geral();
        cena3d.ligar(!erros.length);
        const r = palco.getBoundingClientRect();
        if (r.top < 0 || r.bottom > innerHeight) palco.scrollIntoView({ behavior: MH.reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
      } else {
        const corpo = MH.modal(`<h2 id="modal-title">${erros.length ? 'Ops…' : 'Ligando…'}</h2>${torre(b)}<div class="boot ${erros.length ? 'fail' : ''}" id="boot" aria-live="polite" style="margin-top:14px"></div>`);
        tela = MH.$('#boot', corpo);
        if (!erros.length) MH.$('.pc-case', corpo).classList.add('power');
      }
      linhas.forEach((l, i) => bootId.push(MH.after(MH.reduceMotion ? 0 : i * 330, () => {
        tela.textContent += l + '\n';
        if (i !== linhas.length - 1 || erros.length) return;
        MH.confetti();
        MH.gain(50, 'boot:primeiro');
        MH.gain(20, 'boot:' + b.cpu.id);
        missoes.forEach(([id, n, , ok]) => { if (ok(b) && MH.gain(80, 'missao:' + id)) MH.toast(`Missão cumprida: ${n} +80 m`); });
        pintar();
      })));
    }

    el.addEventListener('click', e => {
      const t = e.target.closest('button');
      if (!t || t.closest('#barra3d')) return;
      const [chave, , lista] = passos[passo];
      if (t.dataset.marca !== undefined || t.dataset.compativeis !== undefined) {
        if (t.dataset.marca !== undefined) marca = t.dataset.marca;
        else compativeis = !compativeis;
        pintar();
        return $(t.dataset.marca !== undefined ? `[data-marca="${marca}"]` : '[data-compativeis]').focus({ preventScroll: true });
      }
      if (t.dataset.p !== undefined) passo = Number(t.dataset.p);
      else if (t.classList.contains('option')) {
        const item = lista.find(x => x.id === t.dataset.id);
        if (chave !== 'discos') b[chave] = item;
        else if (b.discos.includes(item)) b.discos = b.discos.filter(d => d !== item);
        else if (b.discos.length < 3) b.discos = [...b.discos, item];
        else return MH.toast('Máximo de 3 discos nesta simulação.');
      } else if (t.id === 'voltar') passo--;
      else if (t.id === 'avancar') passo++;
      else if (t.id === 'ligar') return ligar();
      else if (t.id === 'limpar') { b = vazio(); passo = 0; }
      else if (t.id === 'sortear') {
        passos.forEach(([k, , l]) => { b[k] = k === 'discos' ? [MH.pick(l)] : MH.pick(l); });
        MH.toast('Montagem aleatória! Veja o que não combina.');
      } else if (t.id === 'copiar') {
        const texto = 'Meu PC no MountHard\n' + passos.map(([k, n]) => `${n}: ${k === 'discos' ? b.discos.map(d => d.nome).join(' + ') || '—' : b[k]?.nome || '—'}`).join('\n');
        if (!navigator.clipboard) return MH.toast('Seu navegador não permite copiar aqui.');
        return navigator.clipboard.writeText(texto).then(() => MH.toast('Lista copiada!'), () => MH.toast('Não foi possível copiar.'));
      } else return;
      const id = t.dataset.id;
      /* mudou de etapa: os filtros daquela lista não valem para a próxima */
      if (passos[passo][0] !== chave) { filtro = ''; marca = 'Todos'; $('#filtro').value = ''; }
      pararBoot();
      salvar(); pintar();
      if (cena3d) {
        const mudou = cena3d.atualizar(b);
        /* a câmera acompanha a peça escolhida */
        if (id && mudou) cena3d.focar(chave === 'gabinete' ? 'gabinete' : chave);
        else if (t.id === 'sortear' || t.id === 'limpar') cena3d.geral();
      }
      if (id) $(`.option[data-id="${id}"]`)?.focus({ preventScroll: true });
    });
    pintar();
  });

  return { analisar };
})();
