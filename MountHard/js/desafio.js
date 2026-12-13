/* Hardware Challenge e PC Quiz. */
(() => {
  /* ---------- Banco de perguntas: [pergunta, certa, errada, errada, errada, explicação, ilustração] ---------- */
  const identificar = [
    ['cpu', 'Processador', 'Chipset', 'Chip da BIOS', 'Placa de vídeo', 'O processador tem uma tampa metálica sobre o silício.'],
    ['gpu', 'Placa de vídeo', 'Placa de rede', 'Fonte', 'SSD', 'Ventoinhas, conector PCIe e suporte metálico traseiro.'],
    ['ram', 'Memória RAM', 'SSD M.2', 'Placa de som', 'Chipset', 'Pente longo com vários chips e contatos dourados.'],
    ['nvme', 'SSD M.2 NVMe', 'Memória RAM', 'Placa Wi-Fi', 'Riser PCIe', 'Formato de palito, contatos numa ponta e parafuso na outra.'],
    ['ssd', 'SSD SATA 2,5"', 'HD de 3,5"', 'Bateria de notebook', 'Fonte externa', 'Caixa fina, sem partes móveis.'],
    ['hdd', 'HD (disco rígido)', 'Leitor de DVD', 'Ventoinha', 'SSD NVMe', 'Prato giratório e braço de leitura.'],
    ['psu', 'Fonte de alimentação', 'Gabinete', 'Nobreak', 'Water cooler', 'Ventoinha, chave liga/desliga e feixe de cabos.'],
    ['cooler', 'Air cooler em torre', 'Radiador de carro', 'Dissipador de chipset', 'Fonte', 'Aletas, heatpipes de cobre e ventoinha.'],
    ['aio', 'Water cooler (AIO)', 'Air cooler', 'Fonte modular', 'Placa de vídeo', 'Radiador, mangueiras e bloco com bomba.'],
    ['case', 'Gabinete', 'Nobreak', 'Fonte', 'Roteador', 'A estrutura que abriga todas as peças.'],
    ['cmos', 'Bateria CMOS', 'Sensor de temperatura', 'Capacitor', 'Parafuso espaçador', 'Pilha CR2032 de 3 V.'],
    ['pasta', 'Pasta térmica', 'Cola instantânea', 'Lubrificante de ventoinha', 'Álcool isopropílico', 'Seringa com composto condutor de calor.']
  ].map(([a, c, e1, e2, e3, x]) => ['Que componente é este?', c, e1, e2, e3, x, a]);

  const compativel = [
    ['Qual processador encaixa numa placa B650 (AM5)?', 'Ryzen 5 7600', 'Ryzen 5 5600', 'Core i5-12400F', 'Core Ultra 5 245K', 'B650 é AM5. O 5600 é AM4; os Intel usam LGA.'],
    ['Qual memória serve numa placa B550?', 'DDR4', 'DDR5', 'DDR3', 'GDDR6', 'B550 é plataforma AM4, que usa DDR4.'],
    ['Qual placa-mãe aceita um Core i7-14700K?', 'Z790', 'Z890', 'X870E', 'B550', 'A 14ª geração usa LGA1700.'],
    ['Core Ultra 7 265K pede qual socket?', 'LGA1851', 'LGA1700', 'AM5', 'LGA1200', 'Os Core Ultra 200S estrearam o LGA1851.'],
    ['Seu slot M.2 é só NVMe. O que comprar?', 'SSD M.2 NVMe', 'SSD M.2 SATA', 'SSD SATA 2,5"', 'HD 3,5"', 'M.2 é só o formato; o protocolo precisa combinar.'],
    ['Placa ATX cabe em qual gabinete?', 'Mid Tower com suporte ATX', 'Compacto só mATX', 'Somente Mini-ITX', 'Nenhum gabinete', 'O gabinete precisa listar ATX.'],
    ['RTX 5080 (360 W) pede qual fonte?', '850 W de boa qualidade', '450 W', '500 W genérica', '300 W', 'A recomendação para a RTX 5080 é 850 W.'],
    ['Um Ryzen 5 5600 sem placa de vídeo…', 'Não dá imagem', 'Usa o vídeo do chipset', 'Funciona normalmente', 'Usa a RAM como GPU', 'O 5600 não tem vídeo integrado.'],
    ['DDR5 num slot DDR4…', 'Não encaixa: o chanfro é diferente', 'Funciona mais devagar', 'Funciona com adaptador', 'Funciona após atualizar a BIOS', 'Gerações de memória não são intercambiáveis.'],
    ['Qual CPU acompanha cooler na caixa?', 'Core i5-12400F', 'Ryzen 7 9800X3D', 'Core i9-14900K', 'Core Ultra 9 285K', 'Modelos topo e série K não trazem cooler.'],
    ['SSD NVMe Gen4 num slot Gen3…', 'Funciona na velocidade do Gen3', 'Não funciona', 'Queima o SSD', 'Fica na velocidade Gen5', 'PCIe é retrocompatível.'],
    ['Placa de vídeo de 330 mm, gabinete de 280 mm:', 'Não cabe', 'Cabe na diagonal', 'Cabe tirando a ventoinha da CPU', 'Funciona no slot x1', 'Sempre confira o comprimento máximo.']
  ];

  const funcao = [
    ['Qual a função do processador?', 'Executar as instruções dos programas', 'Guardar arquivos para sempre', 'Converter a energia da tomada', 'Só exibir imagens', 'Ele é o centro de processamento.'],
    ['Para que serve a RAM?', 'Guardar temporariamente o que está em uso', 'Armazenar o sistema com o PC desligado', 'Resfriar a CPU', 'Conectar à internet', 'RAM é volátil.'],
    ['O que a fonte faz?', 'Converte corrente alternada em contínua', 'Aumenta a internet', 'Processa gráficos', 'Armazena energia para dias', 'Ela entrega 12 V, 5 V e 3,3 V.'],
    ['Qual o papel do chipset?', 'Gerenciar a comunicação com portas e periféricos', 'Substituir o processador', 'Gerar os 12 V', 'Guardar fotos', 'Ele é o hub da placa-mãe.'],
    ['E o da pasta térmica?', 'Melhorar a passagem de calor para o cooler', 'Colar o cooler', 'Isolar eletricidade do socket', 'Limpar contatos', 'Ela preenche microfalhas.'],
    ['Para que serve a VRAM?', 'Guardar texturas e quadros para a GPU', 'Aumentar o HD', 'Alimentar a placa de vídeo', 'Salvar a BIOS', 'É a memória própria da placa de vídeo.'],
    ['O que é o POST?', 'O autoteste feito ao ligar', 'Um tipo de cabo', 'O antivírus da BIOS', 'A formatação do disco', 'Power-On Self-Test.'],
    ['O que faz o VRM?', 'Regula a tensão que chega à CPU', 'Controla o volume', 'Grava o sistema', 'Gira o HD', 'Voltage Regulator Module.'],
    ['Função da bateria CMOS:', 'Manter relógio e configurações da BIOS', 'Ligar o PC sem tomada', 'Alimentar o SSD', 'Proteger contra raios', 'Uma CR2032 de 3 V.'],
    ['O gabinete serve para…', 'Proteger as peças e organizar o fluxo de ar', 'Aumentar o clock', 'Filtrar a energia', 'Guardar dados', 'Ar entrando e saindo direito faz diferença.']
  ];

  const onde = [
    ['Onde vai a placa de vídeo?', 'pcie16'], ['Onde encaixar os pentes de memória?', 'ram'], ['Onde instalar o processador?', 'socket'],
    ['Onde ligar o cabo de dados de um HD?', 'sata'], ['Onde vai o SSD NVMe?', 'm2'], ['Onde ligar o cabo mais largo da fonte?', 'atx24'],
    ['Onde ligar o cabo de 8 pinos da CPU?', 'cpu8'], ['Onde ligar a ventoinha do cooler do processador?', 'cpufan'], ['Onde ligar o botão de energia do gabinete?', 'fpanel'],
    ['Onde ligar as portas USB 3 da frente?', 'usb3'], ['Onde ligar o fone frontal do gabinete?', 'haudio'], ['Onde ligar uma fita ARGB?', 'rgb'],
    ['Onde instalar uma placa Wi-Fi PCIe pequena?', 'pcie1'], ['Onde ligar uma ventoinha do gabinete?', 'sysfan'], ['Qual peça você troca se o relógio zera sempre?', 'cmos']
  ];

  const quiz = {
    facil: [
      ['O que significa CPU?', 'Unidade Central de Processamento', 'Controle de Periféricos USB', 'Central de Programas Unificados', 'Cartão de Processamento Único', 'Do inglês Central Processing Unit.'],
      ['Qual guarda dados mesmo desligado?', 'SSD', 'RAM', 'Cache', 'Registrador', 'SSD é armazenamento não volátil.'],
      ['1 byte tem quantos bits?', '8', '4', '16', '1024', 'Byte é o conjunto de 8 bits.'],
      ['Qual é um dispositivo de entrada?', 'Teclado', 'Monitor', 'Caixa de som', 'Impressora', 'Ele envia dados ao computador.'],
      ['Antes de mexer dentro do PC, você deve…', 'Desligar e tirar da tomada', 'Molhar as mãos', 'Deixar ligado para testar', 'Apertar o reset', 'Segurança primeiro.'],
      ['Qual porta leva imagem e som ao monitor?', 'HDMI', 'PS/2', 'RJ-45', 'SATA', 'HDMI e DisplayPort levam ambos.'],
      ['RJ-45 é o conector de…', 'Rede cabeada', 'Fone', 'Vídeo', 'Energia', 'É o cabo de rede Ethernet.'],
      ['Qual é um sistema operacional?', 'Linux', 'Ryzen', 'GeForce', 'SATA', 'Os outros são hardware ou interface.'],
      ['GPU é o chip principal da…', 'Placa de vídeo', 'Fonte', 'Placa de rede', 'Memória RAM', 'Graphics Processing Unit.'],
      ['O que o SSD melhora de forma mais visível?', 'Tempo de boot e abertura de programas', 'Brilho da tela', 'Volume do som', 'Sinal do Wi-Fi', 'Leitura muito mais rápida que HD.']
    ],
    medio: [
      ['Dual channel serve para…', 'Dobrar a largura de banda da memória', 'Dobrar a capacidade', 'Ligar dois monitores', 'Duplicar a CPU', 'Dois canais trabalham em paralelo.'],
      ['XMP/EXPO são…', 'Perfis de overclock da RAM', 'Antivírus', 'Formatos de disco', 'Tipos de cooler', 'Sem ativar, a RAM roda em velocidade padrão.'],
      ['O que indica o selo 80 Plus?', 'Eficiência energética da fonte', 'Potência 80% maior', 'Garantia de 80 meses', 'Temperatura máxima', 'Mede quanto da energia é aproveitada.'],
      ['Threads são…', 'Linhas de execução que o processador atende', 'Cabos internos', 'Ventoinhas', 'Camadas da placa', 'Um núcleo pode atender 2 threads.'],
      ['TDP se relaciona com…', 'Calor que o sistema de refrigeração deve dissipar', 'Velocidade do disco', 'Tamanho do monitor', 'Quantidade de USB', 'É uma referência térmica em watts.'],
      ['Qual tabela de partições é usada com UEFI moderno?', 'GPT', 'MBR apenas', 'FAT', 'NTFS', 'GPT é o padrão atual.'],
      ['Qual interface o NVMe usa?', 'PCIe', 'SATA', 'IDE', 'USB 2.0', 'Por isso é muito mais rápido.'],
      ['Thermal throttling é…', 'Redução de clock por excesso de calor', 'Aumento de tensão', 'Falha de disco', 'Modo de economia do monitor', 'O chip se protege.'],
      ['ARGB usa qual tensão?', '5 V', '12 V', '3,3 V', '24 V', 'RGB simples usa 12 V.'],
      ['O sufixo F em um Intel significa…', 'Sem vídeo integrado', 'Fabricação especial', 'Mais frequência', 'Para notebooks', 'Exige placa de vídeo.']
    ],
    dificil: [
      ['DDR5-6000 CL30 tem latência real de cerca de…', '10 ns', '30 ns', '5 ns', '60 ns', '30 × 2000 ÷ 6000 = 10 ns.'],
      ['Um barramento de 128 bits a 18 Gbps por pino entrega…', '288 GB/s', '144 GB/s', '18 GB/s', '2.304 GB/s', '128 × 18 ÷ 8 = 288.'],
      ['O que o 3D V-Cache aumenta?', 'O cache L3', 'O clock base', 'O número de núcleos', 'A VRAM', 'Ajuda muito em jogos.'],
      ['Quantas linhas tem um M.2 NVMe típico?', '4', '1', '16', '8', 'PCIe x4.'],
      ['PCIe 4.0 x4 entrega teoricamente perto de…', '8 GB/s', '600 MB/s', '64 GB/s', '1 GB/s', 'Cerca de 2 GB/s por linha.'],
      ['TRIM serve para…', 'Informar ao SSD quais blocos estão livres', 'Desfragmentar o HD', 'Cortar consumo da GPU', 'Atualizar a BIOS', 'Mantém o SSD rápido.'],
      ['RAID 1 faz…', 'Espelhamento entre discos', 'Soma das capacidades', 'Paridade em 3 discos', 'Compressão', 'RAID não substitui backup.'],
      ['E-cores são…', 'Núcleos de eficiência', 'Núcleos com erro', 'Cache externo', 'Threads de vídeo', 'Trabalham junto aos P-cores.'],
      ['Secure Boot verifica…', 'A assinatura do que é carregado na inicialização', 'A senha do Windows', 'A temperatura', 'A velocidade da RAM', 'Barra carregadores não confiáveis.'],
      ['SATA III tem teto prático de cerca de…', '550 MB/s', '150 MB/s', '3.500 MB/s', '5 GB/s', '6 Gbps brutos.']
    ]
  };

  const ondeQ = () => onde.map(([q, id]) => ({ q, onde: id }));
  const escolha = lista => lista.map(([q, c, e1, e2, e3, x, a]) => ({ q, certa: c, opcoes: MH.shuffle([c, e1, e2, e3]), x, a }));

  /** Motor de rodada usado pelo Challenge e pelo Quiz. */
  function rodada(alvo, { perguntas, segundos, recorde, metros, voltar }) {
    const fila = MH.shuffle(perguntas).slice(0, 10);
    let i = 0, pontos = 0, acertos = 0, vidas = 3, sequencia = 0, t = segundos, travado = false, relogio;
    const meu = {};
    alvo.current = meu;

    function mostrar() {
      const p = fila[i];
      t = segundos; travado = false;
      alvo.innerHTML = `<div class="panel quiz-box">
        <div class="hud"><span>Pergunta ${i + 1}/${fila.length}</span><span>${'❤️'.repeat(vidas)}${'🖤'.repeat(3 - vidas)}</span><span>🔥 ${sequencia}</span><span>⭐ ${pontos}</span></div>
        <div class="meter a-sun"><i id="tempo" style="width:100%"></i></div>
        ${p.a ? DADOS.art(p.a, 'q-art') : ''}
        <h2 class="question">${p.q}</h2>
        ${p.onde ? `<div id="mapa">${PLACA.svg({ anon: true })}</div>` : `<div class="answers">${p.opcoes.map((o, k) => `<button type="button" class="answer" data-k="${k}"><b class="mono">${k + 1}.</b> ${o}</button>`).join('')}</div>`}
        <div id="retorno" aria-live="polite" style="margin-top:16px"></div></div>`;
      if (p.onde) PLACA.bind(MH.$('#mapa', alvo), (id, g) => responder(id === p.onde, g));
      else MH.$$('.answer', alvo).forEach(b => b.addEventListener('click', () => responder(p.opcoes[b.dataset.k] === p.certa, b)));
      clearInterval(relogio);
      relogio = MH.every(100, () => {
        const barra = MH.$('#tempo', alvo);
        if (alvo.current !== meu || !barra) return clearInterval(relogio);
        t -= .1;
        barra.style.width = `${Math.max(0, t / segundos * 100)}%`;
        if (t <= 0) responder(false, null);
      });
    }

    function responder(ok, botao) {
      if (travado || alvo.current !== meu) return;
      travado = true;
      clearInterval(relogio);
      const p = fila[i];
      if (ok) {
        sequencia++; acertos++;
        pontos += 100 + Math.round(t * 5) + Math.min(sequencia - 1, 5) * 20;
        MH.gain(metros);
        if (sequencia === 5) { MH.confetti(30); MH.toast('🔥 5 seguidas!'); }
      } else { sequencia = 0; vidas--; }
      botao?.classList.add(ok ? 'ok' : 'no');
      let explicacao = p.x;
      if (p.onde) {
        const parte = PLACA.parts.find(x => x.id === p.onde);
        MH.$(`#mapa .part[data-id="${p.onde}"]`, alvo).classList.add('ok');
        explicacao = `<b>${parte.nome}.</b> ${parte.faz}`;
      } else MH.$$('.answer', alvo).forEach(b => { b.disabled = true; if (p.opcoes[b.dataset.k] === p.certa) b.classList.add('ok'); });
      const acabou = vidas <= 0 || i === fila.length - 1;
      const r = MH.$('#retorno', alvo);
      r.innerHTML = `<div class="tip ${ok ? 'good' : 'bad'}">${ok ? '✔ Acertou! ' : botao ? '✖ Não foi dessa vez. ' : '⏱ Tempo esgotado. '}${explicacao}</div>
        <button type="button" class="btn" style="margin-top:14px" id="seguir">${acabou ? 'Ver resultado' : 'Próxima →'}</button>`;
      const seguir = MH.$('#seguir', r);
      seguir.focus({ preventScroll: true });
      seguir.addEventListener('click', () => { if (acabou) return fim(); i++; mostrar(); });
    }

    function fim() {
      const anterior = MH.store.get(recorde, 0);
      const melhor = Math.max(pontos, anterior);
      const novo = pontos > anterior;
      MH.store.set(recorde, melhor);
      if (acertos >= 8) MH.confetti();
      const msg = acertos >= 9 ? 'Vista do cume! 🏔️' : acertos >= 6 ? 'Boa subida! 🌲' : 'Acampe, revise e tente de novo. 🏕️';
      alvo.innerHTML = `<div class="panel quiz-box" style="text-align:center"><span class="label">Resultado</span><div class="big-result">${pontos}</div>
        <h2>${msg}</h2><p>${acertos} acertos · +${acertos * metros} m · recorde ${melhor}${novo ? ' 🎉 novo!' : ''}</p>
        <div class="row" style="justify-content:center"><button type="button" class="btn" id="mais">Jogar de novo</button><button type="button" class="btn alt" id="sair">Escolher outro modo</button></div></div>`;
      MH.$('#mais', alvo).addEventListener('click', () => rodada(alvo, { perguntas, segundos, recorde, metros, voltar }));
      MH.$('#sair', alvo).addEventListener('click', voltar);
    }

    MH.on(window, 'keydown', e => {
      if (alvo.current !== meu || e.ctrlKey || e.altKey || e.metaKey) return;
      MH.$(`.answer[data-k="${Number(e.key) - 1}"]:not(:disabled)`, alvo)?.click();
    });
    mostrar();
  }

  function lobby(rota, titulo, accent, eyebrow, texto, modos) {
    MH.route(rota, `${titulo} ${accent}`, el => {
      el.innerHTML = `${MH.head(eyebrow, titulo, accent, texto)}<div id="arena"></div>`;
      const arena = MH.$('#arena', el);
      function menu() {
        arena.current = null;
        arena.innerHTML = `<div class="grid">${modos.map((m, i) => `<button type="button" class="tile ${m.cor}" data-m="${i}"><span class="ico" aria-hidden="true">${m.ico}</span><h3>${m.nome}</h3><p>${m.desc}</p><span class="tag">recorde ${MH.store.get(m.id, 0)}</span></button>`).join('')}</div>`;
        MH.$$('[data-m]', arena).forEach(b => b.addEventListener('click', () => {
          const m = modos[b.dataset.m];
          rodada(arena, { perguntas: m.perguntas(), segundos: m.segundos, recorde: m.id, metros: m.metros, voltar: menu });
        }));
      }
      menu();
    });
  }

  lobby('desafio', 'Hardware', 'Challenge', 'Expedição 04', '10 perguntas, 3 vidas e um relógio. Responda rápido e emende sequências para pontuar mais. Teclas 1 a 4 respondem.', [
    { id: 'rec-identificar', ico: '🔎', nome: 'Identifique o componente', desc: 'Veja o desenho e diga o que é.', cor: 'a-moss', segundos: 15, metros: 8, perguntas: () => escolha(identificar) },
    { id: 'rec-compativel', ico: '🤝', nome: 'Qual peça é compatível?', desc: 'Sockets, memórias, fontes e gabinetes.', cor: 'a-sunset', segundos: 25, metros: 10, perguntas: () => escolha(compativel) },
    { id: 'rec-onde', ico: '🔌', nome: 'Onde conectar?', desc: 'Clique no ponto certo da placa-mãe.', cor: 'a-lake', segundos: 25, metros: 10, perguntas: ondeQ },
    { id: 'rec-funcao', ico: '💡', nome: 'Qual a função de cada peça?', desc: 'Para que serve cada componente.', cor: 'a-sun', segundos: 20, metros: 8, perguntas: () => escolha(funcao) }
  ]);

  lobby('quiz', 'PC', 'Quiz', 'Conhecimentos gerais', 'Escolha a altitude. Quanto mais alto, mais difícil e mais metros.', [
    { id: 'rec-facil', ico: '🌱', nome: 'Trilha leve', desc: 'Primeiros passos no mundo do PC.', cor: 'a-moss', segundos: 25, metros: 6, perguntas: () => escolha(quiz.facil) },
    { id: 'rec-medio', ico: '🌲', nome: 'Mata fechada', desc: 'Para quem já abriu um gabinete.', cor: 'a-sunset', segundos: 25, metros: 10, perguntas: () => escolha(quiz.medio) },
    { id: 'rec-dificil', ico: '🏔️', nome: 'Cume gelado', desc: 'Só para escaladores experientes.', cor: 'a-lake', segundos: 30, metros: 15, perguntas: () => escolha(quiz.dificil) }
  ]);
})();
