/* Guias "A fundo" da Biblioteca: cada um vai do zero ao avançado.
   Formato: chave: [título, ilustração, [do zero], [básico], [intermediário], [avançado]]
   e cada nível é uma lista de [subtítulo, texto]. Valores numéricos são referências aproximadas. */
const GUIAS = {
  cpu: ['Processador', 'cpu',
    [
      ['O que é', 'O processador (CPU) é o chip que <b>executa as instruções</b> dos programas. Abrir o navegador, somar uma planilha ou mover um personagem vira, lá no fundo, uma sequência enorme de operações simples: buscar um número, somar, comparar, guardar.'],
      ['A receita e o cozinheiro', 'Pense no programa como uma receita e na CPU como o cozinheiro. A RAM é a bancada onde ficam os ingredientes em uso, e o SSD é a despensa.'],
      ['Ciclo de instrução', 'O trabalho se repete sem parar: <b>buscar</b> a instrução na memória, <b>decodificar</b> (entender o que ela pede), <b>executar</b> e <b>gravar</b> o resultado.']
    ],
    [
      ['Núcleos', 'Cada núcleo é um processador completo dentro do chip. Com 6 núcleos, a CPU toca 6 tarefas ao mesmo tempo de verdade. Mais núcleos ajudam em vídeo, 3D, compilação e multitarefa, mas um programa que não foi feito para dividir o trabalho continua usando poucos.'],
      ['Threads', 'Com SMT (AMD) ou Hyper-Threading (Intel), um núcleo atende duas filas de instruções. Quando uma trava esperando dados, a outra aproveita as partes livres. O ganho costuma ficar na faixa de 20 a 30%, e não de 100%: thread não é núcleo.'],
      ['Clock', 'Medido em GHz, é o ritmo de trabalho: 4 GHz são 4 bilhões de ciclos por segundo. O <b>base</b> é o ritmo garantido no consumo nominal; o <b>turbo</b> é o pico, enquanto houver folga de temperatura e energia.'],
      ['Socket', 'É o encaixe na placa-mãe (AM4, AM5, LGA1700, LGA1851). Processador e placa precisam ter o mesmo, e a BIOS precisa reconhecer o modelo.']
    ],
    [
      ['Cache L1, L2 e L3', 'A RAM é rápida, mas a CPU é muito mais. A cache é uma memória minúscula dentro do chip que guarda o que provavelmente será usado. <b>L1</b> (dezenas de KB por núcleo) responde em poucos ciclos; <b>L2</b> (centenas de KB a alguns MB) é um pouco mais lenta; <b>L3</b> (dezenas de MB) é compartilhada entre núcleos. Ir até a RAM custa centenas de ciclos.'],
      ['IPC', 'Instruções por ciclo. Por isso um processador novo a 4 GHz pode vencer um antigo a 5 GHz: desempenho é aproximadamente <b>IPC × clock</b>, multiplicado pelos núcleos que o programa consegue usar.'],
      ['TDP, PL1 e PL2', 'O TDP é uma referência térmica, não o consumo máximo. Em turbo o chip pode gastar bem mais (nos Intel, PL2 é o limite de curta duração e PL1 o sustentado). Escolha cooler e placa pensando no consumo real.'],
      ['Núcleos P e E', 'Vários Intel combinam núcleos de desempenho (P) com núcleos eficientes (E), menores, que fazem muito trabalho em paralelo gastando menos espaço e energia. O sistema operacional distribui as tarefas entre eles.']
    ],
    [
      ['Pipeline', 'A execução é uma linha de montagem com muitas etapas: enquanto uma instrução executa, as próximas já estão sendo buscadas e decodificadas. Núcleos modernos também iniciam várias instruções por ciclo (superescalar).'],
      ['Previsão de desvio e execução fora de ordem', 'Num "se isto, faça aquilo", a CPU <b>chuta o caminho</b> e adianta o serviço. Acertou, ganhou tempo; errou, descarta e recomeça. Ela também reordena instruções para não ficar parada esperando um dado.'],
      ['Chiplets e 3D V-Cache', 'Em vez de um chip gigante, a AMD monta blocos de núcleos (CCD) e um bloco de entrada e saída (IOD). Nos modelos X3D, há uma camada extra de cache empilhada: muitos jogos ganham bastante porque acessam menos a RAM.'],
      ['Litografia e calor', 'Os "nanômetros" hoje são o nome comercial da geração de fabricação, não a medida exata de uma peça. O consumo cresce com o clock e com o <b>quadrado da tensão</b>, por isso um pequeno undervolt pode reduzir bem o calor. Se esquentar demais, o chip reduz o clock sozinho (thermal throttling).'],
      ['Conjunto de instruções', 'x86-64 é o "idioma" de Intel e AMD; ARM é outro, comum em celulares. Extensões como AVX2 e AVX-512 processam vários números com uma única instrução (SIMD).']
    ]],

  gpu: ['Placa de vídeo', 'gpu',
    [
      ['O que é', 'A GPU é o processador especializado em <b>gerar imagens</b>. Uma tela Full HD tem cerca de 2 milhões de pixels, que precisam ser recalculados dezenas ou centenas de vezes por segundo.'],
      ['CPU × GPU', 'A CPU é como poucos especialistas que resolvem problemas complicados em sequência. A GPU é como um estádio cheio de gente fazendo a mesma conta simples ao mesmo tempo.'],
      ['Dedicada ou integrada', 'A dedicada é uma placa com chip e memória próprios. A integrada mora dentro do processador e divide a RAM do sistema.']
    ],
    [
      ['VRAM', 'Memória da placa, onde ficam texturas, modelos e os quadros em montagem. Se faltar, aparecem engasgos e texturas borradas. Mais VRAM não deixa uma GPU fraca mais forte: ela só evita o gargalo de espaço.'],
      ['FPS', 'Quadros por segundo. Um monitor de 144 Hz mostra até 144 imagens por segundo. Além da média, observe o "1% low", que revela os engasgos.'],
      ['Alimentação e tamanho', 'Muitas placas puxam energia extra por conectores PCIe de 6/8 pinos ou 12V-2x6. Confira a fonte recomendada e o espaço no gabinete.'],
      ['Driver', 'É o programa que faz o sistema conversar com a placa. Driver desatualizado ou corrompido causa travamentos e tela preta.']
    ],
    [
      ['Como nasce um quadro', 'A CPU envia os comandos. A GPU posiciona os vértices dos objetos, transforma triângulos em pixels (<b>rasterização</b>), calcula cor, textura e luz de cada um e aplica efeitos finais.'],
      ['Banda de memória', 'Depende do barramento e da velocidade: <b>(bits ÷ 8) × Gbps</b>. Ex.: 256 bits a 28 Gbps dão cerca de 896 GB/s. Cache grande na GPU reduz a necessidade de ir à VRAM.'],
      ['Gargalo', 'Em resolução baixa, a CPU costuma limitar o FPS. Em 1440p ou 4K, o peso vai para a GPU. Para testar: se baixar a resolução quase não aumenta o FPS, o limite é a CPU.'],
      ['Ray tracing', 'Simula o caminho da luz para criar reflexos, sombras e iluminação mais realistas. É pesado e usa unidades dedicadas do chip.']
    ],
    [
      ['Paralelismo por dentro', 'Os shaders são agrupados em blocos que executam a mesma instrução sobre muitos dados (SIMT). Comparar "número de núcleos" entre marcas ou gerações diferentes não funciona: cada arquitetura conta e trabalha de um jeito.'],
      ['Upscaling e geração de quadros', 'DLSS, FSR e XeSS renderizam em resolução menor e reconstroem a imagem. A geração de quadros cria imagens intermediárias: aumenta a fluidez visual, mas não melhora a resposta aos comandos como um FPS real.'],
      ['IA e computação', 'Treinar e rodar modelos de IA é basicamente multiplicar matrizes, algo perfeito para o paralelismo da GPU. Unidades como Tensor Cores aceleram isso, e a VRAM limita o tamanho do modelo.'],
      ['Picos e temperatura', 'Placas modernas têm picos curtos de consumo acima do valor nominal. O hotspot (ponto mais quente do chip) e a temperatura da memória são tão importantes quanto a média.']
    ]],

  ram: ['Memória RAM', 'ram',
    [
      ['O que é', 'É a memória de trabalho: guarda o que está aberto <b>agora</b>. É muito mais rápida que o SSD, mas perde tudo quando o PC desliga (memória volátil).'],
      ['A mesa de estudos', 'O SSD é a estante e a RAM é a mesa. Mesa pequena obriga a guardar e pegar livros toda hora: o PC fica lento.'],
      ['RAM não é armazenamento', '"16 GB de RAM" e "1 TB de SSD" são coisas diferentes: a primeira é o espaço de trabalho, o segundo é onde os arquivos moram.']
    ],
    [
      ['Quanto ter', '8 GB atende o básico, 16 GB é confortável para estudo e jogos, 32 GB ou mais ajuda em edição, máquinas virtuais e projetos grandes.'],
      ['Gerações', 'DDR4 e DDR5 não são compatíveis: o chanfro muda de lugar e a tensão também. A placa-mãe define qual usar.'],
      ['Dual channel', 'Dois módulos iguais nos slots certos (geralmente A2 e B2) dobram o caminho entre a CPU e a memória. Faz muita diferença em vídeo integrado.'],
      ['Falta de memória', 'Quando a RAM enche, o sistema usa parte do SSD ou HD como memória virtual, que é muito mais lenta.']
    ],
    [
      ['MT/s e banda', 'MT/s são milhões de transferências por segundo. Cada canal tem 64 bits (8 bytes), então DDR4-3200 entrega até <b>25,6 GB/s por canal</b>.'],
      ['Latência CL', 'CL é o número de ciclos de espera. Em tempo real: <b>CL × 2000 ÷ MT/s</b>. DDR4-3200 CL16 e DDR5-6000 CL30 dão os mesmos 10 ns.'],
      ['XMP e EXPO', 'Sem ativar o perfil na BIOS, a memória roda no padrão JEDEC, mais lento que o anunciado. XMP e EXPO são perfis de overclock prontos: quase sempre funcionam, mas não são garantidos em toda combinação.']
    ],
    [
      ['Como um bit é guardado', 'Na DRAM, cada bit é um capacitor minúsculo com um transistor. O capacitor vaza, então a memória precisa ser <b>recarregada (refresh)</b> milhares de vezes por segundo: por isso "dinâmica".'],
      ['Linhas, colunas e timings', 'Os dados ficam em bancos organizados como tabelas. tRCD é o tempo para abrir uma linha, CL para ler a coluna e tRP para fechá-la antes de abrir outra.'],
      ['Novidades da DDR5', 'Cada módulo tem dois subcanais de 32 bits, regulador de energia próprio (PMIC) e correção interna no chip (on-die ECC), que não substitui a ECC de servidor, que protege também o caminho até a CPU.'],
      ['Ranks e controlador', 'Mais ranks ou quatro módulos aumentam a carga sobre o controlador de memória da CPU e podem forçar velocidades menores. No primeiro boot, a placa testa e ajusta os sinais (memory training).']
    ]],

  ssd: ['SSD', 'nvme',
    [
      ['O que é', 'É onde o sistema, os programas e os arquivos ficam guardados, mesmo com o PC desligado. Não tem partes móveis.'],
      ['Por que é tão rápido', 'Num HD, uma peça precisa se mover até o dado. No SSD, o acesso é eletrônico, quase imediato.'],
      ['Formato e protocolo', '2,5" e M.2 são <b>formatos</b>. SATA e NVMe são <b>jeitos de conversar</b> com o PC.']
    ],
    [
      ['SATA × NVMe', 'SSD SATA chega a uns 550 MB/s. NVMe usa as linhas PCIe e chega a vários GB/s.'],
      ['Gerações PCIe', 'Em 4 linhas, os tetos são perto de 4 GB/s (Gen3), 8 GB/s (Gen4) e 16 GB/s (Gen5). Um SSD novo funciona em placa mais antiga, na velocidade da menor geração.'],
      ['Cuidados', 'Deixe espaço livre, mantenha backup e confira se o slot M.2 da placa aceita SATA, NVMe ou os dois.']
    ],
    [
      ['Memória NAND', 'Os dados ficam presos como carga elétrica em células. SLC guarda 1 bit por célula, MLC 2, TLC 3 e QLC 4: mais bits significam mais capacidade por menos dinheiro, porém menos velocidade e durabilidade.'],
      ['Sequencial × aleatório', 'O número da caixa é a leitura sequencial (um arquivo grande). No uso diário pesa o acesso <b>aleatório</b> a muitos arquivos pequenos (IOPS). Por isso um Gen5 quase não parece mais rápido que um Gen4 para abrir o sistema.'],
      ['TBW', 'Total de terabytes que o fabricante garante gravar. Para uso comum, costuma sobrar por muitos anos.']
    ],
    [
      ['Controlador', 'É o processador do SSD: distribui os dados em vários chips ao mesmo tempo, corrige erros e administra o desgaste.'],
      ['Apagar é diferente de gravar', 'A NAND grava em páginas, mas só apaga em blocos inteiros. O SSD precisa juntar dados válidos para liberar blocos (garbage collection), e o comando <b>TRIM</b> avisa o que já foi excluído.'],
      ['Cache SLC e DRAM', 'Parte da TLC ou QLC trabalha como SLC para gravar rápido; quando ela enche, a velocidade cai. Modelos com DRAM própria guardam o mapa de dados nela; os sem DRAM podem usar um pouco da RAM do PC (HMB).'],
      ['Wear leveling e temperatura', 'O controlador espalha as gravações para não cansar sempre as mesmas células. Muito quente, o SSD reduz a velocidade, daí os dissipadores M.2.']
    ]],

  hdd: ['HD (disco rígido)', 'hdd',
    [
      ['O que é', 'Armazenamento magnético com discos girando e um braço que lê e grava, parecido com um toca-discos muito preciso.'],
      ['Para que ainda serve', 'Guardar muita coisa por pouco dinheiro: backup, fotos, vídeos e arquivos grandes.'],
      ['Fragilidade', 'Como há peças em movimento, uma queda ou pancada com o disco ligado pode causar perda de dados.']
    ],
    [
      ['RPM', 'Rotações por minuto dos pratos. 7200 RPM acessa os dados antes que 5400 RPM.'],
      ['3,5" e 2,5"', 'O de 3,5" é o de desktop e precisa de 12 V. O de 2,5" é o de notebook, menor e alimentado por 5 V.'],
      ['Sinais de problema', 'Cliques repetidos, lentidão extrema e arquivos corrompidos. Faça backup imediatamente.']
    ],
    [
      ['Tempo de acesso', 'Soma o movimento do braço (seek) e a espera o setor passar embaixo da cabeça. A 7200 RPM, só essa espera dá em média 4,2 ms.'],
      ['Fragmentação', 'Um arquivo espalhado em vários pontos obriga o braço a viajar. Desfragmentar ajuda no HD. No SSD não se usa.'],
      ['SMART', 'Indicadores que o próprio disco registra, como setores realocados e pendentes. Programas de diagnóstico leem esses valores.']
    ],
    [
      ['Gravação magnética', 'Cada bit é uma região magnetizada. A gravação perpendicular "põe os ímãs em pé" para caber mais dados no mesmo espaço.'],
      ['CMR × SMR', 'No CMR as trilhas não se sobrepõem. No SMR elas se sobrepõem como telhas: cabe mais, mas reescrever é bem mais lento. Para RAID e uso intenso, prefira CMR.'],
      ['Hélio e zonas', 'Discos de alta capacidade usam hélio para reduzir o atrito e caber mais pratos. As trilhas externas passam mais dados por volta, então o começo do disco é mais rápido.']
    ]],

  fonte: ['Fonte de alimentação', 'psu',
    [
      ['O que é', 'Transforma a energia alternada da tomada em corrente contínua de baixa tensão, que as peças entendem.'],
      ['Por que importa', 'Fonte ruim causa desligamentos e reinícios e, no pior caso, queima peças. É o último lugar para economizar.'],
      ['Segurança', 'Nunca abra uma fonte: há tensão perigosa nos capacitores mesmo fora da tomada.']
    ],
    [
      ['Watts', 'A potência é o quanto ela consegue entregar, não o que gasta sempre. O PC puxa só o que precisa.'],
      ['Linhas de tensão', '<b>12 V</b> alimenta CPU e GPU (a maior parte do consumo); <b>5 V</b> e <b>3,3 V</b> alimentam discos, USB e circuitos da placa.'],
      ['Conectores', '24 pinos para a placa-mãe, 4+4 para a CPU, 6+2 ou 12V-2x6 para a GPU e SATA para os discos.'],
      ['Bivolt', 'Algumas são automáticas, outras têm chave 110/220 V. Na posição errada, a fonte pode queimar.']
    ],
    [
      ['80 Plus', 'Mede <b>eficiência</b>: quanto da energia da tomada vira energia útil; o resto vira calor. White, Bronze, Silver, Gold, Platinum e Titanium são níveis crescentes. O selo sozinho não garante qualidade geral.'],
      ['Dimensionamento', 'Some o consumo de CPU e GPU, acrescente o restante e deixe folga de cerca de 30% para picos e envelhecimento.'],
      ['Proteções', 'OVP (sobretensão), UVP (subtensão), OCP (sobrecorrente), OPP (excesso de potência), SCP (curto) e OTP (temperatura).']
    ],
    [
      ['Etapas internas', 'Filtro contra ruído, retificação (CA para CC), <b>PFC ativo</b>, chaveamento em alta frequência, transformador, retificação de saída e filtragem. Muitos modelos geram 5 V e 3,3 V a partir do 12 V (DC-DC).'],
      ['Ripple', 'É a ondulação que sobra na saída. A especificação ATX limita a cerca de 120 mV no 12 V e 50 mV em 5 V e 3,3 V; quanto menor, melhor.'],
      ['ATX 3.x e transientes', 'A especificação exige suportar picos curtos bem acima da potência nominal, pensando nas GPUs atuais. O conector 12V-2x6 leva até 600 W e precisa estar totalmente encaixado, sem dobra forçada junto ao plugue.']
    ]],

  cooler: ['Refrigeração', 'cooler',
    [
      ['Por que esfriar', 'Quase toda a energia que o chip consome vira calor numa área do tamanho de uma unha. Sem cooler, ele se protege reduzindo a velocidade ou desligando.'],
      ['O caminho do calor', 'Chip, tampa, pasta térmica, base do cooler, aletas e, por fim, o ar.']
    ],
    [
      ['Air cooler', 'Um bloco de metal com aletas e ventoinha. Simples, durável e com pouca manutenção.'],
      ['Water cooler AIO', 'Bomba, mangueiras e radiador já selados de fábrica. O líquido só transporta o calor até o radiador.'],
      ['Compatibilidade', 'Confira socket, altura do cooler, espaço para o radiador e folga sobre os módulos de RAM.']
    ],
    [
      ['Heatpipes', 'Tubos de cobre selados com um pouco de líquido. Ele evapora na parte quente, condensa na fria e volta por capilaridade, sem bomba.'],
      ['Curva de ventoinha', 'Na BIOS você define a rotação conforme a temperatura. Curva suave reduz o sobe e desce de barulho.'],
      ['Temperatura normal', 'Sob carga pesada, muitos processadores atuais chegam a 80-95 °C por projeto. Preocupe-se com queda de clock, desligamentos ou temperatura alta em repouso.']
    ],
    [
      ['Resistência térmica', 'Mede quantos graus sobem a cada watt (°C/W). Quanto menor, melhor. A temperatura final é o ar ambiente mais a soma das resistências do caminho vezes a potência.'],
      ['Posição do radiador', 'Evite que a bomba seja o ponto mais alto do circuito, porque o ar se acumula ali. Radiador no topo costuma ser a opção mais segura.'],
      ['Pressão × fluxo', 'Ventoinhas de alta pressão estática empurram ar por radiadores densos; as de alto fluxo servem melhor para a ventilação livre do gabinete.']
    ]],

  pasta: ['Pasta térmica', 'pasta',
    [
      ['O que é', 'Uma massa que preenche os espaços microscópicos entre o processador e o cooler.'],
      ['Por que existe', 'Mesmo superfícies que parecem lisas têm falhas cheias de ar, e ar conduz calor muito mal.']
    ],
    [
      ['Aplicação', 'Uma gota do tamanho de um grão de arroz ou ervilha no centro costuma bastar. A pressão do cooler espalha.'],
      ['Troca', 'Sempre que retirar o cooler: limpe com álcool isopropílico e aplique pasta nova.']
    ],
    [
      ['Tipos', 'As comuns usam partículas cerâmicas ou metálicas em base de silicone. Também há pads e materiais de mudança de fase.'],
      ['Excesso e falta', 'Pouca pasta deixa áreas secas; muita escorre e suja. Camada fina e completa é o ideal.']
    ],
    [
      ['Condutividade', 'Medida em W/m·K, mas os números de fabricantes nem sempre são comparáveis. Espessura da camada e pressão de montagem pesam tanto quanto.'],
      ['Metal líquido', 'Conduz muito melhor, mas também conduz <b>eletricidade</b> e corrói alumínio. Um vazamento pode destruir a placa.'],
      ['Pump-out', 'Ciclos de aquecer e esfriar podem expulsar a pasta do centro com o tempo, fazendo a temperatura subir aos poucos.']
    ]],

  gabinete: ['Gabinete e fluxo de ar', 'case',
    [
      ['O que é', 'A caixa que segura e protege as peças e organiza a passagem de ar.'],
      ['Botões do painel', 'O botão de ligar só fecha um contato ligado à placa-mãe pelos fios do painel frontal.']
    ],
    [
      ['Tamanhos', 'Full Tower, Mid Tower e compactos. Confira quais formatos de placa-mãe cada um aceita.'],
      ['Medidas', 'Antes de comprar: comprimento da GPU, altura do cooler, tamanho de radiador e de fonte.'],
      ['Poeira', 'Filtros removíveis facilitam a limpeza. Poeira acumulada aumenta temperatura e ruído.']
    ],
    [
      ['Fluxo de ar', 'O arranjo clássico é entrada pela frente e por baixo e saída por trás e por cima, aproveitando que o ar quente tende a subir.'],
      ['Pressão positiva', 'Um pouco mais de entrada que de saída faz o ar escapar pelas frestas, em vez de puxar poeira por elas.']
    ],
    [
      ['Espaçadores', 'A placa-mãe é presa sobre espaçadores (standoffs). Um espaçador sobrando no lugar errado encosta na trilha e causa curto.'],
      ['Frente e acústica', 'Frente em malha costuma resfriar melhor que painel fechado. Painéis densos abafam som, mas podem restringir o ar.'],
      ['Aterramento', 'A carcaça metálica se liga ao terra pela fonte. Descarregue a estática tocando nela antes de mexer nas peças, com o PC desligado.']
    ]],

  cmos: ['BIOS e bateria CMOS', 'cmos',
    [
      ['O que é', 'Uma pilha tipo moeda que mantém o relógio do PC funcionando quando ele está sem energia.'],
      ['BIOS', 'É o primeiro programa que roda ao ligar: confere o hardware e chama o sistema operacional.']
    ],
    [
      ['Pilha fraca', 'Hora e data erradas, aviso de configuração perdida ou BIOS voltando ao padrão.'],
      ['Como trocar', 'Desligue, tire da tomada, descarregue a estática e substitua pela CR2032, observando o lado positivo.']
    ],
    [
      ['Clear CMOS', 'Um jumper ou botão que zera as configurações. Útil quando um ajuste impede o PC de ligar.'],
      ['UEFI', 'O sucessor da BIOS antiga, com interface gráfica, suporte a discos GPT e inicialização segura (Secure Boot). Muita gente ainda chama de "BIOS".']
    ],
    [
      ['Onde fica o quê', 'O firmware fica num chip de memória flash na placa. Em placas modernas, boa parte das configurações também é gravada ali; a pilha sustenta o relógio (RTC) e a memória CMOS.'],
      ['POST', 'O autoteste de inicialização. Se falhar, a placa avisa por bipes, LEDs ou códigos.'],
      ['Atualizar firmware', 'Pode trazer suporte a CPUs novas e correções. Use o arquivo exato do seu modelo e revisão e não desligue durante o processo.']
    ]],

  mobo: ['Placa-mãe', 'mobo',
    [
      ['O que é', 'A placa que <b>liga tudo</b>: processador, memória, discos, placa de vídeo e periféricos conversam através dela.'],
      ['A cidade', 'Pense nos componentes como prédios e nas trilhas da placa como as ruas entre eles.']
    ],
    [
      ['Peças principais', 'Socket da CPU, slots de RAM, slots PCIe, conectores M.2 e SATA, conectores de energia e portas traseiras.'],
      ['Formatos', 'ATX (maior), Micro ATX e Mini ITX (menor). Menor significa menos slots, não necessariamente menos desempenho.'],
      ['Compatibilidade', 'Confira socket, geração de RAM e tamanho no gabinete.']
    ],
    [
      ['Chipset', 'Controla boa parte das conexões (USB, SATA, linhas extras) e define recursos como overclock. Ex.: A620, B650 e X870E na AMD; H610, B760 e Z790 na Intel.'],
      ['Linhas PCIe', 'São as "faixas" de comunicação. Parte sai direto da CPU (GPU e SSD principal) e parte do chipset. Em algumas placas, usar certos slots M.2 reduz outras conexões: o manual informa.'],
      ['BIOS', 'Uma CPU lançada depois da placa pode exigir atualização de firmware antes de funcionar.']
    ],
    [
      ['VRM', 'Converte os 12 V da fonte para a tensão baixa (perto de 1 V) da CPU, em várias fases que se revezam. VRM fraco esquenta e derruba o clock em processadores fortes.'],
      ['Camadas do circuito', 'Há várias camadas de cobre internas. Sinais rápidos como PCIe e DDR exigem trilhas com comprimento e impedância controlados.'],
      ['Enlace com o chipset', 'Tudo que passa pelo chipset divide um mesmo caminho até a CPU (DMI na Intel, um link PCIe na AMD), que pode virar gargalo com vários dispositivos rápidos juntos.']
    ]],

  rede: ['Rede', 'card',
    [
      ['O que é', 'A placa de rede permite ao PC conversar com outros aparelhos e com a internet, por cabo (Ethernet) ou sem fio (Wi-Fi).'],
      ['Modem e roteador', 'O modem traz a internet da operadora; o roteador distribui para os aparelhos da casa.']
    ],
    [
      ['Cabo × Wi-Fi', 'Cabo é mais estável e tem menos atraso. Wi-Fi é prático, mas sofre com distância, paredes e interferência.'],
      ['Mb e MB', 'Planos usam megabits (Mb/s). Divida por 8 para ter megabytes: 500 Mb/s dão no máximo cerca de 62 MB/s.'],
      ['Latência', 'O ping é o tempo de ida e volta. Em jogos e chamadas, importa tanto quanto a velocidade.']
    ],
    [
      ['IP e MAC', 'O MAC identifica a placa na rede local; o IP é o endereço usado para encaminhar os dados. O DHCP do roteador distribui IPs automaticamente.'],
      ['Faixas do Wi-Fi', '2,4 GHz alcança mais longe; 5 GHz e 6 GHz são mais rápidas e atravessam menos obstáculos. A faixa de 6 GHz exige Wi-Fi 6E ou 7.'],
      ['Cabos', 'Cat5e atende 1 Gb/s (e em geral 2,5 Gb/s); Cat6 e superiores dão mais margem.']
    ],
    [
      ['Pacotes e camadas', 'Os dados são divididos em pacotes. TCP confirma a entrega e reenvia o que se perde; UDP prioriza velocidade e é usado em jogos e voz.'],
      ['DNS e NAT', 'O DNS traduz nomes em endereços IP. O NAT permite que vários aparelhos dividam um IP público.'],
      ['Recursos do Wi-Fi atual', 'OFDMA divide o canal entre vários aparelhos, MU-MIMO usa várias antenas ao mesmo tempo e o Wi-Fi 7 pode combinar faixas (MLO). Para aproveitar, os dois lados precisam suportar.']
    ]],

  som: ['Áudio', 'card',
    [
      ['O que é', 'O áudio do PC é número. A placa de som transforma números em sinal elétrico para o fone e faz o contrário com o microfone.'],
      ['Onboard', 'Quase toda placa-mãe já traz um chip de áudio, suficiente para a maioria das pessoas.']
    ],
    [
      ['Conectores', 'Nos plugues de 3,5 mm, verde costuma ser saída e rosa, microfone. Há também USB e saída óptica.'],
      ['Quando comprar uma', 'Porta queimada, ruído no onboard, gravação ou fones mais exigentes.']
    ],
    [
      ['DAC e ADC', 'O DAC converte digital em analógico (o que você ouve); o ADC faz o caminho do microfone.'],
      ['Amostragem e bits', '48 kHz são 48 mil amostras por segundo; a profundidade (16 ou 24 bits) define a precisão de cada uma.']
    ],
    [
      ['Teorema de Nyquist', 'Para representar uma frequência é preciso amostrar a mais do que o dobro dela. Como ouvimos até cerca de 20 kHz, 44,1 ou 48 kHz já cobrem a audição.'],
      ['Ruído e impedância', 'A relação sinal-ruído (dB) indica quão limpo é o áudio. Fones de alta impedância pedem mais tensão do amplificador. Dentro do gabinete há interferência, e por isso DACs externos existem.']
    ]],

  monitor: ['Monitor', 'monitor',
    [
      ['O que é', 'A tela que mostra a imagem. Ela é formada por milhões de pontinhos, os pixels, cada um misturando vermelho, verde e azul.'],
      ['Ligação', 'Use o cabo na placa de vídeo dedicada, se houver, e não na saída da placa-mãe.']
    ],
    [
      ['Resolução', 'Quantidade de pixels: 1920×1080 (Full HD), 2560×1440 (QHD), 3840×2160 (4K).'],
      ['Taxa de atualização', 'Em Hz, quantas vezes a imagem se renova por segundo. 144 Hz é bem mais fluido que 60 Hz. Ative nas configurações do sistema.'],
      ['Conexões', 'HDMI e DisplayPort são as principais hoje.']
    ],
    [
      ['Painéis', '<b>IPS</b>: boas cores e ângulos. <b>VA</b>: contraste alto. <b>TN</b>: barato e rápido, cores fracas. <b>OLED</b>: pretos perfeitos, com risco de marcação (burn-in).'],
      ['Sincronia', 'FreeSync e G-Sync ajustam o monitor ao ritmo da GPU, evitando a imagem "rasgada" (tearing).']
    ],
    [
      ['Tempo de resposta', 'É o tempo do pixel mudar de cor. O número "1 ms" do anúncio costuma ser o melhor caso, com overdrive forte.'],
      ['Cores e HDR', 'Cobertura sRGB ou DCI-P3 indica a variedade de cores; Delta E indica a fidelidade. HDR de verdade precisa de brilho alto e bom controle de contraste.'],
      ['Densidade', 'Pixels por polegada definem a nitidez: 24" Full HD tem cerca de 92 PPI; 27" 4K, cerca de 163 PPI.']
    ]],

  teclado: ['Teclado', 'teclado',
    [
      ['O que é', 'O principal meio de digitar comandos e texto.'],
      ['Ligação', 'USB com fio, receptor sem fio ou Bluetooth.']
    ],
    [
      ['Membrana × mecânico', 'No de membrana, uma camada de borracha fecha o contato. No mecânico, cada tecla tem seu próprio interruptor (switch), mais durável e trocável em alguns modelos.'],
      ['Layout', 'ABNT2 tem a tecla Ç e Enter grande; ANSI é o padrão americano.']
    ],
    [
      ['Tipos de switch', 'Linear (desliza direto), tátil (tem um "degrau") e clicky (degrau com estalo).'],
      ['Ghosting e rollover', 'Teclados simples confundem várias teclas juntas. N-key rollover reconhece todas de uma vez.']
    ],
    [
      ['Matriz', 'As teclas formam linhas e colunas que um microcontrolador varre muitas vezes por segundo. Diodos por tecla evitam leituras fantasmas.'],
      ['Debounce e polling', 'O contato metálico "quica" por alguns milissegundos e o firmware filtra isso. 1000 Hz de polling é um relato a cada 1 ms.'],
      ['Switch magnético', 'Sensores de efeito Hall medem a posição da tecla, permitindo ajustar o ponto de acionamento.']
    ]],

  mouse: ['Mouse', 'mouse',
    [
      ['O que é', 'Transforma o movimento da mão no movimento do cursor.'],
      ['Por dentro', 'Um sensor óptico, interruptores sob os botões e uma roda de rolagem.']
    ],
    [
      ['DPI', 'Quanto o cursor anda para cada polegada movida. Mais DPI não significa mais precisão.'],
      ['Pegada', 'Tamanho e formato importam para o conforto: palma, garra ou ponta dos dedos.']
    ],
    [
      ['Como o sensor enxerga', 'Ele fotografa a superfície milhares de vezes por segundo e compara as imagens para calcular o deslocamento.'],
      ['Polling rate', 'Frequência com que o mouse informa o PC: 125 Hz são 8 ms; 1000 Hz são 1 ms.']
    ],
    [
      ['IPS, aceleração e LOD', 'IPS é a velocidade máxima de rastreio; aceleração máxima suportada é medida em g; lift-off distance é a altura em que o sensor para de ler.'],
      ['Sem fio', 'Receptores de 2,4 GHz dedicados costumam ter menos atraso que Bluetooth. Taxas muito altas de polling gastam mais bateria e CPU.']
    ]],

  energia: ['Proteção elétrica', 'ups',
    [
      ['O problema', 'A rede elétrica oscila: picos, quedas e apagões podem desligar ou danificar o PC.'],
      ['Três aparelhos diferentes', 'Filtro de linha, estabilizador e nobreak <b>não são a mesma coisa</b>.']
    ],
    [
      ['Filtro de linha', 'Com proteção real (DPS), ajuda contra surtos. Muitos modelos baratos são só extensões.'],
      ['Nobreak', 'Tem bateria e mantém o PC ligado por alguns minutos, o suficiente para salvar e desligar.'],
      ['Aterramento', 'O pino do meio da tomada precisa estar ligado a um terra de verdade para a proteção funcionar bem.']
    ],
    [
      ['VA e W', 'VA é a potência aparente; W é a real. Um nobreak de 1400 VA pode entregar bem menos que 1400 W. Compare o valor em watts com o consumo do PC.'],
      ['Estabilizador', 'Corrige a tensão em degraus. Fontes modernas com faixa ampla e PFC ativo geralmente não precisam dele.']
    ],
    [
      ['Topologias', 'Offline só passa para a bateria na falha; line-interactive também regula a tensão; online (dupla conversão) alimenta sempre pelo inversor, sem tempo de transferência.'],
      ['Forma de onda', 'Alguns nobreaks geram onda "senoidal por aproximação". Certas fontes com PFC ativo podem desligar ou fazer ruído com ela; a senoidal pura evita isso.'],
      ['Surtos e raios', 'Um DPS desvia o excesso para o terra e tem vida útil. Numa tempestade forte, o mais seguro é desconectar.']
    ]],

  cabos: ['Portas e cabos', 'cabo',
    [
      ['O que são', 'Os caminhos que levam dados, imagem e energia entre os aparelhos.'],
      ['Regra de ouro', 'Se não entra, não force: confira o lado e o tipo.']
    ],
    [
      ['Vídeo', 'HDMI (comum em TVs), DisplayPort (comum em monitores) e VGA (antigo e analógico).'],
      ['USB', 'USB-A é o retangular; USB-C é o pequeno e reversível.'],
      ['Internos', 'SATA de dados e de energia, e os cabos da fonte.']
    ],
    [
      ['O formato não diz a velocidade', 'Uma porta USB-C pode ser de 480 Mb/s ou de 40 Gb/s ou mais, e pode ou não levar vídeo. Confira a especificação da porta e do cabo.'],
      ['Gerações USB', '2.0: 480 Mb/s. 3.2 Gen 1: 5 Gb/s. 3.2 Gen 2: 10 Gb/s. USB4: 20 a 80 Gb/s.']
    ],
    [
      ['Banda de vídeo', 'HDMI 2.1 chega a 48 Gb/s; DisplayPort 1.4 a 32,4 Gb/s e o 2.1 a até 80 Gb/s. Resolução, Hz e profundidade de cor definem quanto é preciso; a compressão DSC ajuda.'],
      ['Par diferencial', 'Sinais rápidos usam dois fios com sinais opostos para cancelar ruído. Por isso cabo longo ou ruim causa falhas e piscadas.'],
      ['Power Delivery', 'No USB-C, os aparelhos negociam tensão e corrente antes de aumentar a potência, podendo chegar a 240 W.']
    ]]
};
