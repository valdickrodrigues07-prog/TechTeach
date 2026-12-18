/* Atalhos de teclado da aba "Atalhos".
   Formato das linhas:
   - categorias de um sistema só (Windows 11, macOS, Linux): [teclas, explicação, essencial]
   - categorias com Windows e Mac: [Windows, Mac, explicação, essencial, Office em português]
   Nas teclas: "+" junta teclas apertadas juntas, " / " separa jeitos diferentes de fazer a mesma coisa,
   ", " indica teclas apertadas uma depois da outra. "-" = não há atalho padrão nesse sistema.
   No Mac: Cmd = Command (⌘), Opt = Option (⌥), Ctrl = Control (⌃), Delete = a tecla de apagar (⌫).
   O 5º campo só existe quando o Office em português usa outra tecla (ex.: Negrito é Ctrl+N). */
window.ATALHOS = [
{id:'win', nome:'Windows 11', sis:'w', grupos:[
['Os essenciais', [
['Ctrl+C', 'Copia o que está selecionado (texto, arquivo, imagem) para a área de transferência, sem tirar do lugar.', 1],
['Ctrl+X', 'Recorta: copia o que está selecionado e tira do lugar. Depois é só colar onde quiser.', 1],
['Ctrl+V', 'Cola o que foi copiado ou recortado por último.', 1],
['Ctrl+Z', 'Desfaz a última ação. Apertando de novo, desfaz a anterior, e assim por diante.', 1],
['Ctrl+Y', 'Refaz o que você acabou de desfazer.', 1],
['Ctrl+A', 'Seleciona tudo: todo o texto do documento ou todos os arquivos da pasta.', 1],
['Ctrl+S', 'Salva o arquivo aberto na maioria dos programas (no Office em português é Ctrl+B).', 1],
['Ctrl+P', 'Abre a janela de impressão.', 1],
['Ctrl+F', 'Abre a busca para achar uma palavra na página, no documento ou na pasta.', 1],
['Ctrl+N', 'Abre um novo documento ou uma nova janela do programa que está aberto.', 0],
['Ctrl+O', 'Abre um arquivo salvo no computador, na maioria dos programas.', 0],
['Ctrl+W', 'Fecha a janela, a aba ou o documento atual, sem fechar o programa inteiro.', 0],
['Alt+F4', 'Fecha o programa que está na frente. Na área de trabalho vazia, abre a janela de Desligar.', 1],
['Alt+Tab', 'Troca de janela. Segure o Alt e aperte Tab várias vezes para escolher para qual ir.', 1],
['Win', 'Abre e fecha o menu Iniciar. Depois é só digitar o nome do programa para buscar.', 1],
['Ctrl+Esc', 'Também abre o menu Iniciar, útil em teclados sem a tecla Windows.', 0],
['Delete', 'Manda o arquivo selecionado para a Lixeira (dá para recuperar depois).', 1],
['Shift+Delete', 'Apaga o arquivo de vez, sem passar pela Lixeira. Cuidado: não dá para recuperar pela Lixeira.', 0],
['F2', 'Renomeia o arquivo ou a pasta selecionada.', 1],
['F5', 'Atualiza a janela ou a página que está aberta.', 0],
['Esc', 'Cancela ou fecha a janela, o menu ou a caixa de diálogo atual.', 1],
['Win+L', 'Bloqueia o computador na hora. Use sempre que sair de perto do PC.', 1],
['Ctrl+Shift+Esc', 'Abre direto o Gerenciador de Tarefas, para fechar um programa travado.', 1],
['Ctrl+Alt+Delete', 'Abre a tela de segurança: bloquear, trocar de usuário, sair, alterar senha e Gerenciador de Tarefas.', 1]
]],
['Janelas e telas', [
['Win+D', 'Mostra a área de trabalho, escondendo todas as janelas. Aperte de novo para trazer tudo de volta.', 1],
['Win+M', 'Minimiza todas as janelas abertas.', 0],
['Win+Shift+M', 'Restaura as janelas que foram minimizadas.', 0],
['Win+↑', 'Maximiza a janela atual (ocupa a tela toda).', 1],
['Win+↓', 'Tira a janela do tamanho máximo; apertando de novo, minimiza.', 0],
['Win+← / Win+→', 'Encaixa a janela na metade esquerda ou direita da tela. Ótimo para ver dois programas lado a lado.', 1],
['Win+Shift+↑', 'Estica a janela do topo até a base da tela, mantendo a largura.', 0],
['Win+Shift+← / Win+Shift+→', 'Move a janela para o outro monitor, quando há mais de um.', 0],
['Win+Z', 'Abre os Layouts de Ajuste para encaixar a janela em metades, terços ou quartos da tela.', 0],
['Win+Tab', 'Abre a Visão de Tarefas: mostra todas as janelas e as áreas de trabalho.', 0],
['Ctrl+Alt+Tab', 'Mostra as janelas abertas e deixa a lista na tela; escolha com as setas e Enter.', 0],
['Alt+Esc', 'Passa pelas janelas na ordem em que foram abertas.', 0],
['Alt+Espaço', 'Abre o menu da janela: restaurar, mover, tamanho, minimizar, maximizar e fechar.', 0],
['Win+T', 'Percorre os ícones da barra de tarefas. Enter abre o escolhido.', 0],
['Win+1…9', 'Abre o programa que está nessa posição na barra de tarefas (Win+1 é o primeiro).', 0],
['Win+Shift+1…9', 'Abre mais uma janela do programa que está nessa posição da barra de tarefas.', 0],
['Win+Alt+1…9', 'Abre a lista de atalhos (arquivos recentes) do programa nessa posição da barra de tarefas.', 0],
['Win+B', 'Leva o foco para os ícones ao lado do relógio (área de notificação).', 0],
['Win+Vírgula', 'Espia a área de trabalho enquanto você segura as teclas.', 0]
]],
['Áreas de trabalho virtuais', [
['Win+Ctrl+D', 'Cria uma nova área de trabalho virtual, uma "tela extra" para separar trabalho, estudo e lazer.', 0],
['Win+Ctrl+← / Win+Ctrl+→', 'Troca entre as áreas de trabalho virtuais.', 0],
['Win+Ctrl+F4', 'Fecha a área de trabalho virtual atual; as janelas dela vão para a área vizinha.', 0]
]],
['Abrir partes do Windows', [
['Win+E', 'Abre o Explorador de Arquivos, onde ficam suas pastas e arquivos.', 1],
['Win+I', 'Abre as Configurações do Windows.', 1],
['Win+S / Win+Q', 'Abre a pesquisa do Windows para achar programas, arquivos e configurações.', 0],
['Win+R', 'Abre a caixa Executar, para abrir programas pelo nome (ex.: notepad, calc, mspaint).', 0],
['Win+X', 'Abre o menu de Link Rápido: Gerenciador de Tarefas, Terminal, Gerenciamento de Disco e mais. É o mesmo que clicar com o direito no Iniciar.', 0],
['Win+A', 'Abre as Configurações Rápidas: Wi-Fi, Bluetooth, volume, brilho, modo avião.', 0],
['Win+N', 'Abre as notificações e o calendário.', 0],
['Win+W', 'Abre os Widgets: clima, notícias, agenda.', 0],
['Win+V', 'Abre o histórico da área de transferência, com tudo que você copiou recentemente (ative na primeira vez).', 1],
['Win+Ponto / Win+Ponto e vírgula', 'Abre o painel de emojis, GIFs e símbolos especiais.', 1],
['Win+H', 'Liga a digitação por voz: você fala e o Windows escreve.', 0],
['Win+K', 'Abre a transmissão para mandar a tela para uma TV ou monitor sem fio.', 0],
['Win+P', 'Escolhe como usar um segundo monitor ou projetor: duplicar, estender ou só uma tela.', 1],
['Win+Espaço', 'Troca o idioma ou o layout do teclado (ex.: português ABNT2 e inglês).', 0],
['Win+Pause', 'Abre as informações do sistema: nome do PC, processador e memória RAM.', 0],
['Win+G', 'Abre a Xbox Game Bar: gravar tela de jogos, ver desempenho, áudio.', 0],
['Win+Alt+R', 'Começa e para a gravação de tela pela Xbox Game Bar.', 0],
['Win+Alt+K', 'Liga e desliga o microfone em chamadas nos programas compatíveis.', 0],
['Win+F', 'Abre o Hub de Feedback, para mandar sugestões e relatar problemas à Microsoft.', 0],
['Win+Ctrl+Shift+B', 'Reinicia o driver de vídeo. Use quando a tela ficar preta ou travada.', 0]
]],
['Capturas de tela', [
['Win+Shift+S', 'Abre a Ferramenta de Captura para tirar print de uma parte da tela. A imagem vai para a área de transferência.', 1],
['PrtScn', 'No Windows 11 atual, abre a Ferramenta de Captura. Se essa opção estiver desligada, copia a tela inteira.', 1],
['Win+PrtScn', 'Tira um print da tela inteira e salva sozinho em Imagens › Capturas de Tela.', 1],
['Alt+PrtScn', 'Copia só a janela que está na frente.', 0],
['Win+Shift+R', 'Grava um vídeo de uma parte da tela com a Ferramenta de Captura.', 0],
['Win+Alt+PrtScn', 'Salva um print da janela do jogo ou programa pela Xbox Game Bar.', 0]
]],
['Explorador de Arquivos', [
['Ctrl+Shift+N', 'Cria uma nova pasta onde você está.', 1],
['Alt+Enter', 'Abre as Propriedades do arquivo: tamanho, local, data.', 0],
['Ctrl+T', 'Abre uma nova aba no Explorador.', 0],
['Ctrl+W', 'Fecha a aba atual do Explorador.', 0],
['Ctrl+Tab / Ctrl+Shift+Tab', 'Vai para a próxima aba ou para a anterior.', 0],
['Ctrl+N', 'Abre uma nova janela do Explorador.', 0],
['Alt+D / Ctrl+L / F4', 'Vai para a barra de endereço, para digitar ou copiar o caminho da pasta.', 0],
['Ctrl+E / Ctrl+F / F3', 'Vai para a caixa de pesquisa da pasta.', 0],
['Alt+← / Backspace', 'Volta para a pasta anterior.', 1],
['Alt+→', 'Avança para a pasta seguinte.', 0],
['Alt+↑', 'Sobe para a pasta que contém a atual.', 0],
['Alt+P', 'Mostra ou esconde o painel de visualização (prévia do arquivo).', 0],
['Alt+Shift+P', 'Mostra ou esconde o painel de detalhes.', 0],
['Ctrl+Shift+1…8', 'Troca o modo de exibição: ícones extragrandes, grandes, médios, pequenos, lista, detalhes, blocos e conteúdo.', 0],
['Ctrl+Shift+C', 'Copia o caminho completo do arquivo selecionado (ex.: C:\\Users\\...\\foto.jpg).', 0],
['Shift+F10', 'Abre o menu de opções do item selecionado, como o clique com o botão direito.', 0],
['Ctrl+clique', 'Seleciona vários arquivos salteados, um por um.', 1],
['Shift+clique', 'Seleciona todos os arquivos entre o primeiro e o último clicado.', 1],
['Ctrl+roda do mouse', 'Aumenta ou diminui o tamanho dos ícones.', 0],
['F11', 'Deixa a janela em tela cheia.', 0]
]],
['Caixas de diálogo e formulários', [
['Tab', 'Vai para o próximo campo ou botão.', 1],
['Shift+Tab', 'Volta para o campo ou botão anterior.', 1],
['Espaço', 'Marca ou desmarca a caixa de seleção e aperta o botão que está com o foco.', 0],
['Enter', 'Confirma: aperta o botão principal (OK, Salvar, Entrar).', 1],
['Ctrl+Tab / Ctrl+Shift+Tab', 'Passa pelas guias de uma janela com várias guias.', 0],
['Alt+letra sublinhada', 'Aciona a opção do menu que tem aquela letra sublinhada.', 0]
]],
['Acessibilidade', [
['Win+U', 'Abre as configurações de Acessibilidade.', 0],
['Win+Mais / Win+Menos', 'Liga a Lupa e aproxima ou afasta a imagem da tela.', 0],
['Win+Esc', 'Fecha a Lupa.', 0],
['Win+Ctrl+Enter', 'Liga e desliga o Narrador, que lê a tela em voz alta.', 0],
['Win+Ctrl+O', 'Abre o teclado virtual na tela.', 0],
['Win+Ctrl+C', 'Liga e desliga os filtros de cor (preto e branco, daltonismo), se estiverem ativados nas configurações.', 0],
['Shift, Shift, Shift, Shift, Shift', 'Apertar o Shift 5 vezes liga as Teclas de Aderência, para usar atalhos apertando uma tecla de cada vez.', 0],
['Alt esquerdo+Shift esquerdo+PrtScn', 'Liga e desliga o modo de alto contraste.', 0]
]]
]},

{id:'mac', nome:'macOS', sis:'m', grupos:[
['Os essenciais', [
['Cmd+C', 'Copia o que está selecionado.', 1],
['Cmd+X', 'Recorta o texto selecionado. Para mover arquivos no Finder, copie com Cmd+C e cole com Cmd+Opt+V.', 1],
['Cmd+V', 'Cola o que foi copiado.', 1],
['Cmd+Z', 'Desfaz a última ação.', 1],
['Cmd+Shift+Z', 'Refaz o que foi desfeito.', 1],
['Cmd+A', 'Seleciona tudo.', 1],
['Cmd+S', 'Salva o documento.', 1],
['Cmd+P', 'Imprime.', 0],
['Cmd+F', 'Procura uma palavra no documento ou na página.', 1],
['Cmd+N', 'Abre um novo documento ou uma nova janela.', 0],
['Cmd+O', 'Abre um arquivo.', 0],
['Cmd+T', 'Abre uma nova aba (navegador, Finder e outros apps).', 0],
['Cmd+W', 'Fecha a janela ou aba da frente. O app continua aberto.', 1],
['Cmd+Opt+W', 'Fecha todas as janelas do app.', 0],
['Cmd+Q', 'Encerra o app de vez (no Mac, fechar a janela não fecha o app).', 1],
['Cmd+H', 'Oculta as janelas do app atual.', 0],
['Cmd+Opt+H', 'Oculta todos os outros apps e deixa só o atual.', 0],
['Cmd+M', 'Minimiza a janela para o Dock.', 0],
['Cmd+Tab', 'Troca de app. Segure o Cmd e aperte Tab para escolher.', 1],
['Cmd+`', 'Troca entre as janelas do mesmo app (a tecla da crase, ao lado do 1 ou do Z, conforme o teclado).', 0],
['Cmd+Espaço', 'Abre o Spotlight, a busca do Mac: apps, arquivos, contas e conversões.', 1],
['Cmd+Vírgula', 'Abre os Ajustes (preferências) do app que está na frente.', 0],
['Cmd+Opt+Esc', 'Abre a janela Forçar Encerrar, para fechar um app travado.', 1],
['Ctrl+Cmd+Q', 'Bloqueia a tela na hora.', 1],
['Cmd+Shift+Q', 'Encerra a sessão do usuário.', 0],
['Ctrl+Cmd+F', 'Coloca o app em tela cheia e tira dela.', 0],
['Ctrl+Cmd+Espaço', 'Abre o visualizador de emojis e símbolos.', 1],
['Cmd+Shift+/', 'Abre o menu Ajuda do app (o mesmo que Cmd+?).', 0]
]],
['Capturas de tela', [
['Cmd+Shift+3', 'Tira um print da tela inteira e salva na Mesa.', 1],
['Cmd+Shift+4', 'Vira uma mira: arraste para escolher a parte da tela que vai virar print.', 1],
['Cmd+Shift+4, Espaço', 'Depois do Cmd+Shift+4, aperte Espaço e clique numa janela para fotografar só ela.', 0],
['Cmd+Shift+5', 'Abre o app Captura de Tela, com opções de print e de gravar vídeo da tela.', 1],
['Ctrl+Cmd+Shift+3', 'Copia a tela inteira para a área de transferência, sem salvar arquivo.', 0],
['Ctrl+Cmd+Shift+4', 'Copia a parte escolhida da tela para a área de transferência.', 0]
]],
['Finder (arquivos e pastas)', [
['Cmd+Shift+N', 'Cria uma nova pasta.', 1],
['Cmd+Delete', 'Manda o item selecionado para o Lixo.', 1],
['Cmd+Shift+Delete', 'Esvazia o Lixo (pede confirmação).', 0],
['Cmd+Opt+Shift+Delete', 'Esvazia o Lixo sem pedir confirmação.', 0],
['Return', 'Renomeia o arquivo ou a pasta selecionada.', 1],
['Espaço', 'Visualização Rápida: mostra o conteúdo do arquivo sem abrir o app.', 1],
['Cmd+O / Cmd+↓', 'Abre o arquivo ou a pasta selecionada.', 0],
['Cmd+↑', 'Sobe para a pasta que contém a atual.', 0],
['Cmd+[ / Cmd+]', 'Volta ou avança entre as pastas visitadas.', 0],
['Cmd+D', 'Duplica o arquivo selecionado.', 0],
['Cmd+I', 'Obtém Informações: tamanho, local, datas e permissões.', 0],
['Ctrl+Cmd+A', 'Cria um atalho (alias) para o item selecionado.', 0],
['Cmd+Opt+V', 'Depois de copiar com Cmd+C, move o arquivo para cá, em vez de fazer uma cópia.', 0],
['Cmd+1 / Cmd+2 / Cmd+3 / Cmd+4', 'Troca a exibição: ícones, lista, colunas ou galeria.', 0],
['Cmd+J', 'Abre as opções de visualização da pasta.', 0],
['Cmd+Shift+G', 'Abre a janela "Ir para a Pasta", para digitar um caminho.', 0],
['Cmd+Shift+H', 'Abre a pasta Inicial do usuário.', 0],
['Cmd+Shift+D', 'Abre a pasta Mesa.', 0],
['Cmd+Shift+O', 'Abre a pasta Documentos.', 0],
['Cmd+Opt+L', 'Abre a pasta Downloads.', 0],
['Cmd+Shift+A', 'Abre a pasta Aplicativos.', 0],
['Cmd+Shift+U', 'Abre a pasta Utilitários.', 0],
['Cmd+Shift+I', 'Abre o iCloud Drive.', 0],
['Cmd+Shift+R', 'Abre o AirDrop, para mandar arquivos para iPhone e Mac por perto.', 0],
['Cmd+Shift+F', 'Abre a janela Recentes.', 0],
['Cmd+Shift+Ponto', 'Mostra ou esconde os arquivos ocultos.', 0],
['Cmd+Opt+P', 'Mostra ou esconde a barra de caminho no rodapé da janela.', 0],
['Cmd+Opt+S', 'Mostra ou esconde a barra lateral.', 0],
['Cmd+/', 'Mostra ou esconde a barra de estado (quantos itens e espaço livre).', 0],
['Cmd+Shift+P', 'Mostra ou esconde o painel de pré-visualização.', 0],
['Cmd+E', 'Ejeta o disco ou pendrive selecionado.', 0],
['Cmd+K', 'Conecta a um servidor da rede.', 0],
['Cmd+clique', 'Seleciona vários arquivos salteados.', 1],
['Shift+clique', 'Seleciona todos os arquivos entre o primeiro e o último clicado (nas visualizações de lista).', 0]
]],
['Janelas, Dock e Spaces', [
['Ctrl+↑', 'Abre o Mission Control, com todas as janelas e os Spaces.', 0],
['Ctrl+↓', 'Mostra todas as janelas do app atual.', 0],
['Ctrl+← / Ctrl+→', 'Troca de Space (área de trabalho) ou de app em tela cheia.', 0],
['Cmd+Opt+D', 'Mostra ou esconde o Dock.', 0],
['Ctrl+F2', 'Leva o foco para a barra de menus (em notebooks, junto com Fn).', 0],
['Ctrl+F3', 'Leva o foco para o Dock (em notebooks, junto com Fn).', 0],
['Cmd+Opt+Espaço', 'Abre uma janela de busca do Finder.', 0],
['Ctrl+Espaço', 'Troca para a fonte de entrada anterior (idioma do teclado), se houver mais de uma.', 0]
]],
['Acessibilidade', [
['Cmd+F5', 'Liga e desliga o VoiceOver, que lê a tela em voz alta (em notebooks, use Fn ou Touch ID três vezes).', 0],
['Cmd+Opt+F5', 'Abre o painel de Atalhos de Acessibilidade.', 0],
['Cmd+Opt+8', 'Liga e desliga o Zoom da tela, se o atalho estiver ativado em Acessibilidade.', 0],
['Cmd+Opt+Mais / Cmd+Opt+Menos', 'Aproxima e afasta o Zoom da tela, se o atalho estiver ativado.', 0],
['Ctrl+Cmd+D', 'Mostra a definição da palavra embaixo do cursor no Dicionário.', 0]
]]
]},

{id:'txt', nome:'Edição de texto', sis:'wm', grupos:[
['Andar pelo texto', [
['Ctrl+← / Ctrl+→', 'Opt+← / Opt+→', 'Pula de palavra em palavra.', 1],
['Home / End', 'Cmd+← / Cmd+→', 'Vai para o começo ou o fim da linha.', 1],
['Ctrl+Home / Ctrl+End', 'Cmd+↑ / Cmd+↓', 'Vai para o começo ou o fim do documento.', 1],
['Ctrl+↑ / Ctrl+↓', 'Opt+↑ / Opt+↓', 'Vai para o parágrafo anterior ou o próximo.', 0],
['PgUp / PgDn', 'Fn+↑ / Fn+↓', 'Sobe ou desce uma tela inteira.', 0]
]],
['Selecionar com o teclado', [
['Shift+← / Shift+→', 'Shift+← / Shift+→', 'Seleciona letra por letra.', 1],
['Ctrl+Shift+← / Ctrl+Shift+→', 'Opt+Shift+← / Opt+Shift+→', 'Seleciona palavra por palavra.', 1],
['Shift+Home / Shift+End', 'Cmd+Shift+← / Cmd+Shift+→', 'Seleciona até o começo ou o fim da linha.', 0],
['Ctrl+Shift+Home / Ctrl+Shift+End', 'Cmd+Shift+↑ / Cmd+Shift+↓', 'Seleciona até o começo ou o fim do documento.', 0],
['Shift+↑ / Shift+↓', 'Shift+↑ / Shift+↓', 'Seleciona linha por linha.', 0],
['Ctrl+A', 'Cmd+A', 'Seleciona o texto todo.', 1]
]],
['Apagar', [
['Backspace', 'Delete', 'Apaga a letra que está antes do cursor.', 1],
['Delete', 'Fn+Delete', 'Apaga a letra que está depois do cursor.', 1],
['Ctrl+Backspace', 'Opt+Delete', 'Apaga a palavra inteira antes do cursor.', 1],
['Ctrl+Delete', 'Opt+Fn+Delete', 'Apaga a palavra inteira depois do cursor.', 0],
['-', 'Cmd+Delete', 'Apaga do cursor até o começo da linha.', 0]
]],
['Copiar, colar e desfazer', [
['Ctrl+C', 'Cmd+C', 'Copia o texto selecionado.', 1],
['Ctrl+X', 'Cmd+X', 'Recorta o texto selecionado.', 1],
['Ctrl+V', 'Cmd+V', 'Cola o texto.', 1],
['Ctrl+Shift+V', 'Cmd+Opt+Shift+V', 'Cola só o texto, sem a formatação de onde ele veio (funciona na maioria dos programas e navegadores).', 1],
['Ctrl+Z', 'Cmd+Z', 'Desfaz.', 1],
['Ctrl+Y / Ctrl+Shift+Z', 'Cmd+Shift+Z', 'Refaz.', 1],
['Ctrl+B', 'Cmd+B', 'Negrito na maioria dos editores (no Office em português o Negrito é Ctrl+N).', 0],
['Ctrl+I', 'Cmd+I', 'Itálico.', 0],
['Ctrl+U', 'Cmd+U', 'Sublinhado na maioria dos editores (no Office em português é Ctrl+S).', 0],
['Insert', '-', 'Liga e desliga o modo de sobrescrever, que digita por cima das letras. Se o texto começar a sumir enquanto você digita, aperte Insert.', 0]
]],
['Com o mouse', [
['clique duplo', 'clique duplo', 'Seleciona a palavra inteira.', 1],
['clique triplo', 'clique triplo', 'Seleciona o parágrafo inteiro (ou a linha, em alguns programas).', 1],
['Shift+clique', 'Shift+clique', 'Seleciona do cursor até onde você clicou.', 1],
['Ctrl+arrastar', 'Cmd+arrastar', 'No Word, seleciona trechos separados ao mesmo tempo.', 0],
['Alt+arrastar', 'Opt+arrastar', 'Seleciona um bloco retangular (em coluna) no Word e em editores de código.', 0],
['Ctrl+roda do mouse', 'Cmd+Mais / Cmd+Menos', 'Aumenta ou diminui o zoom.', 1],
['Shift+roda do mouse', 'Shift+roda do mouse', 'Rola a tela para os lados.', 0],
['clique do meio', '-', 'Com a rodinha: abre um link em nova aba ou fecha a aba no navegador.', 0]
]]
]},

{id:'nav', nome:'Navegador', sis:'wm', nota:'Vale para Chrome, Edge e Firefox, e quase tudo também para o Safari no Mac. Quando um atalho é só de um navegador, a explicação diz qual.', grupos:[
['Abas e janelas', [
['Ctrl+T', 'Cmd+T', 'Abre uma nova aba.', 1],
['Ctrl+W / Ctrl+F4', 'Cmd+W', 'Fecha a aba atual.', 1],
['Ctrl+Shift+T', 'Cmd+Shift+T', 'Reabre a última aba que você fechou. Apertando de novo, reabre as anteriores. Salva-vidas!', 1],
['Ctrl+N', 'Cmd+N', 'Abre uma nova janela.', 0],
['Ctrl+Shift+N', 'Cmd+Shift+N', 'Abre uma janela anônima (Chrome) ou InPrivate (Edge): não salva histórico nem senhas.', 1],
['Ctrl+Shift+P', 'Cmd+Shift+P', 'Abre uma janela privativa no Firefox.', 0],
['Ctrl+Shift+W', 'Cmd+Shift+W', 'Fecha a janela inteira, com todas as abas.', 0],
['Ctrl+Tab / Ctrl+PgDn', 'Ctrl+Tab / Cmd+Opt+→', 'Vai para a próxima aba.', 1],
['Ctrl+Shift+Tab / Ctrl+PgUp', 'Ctrl+Shift+Tab / Cmd+Opt+←', 'Vai para a aba anterior.', 0],
['Ctrl+1…8', 'Cmd+1…8', 'Vai direto para a aba nessa posição.', 0],
['Ctrl+9', 'Cmd+9', 'Vai para a última aba.', 0],
['Ctrl+Shift+A', 'Cmd+Shift+A', 'Pesquisa entre as abas abertas (Chrome e Edge).', 0],
['Ctrl+clique', 'Cmd+clique', 'Abre o link numa nova aba, sem sair da página.', 1],
['Ctrl+Shift+clique', 'Cmd+Shift+clique', 'Abre o link numa nova aba e já vai para ela.', 0],
['Shift+clique', 'Shift+clique', 'Abre o link numa nova janela.', 0],
['Alt+clique', 'Opt+clique', 'Baixa o arquivo do link.', 0],
['Shift+Esc', '-', 'Abre o Gerenciador de Tarefas do navegador, para ver qual aba está pesando (Chrome e Edge).', 0]
]],
['Página e navegação', [
['Alt+←', 'Cmd+[ / Cmd+←', 'Volta para a página anterior.', 1],
['Alt+→', 'Cmd+] / Cmd+→', 'Avança para a próxima página.', 0],
['F5 / Ctrl+R', 'Cmd+R', 'Recarrega a página.', 1],
['Ctrl+F5 / Ctrl+Shift+R', 'Cmd+Shift+R', 'Recarrega a página ignorando o cache, baixando tudo de novo. Útil quando o site parece desatualizado.', 0],
['Esc', 'Esc', 'Para de carregar a página.', 0],
['Alt+Home', 'Cmd+Shift+H', 'Abre a página inicial.', 0],
['Espaço / Shift+Espaço', 'Espaço / Shift+Espaço', 'Desce ou sobe uma tela na página.', 0],
['Home / End', 'Cmd+↑ / Cmd+↓', 'Vai para o topo ou o fim da página.', 0],
['Ctrl+F', 'Cmd+F', 'Procura uma palavra na página.', 1],
['F3 / Ctrl+G', 'Cmd+G', 'Vai para o próximo resultado da busca.', 0],
['Shift+F3 / Ctrl+Shift+G', 'Cmd+Shift+G', 'Volta para o resultado anterior da busca.', 0],
['Ctrl+P', 'Cmd+P', 'Imprime a página ou salva como PDF.', 0],
['Ctrl+S', 'Cmd+S', 'Salva a página no computador.', 0],
['F11', 'Ctrl+Cmd+F', 'Liga e desliga a tela cheia.', 0],
['Ctrl+Mais / Ctrl+Menos', 'Cmd+Mais / Cmd+Menos', 'Aumenta ou diminui o zoom da página.', 1],
['Ctrl+0', 'Cmd+0', 'Volta o zoom para 100%.', 1]
]],
['Barra de endereço', [
['Ctrl+L / Alt+D / F6', 'Cmd+L', 'Seleciona a barra de endereço, para digitar um site ou copiar o link.', 1],
['Ctrl+K / Ctrl+E', '-', 'Vai para a barra já pronta para pesquisar no buscador.', 0],
['Ctrl+Enter', '-', 'Completa o endereço com www. e .com (digite "google" e aperte Ctrl+Enter).', 0],
['Alt+Enter', 'Cmd+Return', 'Abre o que foi digitado na barra numa nova aba.', 0],
['Shift+Delete', 'Shift+Fn+Delete', 'Apaga a sugestão destacada da lista da barra de endereço.', 0]
]],
['Favoritos, histórico e downloads', [
['Ctrl+D', 'Cmd+D', 'Salva a página nos favoritos.', 1],
['Ctrl+Shift+B', 'Cmd+Shift+B', 'Mostra ou esconde a barra de favoritos.', 0],
['Ctrl+Shift+O', 'Cmd+Opt+B', 'Abre o gerenciador de favoritos (Chrome e Edge).', 0],
['Ctrl+H', 'Cmd+Y', 'Abre o histórico.', 1],
['Ctrl+J', 'Cmd+Shift+J / Cmd+Opt+L', 'Abre os downloads (no Safari é Cmd+Opt+L).', 1],
['Ctrl+Shift+Delete', 'Cmd+Shift+Delete', 'Abre a limpeza de dados: histórico, cookies e cache.', 0]
]],
['Recursos de cada navegador', [
['F9', '-', 'Edge: abre o Leitor Imersivo, que deixa só o texto da página.', 0],
['Ctrl+Shift+U', 'Cmd+Shift+U', 'Edge: lê a página em voz alta.', 0],
['Ctrl+Shift+S', '-', 'Edge: tira um print da página (Captura da Web).', 0],
['Ctrl+Shift+Vírgula', '-', 'Edge: liga e desliga as abas na vertical.', 0],
['Ctrl+Alt+R', 'Cmd+Opt+R', 'Firefox: abre o Modo Leitor.', 0],
['-', 'Cmd+Shift+R', 'Safari: abre o Leitor, que deixa só o texto da página.', 0],
['Alt+F / Alt+E', '-', 'Chrome e Edge: abre o menu do navegador (os três pontinhos).', 0]
]],
['Para quem programa', [
['F12 / Ctrl+Shift+I', 'Cmd+Opt+I', 'Abre as Ferramentas do Desenvolvedor (DevTools).', 0],
['Ctrl+Shift+J', 'Cmd+Opt+J', 'Abre direto o Console do DevTools (Chrome e Edge).', 0],
['Ctrl+Shift+C', 'Cmd+Shift+C', 'Inspeciona um elemento da página com o DevTools (Chrome e Edge).', 0],
['Ctrl+U', 'Cmd+Opt+U', 'Mostra o código-fonte (HTML) da página.', 0],
['Ctrl+Shift+M', 'Cmd+Shift+M', 'Com o DevTools aberto, simula a tela de celular (Chrome e Edge).', 0]
]]
]},

{id:'word', nome:'Word', sis:'wm', office:1, grupos:[
['Arquivo', [
['Ctrl+N', 'Cmd+N', 'Cria um documento em branco.', 1, 'Ctrl+O'],
['Ctrl+O', 'Cmd+O', 'Abre um documento salvo.', 0, 'Ctrl+A'],
['Ctrl+S', 'Cmd+S', 'Salva o documento.', 1, 'Ctrl+B'],
['F12', 'Cmd+Shift+S', 'Salvar Como: salva uma cópia com outro nome, lugar ou formato (ex.: PDF).', 1],
['Ctrl+P', 'Cmd+P', 'Imprime ou salva como PDF.', 1],
['Ctrl+W', 'Cmd+W', 'Fecha o documento.', 0],
['Ctrl+F1', 'Cmd+Opt+R', 'Mostra ou esconde a faixa de opções (os botões do topo).', 0],
['Alt / F10', '-', 'Mostra as letras de atalho em cada botão da faixa. Depois é só ir apertando as letras.', 0]
]],
['Formatação de letras', [
['Ctrl+B', 'Cmd+B', 'Negrito. Dica: se o botão de Negrito do seu Word mostra um N, o Office está em português.', 1, 'Ctrl+N'],
['Ctrl+I', 'Cmd+I', 'Itálico (letra inclinada).', 1],
['Ctrl+U', 'Cmd+U', 'Sublinhado.', 1, 'Ctrl+S'],
['Ctrl+Shift+D', 'Cmd+Shift+D', 'Sublinhado duplo.', 0],
['Ctrl+D', 'Cmd+D', 'Abre a janela Fonte, com todas as opções de letra.', 0],
['Ctrl+Shift+> / Ctrl+]', 'Cmd+Shift+>', 'Aumenta o tamanho da letra.', 1],
['Ctrl+Shift+< / Ctrl+[', 'Cmd+Shift+<', 'Diminui o tamanho da letra.', 1],
['Shift+F3', 'Fn+Shift+F3', 'Troca entre minúsculas, MAIÚSCULAS e Cada Palavra Com Maiúscula.', 1],
['Ctrl+Shift+A', 'Cmd+Shift+A', 'Deixa todas as letras em maiúsculas.', 0],
['Ctrl+Shift+K', 'Cmd+Shift+K', 'Versalete (maiúsculas pequenas).', 0],
['Ctrl+Igual', 'Cmd+Igual', 'Subscrito (como o 2 em H₂O).', 0],
['Ctrl+Shift+Mais', 'Cmd+Shift+Mais', 'Sobrescrito (como o 2 em m²).', 0],
['Ctrl+Espaço', 'Ctrl+Espaço', 'Tira a formatação de letra do trecho selecionado.', 0],
['Ctrl+Shift+C / Ctrl+Shift+V', 'Cmd+Shift+C / Cmd+Shift+V', 'Copia a formatação de um trecho e aplica em outro (o "pincel").', 0]
]],
['Parágrafo', [
['Ctrl+E', 'Cmd+E', 'Centraliza o parágrafo.', 1],
['Ctrl+L', 'Cmd+L', 'Alinha à esquerda.', 1, 'Ctrl+Q'],
['Ctrl+R', 'Cmd+R', 'Alinha à direita.', 1, 'Ctrl+G'],
['Ctrl+J', 'Cmd+J', 'Justifica (o texto encosta nas duas margens).', 1],
['Ctrl+1', 'Cmd+1', 'Espaçamento simples entre linhas.', 0],
['Ctrl+5', 'Cmd+5', 'Espaçamento de 1,5 entre linhas (muito usado em trabalhos da ABNT).', 0],
['Ctrl+2', 'Cmd+2', 'Espaçamento duplo entre linhas.', 0],
['Ctrl+0', 'Cmd+0', 'Liga ou desliga o espaço de uma linha antes do parágrafo.', 0],
['Ctrl+M', 'Ctrl+Shift+M', 'Aumenta o recuo do parágrafo.', 0],
['Ctrl+Shift+M', 'Cmd+Shift+M', 'Diminui o recuo do parágrafo.', 0],
['Ctrl+Q', 'Cmd+Opt+Q', 'Tira a formatação de parágrafo (volta ao estilo normal).', 0, '-'],
['Ctrl+Alt+1 / 2 / 3', 'Cmd+Opt+1 / 2 / 3', 'Aplica o estilo Título 1, 2 ou 3. Títulos com estilo entram no sumário automático.', 1],
['Ctrl+Shift+N', 'Cmd+Shift+N', 'Aplica o estilo Normal.', 0],
['Ctrl+Shift+L', 'Cmd+Shift+L', 'Transforma o parágrafo numa lista com marcadores.', 0],
['Ctrl+Shift+8', 'Cmd+8', 'Mostra ou esconde as marcas de formatação (¶, espaços, quebras).', 0]
]],
['Inserir', [
['Ctrl+Enter', 'Cmd+Return', 'Quebra de página: o texto continua na página seguinte.', 1],
['Shift+Enter', 'Shift+Return', 'Quebra de linha sem começar um novo parágrafo.', 0],
['Ctrl+Shift+Enter', 'Cmd+Shift+Return', 'Quebra de coluna.', 0],
['Ctrl+K', 'Cmd+K', 'Insere um link (hiperlink).', 1],
['Ctrl+Alt+M', 'Cmd+Opt+A', 'Insere um comentário.', 0],
['Ctrl+Alt+F', 'Cmd+Opt+F', 'Insere uma nota de rodapé.', 0],
['Alt+Shift+D', 'Ctrl+Shift+D', 'Insere a data de hoje.', 0],
['Alt+Shift+T', 'Ctrl+Shift+T', 'Insere a hora atual.', 0],
['Ctrl+Alt+C', 'Opt+G', 'Insere o símbolo de copyright ©.', 0],
['Alt+Ctrl+Menos', 'Opt+Shift+Menos', 'Insere um travessão (—).', 0]
]],
['Revisar e navegar', [
['Ctrl+F', 'Cmd+F', 'Abre a busca no painel de Navegação.', 1, 'Ctrl+L'],
['Ctrl+H', 'Ctrl+H', 'Abre Localizar e Substituir, para trocar uma palavra por outra no documento inteiro.', 1, 'Ctrl+U'],
['Ctrl+G / F5', 'Cmd+Opt+G / Fn+F5', 'Ir Para: pula para uma página, seção ou linha.', 0, 'Ctrl+Y / F5'],
['Ctrl+Y / F4', 'Cmd+Y', 'Refaz a última ação ou repete a ação anterior.', 0, 'Ctrl+R / F4'],
['F7', 'Cmd+Opt+L', 'Verifica ortografia e gramática.', 1],
['Shift+F7', 'Fn+Shift+F7', 'Abre o dicionário de sinônimos.', 0],
['Ctrl+Shift+G', 'Cmd+Shift+G', 'Mostra a contagem de palavras.', 0],
['Ctrl+Shift+E', 'Cmd+Shift+E', 'Liga e desliga o Controlar Alterações (marca tudo que foi mudado).', 0],
['Ctrl+A', 'Cmd+A', 'Seleciona o documento inteiro.', 1, 'Ctrl+T'],
['Ctrl+Home / Ctrl+End', 'Cmd+Fn+← / Cmd+Fn+→', 'Vai para o começo ou o fim do documento.', 0],
['Shift+F5', 'Fn+Shift+F5', 'Volta para o lugar onde você estava editando, mesmo depois de reabrir o arquivo.', 0]
]]
]},

{id:'excel', nome:'Excel', sis:'wm', office:1, grupos:[
['Andar pela planilha', [
['Ctrl+Setas', 'Cmd+Setas', 'Pula para a última célula preenchida naquela direção. Ótimo para tabelas grandes.', 1],
['Ctrl+Home', 'Ctrl+Fn+←', 'Vai para a célula A1.', 1],
['Ctrl+End', 'Ctrl+Fn+→', 'Vai para a última célula usada da planilha.', 0],
['Ctrl+PgDn / Ctrl+PgUp', 'Opt+→ / Opt+←', 'Vai para a próxima planilha (aba de baixo) ou para a anterior.', 1],
['Ctrl+G / F5', 'Ctrl+G', 'Ir Para: digite o endereço de uma célula (ex.: D250) e vá direto para ela.', 0],
['Enter / Shift+Enter', 'Return / Shift+Return', 'Confirma e desce, ou confirma e sobe.', 1],
['Tab / Shift+Tab', 'Tab / Shift+Tab', 'Confirma e vai para a direita, ou para a esquerda.', 1],
['Alt+PgDn / Alt+PgUp', 'Fn+Opt+↓ / Fn+Opt+↑', 'Rola uma tela para a direita ou para a esquerda.', 0]
]],
['Selecionar', [
['Ctrl+Espaço', 'Ctrl+Espaço', 'Seleciona a coluna inteira.', 1],
['Shift+Espaço', 'Shift+Espaço', 'Seleciona a linha inteira.', 1],
['Ctrl+Shift+Setas', 'Cmd+Shift+Setas', 'Seleciona até a última célula preenchida naquela direção.', 1],
['Ctrl+A', 'Cmd+A', 'Seleciona a tabela atual; apertando de novo, a planilha inteira.', 1, 'Ctrl+T'],
['Shift+Setas', 'Shift+Setas', 'Aumenta a seleção uma célula por vez.', 0],
['Ctrl+clique', 'Cmd+clique', 'Seleciona células separadas umas das outras.', 0]
]],
['Editar células', [
['F2', 'Ctrl+U', 'Edita a célula, com o cursor no fim do conteúdo.', 1],
['Alt+Enter', 'Ctrl+Opt+Return', 'Quebra a linha dentro da mesma célula.', 1],
['Ctrl+D', 'Cmd+D', 'Copia o conteúdo da célula de cima para as selecionadas abaixo (preencher para baixo).', 1],
['Ctrl+R', 'Cmd+R', 'Copia o conteúdo da célula da esquerda para as selecionadas à direita.', 0],
['Ctrl+E', 'Ctrl+E', 'Preenchimento Relâmpago: o Excel entende o padrão e completa a coluna sozinho (ex.: separar nome e sobrenome).', 1],
['Ctrl+Enter', 'Ctrl+Return', 'Escreve o mesmo valor em todas as células selecionadas.', 0],
['Ctrl+;', 'Ctrl+;', 'Insere a data de hoje.', 1],
['Ctrl+Shift+;', 'Cmd+;', 'Insere a hora atual.', 0],
['Ctrl+\'', 'Ctrl+\'', 'Copia a fórmula da célula de cima.', 0],
['Ctrl+Mais', 'Cmd+Shift+Mais', 'Insere linhas, colunas ou células.', 1],
['Ctrl+Menos', 'Cmd+Menos', 'Exclui linhas, colunas ou células.', 1],
['Ctrl+9 / Ctrl+0', 'Ctrl+9 / Ctrl+0', 'Oculta as linhas (9) ou as colunas (0) selecionadas.', 0],
['Delete', 'Delete', 'Limpa o conteúdo das células selecionadas, mantendo a formatação.', 0],
['Ctrl+Alt+V', 'Ctrl+Cmd+V', 'Colar Especial: cola só valores, só formatos, transposto etc.', 1],
['Esc', 'Esc', 'Cancela a edição da célula sem mudar nada.', 0]
]],
['Fórmulas', [
['F4', 'Cmd+T / F4', 'Enquanto escreve a fórmula, fixa a referência com $ (ex.: A1 vira $A$1). Aperte mais vezes para fixar só linha ou só coluna.', 1],
['Alt+Igual', 'Cmd+Shift+T', 'AutoSoma: escreve =SOMA() com o intervalo já escolhido.', 1],
['Shift+F3', 'Fn+Shift+F3', 'Abre a janela Inserir Função, para achar a função certa.', 0],
['Tab', 'Tab', 'Enquanto digita o nome de uma função, completa o nome sugerido.', 0],
['Ctrl+`', 'Ctrl+`', 'Mostra as fórmulas no lugar dos resultados (e volta).', 0],
['F9', 'Fn+F9', 'Calcula todas as planilhas abertas de novo.', 0],
['Ctrl+Shift+Enter', 'Cmd+Shift+Return', 'Confirma uma fórmula de matriz (em versões antigas do Excel).', 0],
['Ctrl+Shift+U', 'Ctrl+Shift+U', 'Aumenta ou diminui a barra de fórmulas.', 0]
]],
['Formatação', [
['Ctrl+1', 'Cmd+1', 'Abre Formatar Células: número, alinhamento, fonte, borda e preenchimento.', 1],
['Ctrl+B', 'Cmd+B', 'Negrito.', 1, 'Ctrl+N'],
['Ctrl+I', 'Cmd+I', 'Itálico.', 0],
['Ctrl+U', 'Cmd+U', 'Sublinhado.', 0, 'Ctrl+S'],
['Ctrl+5', 'Cmd+Shift+X', 'Tachado (risca o texto).', 0],
['Ctrl+Shift+$', 'Ctrl+Shift+$', 'Formato de moeda (o $ é o Shift+4).', 1],
['Ctrl+Shift+%', 'Ctrl+Shift+%', 'Formato de porcentagem (o % é o Shift+5).', 1],
['Ctrl+Shift+#', 'Ctrl+Shift+#', 'Formato de data (o # é o Shift+3).', 0],
['Ctrl+Shift+!', 'Ctrl+Shift+!', 'Formato de número com duas casas decimais e separador de milhar.', 0],
['Ctrl+Shift+~', 'Ctrl+Shift+~', 'Volta para o formato Geral.', 0],
['Ctrl+Shift+&', 'Cmd+Opt+0', 'Coloca borda em volta das células selecionadas.', 0],
['Ctrl+Shift+_', 'Cmd+Opt+Menos', 'Tira as bordas.', 0],
['Alt, H, O, I', '-', 'Ajusta a largura da coluna ao conteúdo (aperte uma tecla depois da outra).', 0]
]],
['Dados, tabelas e gráficos', [
['Ctrl+Shift+L', 'Cmd+Shift+F', 'Liga e desliga o Filtro nos títulos da tabela.', 1],
['Alt+↓', 'Opt+↓', 'Abre a setinha do filtro ou a lista suspensa da célula.', 0],
['Ctrl+T / Ctrl+L', 'Ctrl+T', 'Transforma o intervalo numa Tabela formatada, com filtro e cores alternadas.', 1, '-'],
['Alt+F1', 'Fn+Opt+F1', 'Cria um gráfico com os dados selecionados na própria planilha.', 1],
['F11', 'Fn+F11', 'Cria um gráfico numa planilha nova.', 0],
['Shift+F11', 'Fn+Shift+F11', 'Insere uma planilha nova.', 0],
['Ctrl+K', 'Cmd+K', 'Insere um link.', 0],
['Shift+F2', 'Fn+Shift+F2', 'Insere ou edita a nota (comentário) da célula.', 0],
['Ctrl+F', 'Cmd+F', 'Localiza um valor.', 1, 'Ctrl+L'],
['Ctrl+H', 'Ctrl+H', 'Localiza e substitui.', 0, 'Ctrl+U'],
['Ctrl+N', 'Cmd+N', 'Cria uma pasta de trabalho nova.', 0, 'Ctrl+O'],
['Ctrl+O', 'Cmd+O', 'Abre uma pasta de trabalho.', 0, 'Ctrl+A'],
['Ctrl+S', 'Cmd+S', 'Salva.', 1, 'Ctrl+B'],
['F12', 'Cmd+Shift+S', 'Salvar Como.', 0]
]]
]},

{id:'ppt', nome:'PowerPoint', sis:'wm', office:1, grupos:[
['Criar slides', [
['Ctrl+M', 'Cmd+Shift+N', 'Insere um slide novo.', 1],
['Ctrl+D', 'Cmd+D', 'Duplica o slide ou o objeto selecionado.', 1],
['Ctrl+N', 'Cmd+N', 'Cria uma apresentação nova.', 0, 'Ctrl+O'],
['Ctrl+S', 'Cmd+S', 'Salva.', 1, 'Ctrl+B'],
['Ctrl+B', 'Cmd+B', 'Negrito.', 0, 'Ctrl+N'],
['Ctrl+E', 'Cmd+E', 'Centraliza o texto.', 0],
['Tab / Shift+Tab', 'Tab / Shift+Tab', 'Desce ou sobe o nível de um tópico na lista.', 0],
['Ctrl+] / Ctrl+[', 'Cmd+] / Cmd+[', 'Aumenta ou diminui a letra.', 0],
['Ctrl+K', 'Cmd+K', 'Insere um link.', 0]
]],
['Objetos e imagens', [
['Ctrl+G', 'Cmd+Opt+G', 'Agrupa os objetos selecionados para mexer neles juntos.', 1],
['Ctrl+Shift+G', 'Cmd+Opt+Shift+G', 'Desagrupa.', 0],
['Shift+arrastar', 'Shift+arrastar', 'Redimensiona sem deformar, ou move em linha reta.', 1],
['Ctrl+arrastar', 'Opt+arrastar', 'Arrasta uma cópia do objeto.', 0],
['Ctrl+Setas', '-', 'Move o objeto bem pouquinho, para ajuste fino.', 0],
['Ctrl+Shift+C / Ctrl+Shift+V', 'Cmd+Shift+C / Cmd+Shift+V', 'Copia a formatação de um objeto e aplica em outro.', 0],
['Alt+F9', '-', 'Mostra ou esconde as guias de alinhamento.', 0],
['Shift+F9', '-', 'Mostra ou esconde a grade.', 0]
]],
['Durante a apresentação', [
['F5', 'Cmd+Shift+Return', 'Começa a apresentação do primeiro slide.', 1],
['Shift+F5', 'Cmd+Return', 'Começa a apresentação do slide atual.', 1],
['Alt+F5', 'Opt+Return', 'Começa com o Modo de Exibição do Apresentador (anotações só na sua tela).', 0],
['→ / Espaço / N', '→ / Espaço / N', 'Avança para o próximo slide ou animação.', 1],
['← / Backspace / P', '← / Delete / P', 'Volta para o slide anterior.', 1],
['número, Enter', 'número, Return', 'Pula direto para o slide com esse número (ex.: 7 e Enter).', 0],
['B / Ponto', 'B / Ponto', 'Escurece a tela (tela preta). Aperte de novo para voltar.', 1],
['W / Vírgula', 'W / Vírgula', 'Deixa a tela branca.', 0],
['Ctrl+P', 'Cmd+P', 'Transforma o cursor em caneta para riscar o slide.', 0],
['Ctrl+L', '-', 'Transforma o cursor em apontador laser.', 0],
['E', 'E', 'Apaga os riscos feitos com a caneta.', 0],
['Ctrl+A', 'Cmd+A', 'Volta o cursor para a seta normal.', 0],
['Menos', 'Menos', 'Mostra todos os slides de uma vez para escolher.', 0],
['Esc', 'Esc', 'Encerra a apresentação.', 1]
]]
]},

{id:'outlook', nome:'Outlook', sis:'wm', nota:'Atalhos do Outlook clássico para Windows e do Outlook para Mac. O Outlook na web pode usar outros.', grupos:[
['E-mails', [
['Ctrl+Shift+M', 'Cmd+N', 'Escreve um e-mail novo.', 1],
['Ctrl+R', 'Cmd+R', 'Responde ao remetente.', 1],
['Ctrl+Shift+R', 'Cmd+Shift+R', 'Responde a todos.', 1],
['Ctrl+F', 'Cmd+J', 'Encaminha o e-mail (no Outlook para Windows, Ctrl+F não é busca!).', 1],
['Ctrl+Enter / Alt+S', 'Cmd+Return', 'Envia o e-mail.', 1],
['Ctrl+Q', 'Cmd+T', 'Marca como lido.', 0],
['Ctrl+U', 'Cmd+Shift+T', 'Marca como não lido.', 0],
['Delete', 'Delete', 'Exclui o e-mail.', 0],
['Ctrl+Shift+V', 'Cmd+Shift+M', 'Move o e-mail para uma pasta.', 0],
['Insert', '-', 'Sinaliza o e-mail para acompanhamento.', 0],
['Ctrl+E / F3', 'Cmd+Opt+F', 'Pesquisa nos e-mails.', 1],
['Ctrl+K', '-', 'Confere e completa os nomes digitados em Para.', 0],
['Ctrl+Shift+B', '-', 'Abre o catálogo de endereços.', 0]
]],
['Calendário e áreas', [
['Ctrl+1', 'Cmd+1', 'Vai para o E-mail.', 1],
['Ctrl+2', 'Cmd+2', 'Vai para o Calendário.', 1],
['Ctrl+3', 'Cmd+3', 'Vai para os Contatos (Pessoas).', 0],
['Ctrl+4', 'Cmd+4', 'Vai para as Tarefas.', 0],
['Ctrl+Shift+A', '-', 'Cria um compromisso novo.', 0],
['Ctrl+Shift+Q', '-', 'Cria uma reunião nova e convida pessoas.', 0],
['Ctrl+Shift+C', '-', 'Cria um contato novo.', 0]
]]
]},

{id:'gdocs', nome:'Google Docs e Planilhas', sis:'wm', nota:'Funcionam no navegador. Aperte Ctrl+/ (no Mac, Cmd+/) dentro do Google Docs para ver a lista oficial.', grupos:[
['Google Docs', [
['Ctrl+/', 'Cmd+/', 'Mostra todos os atalhos do Google Docs.', 1],
['Ctrl+Alt+1…6', 'Cmd+Opt+1…6', 'Aplica Título 1 a 6.', 1],
['Ctrl+Alt+0', 'Cmd+Opt+0', 'Volta para o texto normal.', 0],
['Ctrl+\\', 'Cmd+\\', 'Limpa a formatação do trecho selecionado.', 1],
['Ctrl+Shift+V', 'Cmd+Shift+V', 'Cola sem formatação.', 1],
['Ctrl+K', 'Cmd+K', 'Insere um link.', 0],
['Ctrl+Alt+M', 'Cmd+Opt+M', 'Insere um comentário.', 1],
['Ctrl+Shift+C', 'Cmd+Shift+C', 'Mostra a contagem de palavras.', 0],
['Ctrl+Shift+S', 'Cmd+Shift+S', 'Liga a Digitação por Voz (no Chrome).', 0],
['Ctrl+Shift+7', 'Cmd+Shift+7', 'Cria uma lista numerada.', 0],
['Ctrl+Shift+8', 'Cmd+Shift+8', 'Cria uma lista com marcadores.', 0],
['Ctrl+Shift+L / E / R / J', 'Cmd+Shift+L / E / R / J', 'Alinha à esquerda, centraliza, alinha à direita ou justifica.', 0],
['Ctrl+H', 'Cmd+Shift+H', 'Localiza e substitui.', 0],
['Ctrl+Alt+Shift+H', 'Cmd+Opt+Shift+H', 'Abre o histórico de versões, para ver ou voltar uma versão antiga.', 0],
['Ctrl+Alt+X', 'Cmd+Opt+X', 'Abre a verificação ortográfica.', 0],
['Ctrl+Alt+Shift+Z', 'Cmd+Opt+Shift+Z', 'Liga o suporte a leitor de tela.', 0]
]],
['Google Planilhas', [
['Ctrl+Shift+V', 'Cmd+Shift+V', 'Cola só os valores, sem a formatação.', 1],
['Ctrl+Enter', 'Cmd+Return', 'Preenche o intervalo selecionado com o valor digitado.', 0],
['Ctrl+;', 'Cmd+;', 'Insere a data de hoje.', 0],
['Ctrl+Shift+;', 'Cmd+Shift+;', 'Insere a hora atual.', 0],
['Alt+Shift+5', 'Cmd+Shift+X', 'Tachado.', 0],
['Ctrl+Shift+4', 'Ctrl+Shift+4', 'Formato de moeda.', 0],
['Ctrl+Shift+5', 'Ctrl+Shift+5', 'Formato de porcentagem.', 0],
['Shift+F11', 'Shift+Fn+F11', 'Insere uma página (aba) nova.', 0],
['Ctrl+Alt+Shift+H', 'Cmd+Opt+Shift+H', 'Abre o histórico de versões.', 0]
]]
]},

{id:'vscode', nome:'VS Code', sis:'wm', nota:'O editor de código mais usado. No Programmer você treina código; aqui ficam os atalhos para programar mais rápido.', grupos:[
['Os mais úteis', [
['Ctrl+Shift+P / F1', 'Cmd+Shift+P / F1', 'Paleta de Comandos: digite o que quer fazer e o VS Code acha o comando.', 1],
['Ctrl+P', 'Cmd+P', 'Abre um arquivo do projeto digitando parte do nome.', 1],
['Ctrl+`', 'Ctrl+`', 'Mostra ou esconde o terminal.', 1],
['Ctrl+Shift+`', 'Ctrl+Shift+`', 'Abre um terminal novo.', 0],
['Ctrl+B', 'Cmd+B', 'Mostra ou esconde a barra lateral.', 0],
['Ctrl+Vírgula', 'Cmd+Vírgula', 'Abre as configurações.', 0],
['Ctrl+K, Ctrl+S', 'Cmd+K, Cmd+S', 'Mostra e permite mudar todos os atalhos.', 0],
['Ctrl+K, Z', 'Cmd+K, Z', 'Modo Zen: só o código na tela. Esc duas vezes para sair.', 0]
]],
['Editar código', [
['Ctrl+/', 'Cmd+/', 'Comenta ou descomenta as linhas selecionadas.', 1],
['Alt+↑ / Alt+↓', 'Opt+↑ / Opt+↓', 'Move a linha para cima ou para baixo.', 1],
['Shift+Alt+↑ / Shift+Alt+↓', 'Shift+Opt+↑ / Shift+Opt+↓', 'Duplica a linha para cima ou para baixo.', 1],
['Ctrl+Shift+K', 'Cmd+Shift+K', 'Apaga a linha inteira.', 0],
['Ctrl+Enter', 'Cmd+Return', 'Cria uma linha nova abaixo, sem quebrar a atual.', 0],
['Ctrl+Shift+Enter', 'Cmd+Shift+Return', 'Cria uma linha nova acima.', 0],
['Ctrl+] / Ctrl+[', 'Cmd+] / Cmd+[', 'Aumenta ou diminui o recuo da linha.', 0],
['Shift+Alt+F', 'Shift+Opt+F', 'Formata (organiza o recuo) do arquivo inteiro.', 1],
['Ctrl+Espaço', 'Ctrl+Espaço', 'Mostra as sugestões de código.', 0],
['Ctrl+L', 'Cmd+L', 'Seleciona a linha atual.', 0]
]],
['Vários cursores', [
['Ctrl+D', 'Cmd+D', 'Seleciona a próxima ocorrência da palavra, para editar todas juntas.', 1],
['Ctrl+Shift+L', 'Cmd+Shift+L', 'Seleciona todas as ocorrências da palavra.', 0],
['Alt+clique', 'Opt+clique', 'Coloca mais um cursor onde você clicou.', 1],
['Ctrl+Alt+↑ / Ctrl+Alt+↓', 'Cmd+Opt+↑ / Cmd+Opt+↓', 'Coloca mais um cursor na linha de cima ou de baixo.', 0],
['Esc', 'Esc', 'Volta para um cursor só.', 0]
]],
['Navegar e buscar', [
['Ctrl+F / Ctrl+H', 'Cmd+F / Cmd+Opt+F', 'Busca ou substitui no arquivo.', 1],
['Ctrl+Shift+F', 'Cmd+Shift+F', 'Busca em todos os arquivos do projeto.', 0],
['Ctrl+G', 'Ctrl+G', 'Vai para uma linha pelo número.', 0],
['Ctrl+Shift+O', 'Cmd+Shift+O', 'Vai para uma função ou variável do arquivo.', 0],
['F12', 'F12', 'Vai para onde a função ou variável foi criada.', 0],
['F2', 'F2', 'Renomeia a variável ou função em todos os lugares.', 0],
['Ctrl+Tab', 'Ctrl+Tab', 'Troca entre os arquivos abertos.', 0],
['Ctrl+W', 'Cmd+W', 'Fecha o arquivo.', 0],
['Ctrl+Shift+T', 'Cmd+Shift+T', 'Reabre o arquivo que você fechou.', 0],
['Ctrl+\\', 'Cmd+\\', 'Divide o editor em dois, lado a lado.', 0],
['Ctrl+Shift+E', 'Cmd+Shift+E', 'Abre o Explorador de arquivos do projeto.', 0],
['Ctrl+Shift+X', 'Cmd+Shift+X', 'Abre as Extensões.', 0],
['Ctrl+Shift+G', 'Ctrl+Shift+G', 'Abre o Controle de Código (Git).', 0],
['Ctrl+Shift+M', 'Cmd+Shift+M', 'Mostra os problemas (erros e avisos) do código.', 0],
['F5', 'F5', 'Começa a depurar (rodar com o depurador).', 0],
['F9', 'F9', 'Marca ou desmarca um ponto de parada na linha.', 0]
]]
]},

{id:'linux', nome:'Linux e Terminal', sis:'l', nota:'Para Ubuntu com GNOME, a versão mais comum do Linux. Super é a tecla Windows. Os atalhos de Terminal também valem no Terminal do Mac.', grupos:[
['Ubuntu (GNOME)', [
['Super', 'Abre a Visão Geral: janelas abertas e a busca de apps.', 1],
['Super+A', 'Mostra todos os aplicativos.', 0],
['Ctrl+Alt+T', 'Abre o Terminal.', 1],
['Super+L', 'Bloqueia a tela.', 1],
['Super+D', 'Esconde todas as janelas e mostra a área de trabalho.', 0],
['Super+H', 'Minimiza a janela.', 0],
['Super+↑ / Super+↓', 'Maximiza ou restaura a janela.', 0],
['Super+← / Super+→', 'Encaixa a janela na metade esquerda ou direita.', 0],
['Super+PgUp / Super+PgDn', 'Troca de área de trabalho.', 0],
['Alt+Tab', 'Troca de app.', 1],
['Alt+`', 'Troca entre as janelas do mesmo app.', 0],
['Alt+F2', 'Abre a caixa para rodar um comando.', 0],
['Alt+F4', 'Fecha a janela.', 1],
['Super+V', 'Abre as notificações e o calendário.', 0],
['PrtScn', 'Abre a ferramenta de captura de tela.', 1],
['Alt+PrtScn', 'Tira print só da janela atual.', 0],
['Shift+PrtScn', 'Tira print da tela inteira.', 0],
['Ctrl+Alt+Delete', 'Abre a janela para encerrar a sessão.', 0]
]],
['Terminal', [
['Tab', 'Completa o nome do comando, pasta ou arquivo. Apertando duas vezes, mostra as opções.', 1],
['↑ / ↓', 'Volta pelos comandos que você já digitou.', 1],
['Ctrl+C', 'Interrompe o programa que está rodando. No terminal, Ctrl+C não copia!', 1],
['Ctrl+Shift+C / Ctrl+Shift+V', 'Copia e cola dentro do Terminal do Linux (no Mac, Cmd+C e Cmd+V).', 1],
['Ctrl+L', 'Limpa a tela (o mesmo que o comando clear).', 1],
['Ctrl+R', 'Busca nos comandos antigos: digite parte do comando e ele aparece.', 0],
['Ctrl+A / Ctrl+E', 'Vai para o começo ou o fim da linha.', 0],
['Ctrl+U', 'Apaga do cursor até o começo da linha.', 0],
['Ctrl+K', 'Apaga do cursor até o fim da linha.', 0],
['Ctrl+W', 'Apaga a palavra antes do cursor.', 0],
['Ctrl+D', 'Fecha o terminal (ou encerra a entrada de dados).', 0],
['Ctrl+Z', 'Pausa o programa e devolve o terminal (volte com o comando fg).', 0],
['Ctrl+Shift+T', 'Abre uma nova aba no Terminal do Ubuntu.', 0]
]]
]},

{id:'simb', nome:'Acentos e símbolos', sis:'wm', nota:'Windows com teclado brasileiro ABNT2. Os atalhos de Mac são para o teclado americano (US). Os códigos Alt+número precisam do teclado numérico, com o Num Lock ligado. AltGr é a tecla Alt da direita (ou Ctrl+Alt).', grupos:[
['Acentos', [
['´, a', 'Opt+E, a', 'Acento agudo: aperte o acento e depois a letra (á, é, í, ó, ú).', 1],
['Shift+´, a', 'Opt+`, a', 'Crase: à.', 1],
['~, a', 'Opt+N, a', 'Til: ã, õ.', 1],
['Shift+~, a', 'Opt+I, a', 'Circunflexo: â, ê, ô.', 1],
['Shift+6, u', 'Opt+U, u', 'Trema: ü.', 0],
['Ç', 'Opt+C', 'Cê-cedilha: no ABNT2 tem tecla própria. No teclado americano do Windows, use ´ e depois C.', 1],
['acento, Espaço', 'acento, Espaço', 'Para escrever só o acento sozinho (´ ~ ^), aperte o acento e depois o Espaço.', 0]
]],
['Símbolos no teclado ABNT2', [
['AltGr+Q', '-', 'Barra / (em notebooks sem a tecla da barra perto do Shift).', 1],
['AltGr+W', '-', 'Interrogação ? (em notebooks sem a tecla).', 0],
['AltGr+E', 'Opt+Shift+8', 'Símbolo de grau °.', 1],
['AltGr+1 / 2 / 3', '-', 'Números elevados: ¹ ² ³ (ex.: m²).', 1],
['AltGr+4', 'Opt+3', 'Libra £.', 0],
['AltGr+5', 'Opt+4', 'Centavo ¢.', 0],
['AltGr+6', 'Opt+L', 'Negação ¬.', 0],
['AltGr+Igual', 'Opt+6', 'Parágrafo §.', 0],
['AltGr+[', 'Opt+9', 'Ordinal feminino ª (1ª).', 0],
['AltGr+]', 'Opt+0', 'Ordinal masculino º (1º).', 0]
]],
['Códigos Alt (teclado numérico)', [
['Alt+0128', 'Opt+Shift+2', 'Euro €.', 0],
['Alt+0169', 'Opt+G', 'Copyright ©.', 0],
['Alt+0174', 'Opt+R', 'Marca registrada ®.', 0],
['Alt+0153', 'Opt+2', 'Marca comercial ™.', 0],
['Alt+0176', 'Opt+Shift+8', 'Grau °.', 0],
['Alt+0149', 'Opt+8', 'Marcador •.', 0],
['Alt+0150', 'Opt+Menos', 'Meia-risca –.', 0],
['Alt+0151', 'Opt+Shift+Menos', 'Travessão —.', 0],
['Alt+0177', 'Opt+Shift+Igual', 'Mais ou menos ±.', 0],
['Alt+0215', '-', 'Sinal de multiplicação ×.', 0],
['Alt+0247', 'Opt+/', 'Sinal de divisão ÷.', 0],
['Alt+0191', 'Opt+Shift+/', 'Interrogação invertida ¿ (espanhol).', 0],
['Alt+0161', 'Opt+1', 'Exclamação invertida ¡ (espanhol).', 0],
['Win+Ponto', 'Ctrl+Cmd+Espaço', 'Abre o painel de emojis e símbolos para achar qualquer outro.', 1]
]]
]}
];
