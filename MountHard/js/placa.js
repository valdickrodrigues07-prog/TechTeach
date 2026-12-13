/* Placa-mãe interativa. O desenho é reaproveitado no Hardware Challenge. */
const PLACA = (() => {
  const box = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}" stroke="#06100b" stroke-width="2" ${extra}/>`;
  const txt = (x, y, t, size = 11, fill = '#f1f5ec') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-family="monospace" font-weight="700" fill="${fill}" style="pointer-events:none">${t}</text>`;
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const pins = (x, y, cols, rows, gap = 9) => rep(cols * rows, i => `<rect x="${x + (i % cols) * gap}" y="${y + Math.floor(i / cols) * gap}" width="4" height="4" fill="#f2d277"/>`);

  /* [id, nome, o que faz, como reconhecer, erro comum, desenho, x do marcador, y do marcador] */
  const parts = [
    ['socket', 'Socket do processador', 'É o berço da CPU: faz o contato elétrico entre o processador e a placa. O formato (AM4, AM5, LGA1700, LGA1851) define quais CPUs servem.',
      'Quadrado grande no alto da placa, com alavanca de trava.', 'Forçar a CPU no sentido errado. Alinhe a seta do canto e apenas apoie, sem pressionar.',
      box(190, 130, 150, 150, '#cfd8d5') + box(215, 155, 100, 100, '#2b3d35') + pins(227, 167, 9, 9) + `<path d="M180 140v130l14 8" stroke="#cfd8d5" stroke-width="6" fill="none"/>` + txt(265, 148, 'SOCKET', 11, '#0b1510'), 332, 138],
    ['vrm', 'VRM (reguladores de tensão)', 'Convertem os 12 V da fonte na tensão baixa e estável que a CPU precisa. Quanto melhor o VRM, mais forte o processador que a placa aguenta.',
      'Dissipadores de metal encostados no socket, com pequenos cubos (bobinas) ao redor.', 'Colocar um processador topo de linha em placa de entrada: o VRM superaquece e a CPU perde desempenho.',
      box(122, 100, 46, 190, '#7d918a') + rep(9, i => `<path d="M125 ${112 + i * 20}h40" stroke="#3b4b47" stroke-width="5"/>`) + box(190, 72, 150, 36, '#7d918a') + rep(8, i => `<path d="M${204 + i * 17} 76v28" stroke="#3b4b47" stroke-width="5"/>`), 158, 108],
    ['cpu8', 'Energia da CPU (EPS 8 pinos)', 'Leva os 12 V dedicados ao processador, direto da fonte.',
      'Conector de 4 ou 8 pinos no canto superior, rotulado CPU_PWR.', 'Esquecer este cabo: o PC liga as ventoinhas, mas não dá vídeo. Não confunda com o cabo PCIe da placa de vídeo.',
      box(104, 30, 84, 32, '#1b2622') + pins(112, 37, 8, 2, 9), 182, 34],
    ['atx24', 'Energia principal (ATX 24 pinos)', 'É o cabo mais largo da fonte. Alimenta a placa-mãe, os slots e boa parte dos componentes.',
      'Conector comprido com duas fileiras de 12 pinos, na borda direita.', 'Encaixar pela metade. A trava lateral precisa dar o clique.',
      box(540, 150, 34, 144, '#1b2622') + pins(547, 158, 2, 12, 12) + txt(557, 310, '24 PIN', 10), 570, 154],
    ['ram', 'Slots de memória RAM', 'Recebem os pentes de memória. Cada geração (DDR4, DDR5) tem um encaixe diferente e não são intercambiáveis.',
      'Slots longos e paralelos ao lado do socket, com travas nas pontas.', 'Usar os slots errados para 2 pentes. Em placas de 4 slots, o usual é A2 e B2 (2º e 4º a partir da CPU).',
      rep(4, i => box(384 + i * 27, 70, 17, 268, i % 2 ? '#111a15' : '#3f6651') + box(382 + i * 27, 60, 21, 12, '#cfd8d5') + box(382 + i * 27, 336, 21, 12, '#cfd8d5')) + txt(433, 364, 'DIMM A1 A2 B1 B2', 9), 478, 66],
    ['cpufan', 'Conector do cooler da CPU', 'Alimenta e controla a rotação da ventoinha do processador (ou a bomba do water cooler).',
      'Conector de 4 pinos escrito CPU_FAN, perto do socket.', 'Ligar o cooler em outro conector: a placa pode acusar "CPU Fan Error".',
      box(350, 34, 44, 22, '#f1f5ec') + pins(356, 43, 4, 1) + txt(372, 26, 'CPU_FAN', 9), 392, 36],
    ['io', 'Painel traseiro (I/O)', 'Reúne as portas que aparecem atrás do gabinete: USB, rede, áudio, HDMI/DisplayPort e Wi-Fi.',
      'Bloco de portas metálicas na borda esquerda.', 'Ligar o monitor aqui quando existe placa de vídeo dedicada.',
      box(14, 40, 78, 270, '#cfd8d5') + [['HDMI', 56], ['DP', 92], ['USB', 128], ['USB', 164], ['LAN', 200], ['AUDIO', 244]].map(([t, y]) => box(24, y, 58, 28, '#22332c') + txt(53, y + 18, t, 10)).join(''), 88, 44],
    ['m2', 'Slot M.2', 'Recebe SSDs em formato de palito. Com NVMe, os dados trafegam por linhas PCIe, muito mais rápido que o SATA.',
      'Encaixe pequeno e horizontal com um parafuso (ou trava) na outra ponta.', 'Comprar um M.2 SATA para um slot só NVMe (ou o contrário). Confira o manual.',
      box(150, 318, 204, 34, '#123b3a') + box(154, 325, 14, 20, '#f2d277') + txt(255, 340, 'M.2 NVMe', 11, '#7cc8d8') + `<circle cx="342" cy="335" r="7" fill="#cfd8d5"/>`, 352, 320],
    ['pcie16', 'Slot PCIe x16 principal', 'É o lugar da placa de vídeo. Liga direto na CPU e tem 16 linhas de dados.',
      'O slot longo mais próximo do processador, geralmente reforçado com metal.', 'Instalar a GPU no slot longo de baixo, que costuma ter só x4 linhas.',
      box(108, 384, 320, 26, '#cfd8d5') + box(118, 393, 260, 8, '#0b1510') + box(428, 388, 16, 18, '#f4a259') + txt(268, 378, 'PCIEX16', 10), 440, 386],
    ['pcie1', 'Slot PCIe x1', 'Para placas de expansão menores: Wi-Fi, som, captura ou portas extras.',
      'Slot bem curtinho.', 'Achar que está quebrado porque a placa "sobra": o encaixe é curto mesmo.',
      box(108, 446, 92, 18, '#22332c') + box(116, 452, 74, 6, '#0b1510') + txt(154, 480, 'PCIEX1', 9), 200, 448],
    ['pcie4', 'Slot PCIe secundário (x4)', 'Tem tamanho de x16, mas costuma operar com 4 linhas, ligado ao chipset. Serve para SSDs em adaptador e placas de captura.',
      'Segundo slot longo, mais abaixo, sem reforço.', 'Colocar a placa de vídeo aqui e perder desempenho.',
      box(108, 506, 320, 20, '#22332c') + box(118, 513, 290, 6, '#0b1510') + txt(186, 500, 'PCIEX4', 9), 428, 508],
    ['chipset', 'Chipset', 'O "controlador de tráfego": gerencia USB, SATA, slots extras e define recursos como overclock e quantidade de portas.',
      'Dissipador quadrado na parte inferior direita.', 'Confundir chipset com processador. Ele é soldado e não se troca.',
      box(432, 430, 92, 92, '#5c7268') + `<path d="M442 508l24-38 14 20 9-12 26 30z" fill="#9fd67a"/>` + txt(478, 450, 'CHIPSET', 11), 520, 434],
    ['cmos', 'Bateria CMOS', 'Uma pilha CR2032 que mantém o relógio e as configurações da BIOS com o PC fora da tomada.',
      'Moedinha prateada na placa.', 'Ignorar data e hora voltando ao padrão: é o sinal clássico de pilha fraca.',
      `<circle cx="272" cy="568" r="30" fill="#cfd8d5" stroke="#06100b" stroke-width="3"/>` + txt(272, 566, 'CR2032', 10, '#0b1510') + txt(272, 580, '3V', 10, '#0b1510'), 298, 546],
    ['bios', 'Chip da BIOS/UEFI', 'Memória flash que guarda o firmware: o primeiro programa que roda quando o PC liga.',
      'Pequeno chip de 8 perninhas, às vezes com etiqueta.', 'Desligar o PC durante a atualização da BIOS. Isso pode inutilizar a placa.',
      box(340, 550, 40, 38, '#0b1510') + rep(4, i => box(332, 555 + i * 8, 8, 4, '#cfd8d5') + box(380, 555 + i * 8, 8, 4, '#cfd8d5')) + txt(360, 573, 'BIOS', 9), 386, 552],
    ['sata', 'Conectores SATA', 'Ligam HDs, SSDs 2,5" e leitores de disco por cabos de dados.',
      'Portas em forma de "L", na borda direita inferior.', 'Ligar só o cabo de dados e esquecer a energia SATA da fonte.',
      rep(4, i => box(536, 428 + i * 34, 40, 27, '#1b2622') + `<path d="M543 ${436 + i * 34}h24v11" stroke="#f2d277" stroke-width="3" fill="none"/>`) + txt(556, 582, 'SATA', 10), 572, 430],
    ['usb3', 'Cabeçalho USB 3 frontal', 'Leva as portas USB rápidas da frente do gabinete até a placa.',
      'Conector azul ou preto com cerca de 19 pinos, com moldura.', 'Forçar torto e entortar pinos. Há um chanfro que indica o lado certo.',
      box(536, 330, 40, 74, '#1f5d86') + pins(548, 340, 2, 7, 9) + txt(556, 420, 'USB3', 10), 572, 332],
    ['audio', 'Codec de áudio', 'O chip que converte o som digital em analógico. Fica numa área isolada para reduzir ruído.',
      'Chip no canto inferior esquerdo, com capacitores dourados e uma linha separadora.', 'Culpar o fone sem conferir o driver de áudio.',
      `<path d="M14 500h88l30 190" fill="none" stroke="#f2d277" stroke-width="2" stroke-dasharray="6 5"/>` + box(36, 556, 46, 46, '#0b1510') + rep(5, i => `<circle cx="${30 + i * 15}" cy="530" r="6" fill="#f2d277"/>`) + txt(59, 583, 'AUDIO', 10), 84, 558],
    ['haudio', 'Áudio frontal (HD_AUDIO)', 'Liga a entrada de fone e microfone da frente do gabinete.',
      'Cabeçalho de pinos no canto inferior esquerdo.', 'Deixar desligado e achar que o fone da frente está quebrado.',
      box(30, 650, 74, 28, '#1b2622') + pins(38, 656, 7, 2, 9) + txt(67, 692, 'HD_AUDIO', 9), 104, 652],
    ['usb2', 'Cabeçalho USB 2.0', 'Para portas USB frontais mais simples, controladores de water cooler e leitores de cartão.',
      'Dois blocos de pinos lado a lado, menores que o USB 3.', 'Confundir com o conector de áudio: o pino ausente é em posição diferente.',
      box(160, 650, 66, 28, '#1b2622') + pins(169, 656, 6, 2, 9) + txt(193, 692, 'USB', 9), 226, 652],
    ['rgb', 'Conector RGB / ARGB', 'Controla fitas e ventoinhas iluminadas. ARGB (5 V, 3 pinos) e RGB (12 V, 4 pinos) são diferentes.',
      'Conector pequeno rotulado ARGB, ADD_GEN ou RGB.', 'Ligar fita de 5 V num conector de 12 V queima os LEDs.',
      box(266, 652, 52, 22, '#f1f5ec') + ['#e5907c', '#9fd67a', '#7cc8d8'].map((c, i) => `<circle cx="${278 + i * 14}" cy="663" r="5" fill="${c}"/>`).join('') + txt(292, 692, 'ARGB', 9), 318, 652],
    ['sysfan', 'Conector de ventoinha do gabinete', 'Alimenta e controla as ventoinhas de entrada e saída de ar (SYS_FAN ou CHA_FAN).',
      'Conectores de 4 pinos espalhados pelas bordas.', 'Deixar o gabinete sem circulação de ar.',
      box(370, 652, 48, 22, '#f1f5ec') + pins(377, 661, 4, 1) + txt(394, 692, 'SYS_FAN', 9), 416, 652],
    ['fpanel', 'Painel frontal (F_PANEL)', 'Recebe os fiozinhos do gabinete: botão de ligar, reset e LEDs.',
      'Blocos de pinos no canto inferior direito, com PWR_SW, RESET_SW, HDD_LED.', 'Inverter os pinos e o botão de ligar não funcionar. Consulte o diagrama do manual.',
      box(450, 646, 112, 34, '#1b2622') + pins(462, 654, 8, 2, 12) + txt(506, 696, 'F_PANEL', 9), 558, 648]
  ].map(([id, nome, faz, ver, erro, svg, mx, my]) => ({ id, nome, faz, ver, erro, svg, mx, my }));

  function svg({ anon = false, seen = [] } = {}) {
    const traces = rep(14, i => `<path d="M${100 + i * 31} ${690 - (i % 4) * 30}v-${60 + (i % 5) * 45}l${i % 2 ? 24 : -24} -28v-70" fill="none" stroke="#2f6b4a" stroke-width="2" opacity=".55"/>`);
    const holes = [[108, 14], [520, 14], [588, 390], [14, 390], [14, 706], [520, 706]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#06100b" stroke="#f2d277" stroke-width="2"/>`).join('');
    return `<svg class="board" viewBox="0 0 600 720" role="group" aria-label="Placa-mãe com componentes clicáveis">
      <rect x="4" y="4" width="592" height="712" rx="16" fill="#123526" stroke="#5c8a6b" stroke-width="3"/>${traces}${holes}
      ${parts.map((p, i) => `<g class="part ${seen.includes(p.id) ? 'seen' : ''}" data-id="${p.id}" tabindex="0" role="button" aria-label="${anon ? 'Ponto ' + (i + 1) : p.nome}">
        ${p.svg}<g class="seen-dot"><circle cx="${p.mx}" cy="${p.my}" r="9" fill="#9fd67a" stroke="#06100b" stroke-width="2"/>${txt(p.mx, p.my + 4, '✓', 11, '#06100b')}</g></g>`).join('')}
    </svg>`;
  }

  /** Clique e teclado nas peças desenhadas. */
  function bind(root, fn) {
    root.addEventListener('click', e => { const g = e.target.closest('.part'); if (g) fn(g.dataset.id, g); });
    root.addEventListener('keydown', e => {
      const g = e.target.closest('.part');
      if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); fn(g.dataset.id, g); }
    });
  }

  MH.route('placa', 'Explore a placa-mãe', el => {
    const vistos = () => parts.filter(p => MH.state.done['placa:' + p.id]).map(p => p.id);
    let caca = null;
    el.innerHTML = `${MH.head('Expedição 01', 'Explore a', 'placa-mãe', 'Clique em cada componente para descobrir o que faz. Cada descoberta vale 10 m.')}
      <div class="filters"><button type="button" class="chip" data-tab="explorar" aria-pressed="true">🔍 Explorar</button>
        <button type="button" class="chip" data-tab="caca" aria-pressed="false">🎯 Caça-componente (60 s)</button></div>
      <div class="split">
        <div class="panel"><div id="board-wrap">${svg({ seen: vistos() })}</div><div class="parts-list" id="lista"></div></div>
        <aside class="panel info-card" id="info" aria-live="polite"></aside>
      </div>`;
    const info = MH.$('#info', el), lista = MH.$('#lista', el), wrap = MH.$('#board-wrap', el);

    const progresso = () => `<span class="label">Descobertas ${vistos().length}/${parts.length}</span><div class="meter"><i style="width:${vistos().length / parts.length * 100}%"></i></div>`;
    const pintarLista = () => {
      lista.innerHTML = parts.map(p => `<button type="button" class="chip ${MH.state.done['placa:' + p.id] ? 'seen' : ''}" data-id="${p.id}">${p.nome}</button>`).join('');
    };

    function mostrar(id) {
      const p = parts.find(x => x.id === id);
      const novo = MH.gain(10, 'placa:' + id);
      MH.$$('.part', wrap).forEach(g => { g.classList.toggle('sel', g.dataset.id === id); if (g.dataset.id === id) g.classList.add('seen'); });
      info.innerHTML = `${progresso()}<h2 style="margin-top:16px">${p.nome}</h2>${novo ? '<span class="tag good">+10 m descoberta!</span>' : ''}
        <p>${p.faz}</p><span class="label">Como reconhecer</span><p>${p.ver}</p><div class="tip bad"><b>Erro comum:</b> ${p.erro}</div>`;
      pintarLista();
      if (novo && vistos().length === parts.length) { MH.confetti(); MH.toast('Placa 100% explorada! 🧭'); }
    }

    function intro() {
      caca = null;
      info.innerHTML = `${progresso()}<h2 style="margin-top:16px">Toque numa peça</h2><p class="muted">Use o desenho ou a lista abaixo dele. No teclado, navegue com Tab e confirme com Enter.</p>`;
      lista.hidden = false;
      pintarLista();
    }

    function iniciarCaca() {
      lista.hidden = true;
      caca = { fila: MH.shuffle(parts), i: 0, pontos: 0, erros: 0, t: 60 };
      MH.$$('.part', wrap).forEach(g => g.classList.remove('sel', 'seen'));
      wrap.innerHTML = svg({ anon: true });
      alvo();
      const rodada = caca;
      const relogio = MH.every(1000, () => {
        if (caca !== rodada) return clearInterval(relogio);
        rodada.t--;
        const t = MH.$('#tempo', el); if (t) t.textContent = rodada.t;
        if (rodada.t <= 0) { clearInterval(relogio); fim(); }
      });
    }
    function alvo() {
      if (caca.i >= caca.fila.length) return fim();
      info.innerHTML = `<div class="hud"><span>⏱ <b id="tempo">${caca.t}</b>s</span><span>✅ ${caca.pontos}</span><span>❌ ${caca.erros}</span></div>
        <span class="label">Encontre na placa</span><h2>${caca.fila[caca.i].nome}</h2><p id="retorno" class="muted">${caca.fila[caca.i].faz}</p>`;
    }
    function fim() {
      const { pontos } = caca;
      caca = null;
      const recorde = Math.max(pontos, MH.store.get('cacaRecorde', 0));
      MH.store.set('cacaRecorde', recorde);
      MH.gain(pontos * 5);
      if (pontos >= 10) MH.confetti();
      info.innerHTML = `<span class="label">Fim de jogo</span><div class="big-result">${pontos}</div><p>peças encontradas · recorde: <b>${recorde}</b> · +${pontos * 5} m</p>
        <button type="button" class="btn" id="denovo">Jogar de novo</button>`;
      MH.$('#denovo', el).addEventListener('click', iniciarCaca);
    }

    bind(wrap, (id, g) => {
      if (!caca) return MH.$('#denovo', el) ? undefined : mostrar(id);
      if (caca.travado) return;
      const certo = caca.fila[caca.i];
      if (id === certo.id) {
        caca.pontos++;
        g.classList.add('ok');
      } else {
        caca.erros++;
        g.classList.add('no');
        MH.$(`.part[data-id="${certo.id}"]`, wrap).classList.add('ok');
        MH.toast(`Essa é: ${parts.find(p => p.id === id).nome}`);
      }
      caca.travado = true;
      const rodada = caca;
      MH.after(id === certo.id ? 300 : 1200, () => {
        if (caca !== rodada) return;
        MH.$$('.part', wrap).forEach(x => x.classList.remove('ok', 'no'));
        rodada.travado = false; rodada.i++; alvo();
      });
    });
    lista.addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) mostrar(b.dataset.id); });
    MH.tabs(MH.$('.filters', el), modo => {
      wrap.innerHTML = svg({ seen: vistos() });
      if (modo === 'caca') iniciarCaca(); else intro();
    });
    intro();
  });

  return { parts, svg, bind };
})();
