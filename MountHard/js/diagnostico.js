/* Simulador de diagnóstico: investigar pistas, escolher a causa, aprender a solução. */
(() => {
  const TELAS = {
    off: ['mon-off', '🔌', 'Nada acontece'], black: ['mon-off', '🌑', 'SEM SINAL'], beep: ['mon-off', '🔊', 'BIP… BIP… BIP…'],
    bsod: ['mon-bsod', ':(', 'O computador encontrou um problema'], heat: ['mon-heat', '🔥', '98 °C'], disk: ['mon-off', '💽', 'No bootable device'],
    glitch: ['mon-glitch', '👾', 'A̷R̸T̵E̶F̷A̸T̵O̶S̷'], slow: ['mon-slow', '⏳', 'Carregando…'], flicker: ['mon-flicker', '📺', 'a imagem some e volta'],
    clock: ['mon-off', '🕰️', 'CMOS checksum error — 01/01/2019'], usb: ['mon-off', '🖱️', 'Dispositivo não reconhecido'], sound: ['mon-off', '🔇', 'Sem áudio'],
    net: ['mon-off', '📡', 'Sem internet'], ram: ['mon-off', '🧠', 'Memória instalada: 16 GB (8 GB utilizável)'], noise: ['mon-off', '🌀', 'VRRRRRR…'], smoke: ['mon-off', '💨', 'cheiro de queimado'], battery: ['mon-off', '🪫', 'Conectado, não carregando']
  };

  /* cat · título · relato · tela · gravidade 1-3 · pistas [ação, resultado] · [causa certa, 3 erradas] · explicação · solução · prevenção */
  const casos = [
    ['Energia', 'Computador não liga', '"Aperto o botão e nada: nem luz, nem ventoinha."', 'off', 3,
      [['Testar a tomada com outro aparelho', 'A tomada funciona.'], ['Conferir a chave I/O da fonte e o cabo', 'Chave em I, cabo firme.'], ['Encostar os pinos PWR_SW na placa', 'Continua sem reagir.'], ['Testar com outra fonte', 'O PC ligou na hora!']],
      ['Fonte de alimentação queimada', 'Botão do gabinete quebrado', 'HD com defeito', 'Sistema corrompido'],
      'Sem qualquer sinal de vida e funcionando com outra fonte: a fonte original falhou. O teste dos pinos já tinha descartado o botão.',
      ['Trocar a fonte por uma certificada com potência adequada', 'Usar os cabos da fonte nova', 'Nunca abrir a fonte antiga'], 'Use filtro de linha ou nobreak e fuja de fontes genéricas.'],
    ['Energia', 'Liga e desliga em 2 segundos', '"As ventoinhas dão um tranco e tudo apaga. Às vezes repete sozinho."', 'off', 3,
      [['Perguntar o que mudou', 'Montagem recém-feita.'], ['Conferir o cabo de 8 pinos da CPU', 'Está encaixado.'], ['Retirar a placa e testar fora do gabinete', 'Ligou e ficou ligado!'], ['Inspecionar os espaçadores', 'Há um espaçador sobrando atrás da placa.']],
      ['Curto na placa por espaçador mal posicionado', 'Falta de pasta térmica', 'Memória DDR errada', 'Monitor com defeito'],
      'Um espaçador metálico fora de um furo encosta nas trilhas e a proteção da fonte desliga tudo.',
      ['Remover o espaçador extra', 'Conferir se cada espaçador coincide com um furo', 'Revisar o I/O shield (abas não podem entrar nas portas)'], 'Instale espaçadores só onde a placa tem furos.'],
    ['Energia', 'Desliga sozinho durante jogos', '"Na área de trabalho vai bem. No jogo, apaga de repente."', 'off', 2,
      [['Ver as temperaturas em uso', 'CPU 68 °C e GPU 72 °C: normais.'], ['Olhar o modelo da fonte', '"500 W" genérica, sem certificação.'], ['Conferir o consumo da GPU', 'Placa de 250 W.'], ['Rodar teste de memória', 'Nenhum erro.']],
      ['Fonte fraca não aguenta os picos de consumo', 'Superaquecimento', 'Vírus', 'RAM com defeito'],
      'Desligamento seco sob carga com temperaturas normais aponta para a fonte entrando em proteção.',
      ['Trocar por fonte de boa marca com 650 W ou mais', 'Usar cabos PCIe separados quando a GPU pedir dois'], 'Calcule o consumo no Power Supply Lab antes de fazer upgrade.'],
    ['Vídeo', 'Liga, mas sem imagem', '"Ventoinhas giram, luzes acendem, o monitor fica preto."', 'black', 2,
      [['Ver onde o cabo do monitor está ligado', 'No HDMI da placa-mãe.'], ['Verificar se há placa de vídeo', 'Há uma GPU dedicada instalada.'], ['Conferir a entrada selecionada no monitor', 'HDMI selecionado.'], ['Olhar os LEDs de diagnóstico da placa', 'Todos apagados após o boot.']],
      ['Monitor ligado na saída errada', 'Processador queimado', 'Fonte queimada', 'SSD sem sistema'],
      'Com GPU dedicada, a imagem sai dela. As portas da placa-mãe costumam ficar desativadas.',
      ['Mudar o cabo para a saída da placa de vídeo', 'Se persistir, reassentar a GPU e os cabos de energia dela'], 'Tampe as saídas da placa-mãe para lembrar.'],
    ['Vídeo', 'Três bipes e tela preta', '"Ele apita várias vezes e não mostra nada."', 'beep', 2,
      [['Consultar o manual sobre os bipes', 'Neste modelo: falha de memória.'], ['Conferir o encaixe dos pentes', 'Um deles está sem travar.'], ['Testar outro monitor', 'Também sem sinal.'], ['Testar outro cabo de vídeo', 'Nada muda.']],
      ['Memória mal encaixada', 'Monitor queimado', 'Bateria CMOS fraca', 'Driver de vídeo'],
      'Os códigos de bipe mudam por fabricante, por isso o manual é essencial. Aqui indicavam memória.',
      ['Desligar e tirar da tomada', 'Retirar e encaixar o pente até as travas clicarem', 'Testar um pente por vez'], 'Pressione o pente por igual até o clique.'],
    ['Vídeo', 'Artefatos na tela', '"Aparecem quadrados coloridos e riscos, principalmente em jogos."', 'glitch', 3,
      [['Testar outro cabo e monitor', 'Os artefatos continuam.'], ['Reinstalar o driver de vídeo do zero', 'Continuam.'], ['Remover overclock da GPU', 'Não havia overclock.'], ['Testar outra placa de vídeo', 'Imagem perfeita.']],
      ['Placa de vídeo (VRAM) com defeito', 'Monitor com pixel morto', 'RAM do sistema lenta', 'HD fragmentado'],
      'Descartados cabo, monitor e driver, e a outra GPU funcionando, sobra o defeito na própria placa.',
      ['Acionar a garantia', 'Fora dela, avaliar troca ou reparo especializado'], 'Mantenha a GPU limpa e com boa ventilação.'],
    ['Vídeo', 'Tela piscando', '"A imagem apaga por um segundo e volta, várias vezes."', 'flicker', 1,
      [['Trocar o cabo DisplayPort', 'Parou de piscar.'], ['Conferir a taxa de atualização', '165 Hz, suportada pelo monitor.'], ['Atualizar driver', 'Já estava atualizado.'], ['Ver temperatura da GPU', 'Normal.']],
      ['Cabo de vídeo de má qualidade', 'Placa de vídeo queimada', 'Falta de RAM', 'Fonte queimada'],
      'Cabos ruins ou longos falham em altas taxas e resoluções.',
      ['Usar cabo certificado para a resolução e taxa', 'Conferir se os conectores travam'], 'Prefira o cabo que veio com o monitor ou um certificado.'],
    ['Memória', 'Memória não reconhecida', '"Comprei mais um pente, mas o PC continua mostrando a mesma quantidade."', 'ram', 2,
      [['Conferir a geração dos dois pentes', 'Ambos DDR4.'], ['Ver em qual slot está o novo', 'Encaixado, mas uma trava está aberta.'], ['Ler o limite da placa no manual', 'Aceita até 64 GB.'], ['Testar o pente novo sozinho', 'Funciona após encaixar até o clique.']],
      ['Pente mal encaixado', 'Pente incompatível', 'Limite da placa-mãe', 'Falta de driver'],
      'O pente funciona sozinho e a trava estava aberta: era encaixe.',
      ['Reassentar com o PC fora da tomada', 'Usar os slots indicados no manual (geralmente A2 e B2)'], 'Confira a quantidade reconhecida na BIOS após instalar.'],
    ['Memória', 'RAM mais lenta que o anunciado', '"Comprei memória de 3600, mas aparece 2133."', 'slow', 1,
      [['Ver a frequência na BIOS', '2133 MT/s, perfil XMP desativado.'], ['Conferir o modelo do kit', 'Kit 3600 com XMP.'], ['Trocar de slot', 'Mesma frequência.'], ['Rodar teste de memória', 'Sem erros.']],
      ['Perfil XMP/EXPO desativado', 'Memória falsificada', 'Placa queimada', 'Sistema de 32 bits'],
      'Sem o perfil, a RAM roda no padrão JEDEC, mais conservador.',
      ['Ativar XMP ou EXPO na BIOS', 'Salvar e reiniciar', 'Se instabilizar, reduzir um degrau'], 'Treine isso no BIOS Explorer.'],
    ['Memória', 'Telas azuis aleatórias', '"Do nada aparece a tela azul, cada vez com um código."', 'bsod', 2,
      [['Anotar os códigos de erro', 'Variam: MEMORY_MANAGEMENT, IRQL…'], ['Rodar MemTest86', 'Centenas de erros!'], ['Testar os pentes um por vez', 'Só o segundo pente gera erros.'], ['Verificar o disco', 'Saudável.']],
      ['Pente de memória defeituoso', 'Vírus no navegador', 'Monitor incompatível', 'Fonte modular'],
      'Códigos que variam e erros no teste de memória, isolados num pente.',
      ['Remover o pente ruim', 'Acionar a garantia do kit'], 'Teste memória nova logo após instalar.'],
    ['Temperatura', 'Superaquecimento', '"Fica lento e barulhento depois de alguns minutos."', 'heat', 3,
      [['Monitorar a temperatura', 'CPU chega a 98 °C e o clock cai.'], ['Olhar o interior', 'Aletas do cooler tomadas por poeira.'], ['Conferir se a ventoinha gira', 'Gira normalmente.'], ['Ver a idade da pasta térmica', '4 anos, ressecada.']],
      ['Poeira no cooler e pasta térmica ressecada', 'HD com defeito', 'Falta de RAM', 'BIOS desatualizada'],
      'O calor não consegue sair: a CPU reduz o clock (throttling) para se proteger.',
      ['Limpar com pincel e ar comprimido, segurando as ventoinhas', 'Trocar a pasta térmica', 'Organizar cabos e revisar o fluxo de ar'], 'Limpeza a cada 6 a 12 meses.'],
    ['Temperatura', 'Esquenta logo após montar', '"PC novo e o processador já está em 95 °C em poucos segundos."', 'heat', 3,
      [['Conferir a fixação do cooler', 'Firme.'], ['Retirar o cooler e olhar a base', 'O plástico protetor ainda está colado!'], ['Ver a ventoinha no CPU_FAN', 'Conectada e girando.'], ['Ver a temperatura ambiente', '24 °C.']],
      ['Película protetora esquecida na base do cooler', 'Processador falsificado', 'Fonte forte demais', 'Placa de vídeo quente'],
      'O plástico isola o calor entre CPU e cooler.',
      ['Remover a película', 'Limpar e reaplicar pasta térmica', 'Fixar em cruz, aos poucos'], 'Leia o aviso na base antes de instalar.'],
    ['Temperatura', 'Ventoinha barulhenta', '"Um ronco e uns estalos vêm de dentro do gabinete."', 'noise', 1,
      [['Abrir a lateral e localizar o som', 'Vem de uma ventoinha traseira.'], ['Procurar fios encostando', 'Um cabo raspa nas pás.'], ['Ouvir o HD', 'Silencioso.'], ['Conferir os parafusos', 'Todos firmes.']],
      ['Cabo encostando nas pás da ventoinha', 'HD morrendo', 'Fonte queimada', 'Pente de RAM solto'],
      'O ruído sumiu ao identificar o fio tocando a hélice.',
      ['Prender o cabo com abraçadeira', 'Se o rolamento estiver gasto, trocar a ventoinha'], 'Faça o cable management na montagem.'],
    ['Armazenamento', 'Disco não reconhecido', '"Instalei um HD e ele não aparece."', 'disk', 2,
      [['Ver se aparece na BIOS', 'Aparece, com o tamanho certo.'], ['Abrir o Gerenciamento de Disco', 'Consta como "Não alocado".'], ['Trocar o cabo SATA', 'Nada muda.'], ['Conferir a energia SATA', 'Conectada.']],
      ['Disco novo ainda não inicializado nem formatado', 'HD queimado', 'Porta SATA morta', 'Fonte insuficiente'],
      'Se a BIOS enxerga, o hardware está ok. Falta criar a partição no sistema.',
      ['Inicializar como GPT', 'Criar um volume e formatar', 'Atenção: formatar apaga o conteúdo'], 'Confira o disco certo antes de formatar.'],
    ['Armazenamento', 'HD fazendo cliques', '"O HD faz tec, tec, tec e os arquivos somem."', 'disk', 3,
      [['Ler o status SMART', 'Setores realocados e pendentes altos.'], ['Trocar cabos', 'Os cliques continuam.'], ['Pedir o backup', 'Não existe backup.'], ['Tentar copiar os arquivos', 'Muito lento, com erros.']],
      ['Falha mecânica iminente do HD', 'Vírus', 'Sistema desatualizado', 'Fragmentação'],
      'Cliques repetidos e SMART ruim indicam desgaste físico. Cada hora ligado pode piorar.',
      ['Copiar primeiro os arquivos mais importantes', 'Não desfragmentar nem abrir o HD', 'Recorrer à recuperação profissional se necessário', 'Substituir o disco'], 'Backup 3-2-1: 3 cópias, 2 mídias, 1 fora de casa.'],
    ['Armazenamento', 'Disco em 100% e PC travando', '"Tudo demora. O Gerenciador mostra disco 100%."', 'slow', 2,
      [['Ver o tipo de disco', 'HD 5400 RPM com o sistema.'], ['Checar o SMART', 'Saudável.'], ['Passar antivírus', 'Limpo.'], ['Ver o uso de RAM', '55%, tranquilo.']],
      ['O HD é o gargalo para o sistema', 'Falta de placa de vídeo', 'Fonte ruim', 'Cooler parado'],
      'Sistemas atuais fazem muitos acessos pequenos, que HDs atendem mal.',
      ['Clonar ou reinstalar o sistema num SSD', 'Manter o HD para arquivos'], 'SSD para sistema e programas.'],
    ['Armazenamento', 'Boot device not found', '"Ligou e apareceu que não há dispositivo de boot."', 'disk', 2,
      [['Perguntar se há pendrive ou HD externo', 'Há um pendrive de fotos plugado.'], ['Ver a ordem de boot', 'USB em primeiro lugar.'], ['Ver se o SSD aparece na BIOS', 'Aparece.'], ['Trocar o cabo SATA', 'Sem mudança.']],
      ['Ordem de boot apontando para o dispositivo errado', 'SSD queimado', 'Memória ruim', 'Fonte fraca'],
      'O PC tenta iniciar por um pendrive sem sistema.',
      ['Remover o pendrive', 'Colocar o "Windows Boot Manager" como primeiro na BIOS'], 'Depois de instalar sistemas, volte a ordem de boot.'],
    ['Placa-mãe', 'Data e hora sempre erradas', '"Todo dia o relógio volta para anos atrás."', 'clock', 1,
      [['Ajustar e desligar da tomada', 'A hora se perde de novo.'], ['Ver a idade do PC', '7 anos.'], ['Checar o fuso do sistema', 'Correto.'], ['Medir a pilha CR2032', '2,1 V (o normal é cerca de 3 V).']],
      ['Bateria CMOS descarregada', 'Vírus no relógio', 'Fonte queimada', 'HD cheio'],
      'Sem a pilha, a placa esquece relógio e ajustes.',
      ['Desligar da tomada', 'Trocar a CR2032 respeitando o lado +', 'Reconfigurar a BIOS'], 'A pilha dura alguns anos; troque ao primeiro sinal.'],
    ['Placa-mãe', 'PC não liga após trocar o processador', '"Coloquei uma CPU nova no mesmo socket e não dá vídeo."', 'black', 2,
      [['Ver a lista de CPUs suportadas', 'A CPU exige BIOS mais nova.'], ['Recolocar a CPU antiga', 'Funciona normalmente.'], ['Conferir pinos do socket', 'Intactos.'], ['Ver o cabo de 8 pinos', 'Conectado.']],
      ['BIOS desatualizada para o novo processador', 'CPU queimada', 'Fonte fraca', 'RAM incompatível'],
      'Mesmo socket não garante suporte: o firmware precisa conhecer a CPU.',
      ['Instalar a CPU antiga', 'Atualizar a BIOS sem desligar o PC', 'Instalar a CPU nova'], 'Consulte a lista de suporte antes de comprar.'],
    ['Periféricos', 'USB frontal não funciona', '"As portas de trás funcionam, as da frente não."', 'usb', 1,
      [['Testar o pendrive atrás', 'Funciona.'], ['Ver o cabo do gabinete na placa', 'Cabeçalho USB desencaixado.'], ['Reinstalar drivers', 'Sem mudança.'], ['Testar outro pendrive na frente', 'Também falha.']],
      ['Cabo USB frontal desconectado da placa-mãe', 'Pendrive queimado', 'Sistema corrompido', 'Falta de energia na tomada'],
      'Só as portas do gabinete falhavam: o problema era o cabeçalho.',
      ['Desligar o PC', 'Encaixar o conector respeitando o chanfro'], 'Ao mexer nos cabos, confira as portas frontais.'],
    ['Periféricos', 'Sem som', '"O PC está mudo desde a reinstalação."', 'sound', 1,
      [['Ver o dispositivo de saída selecionado', 'Selecionada a saída HDMI do monitor sem alto-falante.'], ['Testar o fone em outro aparelho', 'Funciona.'], ['Ver o Gerenciador de Dispositivos', 'Áudio instalado sem alertas.'], ['Testar a porta traseira', 'Silêncio.']],
      ['Saída de áudio errada selecionada', 'Codec queimado', 'Fone quebrado', 'Falta de placa de som dedicada'],
      'O sistema enviava o som para o monitor.',
      ['Escolher alto-falantes ou fone como saída padrão', 'Instalar o driver do fabricante da placa'], 'Depois de trocar monitor ou driver, confira a saída.'],
    ['Rede', 'Sem internet só neste PC', '"O celular navega, o computador não."', 'net', 1,
      [['Ver as luzes da porta de rede', 'Apagadas.'], ['Testar outro cabo', 'Luzes acendem e conecta!'], ['Reiniciar o roteador', 'Sem mudança.'], ['Ver o driver de rede', 'Instalado.']],
      ['Cabo de rede com defeito', 'Provedor fora do ar', 'Placa-mãe queimada', 'Falta de RAM'],
      'Sem luz no link, o problema é físico.',
      ['Trocar o cabo', 'Evitar dobras e travas quebradas'], 'Tenha um cabo reserva para testes.'],
    ['Rede', 'Wi-Fi fraco e caindo', '"Instalei a placa Wi-Fi e a conexão cai toda hora."', 'net', 1,
      [['Olhar atrás do gabinete', 'As antenas não foram rosqueadas.'], ['Comparar com o celular no mesmo lugar', 'Sinal forte no celular.'], ['Atualizar driver', 'Já atualizado.'], ['Trocar o canal do roteador', 'Pouca diferença.']],
      ['Antenas não instaladas', 'Roteador queimado', 'Fonte fraca', 'Vírus'],
      'Sem antenas a placa quase não capta sinal.',
      ['Rosquear as antenas', 'Posicioná-las longe do metal do gabinete'], 'Confira os acessórios na caixa da placa.'],
    ['Desempenho', 'Jogos muito lentos num PC bom', '"Tenho uma placa ótima, mas roda como PC velho."', 'slow', 2,
      [['Ver onde o monitor está ligado', 'Na placa de vídeo.'], ['Ver o slot da GPU', 'Está no slot de baixo, rodando em x4.'], ['Checar temperaturas', 'Normais.'], ['Atualizar o driver', 'Já atualizado.']],
      ['GPU instalada no slot errado', 'HD cheio', 'Fonte modular', 'Monitor antigo'],
      'O slot inferior tem menos linhas e passa pelo chipset.',
      ['Mover a GPU para o PCIe x16 principal', 'Reconectar a energia', 'Conferir no GPU-Z a interface em uso'], 'Sempre o slot mais próximo da CPU.'],
    ['Desempenho', 'Lento, com propagandas', '"Abrem janelas sozinhas e tudo arrasta."', 'slow', 2,
      [['Ver programas na inicialização', 'Vários desconhecidos.'], ['Passar antimalware', '37 ameaças encontradas.'], ['Ver temperaturas', 'Normais.'], ['Testar a memória', 'Sem erros.']],
      ['Infecção por malware e adware', 'Processador fraco', 'Cabo SATA ruim', 'Bateria CMOS'],
      'Pop-ups e programas estranhos são sinais clássicos de software malicioso.',
      ['Fazer backup dos arquivos', 'Remover ameaças e extensões suspeitas', 'Trocar senhas a partir de um aparelho limpo'], 'Baixe programas apenas de fontes oficiais.'],
    ['Segurança', 'Cheiro de queimado', '"Senti cheiro de queimado e o PC apagou."', 'smoke', 3,
      [['Desligar da tomada imediatamente', 'Feito. Sem chamas.'], ['Inspecionar visualmente', 'Marcas escuras saindo da grade da fonte.'], ['Verificar placa e GPU', 'Sem marcas aparentes.'], ['Ligar de novo para testar', '⚠ Perigoso! Nunca religue com cheiro de queimado.']],
      ['Fonte em curto', 'Pasta térmica nova', 'Poeira no monitor', 'Driver desatualizado'],
      'A fonte é o ponto mais provável, e insistir pode causar incêndio ou danificar outras peças.',
      ['Não religar', 'Substituir a fonte', 'Testar as demais peças com um técnico'], 'Fonte de qualidade, tomada aterrada e ventilação livre.'],
    ['Segurança', 'Choque ao encostar no gabinete', '"Sinto um formigamento quando toco no metal."', 'smoke', 3,
      [['Verificar a tomada', 'Sem aterramento.'], ['Ver o adaptador usado', 'Pino de terra removido.'], ['Testar outra tomada aterrada', 'O formigamento some.'], ['Atualizar drivers', 'Irrelevante para choque.']],
      ['Falta de aterramento elétrico', 'Excesso de RAM', 'Ventoinha invertida', 'HD antigo'],
      'Sem terra, a corrente de fuga dos filtros da fonte procura caminho pela pessoa.',
      ['Usar tomada aterrada e cabo de três pinos', 'Chamar um eletricista'], 'Nunca arranque o pino de terra.'],
    ['Notebook', 'Bateria não carrega', '"Fica ligado na tomada e a bateria não sobe."', 'battery', 2,
      [['Conferir o carregador', 'É um genérico de potência menor.'], ['Testar o carregador original', 'Carrega normalmente.'], ['Ver a saúde da bateria', '88%, razoável.'], ['Limpar o conector', 'Estava limpo.']],
      ['Carregador inadequado', 'Tela quebrada', 'SSD cheio', 'RAM errada'],
      'Potência insuficiente mantém o aparelho ligado, mas não sobra energia para carregar.',
      ['Usar carregador original ou com mesma tensão, potência e conector'], 'Guarde o carregador original.']
  ].map(([cat, titulo, relato, tela, grav, pistas, causas, porque, solucao, prev], id) => ({ id, cat, titulo, relato, tela, grav, pistas, causas, porque, solucao, prev }));

  const cats = ['Todos', ...new Set(casos.map(c => c.cat))];
  const resolvido = c => MH.state.done['diag:' + c.id];
  const monitor = c => { const [cls, ico, txt] = TELAS[c.tela]; return `<div class="monitor ${cls}"><div><span class="emoji" aria-hidden="true">${ico}</span>${txt}</div></div>`; };

  MH.route('diagnostico', 'Diagnóstico de computadores', el => {
    let filtro = 'Todos';
    function lista() {
      const feitos = casos.filter(resolvido).length;
      el.innerHTML = `${MH.head('Expedição 05', 'Diagnóstico de', 'computadores', `${casos.length} chamados. Investigue com o menor número de testes e ganhe mais metros. São simulações educativas: em um PC real, desligue da tomada antes de abrir.`)}
        <div class="row between" style="margin-bottom:14px"><span class="tag good">${feitos}/${casos.length} resolvidos</span><button type="button" class="btn warm small" id="sortear">🚨 Chamado aleatório</button></div>
        <div class="filters">${cats.map(c => `<button type="button" class="chip" data-tab="${c}" aria-pressed="${c === filtro}">${c}</button>`).join('')}</div>
        <div class="grid">${casos.filter(c => filtro === 'Todos' || c.cat === filtro).map(c => `<button type="button" class="tile ${['', 'a-moss', 'a-sun', 'a-berry'][c.grav]}" data-caso="${c.id}">
          <span class="ico" aria-hidden="true">${TELAS[c.tela][1]}</span><h3>${c.titulo}</h3><p>${c.relato}</p>
          <span class="row"><span class="tag">${c.cat}</span><span class="tag ${['', 'good', 'warn', 'bad'][c.grav]}">${['', 'leve', 'médio', 'grave'][c.grav]}</span>${resolvido(c) ? '<span class="tag good">✓ resolvido</span>' : ''}</span></button>`).join('')}</div>`;
      MH.tabs(MH.$('.filters', el), v => { filtro = v; lista(); });
      MH.$$('[data-caso]', el).forEach(b => b.addEventListener('click', () => atender(casos[b.dataset.caso])));
      MH.$('#sortear', el).addEventListener('click', () => {
        const abertos = casos.filter(c => !resolvido(c));
        atender(MH.pick(abertos.length ? abertos : casos));
      });
    }

    function atender(c) {
      let usadas = 0, erros = 0;
      const causas = MH.shuffle(c.causas);
      el.innerHTML = `<div class="row" style="margin:14px 0"><button type="button" class="btn alt small" id="voltar">← Todos os chamados</button><span class="tag">${c.cat}</span></div>
        <h2>${c.titulo}</h2><p class="lead" style="margin-bottom:18px">${c.relato}</p>
        <div class="halves">
          <div class="stack">${monitor(c)}<div class="panel"><h3>1. Investigue</h3><p class="muted small-text">Cada teste revela uma pista.</p>
            <div class="stack" style="gap:10px" id="pistas">${c.pistas.map(([a], i) => `<button type="button" class="answer" data-pista="${i}">🔧 ${a}</button>`).join('')}</div></div></div>
          <div class="panel"><h3>2. Qual é a causa?</h3><div class="stack" style="gap:10px" id="causas">${causas.map((t, i) => `<button type="button" class="answer" data-causa="${i}">${t}</button>`).join('')}</div><div id="laudo" aria-live="polite" style="margin-top:16px"></div></div>
        </div>`;
      scrollTo({ top: 0, behavior: 'instant' });
      MH.$('#voltar', el).addEventListener('click', lista);
      MH.$$('[data-pista]', el).forEach(b => b.addEventListener('click', () => {
        usadas++;
        const clue = document.createElement('div');
        clue.className = 'clue';
        clue.innerHTML = `<b>${c.pistas[b.dataset.pista][0]}:</b> ${c.pistas[b.dataset.pista][1]}`;
        b.replaceWith(clue);
      }));
      MH.$$('[data-causa]', el).forEach(b => b.addEventListener('click', () => {
        if (causas[b.dataset.causa] !== c.causas[0]) {
          erros++;
          b.classList.add('no'); b.disabled = true;
          return MH.toast('Ainda não. Revise as pistas!');
        }
        b.classList.add('ok');
        MH.$$('[data-causa], [data-pista]', el).forEach(x => { x.disabled = true; });
        const premio = Math.max(15, 60 - Math.max(0, usadas - 1) * 8 - erros * 12);
        const novo = MH.gain(premio, 'diag:' + c.id);
        MH.confetti(40);
        MH.$('#laudo', el).innerHTML = `<h3 class="case-done">✔ Caso resolvido! ${novo ? `+${premio} m` : '(já contabilizado)'}</h3>
          <p class="small-text muted">${usadas} teste(s), ${erros} palpite(s) errado(s).</p>
          <span class="label">Por que acontece</span><p>${c.porque}</p>
          <span class="label">Como resolver</span><ul class="clean">${c.solucao.map(s => `<li>${s}</li>`).join('')}</ul>
          <div class="tip" style="margin:14px 0"><b>Prevenção:</b> ${c.prev}</div>
          <button type="button" class="btn" id="proximo">Próximo chamado →</button>`;
        MH.$('#proximo', el).addEventListener('click', () => {
          const abertos = casos.filter(x => !resolvido(x));
          atender(abertos.length ? MH.pick(abertos) : casos[(c.id + 1) % casos.length]);
        });
      }));
    }
    lista();
  });
})();
