/* Enciclopédia visual de componentes, com guias "A fundo" (js/guias.js). */
(() => {
  /* [categoria, ilustração, nome, resumo, função, o que olhar, curiosidade] */
  const itens = [
    ['cpu', 'cpu', 'Processador de mesa', 'O cérebro do PC.', 'Executa as instruções dos programas e do sistema.', ['Socket compatível com a placa-mãe', 'Núcleos e threads conforme o uso', 'Clock turbo e cache L3', 'Se tem vídeo integrado'], 'A tampa metálica (IHS) existe para espalhar o calor até o cooler.'],
    ['cpu', 'cpu', 'APU / CPU com vídeo', 'Processador e vídeo num chip só.', 'Entrega imagem sem precisar de placa de vídeo.', ['Modelos AMD com G e Intel sem F', 'RAM em dual channel faz muita diferença', 'Bom para estudo, escritório e jogos leves'], 'Nos Intel, a letra F indica que não há vídeo integrado.'],
    ['gpu', 'gpu', 'Placa de vídeo dedicada', 'A artista do PC.', 'Calcula imagens, jogos, renderização e cargas de IA com memória própria (VRAM).', ['Quantidade de VRAM', 'Consumo e fonte recomendada', 'Comprimento e espessura no gabinete', 'Saídas HDMI e DisplayPort'], 'Uma GPU tem milhares de núcleos simples trabalhando em paralelo.'],
    ['gpu', 'gpu', 'Vídeo integrado', 'Mora dentro do processador.', 'Usa parte da RAM do sistema como memória de vídeo.', ['Precisa de CPU com iGPU', 'Saídas ficam na placa-mãe', 'Dual channel melhora bastante'], 'É o que permite testar um PC quando a placa de vídeo está com suspeita de defeito.'],
    ['ram', 'ram', 'Memória DDR4', 'Ainda muito usada.', 'Guarda temporariamente os programas em uso. Desligou, apagou.', ['Capacidade: 8, 16 ou 32 GB', 'Frequência em MT/s', 'Comprar em kit de 2 para dual channel'], 'O chanfro dos contatos fica em posição diferente em cada geração.'],
    ['ram', 'ram', 'Memória DDR5', 'A geração atual.', 'Mesma função da DDR4, com mais banda e módulos com regulador de energia próprio.', ['Só funciona em placas DDR5', 'Ative o perfil XMP ou EXPO', '6000 MT/s CL30 é um bom ponto para AM5'], 'No primeiro boot, o treino de memória DDR5 pode demorar alguns minutos.'],
    ['ram', 'ram', 'SO-DIMM (notebook)', 'A versão curta.', 'Memória para notebooks e mini PCs.', ['Confira se não é soldada', 'Mesma geração que o aparelho aceita', 'Limite de capacidade do fabricante'], 'Alguns notebooks misturam memória soldada com um slot livre.'],
    ['disco', 'nvme', 'SSD NVMe (M.2)', 'O foguete.', 'Armazena sistema e arquivos usando linhas PCIe.', ['Geração PCIe (3, 4, 5)', 'Tamanho 2280 é o mais comum', 'Com ou sem dissipador', 'TBW: quanto aguenta gravar'], 'M.2 é o formato; NVMe é o protocolo. Existe M.2 que é SATA.'],
    ['disco', 'ssd', 'SSD SATA 2,5"', 'Upgrade que ressuscita PC.', 'Armazenamento sem partes móveis, ligado por cabo SATA.', ['Ótimo para notebooks e PCs antigos', 'Limite prático de uns 550 MB/s', 'Precisa de dados e energia'], 'Trocar um HD por SSD costuma ser a melhoria mais perceptível num PC antigo.'],
    ['disco', 'hdd', 'HD (disco rígido)', 'Muito espaço, pouca pressa.', 'Grava dados magneticamente em pratos giratórios lidos por uma cabeça.', ['RPM: 5400 ou 7200', 'Bom para backup e arquivos grandes', 'Sensível a quedas'], 'A cabeça de leitura flutua a nanômetros do prato. Um grão de poeira é uma pedra para ela.'],
    ['fonte', 'psu', 'Fonte ATX', 'O coração elétrico.', 'Transforma a energia da tomada (CA) em 12 V, 5 V e 3,3 V (CC).', ['Potência real, não de etiqueta', 'Selo 80 Plus', 'Proteções OVP, OCP, SCP', 'Cabos necessários para sua GPU'], 'Nunca abra uma fonte: os capacitores podem guardar carga perigosa.'],
    ['fonte', 'psu', 'Fonte modular', 'Só os cabos que você usa.', 'Cabos destacáveis facilitam a organização e o fluxo de ar.', ['Modular, semi ou não modular', 'Nunca misture cabos de fontes diferentes', 'Garantia longa indica confiança'], 'O lado da fonte dos cabos modulares não é padronizado: misturar pode queimar peças.'],
    ['cooler', 'cooler', 'Air cooler em torre', 'Simples e confiável.', 'Heatpipes levam o calor da CPU até aletas, onde a ventoinha sopra.', ['Suporte ao seu socket', 'Altura cabe no gabinete', 'Não bater na RAM'], 'Heatpipes têm um líquido que evapora e condensa em ciclo, sem bomba.'],
    ['cooler', 'aio', 'Water cooler (AIO)', 'Calor viaja pela água.', 'Uma bomba leva o líquido até um radiador com ventoinhas.', ['Tamanho do radiador (240, 360)', 'Espaço no gabinete', 'Ligar a bomba no conector certo'], 'No fim, quem resfria a água também é o ar.'],
    ['cooler', 'pasta', 'Pasta térmica', 'A ponte invisível.', 'Preenche microfalhas entre CPU e cooler para o calor passar.', ['Quantidade: um grão de arroz', 'Trocar se ressecar', 'Limpar a antiga com álcool isopropílico'], 'Ar é péssimo condutor de calor; a pasta existe para expulsá-lo.'],
    ['gabinete', 'case', 'Gabinete Mid Tower', 'O abrigo mais comum.', 'Protege e organiza as peças e conduz o fluxo de ar.', ['Formatos de placa aceitos', 'Comprimento máximo de GPU', 'Altura máxima de cooler', 'Filtros de poeira'], 'Entrada de ar pela frente e saída por trás e por cima é o arranjo clássico.'],
    ['gabinete', 'case', 'Gabinete compacto', 'Pequeno, mas exigente.', 'Ocupa pouco espaço na mesa.', ['Só placas mATX ou ITX', 'Meça GPU e cooler antes', 'Ventilação é crítica'], 'Alguns usam fonte menor (SFX) para economizar espaço.'],
    ['base', 'cmos', 'Bateria CMOS', 'Pequena e essencial.', 'Mantém relógio e configurações da BIOS.', ['Modelo CR2032', 'Dura alguns anos', 'Troque com o PC fora da tomada'], 'Tirar a pilha por alguns minutos é um jeito de zerar a BIOS.']
  ];
  /* fichas novas entram sempre no fim: o progresso é salvo pela posição na lista */
  itens.push(
    ['cpu', 'cpu', 'Processador de notebook', 'Potência em pouco espaço.', 'Faz o mesmo que o de desktop, com limites menores de energia e calor.', ['Sufixo do modelo indica a classe (U, H, HX)', 'Geralmente soldado, sem troca', 'A refrigeração do aparelho muda o desempenho'], 'Dois notebooks com o mesmo processador podem render bem diferente por causa do limite de potência.'],
    ['mobo', 'mobo', 'Placa-mãe ATX', 'A base completa.', 'Interliga processador, memória, armazenamento e placas de expansão.', ['Socket e chipset', 'Qualidade do VRM', 'Quantidade de M.2, SATA e USB', 'Se precisa de atualização de BIOS'], 'A ATX mede cerca de 30,5 × 24,4 cm.'],
    ['mobo', 'mobo', 'Placa-mãe Micro ATX', 'Menor e econômica.', 'Mesma função da ATX, com menos slots de expansão.', ['Cabe no gabinete', 'Slots de RAM suficientes', 'Slots M.2 disponíveis'], 'Cabe em gabinetes ATX também, pois os furos são compatíveis.'],
    ['mobo', 'mobo', 'Placa-mãe Mini ITX', 'A miniatura.', 'Monta PCs muito compactos.', ['Um único slot PCIe', 'Normalmente só 2 slots de RAM', 'Refrigeração apertada'], 'Tem 17 × 17 cm.'],
    ['cooler', 'fan', 'Ventoinha de gabinete', 'O pulmão do PC.', 'Puxa ar frio e expulsa o ar quente.', ['Tamanho (120 ou 140 mm)', 'Conector PWM de 4 pinos', 'Sentido do fluxo (seta na lateral)', 'Ruído em dBA'], 'PWM controla a rotação ligando e desligando o motor muito rápido.'],
    ['rede', 'card', 'Placa de rede Ethernet', 'Internet por cabo.', 'Conecta o PC à rede com fio.', ['Velocidade: 1 ou 2,5 Gb/s', 'Slot PCIe ou adaptador USB', 'Driver para o sistema'], 'As luzes da porta indicam conexão e tráfego.'],
    ['rede', 'card', 'Placa Wi-Fi', 'Internet sem fio.', 'Conecta o PC ao roteador por rádio, muitas vezes com Bluetooth junto.', ['Padrão Wi-Fi 6, 6E ou 7', 'Antenas instaladas', 'PCIe, M.2 ou USB'], 'Esquecer de rosquear as antenas derruba muito o sinal.'],
    ['rede', 'card', 'Placa de som', 'Áudio dedicado.', 'Converte o áudio digital em sinal para fones, caixas e microfone.', ['Saídas necessárias', 'PCIe ou USB', 'Compatibilidade com o sistema'], 'O áudio da placa-mãe já resolve a maioria dos casos.'],
    ['rede', 'card', 'Placa de captura', 'Grava outra tela.', 'Recebe o sinal de vídeo de um console ou outro PC para gravar ou transmitir.', ['Resolução e FPS de captura', 'Passagem (passthrough)', 'USB ou PCIe'], 'A captura e a passagem para o monitor podem ter limites diferentes.'],
    ['perif', 'monitor', 'Monitor', 'A janela do PC.', 'Exibe a imagem gerada pela placa de vídeo.', ['Resolução e tamanho', 'Taxa de atualização', 'Tipo de painel', 'Entradas disponíveis'], 'Muito monitor de alta taxa fica em 60 Hz porque ninguém ativou no sistema.'],
    ['perif', 'teclado', 'Teclado', 'Onde os comandos começam.', 'Envia ao PC as teclas pressionadas.', ['Membrana ou mecânico', 'Layout ABNT2', 'Com fio ou sem fio'], 'O arranjo QWERTY vem da era das máquinas de escrever.'],
    ['perif', 'mouse', 'Mouse', 'O apontador.', 'Move o cursor e envia cliques.', ['Formato e tamanho', 'Sensor', 'Peso e tipo de conexão'], 'O primeiro protótipo, dos anos 1960, era de madeira.'],
    ['perif', 'headset', 'Headset', 'Ouvir e falar.', 'Une fones e microfone.', ['Conforto', 'P2 ou USB', 'Qualidade do microfone'], 'Headsets USB trazem a própria placa de som.'],
    ['fonte', 'ups', 'Nobreak', 'Energia reserva.', 'Mantém o PC ligado por alguns minutos quando falta luz.', ['Potência em W, não só VA', 'Autonomia', 'Tipo de onda'], 'A bateria envelhece e precisa ser trocada depois de alguns anos.'],
    ['fonte', 'ups', 'Filtro de linha e estabilizador', 'Primos, não gêmeos.', 'O filtro distribui tomadas e pode conter surtos; o estabilizador tenta corrigir a tensão.', ['Proteção real contra surtos (DPS)', 'Corrente máxima', 'Tomada aterrada'], 'Muitos "filtros de linha" baratos não filtram nada.'],
    ['base', 'cabo', 'Cabos de vídeo', 'HDMI e DisplayPort.', 'Levam a imagem da placa de vídeo ao monitor.', ['Versão compatível com a resolução e os Hz', 'Comprimento', 'Porta na GPU e no monitor'], 'Cabo digital ruim costuma causar piscadas ou tela preta.'],
    ['base', 'cabo', 'Portas e cabos USB', 'O conector universal.', 'Liga periféricos e armazenamento, levando dados e energia.', ['Velocidade da porta', 'Formato A ou C', 'Potência de carga'], 'A cor azul costuma indicar USB 3, mas não é regra garantida.']
  );

  /* guia "A fundo" de cada ficha, na mesma ordem */
  const guiaDe = ['cpu', 'cpu', 'gpu', 'gpu', 'ram', 'ram', 'ram', 'ssd', 'ssd', 'hdd', 'fonte', 'fonte', 'cooler', 'cooler', 'pasta', 'gabinete', 'gabinete', 'cmos',
    'cpu', 'mobo', 'mobo', 'mobo', 'cooler', 'rede', 'rede', 'som', 'cabos', 'monitor', 'teclado', 'mouse', 'som', 'energia', 'energia', 'cabos', 'cabos'];
  const niveis = ['Do zero', 'Básico', 'Intermediário', 'Avançado'];

  const cats = [['todos', 'Tudo'], ['cpu', 'Processadores'], ['gpu', 'Placas de vídeo'], ['ram', 'Memórias RAM'], ['mobo', 'Placas-mãe'], ['disco', 'SSD e HD'], ['fonte', 'Fontes e energia'], ['cooler', 'Refrigeração'], ['gabinete', 'Gabinetes'], ['rede', 'Placas de expansão'], ['perif', 'Periféricos'], ['base', 'Extras']];
  const cores = { cpu: 'a-moss', gpu: 'a-sunset', ram: 'a-lake', disco: 'a-sun', fonte: 'a-berry', cooler: 'a-lake', gabinete: 'a-rock', base: 'a-moss', mobo: 'a-moss', rede: 'a-lake', perif: 'a-sunset' };
  const semAcento = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

  /* filtro e busca ficam guardados ao voltar de um guia */
  let cat = 'todos', busca = '';
  const posCat = c => cats.findIndex(x => x[0] === c);

  /* Página "A fundo": #/biblioteca/<guia> */
  function aprofundar(el, chave) {
    const [titulo, arte, ...blocos] = GUIAS[chave];
    let nivel = 0;
    el.innerHTML = `${MH.head('Expedição 02 · A fundo', titulo, 'do zero ao avançado', 'Suba um nível de cada vez. Cada nível novo vale 10 m.')}
      <p><a class="btn alt small" href="#/biblioteca">← Voltar à biblioteca</a></p>
      <div class="filters" id="niveis">${niveis.map((n, i) => `<button type="button" class="chip" data-tab="${i}" aria-pressed="${i === 0}">${i + 1}. ${n}</button>`).join('')}</div>
      <div class="panel guia" id="guia">${DADOS.art(arte, 'q-art')}<div id="texto"></div></div>`;
    const barra = MH.$('#niveis', el), texto = MH.$('#texto', el);
    function mostrar(n) {
      nivel = n;
      texto.innerHTML = `<span class="tag good">Nível ${n + 1} · ${niveis[n]}</span>
        ${blocos[n].map(([h, p]) => `<h3>${h}</h3><p>${p}</p>`).join('')}
        ${n < niveis.length - 1 ? `<button type="button" class="btn small" id="subir">Próximo nível: ${niveis[n + 1]} →</button>`
          : '<div class="tip good">Cume deste guia alcançado. Volte à biblioteca e escolha o próximo.</div>'}`;
      MH.$$('[data-tab]', barra).forEach(x => x.setAttribute('aria-pressed', String(Number(x.dataset.tab) === n)));
      MH.gain(10, `fundo:${chave}:${n}`);
    }
    texto.addEventListener('click', e => {
      if (!e.target.closest('#subir')) return;
      mostrar(nivel + 1);
      barra.scrollIntoView({ block: 'start' });
    });
    MH.tabs(barra, v => mostrar(Number(v)));
    mostrar(0);
  }

  MH.route('biblioteca', 'Biblioteca de componentes', (el, chave) => {
    if (Object.prototype.hasOwnProperty.call(GUIAS, chave || '')) return aprofundar(el, chave);
    el.innerHTML = `${MH.head('Expedição 02', 'Biblioteca de', 'componentes', 'Uma enciclopédia visual. Abra cada ficha para ganhar 8 m e use “Explorar a fundo” para entender como funciona.')}
      <div class="filters">${cats.map(([id, n]) => `<button type="button" class="chip" data-tab="${id}" aria-pressed="${id === cat}">${n}</button>`).join('')}</div>
      <label class="label" for="busca">Buscar componente</label><input type="search" id="busca" placeholder="Ex.: NVMe, pasta, DDR5…" value="${busca.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}" style="max-width:420px;margin-bottom:20px">
      <div class="grid" id="cards"></div>`;
    const grade = MH.$('#cards', el);
    let lista = [];
    function pintar() {
      lista = itens.map((it, i) => [it, i]).filter(([it]) => (cat === 'todos' || it[0] === cat) && semAcento(it.join(' ')).includes(semAcento(busca)))
        .sort((x, y) => posCat(x[0][0]) - posCat(y[0][0]));
      grade.innerHTML = lista.length ? lista.map(([[c, a, nome, resumo], i]) =>
        `<button type="button" class="tile ${cores[c]}" data-i="${i}">${DADOS.art(a)}<h3>${nome}</h3><p>${resumo}</p>
          ${MH.state.done['ficha:' + i] ? '<span class="tag good">✓ lida</span>' : '<span class="tag">abrir ficha</span>'}</button>`).join('')
        : '<p class="muted">Nada encontrado nessa trilha. Tente outra palavra.</p>';
    }
    function abrir(i) {
      const [c, a, nome, resumo, faz, olhar, curio] = itens[i];
      MH.gain(8, 'ficha:' + i);
      MH.gain(0, 'lib:' + c);
      MH.modal(`${DADOS.art(a, 'q-art')}<span class="tag good">${cats.find(x => x[0] === c)[1]}</span>
        <h2 id="modal-title" style="margin-top:10px">${nome}</h2><p class="muted">${resumo}</p>
        <span class="label">Para que serve</span><p>${faz}</p>
        <span class="label">O que olhar antes de comprar ou instalar</span><ul class="clean">${olhar.map(o => `<li>${o}</li>`).join('')}</ul>
        <div class="tip" style="margin-top:16px"><b>Você sabia?</b> ${curio}</div>
        <a class="btn" style="margin-top:18px" href="#/biblioteca/${guiaDe[i]}">🔬 Explorar a fundo</a>
        <div class="row between" style="margin-top:18px"><button type="button" class="btn alt small" data-nav="-1">← Anterior</button><button type="button" class="btn small" data-nav="1">Próxima ficha →</button></div>`)
        .querySelectorAll('[data-nav]').forEach(b => b.addEventListener('click', () => {
          const ordem = lista.map(x => x[1]);
          abrir(ordem[(ordem.indexOf(i) + Number(b.dataset.nav) + ordem.length) % ordem.length]);
        }));
      pintar();
    }
    grade.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) abrir(Number(b.dataset.i)); });
    MH.tabs(MH.$('.filters', el), v => { cat = v; pintar(); });
    MH.$('#busca', el).addEventListener('input', e => { busca = e.target.value; pintar(); });
    pintar();
  });
})();
