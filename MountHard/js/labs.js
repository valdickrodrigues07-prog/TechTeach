/* CPU/GPU Compare, RAM Academy, Storage Lab, Power Supply Lab e Tech Glossary. */
(() => {
  const nf = n => n.toLocaleString('pt-BR');

  /* ---------- Comparadores ---------- */
  function comparador(rota, titulo, accent, texto, lista, padrao, metricas, veredito, { grupo, ficha, epoca }) {
    MH.route(rota, `${titulo} ${accent}`, el => {
      let [a, b] = padrao.map(id => lista.find(x => x.id === id));
      const select = (idx, atual) => `<select id="sel${idx}">${[...new Set(lista.map(grupo))].map(g => `<optgroup label="${g}">${lista.filter(x => grupo(x) === g).map(x => `<option value="${x.id}" ${x === atual ? 'selected' : ''}>${x.nome}</option>`).join('')}</optgroup>`).join('')}</select>`;
      let ordem = metricas.length - (rota === 'cpu' ? 2 : 3);
      el.innerHTML = `${MH.head('Duelo na clareira', titulo, accent, texto)}
        <div class="halves" style="margin-bottom:18px">
          <div><label class="label" for="sel0">Desafiante azul</label>${select(0, a)}</div>
          <div><label class="label" for="sel1">Desafiante laranja</label>${select(1, b)}</div>
        </div>
        <div class="row" style="margin-bottom:18px"><button type="button" class="btn alt small" id="trocar">⇄ Inverter</button><button type="button" class="btn warm small" id="sortear">🎲 Duelo aleatório</button><button type="button" class="btn alt small" id="epoca">🕰 Antigo × atual</button></div>
        <div class="stack"><div class="panel" id="barras"></div><div class="panel" id="veredito" aria-live="polite"></div>
          <div class="panel"><h2>Ficha lado a lado</h2><p class="muted small-text">As linhas destacadas são as que mudam.</p><div class="table-wrap" id="ficha"></div></div>
          <div class="panel"><h2>Todos os modelos (${lista.length})</h2><p class="muted small-text">Toque no título de uma coluna para ordenar. Toque num modelo para trazê-lo ao duelo, no lado laranja.</p><div class="table-wrap rank" id="rank"></div></div></div>
        <p class="muted small-text" style="margin-top:18px">Especificações são valores de referência dos fabricantes. Os índices são estimativas didáticas, não benchmarks: antes de comprar, consulte testes reais.</p>`;
      const $ = s => MH.$(s, el);
      function pintarRank() {
        const [, get, , menor] = metricas[ordem];
        const ord = [...lista].sort((x, y) => (menor ? 1 : -1) * (get(x) - get(y)));
        $('#rank').innerHTML = `<table><tr><th>Modelo</th>${metricas.map(([n, , u], i) => `<th><button type="button" class="link-btn" data-ord="${i}">${n}${u ? ` (${u})` : ''}${i === ordem ? (menor ? ' ▲' : ' ▼') : ''}</button></th>`).join('')}</tr>
          ${ord.map(x => `<tr class="${x === a ? 'azul' : x === b ? 'laranja' : ''}"><td><button type="button" class="link-btn" data-modelo="${x.id}">${x.nome}</button></td>${metricas.map(([, g]) => `<td>${nf(g(x))}</td>`).join('')}</tr>`).join('')}</table>`;
      }
      function pintar() {
        $('#ficha').innerHTML = `<table><tr><th>Item</th><th>${a.nome}</th><th>${b.nome}</th></tr>${ficha.map(([n, g]) => `<tr class="${g(a) === g(b) ? '' : 'muda'}"><td>${n}</td><td>${g(a)}</td><td>${g(b)}</td></tr>`).join('')}</table>`;
        pintarRank();
        $('#sel0').value = a.id; $('#sel1').value = b.id;
        $('#barras').innerHTML = metricas.map(([nome, get, unidade, menorMelhor]) => {
          const va = get(a), vb = get(b), max = Math.max(va, vb) || 1;
          const vence = (v, o) => v !== o && (menorMelhor ? v < o : v > o);
          const rotulo = (v, o) => `<span style="min-width:74px;${vence(v, o) ? 'color:var(--moss)' : ''}">${nf(v)} ${unidade}${vence(v, o) ? ' ▲' : ''}</span>`;
          return `<div class="vs-row">
            <div class="vs-bar">${rotulo(va, vb)}<span class="track"><i style="width:${va / max * 100}%"></i></span></div>
            <div class="mid">${nome}${menorMelhor ? '<br>(menos é melhor)' : ''}</div>
            <div class="vs-bar right"><span class="track"><i style="width:${vb / max * 100}%"></i></span>${rotulo(vb, va)}</div></div>`;
        }).join('');
        $('#veredito').innerHTML = a === b ? '<h3>Empate perfeito</h3><p>Você escolheu o mesmo modelo dos dois lados.</p>' : veredito(a, b);
      }
      [0, 1].forEach(i => $('#sel' + i).addEventListener('change', e => {
        const item = lista.find(x => x.id === e.target.value);
        if (i) b = item; else a = item;
        MH.gain(5, `duelo:${rota}:${a.id}:${b.id}`);
        pintar();
      }));
      $('#rank').addEventListener('click', e => {
        const o = e.target.closest('[data-ord]'), m = e.target.closest('[data-modelo]');
        if (o) { ordem = Number(o.dataset.ord); pintarRank(); }
        if (m) { b = lista.find(x => x.id === m.dataset.modelo); pintar(); $('#barras').scrollIntoView({ block: 'nearest' }); }
      });
      let vez = 0;
      $('#epoca').addEventListener('click', () => {
        [a, b] = epoca[vez++ % epoca.length].map(id => lista.find(x => x.id === id));
        MH.gain(5, `duelo:${rota}:${a.id}:${b.id}`);
        pintar();
      });
      $('#trocar').addEventListener('click', () => { [a, b] = [b, a]; pintar(); });
      $('#sortear').addEventListener('click', () => { [a, b] = MH.shuffle(lista); pintar(); });
      pintar();
    });
  }

  const vencedor = (a, b, k) => (a[k] === b[k] ? null : a[k] > b[k] ? a : b);
  const frase = (w, a, b, k, contexto) => w && !Math.min(a[k], b[k])
    ? `<li><b>${contexto}:</b> só ${w.nome} tem o recurso.</li>`
    : w
    ? `<li><b>${contexto}:</b> ${w.nome} leva, cerca de ${Math.round((w[k] / Math.min(a[k], b[k]) - 1) * 100)}% à frente no índice.</li>`
    : `<li><b>${contexto}:</b> empate.</li>`;

  /* arquitetura e ano de lançamento, deduzidos do modelo */
  const arq = c => {
    if (DADOS.arqAntigos[c.id]) return DADOS.arqAntigos[c.id];
    if (c.socket === 'LGA1851') return ['Arrow Lake', c.id === 'u5225f' ? 2025 : 2024];
    if (c.socket === 'LGA1700') return c.id.startsWith('i514') || c.id.startsWith('i714') || c.id.startsWith('i914') ? ['Raptor Lake Refresh', c.id === 'i514400f' ? 2024 : 2023]
      : c.id.startsWith('i312') || c.id.startsWith('i512') || c.id.startsWith('i712') ? ['Alder Lake', c.id.startsWith('i712') ? 2021 : 2022] : ['Raptor Lake', c.id === 'i513400f' ? 2023 : 2022];
    if (c.id === 'r3600') return ['Zen 2', 2019];
    if (c.socket === 'AM4') return ['Zen 3', ['r5600', 'r5500', 'r5700x', 'r5800x3d'].includes(c.id) ? 2022 : c.id === 'r5700g' || c.id === 'r5600g' ? 2021 : 2020];
    if (c.id === 'r8600g') return ['Zen 4', 2024];
    return c.id.startsWith('r9') ? ['Zen 5', c.id.includes('x3d') && c.id === 'r9950x3d' ? 2025 : 2024] : ['Zen 4', c.id === 'r7800x3d' || c.id === 'r7950x3d' || c.id === 'r7500f' ? 2023 : c.id === 'r7600' ? 2023 : 2022];
  };
  const sim = v => (v ? 'Sim' : 'Não');

  comparador('cpu', 'CPU', 'Compare', 'Coloque dois processadores frente a frente.', DADOS.cpus, ['r7800x3d', 'i714700k'], [
    ['Núcleos', c => c.nucleos, ''], ['Threads', c => c.threads, ''], ['Clock base', c => c.base, 'GHz'], ['Clock turbo', c => c.turbo, 'GHz'],
    ['Cache L3', c => c.l3, 'MB'], ['Consumo máx.', c => c.max, 'W', true], ['Índice jogos', c => c.jogo, ''], ['Índice multitarefa', c => c.multi, '']
  ], (a, b) => `<h3>Veredito do Teco</h3><ul class="clean">${frase(vencedor(a, b, 'jogo'), a, b, 'jogo', 'Para jogar')}${frase(vencedor(a, b, 'multi'), a, b, 'multi', 'Para renderizar e compilar')}
    ${arq(a)[1] === arq(b)[1] ? '' : `<li><b>Idade:</b> ${a.nome} é de ${arq(a)[1]} e ${b.nome} é de ${arq(b)[1]}: ${Math.abs(arq(a)[1] - arq(b)[1])} ano(s) de diferença.</li>`}
    <li><b>Plataforma:</b> ${a.nome} usa ${a.socket} (${a.ram.join('/')}) e ${b.nome} usa ${b.socket} (${b.ram.join('/')}).</li>
    <li><b>Vídeo integrado:</b> ${a.ig && b.ig ? 'os dois têm' : a.ig ? 'só ' + a.nome : b.ig ? 'só ' + b.nome : 'nenhum dos dois'}.</li></ul>`, {
    epoca: [['i57400', 'i514400f'], ['i77700k', 'r7600'], ['r1600', 'r9600x'], ['fx8350', 'r5600'], ['i52500k', 'i312100f']],
    grupo: c => `${c.nome.split(' ')[0]} · ${c.socket}`,
    ficha: [['Arquitetura', c => arq(c)[0]], ['Lançamento', c => arq(c)[1]], ['Socket', c => c.socket], ['Memória', c => c.ram.join(' ou ')], ['Núcleos / threads', c => `${c.nucleos} / ${c.threads}`],
      ['Clock base / turbo', c => `${nf(c.base)} / ${nf(c.turbo)} GHz`], ['Cache L3', c => `${c.l3} MB`], ['TDP / consumo máx.', c => `${c.tdp} / ${c.max} W`], ['Vídeo integrado', c => sim(c.ig)], ['Cooler na caixa', c => sim(c.box)], ['Cache 3D (X3D)', c => sim(c.id.endsWith('x3d'))]]
  });

  comparador('gpu', 'GPU', 'Compare', 'VRAM, barramento, consumo e desempenho relativo lado a lado.', DADOS.gpus, ['rtx5070', 'rx9070'], [
    ['VRAM', g => g.vram, 'GB'], ['Barramento', g => g.bus, 'bits'], ['Consumo', g => g.tdp, 'W', true], ['Fonte indicada', g => g.psu, 'W', true],
    ['Índice raster', g => g.idx, ''], ['Índice ray tracing', g => g.rt, ''], ['Índice por watt', g => Math.round(g.idx / g.tdp * 1000) / 10, '']
  ], (a, b) => `<h3>Veredito do Teco</h3><ul class="clean">${frase(vencedor(a, b, 'idx'), a, b, 'idx', 'Jogos tradicionais')}${frase(vencedor(a, b, 'rt'), a, b, 'rt', 'Ray tracing')}
    <li><b>Upscaling:</b> ${a.nome} usa ${a.up}; ${b.nome} usa ${b.up}.</li>
    <li><b>Memória:</b> ${a.vram === b.vram ? 'mesma quantidade de VRAM' : (a.vram > b.vram ? a : b).nome + ' tem mais folga para texturas em alta resolução'}.</li></ul>`, {
    epoca: [['gtx1060', 'rtx5060'], ['rx580', 'rx9060xt'], ['gtx1080ti', 'rtx5070'], ['gtx750ti', 'b580']],
    grupo: g => g.nome.split(' ')[0],
    ficha: [['Memória', g => `${g.vram} GB ${g.mem}`], ['Barramento', g => `${g.bus} bits`], ['Consumo', g => `${g.tdp} W`], ['Fonte indicada', g => `${g.psu} W`], ['Comprimento típico', g => `${g.len} mm`], ['Upscaling', g => g.up], ['Ray tracing dedicado', g => sim(g.rt)]]
  });

  /* ---------- RAM Academy ---------- */
  MH.route('ram', 'RAM Academy', el => {
    const ligados = new Set();
    el.innerHTML = `${MH.head('Escola na floresta', 'RAM', 'Academy', 'A memória é a bancada de trabalho do PC: quanto mais larga e perto, mais rápido você trabalha.')}
      <div class="stack">
        <div class="halves">
          <div class="panel"><h2>Laboratório de slots</h2><p class="muted small-text">CPU fica à esquerda. Clique nos slots para instalar pentes de 8 GB.</p>
            <div class="dimm-row">${['A1', 'A2', 'B1', 'B2'].map((s, i) => `<button type="button" class="dimm ${i % 2 ? '' : 'alt-slot'}" data-slot="${s}" aria-pressed="false" aria-label="Slot ${s}"><span>▼</span><span>${s}</span><span>▲</span></button>`).join('')}</div>
            <div id="canal" style="margin-top:16px" aria-live="polite"></div></div>
          <div class="panel"><h2>Calculadora de latência</h2>
            <label class="label" for="mts">Velocidade: <b id="mtsv"></b> MT/s</label><input type="range" id="mts" min="2133" max="8000" step="1" value="3200">
            <label class="label" for="cl" style="margin-top:14px">CAS Latency: CL<b id="clv"></b></label><input type="range" id="cl" min="14" max="46" value="16">
            <div class="big-result" id="ns"></div><p id="banda" class="muted small-text"></p><p class="small-text mono">latência (ns) = CL × 2000 ÷ MT/s</p></div>
        </div>
        <div class="panel"><h2>De quanta memória você precisa?</h2>
          <div class="filters" id="uso">${[['basico', 'Estudo e escritório'], ['jogos', 'Jogos'], ['criacao', 'Edição e 3D'], ['pro', 'VMs e IA local']].map(([k, n]) => `<button type="button" class="chip" data-tab="${k}" aria-pressed="false">${n}</button>`).join('')}</div>
          <div class="tip" id="rec" aria-live="polite">Escolha um perfil.</div></div>
        <div class="panel"><h2>Gerações</h2><div class="table-wrap"><table>
          <tr><th>Geração</th><th>Velocidades comuns</th><th>Tensão padrão</th><th>Pinos (DIMM)</th></tr>
          <tr><td>DDR3</td><td>1333–1866 MT/s</td><td>1,5 V</td><td>240</td></tr><tr><td>DDR4</td><td>2133–3600 MT/s</td><td>1,2 V</td><td>288</td></tr>
          <tr><td>DDR5</td><td>4800–8000 MT/s</td><td>1,1 V</td><td>288 (chanfro diferente)</td></tr></table></div></div>
        <div class="grid">${[['Volátil', 'Desligou, apagou. Por isso se salva no SSD.'], ['Dual channel', 'Dois pentes iguais em canais diferentes dobram a banda.'], ['XMP / EXPO', 'Perfil que libera a velocidade anunciada. Ative na BIOS.'], ['MT/s × MHz', 'DDR transfere duas vezes por ciclo: 3200 MT/s = 1600 MHz.']].map(([t, d]) => `<div class="term-card"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
      </div>`;
    const $ = s => MH.$(s, el);
    function canal() {
      const s = [...ligados];
      const a = s.filter(x => x[0] === 'A').length, b = s.length - a;
      let nivel = 'bad', texto = 'Sem memória o PC não passa do POST.';
      if (s.length) {
        if (!a || !b) { nivel = ''; texto = `Single channel: ${s.length * 8} GB num canal só. Divida os pentes entre A e B.`; }
        else if (s.length === 2 && ligados.has('A2') && ligados.has('B2')) { nivel = 'good'; texto = 'Perfeito! Dual channel com 16 GB em A2 + B2, o arranjo recomendado.'; MH.gain(30, 'ram:dual'); }
        else if (s.length === 2) { nivel = ''; texto = 'Dual channel, mas em placas de 4 slots o fabricante costuma pedir A2 + B2.'; }
        else if (s.length === 3) { nivel = ''; texto = 'Modo misto: parte em dual, parte em single. Prefira 2 ou 4 pentes.'; }
        else { nivel = 'good'; texto = 'Dual channel com 32 GB. Quatro pentes podem exigir frequência menor, sobretudo em DDR5.'; }
      }
      $('#canal').innerHTML = `<div class="tip ${nivel}">${texto}</div>`;
    }
    MH.$$('[data-slot]', el).forEach(btn => btn.addEventListener('click', () => {
      const s = btn.dataset.slot;
      if (!ligados.delete(s)) ligados.add(s);
      btn.setAttribute('aria-pressed', String(ligados.has(s)));
      canal();
    }));
    function latencia() {
      const mts = Number($('#mts').value), cl = Number($('#cl').value);
      $('#mtsv').textContent = mts; $('#clv').textContent = cl;
      $('#ns').textContent = `${(cl * 2000 / mts).toFixed(1).replace('.', ',')} ns`;
      $('#banda').textContent = `Banda teórica: ${(mts * 8 / 1000).toFixed(1)} GB/s em single channel · ${(mts * 16 / 1000).toFixed(1)} GB/s em dual.`;
    }
    $('#mts').addEventListener('input', latencia);
    $('#cl').addEventListener('input', latencia);
    const recs = { basico: '8 GB funciona; 16 GB dá conforto com muitas abas.', jogos: '16 GB é a base; 32 GB é o ponto ideal hoje.', criacao: '32 GB no mínimo; 64 GB para projetos pesados.', pro: '64 GB ou mais. Cada máquina virtual ou modelo consome sua fatia.' };
    MH.tabs($('#uso'), k => { $('#rec').textContent = recs[k]; });
    canal(); latencia();
  });

  /* ---------- Storage Lab ---------- */
  MH.route('storage', 'Storage Lab', el => {
    const pistas = [['HD 7200', 180, 'a-berry'], ['SSD SATA', 550, 'a-sun'], ['NVMe Gen3', 3400, 'a-lake'], ['NVMe Gen4', 7000, 'a-moss']];
    let correndo = false;
    el.innerHTML = `${MH.head('Laboratório do lago', 'Storage', 'Lab', 'HD, SSD SATA e NVMe disputam a mesma cópia. Faça sua aposta.')}
      <div class="stack">
        <div class="panel"><label class="label" for="tam">Tamanho do arquivo: <b id="tamv">10</b> GB</label><input type="range" id="tam" min="1" max="100" value="10">
          <div class="race" style="margin:18px 0">${pistas.map(([n, , c]) => `<div class="lane ${c}"><span>${n}</span><span class="track"><i></i></span><span class="tempo">—</span></div>`).join('')}</div>
          <button type="button" class="btn warm" id="largar">🏁 Largar</button>
          <p class="muted small-text">Cálculo com velocidade sequencial de pico e animação acelerada. Na prática, arquivos pequenos e cache reduzem esses números.</p></div>
        <div class="halves">
          <div class="panel"><h2>HD por dentro</h2>${DADOS.art('hdd', 'q-art')}<p>Pratos giram e um braço precisa <b>se mover</b> até o dado. Barato por GB, lento no acesso, sensível a impacto.</p></div>
          <div class="panel"><h2>SSD por dentro</h2>${DADOS.art('nvme', 'q-art chipflash')}<p>Chips de memória flash, <b>sem partes móveis</b>. Acesso quase instantâneo, silencioso e resistente. Cada célula tem limite de gravações.</p></div>
        </div>
        <div class="panel"><h2>Comparativo</h2><div class="table-wrap"><table><tr><th>Critério</th><th>HD</th><th>SSD SATA</th><th>SSD NVMe</th></tr>
          <tr><td>Leitura sequencial</td><td>100–250 MB/s</td><td>~550 MB/s</td><td class="win">2.000–14.000 MB/s</td></tr>
          <tr><td>Tempo de acesso</td><td>~10 ms</td><td>~0,1 ms</td><td class="win">~0,05 ms</td></tr>
          <tr><td>Preço por GB</td><td class="win">menor</td><td>médio</td><td>médio a alto</td></tr>
          <tr><td>Resistência a queda</td><td>baixa</td><td class="win">alta</td><td class="win">alta</td></tr>
          <tr><td>Melhor uso</td><td>backup e acervo</td><td>reviver PC antigo</td><td>sistema, jogos, edição</td></tr></table></div></div>
      </div>`;
    const $ = s => MH.$(s, el);
    $('#tam').addEventListener('input', e => { $('#tamv').textContent = e.target.value; });
    $('#largar').addEventListener('click', () => {
      if (correndo) return;
      correndo = true;
      $('#largar').disabled = true;
      const gb = Number($('#tam').value);
      const barras = MH.$$('.lane i', el), tempos = MH.$$('.lane .tempo', el);
      const reais = pistas.map(([, mbs]) => gb * 1000 / mbs);
      const escala = Math.max(...reais) / 6; // o HD sempre leva 6 s na tela
      const inicio = performance.now();
      const loop = MH.every(40, () => {
        const agora = (performance.now() - inicio) / 1000 * escala;
        let fim = true;
        reais.forEach((t, i) => {
          barras[i].style.width = `${Math.min(100, agora / t * 100)}%`;
          tempos[i].textContent = `${Math.min(agora, t).toFixed(1).replace('.', ',')} s`;
          if (agora < t) fim = false;
        });
        if (!fim) return;
        clearInterval(loop);
        correndo = false;
        $('#largar').disabled = false;
        MH.gain(25, 'storage:corrida');
        MH.toast(`NVMe Gen4 terminou ${Math.round(reais[0] / reais[3])}× mais rápido que o HD.`);
      });
    });
  });

  /* ---------- Power Supply Lab ---------- */
  MH.route('fonte', 'Power Supply Lab', el => {
    const efic = { 'Sem selo': .72, White: .82, Bronze: .85, Gold: .90, Platinum: .92, Titanium: .94 };
    const cabos = [
      ['ATX 24 pinos', 'Energia principal da placa-mãe.', 'o conector mais largo'], ['EPS 4+4 pinos', 'Energia do processador, no alto da placa.', 'escrito CPU'],
      ['PCIe 6+2 pinos', 'Energia extra da placa de vídeo.', 'escrito PCIe ou VGA'], ['12V-2x6 (12VHPWR)', 'Cabo único de alta potência para GPUs recentes.', 'encaixe até o fim e sem dobrar rente ao conector'],
      ['SATA energia', 'HDs, SSDs 2,5" e alguns controladores.', 'fino e em formato de L'], ['Molex 4 pinos', 'Padrão antigo: algumas ventoinhas e acessórios.', 'quatro pinos redondos']
    ];
    const opt = (lista, id, rotulo, texto, sel) => `<label class="label" for="${id}">${rotulo}</label><select id="${id}">${lista.map(x => `<option value="${x.id}" ${x.id === sel ? 'selected' : ''}>${texto(x)}</option>`).join('')}</select>`;
    el.innerHTML = `${MH.head('Usina da montanha', 'Power Supply', 'Lab', 'A fonte é o coração do PC. Calcule, compare selos e conheça os cabos.')}
      <div class="stack">
        <div class="halves">
          <div class="panel stack" style="gap:10px"><h2>Calculadora</h2>
            ${opt(DADOS.cpus, 'pc', 'Processador', x => x.nome, 'r7600')}
            ${opt([{ id: 'x', nome: 'Sem placa dedicada', tdp: 0, psu: 0 }, ...DADOS.gpus], 'pg', 'Placa de vídeo', x => x.nome, 'rtx5070')}
            <label class="label" for="pd">Discos e ventoinhas extras: <b id="pdv">3</b></label><input type="range" id="pd" min="0" max="12" value="3"></div>
          <div class="panel" id="res" aria-live="polite"></div>
        </div>
        <div class="panel"><h2>Conta de luz e selo 80 Plus</h2>
          <div class="halves"><div><label class="label" for="horas">Horas de uso pesado por dia: <b id="horasv">4</b></label><input type="range" id="horas" min="1" max="24" value="4"></div>
            <div><label class="label" for="kwh">Preço do kWh (R$) — veja na sua conta</label><input type="number" id="kwh" min="0.1" step="0.05" value="0.95"></div></div>
          <div class="table-wrap" id="selos" style="margin-top:14px"></div></div>
        <div class="panel"><h2>Conheça os cabos</h2><p class="muted small-text">Toque num cabo.</p><div class="filters" id="cabos">${cabos.map(([n], i) => `<button type="button" class="chip" data-tab="${i}" aria-pressed="false">${n}</button>`).join('')}</div>
          <div class="tip" id="cabo">Cada encaixe tem um formato para evitar erros. Se precisar de força, pare e confira.</div></div>
        <div class="tip bad"><b>Segurança:</b> nunca abra uma fonte, não misture cabos modulares de marcas ou modelos diferentes e desconfie de "watts" sem certificação.</div>
      </div>`;
    const $ = s => MH.$(s, el);
    function calc() {
      const cpu = DADOS.cpus.find(c => c.id === $('#pc').value);
      const gpu = DADOS.gpus.find(g => g.id === $('#pg').value) || { tdp: 0, psu: 0 };
      const extras = Number($('#pd').value), horas = Number($('#horas').value), kwh = Math.max(0, Number($('#kwh').value) || 0);
      const watts = cpu.max + gpu.tdp + 60 + extras * 6;
      const ideal = Math.max(gpu.psu, Math.ceil(watts * 1.35 / 50) * 50, 450);
      $('#pdv').textContent = extras; $('#horasv').textContent = horas;
      $('#res').innerHTML = `<span class="label">Consumo de pico estimado</span><div class="big-result">${watts} W</div>
        <span class="label">Fonte recomendada</span><h2 style="color:var(--moss)">${ideal} W ou mais</h2>
        <div class="meter"><i style="width:${Math.min(100, watts / ideal * 100)}%"></i></div>
        <p class="small-text muted">Uso de ${Math.round(watts / ideal * 100)}% da capacidade no pico, com folga para variações e upgrades.</p>`;
      const gasto = e => watts / e / 1000 * horas * 30 * kwh;
      $('#selos').innerHTML = `<table><tr><th>Selo</th><th>Eficiência aprox.</th><th>Puxa da tomada</th><th>Custo por mês</th></tr>
        ${Object.entries(efic).map(([s, e]) => `<tr><td>${s}</td><td>${Math.round(e * 100)}%</td><td>${Math.round(watts / e)} W</td><td>R$ ${gasto(e).toFixed(2).replace('.', ',')}</td></tr>`).join('')}</table>`;
    }
    el.addEventListener('input', calc);
    el.addEventListener('change', () => { calc(); MH.gain(20, 'fonte:calculo'); });
    MH.tabs($('#cabos'), i => { const [n, d, r] = cabos[i]; $('#cabo').innerHTML = `<b>${n}:</b> ${d} <i>Como reconhecer: ${r}.</i>`; MH.gain(3, 'cabo:' + i); });
    calc();
  });

  /* ---------- Tech Glossary ---------- */
  const termos = `AIO|Water cooler fechado, pronto para instalar.
AM4|Socket AMD das séries Ryzen 1000 a 5000.
AM5|Socket AMD atual, para Ryzen 7000 em diante, só DDR5.
APU|Processador com vídeo integrado, termo usado pela AMD.
ARGB|Iluminação endereçável de 5 V: cada LED com sua cor.
ATX|Formato padrão de placa-mãe e de fonte.
Backup|Cópia de segurança dos dados em outro lugar.
Barramento|Caminho por onde os dados trafegam.
Benchmark|Teste padronizado para medir desempenho.
BIOS|Firmware que inicia o computador. Hoje geralmente é UEFI.
Bit|Menor unidade de informação: 0 ou 1.
Boot|Processo de inicialização do computador.
Bottleneck|Gargalo: uma peça limitando as demais.
Byte|Conjunto de 8 bits.
Cache|Memória pequena e muito rápida dentro do processador.
Chipset|Controlador da placa-mãe que gerencia portas e recursos.
Clock|Ritmo de operação de um chip, medido em GHz.
CMOS|Área que guarda as configurações da BIOS.
Cooler|Sistema que retira o calor de um componente.
CPU|Unidade central de processamento.
CUDA|Plataforma da NVIDIA para computação em GPU.
DDR|Memória que transfere dados duas vezes por ciclo.
DIMM|Formato de pente de memória de desktop.
DisplayPort|Conexão digital de vídeo e áudio, comum em monitores rápidos.
DLSS|Upscaling com IA da NVIDIA.
Driver|Programa que faz o sistema conversar com o hardware.
Dual channel|Memória trabalhando em dois canais paralelos.
E-core|Núcleo de eficiência em CPUs híbridas.
ECC|Memória que corrige erros, usada em servidores.
ESD|Descarga eletrostática, que pode danificar peças.
EXPO|Perfil de overclock de memória da AMD.
Firmware|Software gravado dentro de um hardware.
FPS|Quadros por segundo.
FSR|Upscaling da AMD.
GDDR|Memória feita para placas de vídeo.
GPT|Tabela de partições moderna.
GPU|Unidade de processamento gráfico.
HDD|Disco rígido com pratos magnéticos.
HDMI|Conexão digital de vídeo e áudio.
Heatpipe|Tubo que transporta calor por evaporação e condensação.
Heatsink|Dissipador de calor.
Hertz|Ciclos por segundo.
I/O|Entrada e saída.
IHS|Tampa metálica que cobre o processador.
IOPS|Operações de leitura e escrita por segundo.
IPC|Instruções que a CPU executa por ciclo.
JEDEC|Entidade que define os padrões de memória.
Latência|Tempo entre o pedido e a resposta.
LGA|Socket em que os pinos ficam na placa-mãe.
M.2|Formato compacto para SSDs e placas Wi-Fi.
mATX|Placa-mãe menor que a ATX.
MT/s|Milhões de transferências por segundo.
NVMe|Protocolo para SSDs sobre PCIe.
Overclock|Operar acima da especificação.
P-core|Núcleo de desempenho em CPUs híbridas.
PCIe|Barramento rápido para placa de vídeo e SSDs.
PGA|Socket em que os pinos ficam no processador.
POST|Autoteste executado ao ligar.
PSU|Fonte de alimentação.
PWM|Controle de velocidade de ventoinhas por pulsos.
RAID|Combinação de discos para desempenho ou redundância.
RAM|Memória de trabalho, volátil.
Ray tracing|Técnica que simula o caminho da luz.
ROM|Memória somente de leitura.
RPM|Rotações por minuto.
SATA|Interface para HDs, SSDs e leitores.
Secure Boot|Só inicia software assinado.
SMART|Autodiagnóstico de discos.
Socket|Encaixe do processador na placa-mãe.
SO-DIMM|Pente de memória de notebook.
SSD|Armazenamento em memória flash.
TBW|Total de terabytes que um SSD suporta gravar na garantia.
TDP|Referência de calor a dissipar, em watts.
Thread|Linha de execução atendida pelo processador.
Throttling|Redução de velocidade para se proteger do calor ou de limite de energia.
TPM|Módulo de segurança para chaves criptográficas.
TRIM|Comando que informa ao SSD os blocos livres.
UEFI|Sucessora da BIOS tradicional.
Upscaling|Renderizar em resolução menor e reconstruir a imagem.
USB|Padrão universal para periféricos.
VRAM|Memória da placa de vídeo.
VRM|Circuito que regula a tensão da CPU.
XMP|Perfil de overclock de memória da Intel.`.split('\n').map(l => l.split('|'));

  MH.route('glossario', 'Tech Glossary', el => {
    let letra = 'Todas', busca = '', carta = null;
    const letras = ['Todas', ...new Set(termos.map(t => t[0][0].toUpperCase()))];
    el.innerHTML = `${MH.head('Biblioteca do refúgio', 'Tech', 'Glossary', `${termos.length} termos de tecnologia explicados sem enrolação.`)}
      <div class="row" style="margin-bottom:14px"><div style="flex:1;min-width:220px"><label class="sr" for="g">Buscar termo</label><input type="search" id="g" placeholder="Buscar termo ou definição…"></div>
        <button type="button" class="btn warm" id="flash">🃏 Flashcards</button></div>
      <div id="estudo"></div><div class="filters">${letras.map((l, i) => `<button type="button" class="chip" data-tab="${l}" aria-pressed="${i === 0}">${l}</button>`).join('')}</div><div class="grid" id="lista"></div>`;
    const $ = s => MH.$(s, el);
    const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    function pintar() {
      const l = termos.filter(([t, d]) => (letra === 'Todas' || t[0].toUpperCase() === letra) && norm(t + d).includes(norm(busca)));
      $('#lista').innerHTML = l.map(([t, d]) => `<article class="term-card"><h3>${t}</h3><p>${d}</p></article>`).join('') || '<p class="muted">Nenhum termo encontrado.</p>';
    }
    function mostrarCarta(virada) {
      $('#estudo').innerHTML = `<div style="margin-bottom:22px"><button type="button" class="flash" id="virar">${virada ? `<span>${carta[1]}</span>` : `<span style="text-align:center"><strong>${carta[0]}</strong><br><small>clique para virar</small></span>`}</button>
        <div class="row" style="margin-top:14px"><button type="button" class="btn small" id="outra">Próxima carta →</button><button type="button" class="btn alt small" id="fechar">Fechar</button></div></div>`;
      $('#virar').addEventListener('click', () => { MH.gain(2, 'flash:' + carta[0]); mostrarCarta(!virada); $('#virar').focus(); });
      $('#outra').addEventListener('click', () => { carta = MH.pick(termos); mostrarCarta(false); });
      $('#fechar').addEventListener('click', () => { $('#estudo').innerHTML = ''; });
    }
    $('#flash').addEventListener('click', () => { carta = MH.pick(termos); mostrarCarta(false); });
    $('#g').addEventListener('input', e => { busca = e.target.value; pintar(); });
    MH.tabs($('.filters'), v => { letra = v; pintar(); });
    pintar();
  });
})();
