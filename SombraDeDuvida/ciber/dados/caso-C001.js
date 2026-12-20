/* Caso C001 — "O E-mail do Diretor". Só dados: o TecOS (../js/tecos.js e ../js/apps/) lê este objeto.
   Solução (não conte aos alunos!): Diego Farias, técnico de TI terceirizado, montou o servidor
   185.77.12.40 (página falsa de login + envio de e-mails). Em 15/12 o diretor Henrique digitou a senha
   na página falsa. Em 16/12, às 02h58, Diego entrou por SSH no servidor a partir do próprio notebook
   (NB-DIEGO-SUPORTE, 10.0.0.23), e às 03h12 o servidor entrou na conta do diretor e criou uma regra de
   encaminhamento. Em 17/12 mandou à financeira o pedido falso pelo domínio parecido cinza1og.com.br.
   Prova decisiva: a captura de rede com a sessão SSH do notebook dele para o servidor (e_ssh).

   Formato:
   - evidencias: o que o perito registra nas ferramentas. fichas: verbetes que a evidência libera.
   - conclusoes: ligar a + b no Relatório gera a conclusão (a e b podem ser evidências ou conclusões).
   - Cada ferramenta tem sua seção (correio, whois, dns, splunk, wireshark, nmap, virustotal, senhas,
     cyberchef, arquivos). Um item com "evidencia" dá aquela evidência quando o perito o encontra.
   - dicas: na ordem do caso; a primeira ainda não feita é a que o Tux dá. */
window.CASO_CIBER = {
  id: 'C001',
  titulo: 'O E-mail do Diretor',
  empresa: 'Cinza Logística',
  dificuldade: 'Médio',
  dataCaso: '18/12/2026',

  login: { usuario: 'perito.pc', senha: 'chuva2026', maquina: 'DELEGACIA-PC07' },

  introducao: {
    titulo: 'Delegacia de Porto Cinza · Crimes Digitais',
    paragrafos: [
      'Quinta-feira, 17/12, 14h20. Lúcia Prado, do financeiro da Cinza Logística, recebe um e-mail do diretor Henrique Valença: pagar hoje, até as 15h, R$ 180 mil ao fornecedor Transportes Teles, numa conta nova.',
      'Às 14h52 o dinheiro sai. Às 17h o verdadeiro Henrique, em viagem a Recife, liga perguntando que pagamento é esse. Ele nunca mandou e-mail nenhum.',
      'A empresa entregou à perícia cópias das caixas de e-mail, os registros de login, uma captura da rede do escritório e os arquivos do suporte. Está tudo no seu computador.',
      'Descubra como o golpe foi feito, quem está por trás dele e o que teria evitado tudo isso.'
    ]
  },

  perito: {
    nome: 'Tux',
    papel: 'Perito digital',
    boasVindas: 'Oi, parceiro! Eu sou o Tux, perito digital da delegacia. Tudo que a empresa entregou está nesse TecOS. Comece pela caixa de e-mail da vítima e me chame aqui no chat se travar. Ah: tudo que você achar, registre como evidência. Sem evidência, não tem relatório.'
  },

  suspeitos: [
    { id: 'bruno', nome: 'Bruno Saldanha', papel: 'Ex-analista de TI', bio: 'Demitido há dois meses depois de uma briga com o diretor. Saiu dizendo que "a segurança da empresa é uma piada".', cor: '#6b3a3a' },
    { id: 'diego', nome: 'Diego Farias', papel: 'Técnico de TI terceirizado', bio: 'Funcionário da TecNet Suporte, contratada depois da saída do Bruno. Tem acesso a quase tudo na rede.', cor: '#2f4f6b' },
    { id: 'kaua', nome: 'Kauã Mendes', papel: 'Estagiário', bio: 'Estagiário do administrativo há quatro meses. Vive com fone de ouvido e diz que "entende de computador".', cor: '#3a6b4a' },
    { id: 'marcos', nome: 'Marcos Teles', papel: 'Dono da Transportes Teles', bio: 'Fornecedor da Cinza Logística há oito anos. A conta que recebeu o dinheiro estava no nome da empresa dele.', cor: '#6b5a2f' }
  ],

  /* ---------------- EVIDÊNCIAS ---------------- */
  evidencias: {
    e_golpe: { nome: 'E-mail falso do "diretor"', fonte: 'TecMail', texto: 'O pedido de pagamento veio de cinza1og.com.br (com o número 1 no lugar da letra L), com urgência, pedido de segredo e uma conta bancária "nova".', fichas: ['engenharia', 'dominio', 'bec'] },
    e_cabecalho: { nome: 'Cabeçalho do e-mail falso', fonte: 'TecMail', texto: 'O e-mail saiu do IP 185.77.12.40, não dos servidores da empresa. As respostas iam para outro endereço (Reply-To) e não havia SPF nem DKIM.', fichas: ['cabecalho', 'spf'] },
    e_whois: { nome: 'Domínio recém-criado', fonte: 'WHOIS', texto: 'cinza1og.com.br foi registrado em 14/12/2026, três dias antes do golpe, com o dono escondido. Ele aponta para o IP 185.77.12.40.', fichas: ['whois'] },
    e_servidor: { nome: 'O servidor do golpe', fonte: 'Nmap', texto: 'O IP 185.77.12.40 tem um servidor de e-mail (mail.cinza1og.com.br), uma página "TecMail - Entrar na sua conta" e acesso remoto por SSH.', fichas: ['portas', 'ssh'] },
    e_login: { nome: 'Login das 03h12', fonte: 'Splunk', texto: 'Em 16/12, às 03h12, alguém entrou na conta do diretor a partir do IP 185.77.12.40 (Amsterdã, Linux). Acertou a senha na primeira tentativa.', fichas: ['logs'] },
    e_regra: { nome: 'Regra de encaminhamento', fonte: 'Splunk', texto: 'Às 03h14 a conta do diretor ganhou uma regra: copiar e-mails com "Teles" ou "pagamento" para contato@cinza1og.com.br.', fichas: ['regra'] },
    e_bruno: { nome: 'Tentativas do Bruno', fonte: 'Splunk', texto: 'Em 14/12 a conta antiga do Bruno tentou entrar três vezes, da casa dele em Porto Cinza. Falhou: a conta está desativada.', fichas: [] },
    e_isca: { nome: 'A isca: página falsa de login', fonte: 'CyberChef', texto: 'O link do e-mail "sua senha expira hoje", recebido pelo diretor em 15/12, escondia em Base64 o endereço http://185.77.12.40/login: uma página falsa para roubar senhas.', fichas: ['link', 'base64'] },
    e_senha: { nome: 'Senha fraca e repetida', fonte: 'John the Ripper', texto: 'A senha do diretor, Verao2024!, estava em dois vazamentos de outros sites e foi quebrada em menos de um segundo com uma lista de senhas comuns.', fichas: ['hash', 'dicionario', 'vazamento', 'reuso'] },
    e_sem2fa: { nome: 'Conta sem 2FA', fonte: 'Arquivos', texto: 'A conta do diretor não tinha verificação em duas etapas (2FA). Com a senha, qualquer um entrava.', fichas: ['doisfatores'] },
    e_ssh: { nome: 'Sessão SSH de madrugada', fonte: 'Wireshark', texto: 'Em 16/12, às 02h58, a máquina 10.0.0.23, dentro do escritório, abriu uma sessão SSH com o servidor 185.77.12.40 e ficou conectada por 19 minutos.', fichas: ['trafego'] },
    e_inventario: { nome: 'Quem é 10.0.0.23', fonte: 'Arquivos', texto: 'No inventário da rede, o IP 10.0.0.23 é o notebook NB-DIEGO-SUPORTE, usado só pelo técnico terceirizado Diego Farias.', fichas: ['ip'] },
    e_chamado: { nome: 'Chamado abafado', fonte: 'Arquivos', texto: 'Em 15/12 o estagiário Kauã avisou o suporte sobre um e-mail estranho de "senha expirando". Diego respondeu: "falso positivo, pode ignorar e apagar".', fichas: [] },
    e_boleto: { nome: 'Boleto adulterado', fonte: 'VirusTotal', texto: 'O boleto anexo ao e-mail falso não tem vírus, mas os dados do recebedor foram trocados: a conta foi aberta há cinco dias com documentos falsos no nome da Transportes Teles.', fichas: ['hash'] }
  },

  /* ---------------- CONCLUSÕES (Relatório) ---------------- */
  conclusoes: [
    { id: 'c_dominio', a: 'e_golpe', b: 'e_whois', nome: 'Domínio criado para o golpe', texto: 'Ninguém registra cinza1og.com.br três dias antes de um pedido de pagamento por acaso. O domínio foi feito para enganar quem lê rápido.' },
    { id: 'c_origem', a: 'e_cabecalho', b: 'e_servidor', nome: 'O e-mail saiu do servidor do golpe', texto: 'O cabeçalho mostra que o e-mail falso saiu de 185.77.12.40, e o Nmap mostra que essa máquina é um servidor de e-mail montado para o domínio falso.' },
    { id: 'c_invasao', a: 'e_isca', b: 'e_login', nome: 'A isca roubou a senha do diretor', texto: 'Em 15/12 o diretor digitou a senha na página falsa hospedada em 185.77.12.40. Na madrugada seguinte, o mesmo IP entrou na conta dele de primeira.' },
    { id: 'c_espiao', a: 'e_regra', b: 'e_golpe', nome: 'O golpista leu os e-mails do diretor', texto: 'Com a regra de encaminhamento, o golpista recebia os e-mails sobre a Teles. Por isso sabia o fornecedor, o valor, a data e que o diretor estava viajando.' },
    { id: 'c_porta', a: 'e_senha', b: 'e_sem2fa', nome: 'Uma porta escancarada', texto: 'Senha fraca, repetida em outros sites e sem verificação em duas etapas: bastou a senha para tomar a conta.' },
    { id: 'c_suporte', a: 'e_ssh', b: 'e_inventario', nome: 'O notebook do suporte falou com o servidor', texto: 'A sessão SSH das 02h58 saiu do notebook NB-DIEGO-SUPORTE, a máquina do técnico Diego Farias.' },
    { id: 'c_dono', a: 'c_suporte', b: 'c_origem', nome: 'Diego controla o servidor do golpe', texto: 'O notebook de Diego entrou por SSH no servidor do golpe às 02h58, e às 03h12 esse servidor invadiu a conta do diretor. Quem administra a máquina é Diego.' },
    { id: 'c_abafou', a: 'e_chamado', b: 'e_isca', nome: 'O alerta foi abafado', texto: 'O estagiário reportou a isca no mesmo dia. O técnico que mandou ignorar o alerta é justamente quem ganharia com o silêncio.' },
    { id: 'c_teles', a: 'e_boleto', b: 'e_golpe', nome: 'A Teles também é vítima', texto: 'A conta "nova" foi aberta com documentos falsos no nome da Transportes Teles. Marcos Teles não recebeu nada: usaram o nome da empresa dele.' },
    { id: 'c_bruno', a: 'e_bruno', b: 'e_login', nome: 'Bruno ficou de fora', texto: 'As tentativas do Bruno falharam, vieram da casa dele e eram na conta antiga. O acesso das 03h12 veio de outro lugar e acertou a senha do diretor de primeira.' }
  ],

  /* ---------------- FICHA DO PERITO ---------------- */
  fichasIniciais: ['phishing', 'ip', 'etica'],
  fichas: {
    phishing: { titulo: 'Phishing', resumo: 'Mensagem falsa que tenta fazer você entregar dados ou dinheiro.', texto: ['Phishing ("pescaria") é uma mensagem falsa, por e-mail, SMS ou WhatsApp, que se passa por alguém de confiança: banco, empresa, chefe ou amigo.', 'O objetivo é fazer a vítima clicar num link, abrir um anexo, digitar a senha ou fazer um pagamento.'], defesa: 'Desconfie de pressa, segredo e links. Na dúvida, procure a pessoa ou empresa por outro canal.' },
    engenharia: { titulo: 'Engenharia social', resumo: 'Manipular pessoas em vez de máquinas.', texto: ['Engenharia social é enganar a pessoa, não o computador. O golpista usa autoridade ("é o diretor"), urgência ("até as 15h") e segredo ("não comente com ninguém").', 'Esses gatilhos servem para a vítima agir antes de pensar.'], defesa: 'Urgência + segredo + dinheiro = pare e confirme.' },
    dominio: { titulo: 'Domínio parecido', resumo: 'Um endereço quase igual ao verdadeiro.', texto: ['Golpistas registram domínios que lembram o original: cinza1og.com.br no lugar de cinzalog.com.br, rn no lugar de m, letras trocadas ou com acento.', 'Lendo rápido, o cérebro "corrige" a diferença e a gente não percebe.'], defesa: 'Leia o endereço do remetente letra por letra, principalmente em pedidos de pagamento.' },
    bec: { titulo: 'Fraude do CEO (BEC)', resumo: 'Golpe que finge ser um chefe pedindo pagamento.', texto: ['Na fraude do CEO, ou BEC (Business Email Compromise), o golpista finge ser um diretor ou fornecedor e pede uma transferência urgente ou a troca de uma conta bancária.', 'É um dos golpes digitais que mais causam prejuízo às empresas no mundo, e quase nunca usa vírus: usa só a confiança.'], defesa: 'Troca de conta bancária ou pagamento fora do normal: confirme por telefone, com um número que você já tinha.' },
    cabecalho: { titulo: 'Cabeçalho do e-mail', resumo: 'A "ficha técnica" escondida de cada e-mail.', texto: ['Todo e-mail tem um cabeçalho que a gente não vê: por quais servidores ele passou (Received), quem enviou de verdade (Return-Path), para onde vão as respostas (Reply-To) e o resultado das verificações de autenticidade.', 'O nome que aparece no "De:" pode ser inventado. O cabeçalho é bem mais difícil de falsificar.'], defesa: 'No seu e-mail, procure a opção "Mostrar original" ou "Ver código-fonte".' },
    spf: { titulo: 'SPF, DKIM e DMARC', resumo: 'Os carimbos que provam quem enviou.', texto: ['SPF diz quais servidores podem enviar e-mails em nome de um domínio. DKIM é uma assinatura digital do e-mail. DMARC diz o que fazer quando os dois falham.', 'Um e-mail "da empresa" sem SPF e sem DKIM, ou com falha, merece desconfiança.'], defesa: 'Empresas devem configurar SPF, DKIM e DMARC para dificultar e-mails falsos em seu nome.' },
    whois: { titulo: 'WHOIS', resumo: 'O cartório dos domínios.', texto: ['WHOIS é uma consulta pública que mostra quando um domínio foi criado, por qual registrador e, às vezes, quem é o dono.', 'Domínio criado há poucos dias e usado em pedido de dinheiro é sinal forte de golpe. No Brasil, os domínios .br são registrados no Registro.br.'], defesa: 'Antes de confiar num site desconhecido, veja a idade do domínio.' },
    ip: { titulo: 'Endereço IP', resumo: 'O "endereço" de uma máquina na rede.', texto: ['Todo aparelho conectado tem um endereço IP. IPs como 10.0.0.23 ou 192.168.x.x são internos: só existem dentro de uma rede, como a do escritório.', 'IPs públicos, como 185.77.12.40, aparecem na internet e podem ser ligados a um provedor e a um país.'], defesa: 'Na perícia, ligar um IP interno a um aparelho (inventário, DHCP) mostra de qual máquina algo saiu.' },
    etica: { titulo: 'Perícia com autorização', resumo: 'Investigar sistemas dos outros sem permissão é crime.', texto: ['Tudo neste TecOS foi entregue pela empresa ou liberado por mandado judicial. Sem autorização, entrar em contas, varrer servidores ou interceptar redes é crime no Brasil (Lei 12.737/2012, a "Lei Carolina Dieckmann").', 'Ferramentas como Nmap e Wireshark são usadas todos os dias por profissionais de segurança, sempre com permissão.'], defesa: 'Hacker ético só testa o que tem permissão por escrito para testar.' },
    logs: { titulo: 'Logs (registros)', resumo: 'O diário de tudo que acontece num sistema.', texto: ['Logs são registros automáticos: quem entrou, quando, de qual IP e com qual aparelho. Ferramentas como o Splunk juntam milhões de linhas e permitem pesquisar nelas.', 'Um login de madrugada, de outro país e de um aparelho desconhecido é um alerta clássico.'], defesa: 'Ative os alertas de "novo acesso" da sua conta e leia quando chegarem.' },
    regra: { titulo: 'Regra de encaminhamento', resumo: 'O espião que fica dentro da caixa de e-mail.', texto: ['Depois de invadir uma conta, o golpista costuma criar uma regra que copia ou esconde certos e-mails. Assim ele acompanha as conversas sem precisar entrar de novo.', 'É assim que ele descobre fornecedores, valores e datas para montar um pedido falso convincente.'], defesa: 'De vez em quando, confira as regras e os encaminhamentos da sua caixa de e-mail.' },
    link: { titulo: 'Link disfarçado', resumo: 'O texto do link não é o destino do link.', texto: ['Num e-mail, o texto azul pode dizer "tecmail.com/renovar" e levar para um endereço totalmente diferente.', 'Golpistas também escondem o destino verdadeiro dentro do link, codificado, para enganar filtros e pessoas.'], defesa: 'Passe o mouse sobre o link (ou segure o dedo no celular) e leia o endereço real antes de clicar.' },
    base64: { titulo: 'Base64 e codificação de URL', resumo: 'Disfarce, não segredo.', texto: ['Base64 transforma qualquer dado em letras e números (aHR0cDov... é "http://"). A codificação de URL troca símbolos por códigos como %3D (que é o sinal "=").', 'Isso não é criptografia: qualquer um decodifica em segundos, com uma ferramenta como o CyberChef.'], defesa: 'Codificar não protege nada. Senha e dado sensível precisam de criptografia de verdade.' },
    hash: { titulo: 'Hash', resumo: 'A impressão digital de um arquivo ou senha.', texto: ['Um hash é um código calculado a partir do conteúdo: mudou uma vírgula, muda o hash inteiro. Por isso serve para identificar arquivos, como no VirusTotal.', 'Sites guardam o hash da senha, não a senha. Se o banco de dados vaza, o atacante tenta adivinhar quais senhas geram aqueles hashes.'], defesa: 'Hash bom para senhas é lento e usa "sal" (bcrypt, Argon2). MD5 e SHA-1 puros são fáceis de atacar.' },
    dicionario: { titulo: 'Ataque de dicionário', resumo: 'Testar milhões de senhas comuns.', texto: ['Ferramentas como o John the Ripper testam listas com milhões de senhas reais já vazadas e as variações delas: Verao2024!, Verao2025!, Inverno2024!...', 'Senhas com palavra + ano + símbolo parecem fortes, mas estão no topo dessas listas.'], defesa: 'Use frases longas e únicas, como "chuva-azul-pinguim-cafe", ou um gerenciador de senhas.' },
    vazamento: { titulo: 'Vazamento de dados', resumo: 'Quando o banco de dados de um site cai na rede.', texto: ['Sites são invadidos e os e-mails e senhas dos usuários acabam publicados. O serviço Have I Been Pwned mostra em quais vazamentos um e-mail apareceu.', 'Se você usa a mesma senha em vários lugares, um vazamento num site pequeno abre todos os outros.'], defesa: 'Confira seu e-mail no Have I Been Pwned e troque a senha de onde ela se repetir.' },
    reuso: { titulo: 'Reuso de senha', resumo: 'Uma chave para todas as portas.', texto: ['Reusar a senha significa que, quando um site vaza, o atacante testa a mesma senha em e-mail, banco e redes sociais. Isso tem nome: credential stuffing.', 'O diretor usava Verao2024! na academia, numa loja online e no e-mail da empresa.'], defesa: 'Uma senha diferente para cada conta. Um gerenciador de senhas lembra todas por você.' },
    doisfatores: { titulo: 'Verificação em duas etapas (2FA)', resumo: 'Senha + algo que só você tem.', texto: ['Com o 2FA, além da senha o sistema pede um código do celular, um aplicativo autenticador ou uma chave física.', 'Mesmo que o golpista tenha a senha, ele para nesse segundo passo. Teria barrado o login das 03h12.'], defesa: 'Ative o 2FA no e-mail, no banco e nas redes sociais. Prefira aplicativo autenticador a SMS.' },
    portas: { titulo: 'Portas e varredura', resumo: 'As "portas" de serviço de um servidor.', texto: ['Cada serviço de um servidor escuta numa porta: 22 é SSH (acesso remoto), 25 é envio de e-mail (SMTP), 80 e 443 são sites (HTTP e HTTPS).', 'O Nmap descobre quais portas estão abertas e o que roda em cada uma. Fazer isso sem autorização é ilegal.'], defesa: 'Servidores devem deixar abertas só as portas de que realmente precisam.' },
    ssh: { titulo: 'SSH', resumo: 'O controle remoto seguro de um servidor.', texto: ['SSH é um jeito seguro e criptografado de controlar um computador a distância pelo terminal. Quem tem acesso SSH a um servidor normalmente é quem o administra.', 'O conteúdo da sessão é criptografado, mas a rede ainda vê quem conectou em quem, quando e por quanto tempo.'], defesa: 'Proteja o SSH com chaves no lugar de senhas e limite quem pode se conectar.' },
    trafego: { titulo: 'Captura de tráfego', resumo: 'O raio-X da rede.', texto: ['Ferramentas como o Wireshark registram os pacotes que passam pela rede: origem, destino, protocolo, horário e tamanho.', 'Mesmo sem ler o conteúdo criptografado, dá para ver quem conversou com quem e quando, e isso costuma resolver casos.'], defesa: 'Empresas guardam capturas e logs de rede justamente para investigar incidentes depois.' }
  },

  /* ---------------- TECMAIL (caixas entregues pela empresa) ---------------- */
  correio: {
    contas: [
      {
        id: 'lucia', nome: 'Lúcia Prado', email: 'lucia.prado@cinzalog.com.br', papel: 'Financeiro',
        emails: [
          {
            id: 'm_golpe', importante: true,
            de: { nome: 'Henrique Valença', email: 'henrique.valenca@cinza1og.com.br' }, deSinal: 'remetente',
            para: 'lucia.prado@cinzalog.com.br', data: '17/12/2026 14:20', assunto: 'URGENTE: pagamento Teles',
            corpo: [
              'Lúcia, boa tarde.\n\n',
              { s: 'urgencia', t: 'Preciso que você pague HOJE, até as 15h, a fatura de dezembro da Transportes Teles (R$ 180.000,00).' },
              ' Se atrasar, perdemos o contrato do porto.\n\n',
              { s: 'conta', t: 'O Marcos me avisou que eles trocaram de banco: use a conta nova que está no boleto em anexo.' },
              '\n\n',
              { s: 'sigilo', t: 'Não comente com ninguém por enquanto e não precisa me ligar, estou numa reunião longa aqui em Recife.' },
              ' Só me responda quando estiver feito.\n\nObrigado,\nHenrique Valença\nDiretor-geral · Cinza Logística'
            ],
            anexos: [{ nome: 'boleto_teles_dez.pdf', tamanho: '84 KB' }],
            sinais: {
              remetente: 'O endereço é cinza1og.com.br, com o número 1 no lugar da letra L. Não é o domínio da empresa.',
              urgencia: 'Prazo apertado e ameaça ("perdemos o contrato") servem para a vítima agir sem pensar.',
              conta: 'Troca de conta bancária por e-mail é o sinal clássico da fraude do CEO.',
              sigilo: 'Pedir segredo e dizer "não me ligue" impede justamente a confirmação que acabaria com o golpe.'
            },
            evidencia: 'e_golpe',
            cabecalho: {
              linhas: [
                { t: 'Return-Path: <envio@cinza1og.com.br>' },
                { t: 'Received: from mail.cinza1og.com.br (185.77.12.40) by mx.cinzalog.com.br; Thu, 17 Dec 2026 14:20:07 -0300', alerta: 'O e-mail saiu do IP 185.77.12.40, que não é um servidor da Cinza Logística.' },
                { t: 'From: "Henrique Valença" <henrique.valenca@cinza1og.com.br>' },
                { t: 'Reply-To: <henrique.valenca.dir@tecmail-pessoal.com>', alerta: 'As respostas não vão para o remetente, e sim para um e-mail pessoal gratuito.' },
                { t: 'To: lucia.prado@cinzalog.com.br' },
                { t: 'Subject: URGENTE: pagamento Teles' },
                { t: 'Authentication-Results: mx.cinzalog.com.br; spf=none (cinza1og.com.br não publica SPF); dkim=none; dmarc=none', alerta: 'Sem SPF e sem DKIM: nada garante quem enviou esta mensagem.' },
                { t: 'Message-ID: <20261217142007.4f1c@mail.cinza1og.com.br>' },
                { t: 'X-Mailer: PHPMailer 6.9' }
              ],
              evidencia: 'e_cabecalho'
            }
          },
          {
            id: 'm_banco', de: { nome: 'Banco Porto Seguro Digital', email: 'avisos@bancoportodigital.com.br' }, para: 'lucia.prado@cinzalog.com.br',
            data: '17/12/2026 14:52', assunto: 'Comprovante: transferência realizada',
            corpo: ['Transferência realizada com sucesso.\n\nValor: R$ 180.000,00\nFavorecido: TELES TRANSP LTDA\nBanco: Banco Ágil S.A. · Ag. 0001 · Conta 99821-3\nData: 17/12/2026 14:52\n\nEste é um e-mail automático.']
          },
          {
            id: 'm_fatura', de: { nome: 'Transportes Teles · Financeiro', email: 'financeiro@transportesteles.com.br' }, para: 'lucia.prado@cinzalog.com.br',
            data: '10/12/2026 09:05', assunto: 'Fatura de dezembro - Transportes Teles',
            corpo: ['Prezada Lúcia,\n\nSegue a fatura de dezembro, com vencimento em 22/12. Os dados bancários são os de sempre (Banco do Porto, Ag. 0412, Conta 10233-7).\n\nAtenciosamente,\nMarcos Teles']
            , anexos: [{ nome: 'boleto_teles_nov.pdf', tamanho: '79 KB' }]
          },
          {
            id: 'm_reuniao', de: { nome: 'Henrique Valença', email: 'henrique.valenca@cinzalog.com.br' }, para: 'equipe@cinzalog.com.br',
            data: '13/12/2026 18:40', assunto: 'Viagem a Recife',
            corpo: ['Pessoal,\n\nDe 15 a 19/12 estarei em Recife, na feira de logística portuária. Qualquer pagamento fora do normal, me liguem no celular, como sempre.\n\nAbraço,\nHenrique']
          }
        ]
      },
      {
        id: 'henrique', nome: 'Henrique Valença', email: 'henrique.valenca@cinzalog.com.br', papel: 'Diretor-geral',
        emails: [
          {
            id: 'm_alerta', importante: true,
            de: { nome: 'TecMail Segurança', email: 'seguranca@tecmail-suporte.net' }, deSinal: 'remetente',
            para: 'henrique.valenca@cinzalog.com.br', data: '15/12/2026 09:30', assunto: 'Sua senha expira hoje',
            corpo: [
              'Olá, Henrique.\n\n',
              { s: 'urgencia', t: 'Sua senha do TecMail expira HOJE. Se não renovar em 2 horas, sua caixa será bloqueada e as mensagens apagadas.' },
              '\n\nPara manter o acesso, confirme sua senha atual no link abaixo:\n\n',
              { link: 'http://login-verifica.net/r?r=aHR0cDovLzE4NS43Ny4xMi40MC9sb2dpbj9yZWY9cmVub3Zhcg%3D%3D', t: 'https://tecmail.com/renovar-senha', s: 'link' },
              '\n\nEquipe de Segurança TecMail'
            ],
            sinais: {
              remetente: 'tecmail-suporte.net não é o domínio do TecMail. Qualquer um pode registrar um nome assim.',
              urgencia: 'Ameaça de bloqueio em 2 horas: pressão para clicar sem pensar.',
              link: 'O texto mostra tecmail.com, mas o link leva para login-verifica.net. Ninguém de verdade pede para você "confirmar a senha atual".'
            }
          },
          {
            id: 'm_novoacesso', de: { nome: 'TecMail', email: 'no-reply@tecmail.com' }, para: 'henrique.valenca@cinzalog.com.br',
            data: '16/12/2026 03:12', assunto: 'Novo acesso à sua conta',
            corpo: ['Detectamos um novo acesso à sua conta.\n\nQuando: 16/12/2026 03:12\nAparelho: Linux · navegador desconhecido\nLocal aproximado: Amsterdã, Holanda\n\nSe não foi você, troque sua senha agora e ative a verificação em duas etapas.\n\n(Esta mensagem não foi lida.)']
          },
          {
            id: 'm_teles', de: { nome: 'Transportes Teles · Financeiro', email: 'financeiro@transportesteles.com.br' }, para: 'henrique.valenca@cinzalog.com.br',
            data: '10/12/2026 09:06', assunto: 'Cópia: fatura de dezembro (R$ 180.000,00)',
            corpo: ['Henrique, para seu conhecimento: a fatura de dezembro, de R$ 180.000,00, foi enviada à Lúcia. Vencimento em 22/12.\n\nMarcos Teles']
          },
          {
            id: 'm_auto', de: { nome: 'Henrique Valença', email: 'henrique.valenca@cinzalog.com.br' }, para: '(resposta automática)',
            data: '15/12/2026 08:00', assunto: 'Resposta automática: fora do escritório',
            corpo: ['Estou em Recife até 19/12, com acesso limitado ao e-mail. Assuntos urgentes: falar com a Lúcia Prado no financeiro.']
          }
        ]
      }
    ]
  },

  /* ---------------- WHOIS ---------------- */
  whois: {
    'cinza1og.com.br': { evidencia: 'e_whois', alerta: 'Criado há 3 dias antes do golpe e com o dono escondido.', linhas: [['domain', 'cinza1og.com.br'], ['owner', 'Proteção de privacidade (dono oculto)'], ['created', '14/12/2026 22:07'], ['expires', '14/12/2027'], ['nserver', 'ns1.nuvemrapida.net'], ['A (IP)', '185.77.12.40'], ['status', 'published']] },
    'cinzalog.com.br': { linhas: [['domain', 'cinzalog.com.br'], ['owner', 'Cinza Logística Ltda.'], ['created', '03/05/2009'], ['expires', '03/05/2027'], ['nserver', 'ns1.cinzalog.com.br'], ['A (IP)', '200.155.40.10'], ['status', 'published']] },
    'login-verifica.net': { alerta: 'Criado dois dias antes da isca, no mesmo IP do domínio falso.', linhas: [['domain', 'login-verifica.net'], ['registrant', 'REDACTED FOR PRIVACY'], ['created', '13/12/2026 21:40'], ['registrar', 'NamePronto Inc.'], ['A (IP)', '185.77.12.40']] },
    'tecmail-suporte.net': { alerta: 'Domínio que imita o TecMail, criado há poucos dias.', linhas: [['domain', 'tecmail-suporte.net'], ['registrant', 'REDACTED FOR PRIVACY'], ['created', '13/12/2026 21:52'], ['registrar', 'NamePronto Inc.'], ['A (IP)', '185.77.12.40']] },
    'tecmail.com': { linhas: [['domain', 'tecmail.com'], ['registrant', 'TecMail Comunicações S.A.'], ['created', '22/08/2004'], ['registrar', 'Registro Seguro Ltda.']] },
    'tecmail-pessoal.com': { linhas: [['domain', 'tecmail-pessoal.com'], ['registrant', 'TecMail Comunicações S.A.'], ['created', '11/02/2012'], ['observação', 'Serviço de e-mail gratuito: qualquer pessoa cria uma conta.']] },
    'transportesteles.com.br': { linhas: [['domain', 'transportesteles.com.br'], ['owner', 'Transportes Teles Ltda.'], ['created', '19/07/2011'], ['nserver', 'ns1.hostporto.com.br']] },
    '185.77.12.40': { alerta: 'Servidor alugado no exterior, pago com cartão pré-pago.', linhas: [['inetnum', '185.77.12.0 - 185.77.12.255'], ['netname', 'NUVEMRAPIDA-VPS'], ['descr', 'NuvemRápida VPS · servidores virtuais'], ['country', 'NL (Amsterdã)'], ['cliente', 'Contrato aberto em 12/12/2026 com cartão pré-pago'], ['abuse', 'abuse@nuvemrapida.net']] },
    '177.23.9.110': { linhas: [['inetnum', '177.23.0.0 - 177.23.255.255'], ['owner', 'FibraPorto Telecom'], ['country', 'BR (Porto Cinza)'], ['observação', 'Internet residencial']] }
  },
  dns: {
    'cinza1og.com.br': '185.77.12.40', 'mail.cinza1og.com.br': '185.77.12.40', 'login-verifica.net': '185.77.12.40', 'tecmail-suporte.net': '185.77.12.40',
    'cinzalog.com.br': '200.155.40.10', 'mx.cinzalog.com.br': '200.155.40.11', 'tecmail.com': '93.184.20.15', 'transportesteles.com.br': '201.20.88.7'
  },

  /* ---------------- SPLUNK (registros de login do TecMail) ---------------- */
  splunk: {
    indice: 'tecmail_auth',
    campos: ['hora', 'usuario', 'evento', 'ip', 'local', 'aparelho'],
    linhas: [
      { hora: '14/12 08:12', usuario: 'henrique.valenca', evento: 'login_ok', ip: '200.155.40.20', local: 'Porto Cinza (escritório)', aparelho: 'Windows · Edge' },
      { hora: '14/12 09:01', usuario: 'lucia.prado', evento: 'login_ok', ip: '200.155.40.20', local: 'Porto Cinza (escritório)', aparelho: 'Windows · Chrome' },
      { hora: '14/12 19:44', usuario: 'bruno.saldanha', evento: 'login_falha', ip: '177.23.9.110', local: 'Porto Cinza (residencial)', aparelho: 'Windows · Firefox', evidencia: 'e_bruno', nota: 'Conta desativada em outubro.' },
      { hora: '14/12 19:45', usuario: 'bruno.saldanha', evento: 'login_falha', ip: '177.23.9.110', local: 'Porto Cinza (residencial)', aparelho: 'Windows · Firefox', evidencia: 'e_bruno', nota: 'Conta desativada em outubro.' },
      { hora: '14/12 19:47', usuario: 'bruno.saldanha', evento: 'login_falha', ip: '177.23.9.110', local: 'Porto Cinza (residencial)', aparelho: 'Windows · Firefox', evidencia: 'e_bruno', nota: 'Conta desativada em outubro.' },
      { hora: '15/12 07:58', usuario: 'henrique.valenca', evento: 'login_ok', ip: '189.40.77.3', local: 'Recife (hotel)', aparelho: 'iPhone · Safari' },
      { hora: '15/12 09:02', usuario: 'kaua.mendes', evento: 'login_ok', ip: '200.155.40.20', local: 'Porto Cinza (escritório)', aparelho: 'Windows · Chrome' },
      { hora: '15/12 09:15', usuario: 'diego.farias', evento: 'login_ok', ip: '200.155.40.20', local: 'Porto Cinza (escritório)', aparelho: 'Linux · Firefox' },
      { hora: '15/12 09:34', usuario: 'henrique.valenca', evento: 'login_ok', ip: '189.40.77.3', local: 'Recife (hotel)', aparelho: 'iPhone · Safari', nota: 'Quatro minutos depois do e-mail "sua senha expira hoje".' },
      { hora: '16/12 03:12', usuario: 'henrique.valenca', evento: 'login_ok', ip: '185.77.12.40', local: 'Amsterdã, Holanda', aparelho: 'Linux · python-requests', evidencia: 'e_login', nota: 'Primeira tentativa, senha correta, sem 2FA.' },
      { hora: '16/12 03:14', usuario: 'henrique.valenca', evento: 'regra_criada', ip: '185.77.12.40', local: 'Amsterdã, Holanda', aparelho: 'Linux · python-requests', evidencia: 'e_regra', nota: 'Regra: se contém "Teles" ou "pagamento" → encaminhar para contato@cinza1og.com.br' },
      { hora: '16/12 08:30', usuario: 'lucia.prado', evento: 'login_ok', ip: '200.155.40.20', local: 'Porto Cinza (escritório)', aparelho: 'Windows · Chrome' },
      { hora: '17/12 10:05', usuario: 'henrique.valenca', evento: 'login_ok', ip: '189.40.77.3', local: 'Recife (hotel)', aparelho: 'iPhone · Safari' },
      { hora: '17/12 14:31', usuario: 'lucia.prado', evento: 'email_enviado', ip: '200.155.40.20', local: 'Porto Cinza (escritório)', aparelho: 'Windows · Chrome', nota: 'Resposta "Pagamento feito" enviada para henrique.valenca.dir@tecmail-pessoal.com' },
      { hora: '17/12 17:02', usuario: 'henrique.valenca', evento: 'senha_alterada', ip: '189.40.77.3', local: 'Recife (hotel)', aparelho: 'iPhone · Safari' }
    ]
  },

  /* ---------------- WIRESHARK (captura da rede do escritório) ---------------- */
  wireshark: {
    arquivo: 'rede_escritorio_16-12.pcap',
    descricao: 'Captura da rede interna, 16/12/2026 das 00h00 às 06h00 (fornecida pela empresa)',
    pacotes: [
      { n: 1, hora: '00:00:04', origem: '10.0.0.5', destino: '10.0.0.255', proto: 'NBNS', porta: 137, info: 'Name query NB SERVIDOR-ARQ' },
      { n: 2, hora: '00:41:10', origem: '10.0.0.12', destino: '10.0.0.1', proto: 'DHCP', porta: 67, info: 'DHCP Request · host IMPRESSORA-2ANDAR' },
      { n: 3, hora: '01:40:22', origem: '10.0.0.23', destino: '10.0.0.1', proto: 'DHCP', porta: 67, info: 'DHCP Request · host NB-DIEGO-SUPORTE', evidencia: 'e_inventario', nota: 'O aparelho que pegou o IP 10.0.0.23 se apresentou como NB-DIEGO-SUPORTE.' },
      { n: 4, hora: '01:41:03', origem: '10.0.0.23', destino: '10.0.0.5', proto: 'SMB2', porta: 445, info: 'Tree Connect \\\\SERVIDOR-ARQ\\backup' },
      { n: 5, hora: '01:42:17', origem: '10.0.0.23', destino: '10.0.0.5', proto: 'SMB2', porta: 445, info: 'Write Request backup_dez.zip (2,1 GB)' },
      { n: 6, hora: '02:15:40', origem: '10.0.0.12', destino: '10.0.0.5', proto: 'SNMP', porta: 161, info: 'get-response sysUpTime' },
      { n: 7, hora: '02:57:51', origem: '10.0.0.23', destino: '10.0.0.1', proto: 'DNS', porta: 53, info: 'Standard query A painel.nuvemrapida.net' },
      { n: 8, hora: '02:58:02', origem: '10.0.0.23', destino: '185.77.12.40', proto: 'SSH', porta: 22, info: 'Client: SSH-2.0-OpenSSH_9.6 · Key Exchange Init', evidencia: 'e_ssh', nota: 'Uma máquina de dentro do escritório abriu SSH com o servidor do golpe.' },
      { n: 9, hora: '02:58:03', origem: '185.77.12.40', destino: '10.0.0.23', proto: 'SSH', porta: 22, info: 'Server: SSH-2.0-OpenSSH_9.6 · New Keys', evidencia: 'e_ssh', nota: 'O servidor do golpe respondeu e a sessão SSH começou.' },
      { n: 10, hora: '03:11:58', origem: '10.0.0.23', destino: '185.77.12.40', proto: 'SSH', porta: 22, info: 'Encrypted packet (len=212)', evidencia: 'e_ssh', nota: 'Comando enviado ao servidor 14 segundos antes do login na conta do diretor.' },
      { n: 11, hora: '03:17:09', origem: '10.0.0.23', destino: '185.77.12.40', proto: 'SSH', porta: 22, info: 'Disconnect · sessão de 19 min', evidencia: 'e_ssh', nota: 'Fim da sessão SSH.' },
      { n: 12, hora: '03:40:00', origem: '10.0.0.5', destino: '10.0.0.255', proto: 'NBNS', porta: 137, info: 'Name query NB SERVIDOR-ARQ' },
      { n: 13, hora: '04:02:31', origem: '10.0.0.41', destino: '10.0.0.1', proto: 'DHCP', porta: 67, info: 'DHCP Request · host PC-ESTAGIO (Wake-on-LAN, atualização)' },
      { n: 14, hora: '04:03:12', origem: '10.0.0.41', destino: '23.45.10.8', proto: 'TLS', porta: 443, info: 'Client Hello · SNI update.tecos.com' },
      { n: 15, hora: '05:30:44', origem: '10.0.0.12', destino: '10.0.0.5', proto: 'SNMP', porta: 161, info: 'get-response sysUpTime' }
    ]
  },

  /* ---------------- NMAP ---------------- */
  nmap: {
    '185.77.12.40': {
      host: 'mail.cinza1og.com.br', evidencia: 'e_servidor',
      portas: [
        { porta: '22/tcp', estado: 'open', servico: 'ssh', versao: 'OpenSSH 9.6 (Ubuntu)' },
        { porta: '25/tcp', estado: 'open', servico: 'smtp', versao: 'Postfix smtpd · banner: mail.cinza1og.com.br' },
        { porta: '80/tcp', estado: 'open', servico: 'http', versao: 'nginx 1.24 · redireciona para /login' },
        { porta: '443/tcp', estado: 'open', servico: 'https', versao: 'nginx 1.24 · título: "TecMail - Entrar na sua conta"' },
        { porta: '3306/tcp', estado: 'filtered', servico: 'mysql', versao: '' }
      ]
    },
    'cinzalog.com.br': {
      host: 'cinzalog.com.br',
      portas: [
        { porta: '80/tcp', estado: 'open', servico: 'http', versao: 'Apache 2.4 · redireciona para https' },
        { porta: '443/tcp', estado: 'open', servico: 'https', versao: 'Apache 2.4 · site institucional' }
      ]
    },
    '10.0.0.23': { host: 'NB-DIEGO-SUPORTE', offline: 'Host parece desligado (o notebook foi apreendido pela polícia).' }
  },

  /* ---------------- VIRUSTOTAL ---------------- */
  virustotal: [
    {
      chaves: ['boleto_teles_dez.pdf', 'e3b9f1c07a42d85f'], nome: 'boleto_teles_dez.pdf', tipo: 'PDF', sha256: 'e3b9f1c07a42d85f9b6d1c2a7e04f8d3b5a9c6e1f20d4b7a8c3e5f9a1b2d6c4e8',
      deteccoes: '0/64', veredito: 'Sem vírus · dados adulterados', nivel: 'alerta', evidencia: 'e_boleto',
      detalhes: ['Nenhum antivírus detectou código malicioso: o golpe não precisa de vírus.', 'Comparado com o boleto de novembro, o beneficiário mudou: Banco Ágil S.A., Ag. 0001, Conta 99821-3.', 'Consulta ao banco (via mandado): conta aberta em 12/12/2026 com documentos falsos em nome da Transportes Teles.', 'Metadados: criado com "LibreOffice 7.6" em 16/12/2026 23:48.']
    },
    {
      chaves: ['boleto_teles_nov.pdf', '7a1c0e93bb2f4d61'], nome: 'boleto_teles_nov.pdf', tipo: 'PDF', sha256: '7a1c0e93bb2f4d61c8e5a0b3f7d2e9c4a6b1f8d0e3c7a5b2f9e1d4c6a8b0e2f7',
      deteccoes: '0/64', veredito: 'Limpo', nivel: 'ok',
      detalhes: ['Boleto legítimo da Transportes Teles.', 'Beneficiário: Banco do Porto, Ag. 0412, Conta 10233-7 (a conta de sempre).']
    },
    {
      chaves: ['login-verifica.net', 'aHR0cDovLzE4NS43Ny4xMi40MC9sb2dpbj9yZWY9cmVub3Zhcg'], nome: 'http://login-verifica.net/r?r=aHR0cDovL…', tipo: 'URL',
      deteccoes: '17/90', veredito: 'Phishing', nivel: 'perigo',
      detalhes: ['17 serviços classificam este link como phishing.', 'O link é um redirecionador: o destino real está escondido no parâmetro r=, codificado.', 'Dica do VirusTotal: o valor termina em %3D%3D. Isso parece codificação de URL por cima de Base64. Experimente o CyberChef.']
    },
    {
      chaves: ['185.77.12.40'], nome: '185.77.12.40', tipo: 'Endereço IP',
      deteccoes: '9/90', veredito: 'Malicioso', nivel: 'perigo',
      detalhes: ['Hospeda uma página que imita o login do TecMail.', 'Domínios ligados: cinza1og.com.br, login-verifica.net, tecmail-suporte.net.', 'Provedor: NuvemRápida VPS (Holanda).']
    },
    {
      chaves: ['cinza1og.com.br', 'tecmail-suporte.net', 'tecmail-pessoal.com'], nome: 'domínio suspeito', tipo: 'Domínio',
      deteccoes: '6/90', veredito: 'Suspeito', nivel: 'alerta',
      detalhes: ['Domínio novo ou de uso gratuito, ligado a mensagens que imitam a Cinza Logística e o TecMail.', 'Para saber quando foi criado e para onde aponta, use o WHOIS.']
    },
    {
      chaves: ['cinzalog.com.br', 'tecmail.com', 'transportesteles.com.br'], nome: 'domínio conhecido', tipo: 'Domínio',
      deteccoes: '0/90', veredito: 'Limpo', nivel: 'ok', detalhes: ['Domínio antigo, sem histórico de golpes.']
    }
  ],

  /* ---------------- SENHAS (Have I Been Pwned + John the Ripper) ---------------- */
  senhas: {
    'henrique.valenca@cinzalog.com.br': {
      vazamentos: [{ nome: 'CinzaFit Academia', data: 'mar/2024', dados: 'e-mails, senhas (SHA-1 sem sal)' }, { nome: 'LojaBarata.com', data: 'set/2025', dados: 'e-mails, senhas, telefones' }],
      hash: '6d0f3a9c2b7e1f84a5c0d9e2b3f7a1c4d8e6b0f2', formato: 'raw-sha1', senha: 'Verao2024!', tentativas: 18342, tempo: '0,4 s', regra: 'palavra comum + ano + "!"',
      evidencia: 'e_senha'
    },
    'lucia.prado@cinzalog.com.br': { vazamentos: [], hash: '$argon2id$v=19$m=65536$c2FsdHlj…', formato: 'argon2id', senha: null },
    'kaua.mendes@cinzalog.com.br': {
      vazamentos: [{ nome: 'GameZone Fórum', data: 'jan/2023', dados: 'apelidos, e-mails, senhas (MD5)' }],
      hash: '3f2b9e0d7a1c84f6b5e2d9a0c3f71b4e', formato: 'raw-md5', senha: 'kaua123', tentativas: 212, tempo: '0,01 s', regra: 'nome + 123',
      nota: 'Senha antiga de um fórum de jogos. Não é a senha do e-mail da empresa, mas o Kauã precisa trocar já!'
    },
    'diego.farias@tecnetsuporte.com.br': { vazamentos: [], hash: '$2b$12$Q9mF4…', formato: 'bcrypt', senha: null }
  },

  /* ---------------- CYBERCHEF ---------------- */
  cyberchef: {
    gatilhos: [{ contem: '185.77.12.40/login', evidencia: 'e_isca' }]
  },

  /* ---------------- ARQUIVOS ---------------- */
  arquivos: {
    nome: '/', filhos: [
      { nome: 'caso', filhos: [
        { nome: 'LEIA-ME.txt', conteudo: 'CASO C001 · Fraude na Cinza Logística\n\nO que a empresa entregou:\n- Caixas de e-mail da Lúcia (financeiro) e do Henrique (diretor) → TecMail\n- Registros de login do TecMail (índice tecmail_auth) → Splunk\n- Captura da rede do escritório, madrugada de 16/12 → Wireshark\n- Pasta /empresa com inventário, chamados e contas\n\nO notebook do técnico terceirizado foi apreendido e está desligado.\n\nPergunta: quem fez, como fez e o que teria evitado?' },
        { nome: 'mandado.txt', conteudo: 'PODER JUDICIÁRIO · COMARCA DE PORTO CINZA\nMandado nº 4471/2026\n\nAutoriza a Delegacia de Crimes Digitais a analisar as contas, os registros e a rede da Cinza Logística, e a examinar os servidores e domínios ligados à fraude de 17/12/2026, incluindo o IP 185.77.12.40.\n\n(Sem esta autorização, varrer ou acessar sistemas de terceiros seria crime.)' },
        { nome: 'depoimentos', filhos: [
          { nome: 'lucia_prado.txt', conteudo: 'LÚCIA PRADO (financeiro)\n"O e-mail tinha o nome do Henrique, a assinatura dele, falava da fatura certa da Teles. Ele tinha avisado que estava em Recife. Eu respondi \'feito\' e ninguém respondeu mais. Só fui olhar o endereço com calma depois."' },
          { nome: 'henrique_valenca.txt', conteudo: 'HENRIQUE VALENÇA (diretor-geral)\n"No dia 15, de manhã, chegou um aviso de que minha senha ia expirar. Eu estava no hotel, cliquei e digitei a senha. Pareceu normal. Uso a mesma senha em quase tudo, confesso. Verificação em duas etapas? Achava chato."' },
          { nome: 'bruno_saldanha.txt', conteudo: 'BRUNO SALDANHA (ex-analista de TI)\n"Fui demitido, mas não sou bandido. No dia 14 tentei entrar no e-mail antigo para salvar umas fotos, de casa mesmo. Não deu, a conta estava desativada. Esse golpe é coisa de quem conhece a empresa por dentro."' },
          { nome: 'diego_farias.txt', conteudo: 'DIEGO FARIAS (TI terceirizado · TecNet Suporte)\n"Na madrugada do dia 16 fiquei no escritório fazendo o backup de dezembro. Fiquei o tempo todo no servidor de arquivos. Esse IP 185 alguma coisa eu nunca vi na vida. Se alguém foi enganado, a culpa é de quem clicou."' },
          { nome: 'kaua_mendes.txt', conteudo: 'KAUÃ MENDES (estagiário)\n"Eu também recebi aquele e-mail de senha expirando! Achei esquisito e abri um chamado para o suporte. O Diego disse que era falso positivo e mandou apagar. Meu PC fica ligado de noite? Às vezes, para as atualizações."' },
          { nome: 'marcos_teles.txt', conteudo: 'MARCOS TELES (Transportes Teles)\n"Nunca troquei de banco. Minha conta é a mesma há oito anos, está na fatura que mandei no dia 10. Não recebi um centavo desses 180 mil. Usaram o nome da minha empresa!"' }
        ] }
      ] },
      { nome: 'empresa', filhos: [
        { nome: 'inventario_rede.csv', evidencia: 'e_inventario', conteudo: 'ip,maquina,usuario,setor\n10.0.0.1,ROTEADOR,-,rede\n10.0.0.5,SERVIDOR-ARQ,-,TI\n10.0.0.12,IMPRESSORA-2ANDAR,-,administrativo\n10.0.0.23,NB-DIEGO-SUPORTE,diego.farias,TI terceirizado\n10.0.0.31,PC-FINANCEIRO,lucia.prado,financeiro\n10.0.0.34,NB-DIRETORIA,henrique.valenca,diretoria\n10.0.0.41,PC-ESTAGIO,kaua.mendes,administrativo' },
        { nome: 'chamados_suporte.txt', evidencia: 'e_chamado', conteudo: 'CHAMADOS · TecNet Suporte\n\n#1182 · 15/12 10:02 · Kauã Mendes\n"Recebi um e-mail dizendo que minha senha expira hoje, com link para renovar. Parece estranho. É verdade?"\nResposta (Diego Farias, 10:07): "Falso positivo do filtro, pode ignorar e apagar. Não precisa avisar ninguém."\nStatus: fechado\n\n#1183 · 16/12 08:40 · Lúcia Prado\n"Impressora do 2º andar sem papel."\nStatus: fechado' },
        { nome: 'contas_tecmail.csv', evidencia: 'e_sem2fa', conteudo: 'usuario,2fa,ultima_troca_de_senha\nhenrique.valenca,NÃO,2024-03-02\nlucia.prado,NÃO,2026-06-10\nkaua.mendes,NÃO,2026-08-20\ndiego.farias,SIM (aplicativo),2026-11-01\nbruno.saldanha,conta desativada,-' },
        { nome: 'contrato_tecnet.txt', conteudo: 'Contrato de suporte de TI · TecNet Suporte\nInício: 01/11/2026\nTécnico responsável: Diego Farias\nAcesso: administrador da rede, do servidor de arquivos e do painel do TecMail (sem acesso às senhas dos usuários).' }
      ] },
      { nome: 'capturas', filhos: [
        { nome: 'rede_escritorio_16-12.pcap', abre: 'wireshark' },
        { nome: 'tecmail_auth.log', abre: 'splunk' }
      ] },
      { nome: 'downloads', filhos: [
        { nome: 'boleto_teles_dez.pdf', abre: 'virustotal', arg: 'boleto_teles_dez.pdf' },
        { nome: 'boleto_teles_nov.pdf', abre: 'virustotal', arg: 'boleto_teles_nov.pdf' }
      ] },
      { nome: 'nota_do_tux.txt', conteudo: 'Bilhete do Tux:\n\nA senha do seu login estava num post-it colado no monitor. Em perícia isso vira piada na delegacia inteira. No mundo real: NUNCA.\n\nFerramentas no menu Tec:\nTecMail · Terminal · Arquivos · Wireshark · Nmap · WHOIS · VirusTotal · Splunk · John the Ripper · Have I Been Pwned · CyberChef · Ficha do perito · Relatório\n\nNo Terminal, digite help.' }
    ]
  },

  /* ---------------- RELATÓRIO FINAL ---------------- */
  relatorio: {
    requer: ['c_origem', 'c_invasao', 'c_suporte'],
    culpado: 'diego',
    prova: ['e_ssh', 'c_dono', 'c_suporte'],
    vetores: [
      { id: 'v1', certo: true, texto: 'Uma página falsa de login roubou a senha do diretor; sem 2FA, o golpista entrou na conta, espionou os e-mails e, com um domínio parecido, mandou à financeira o pedido falso de pagamento.' },
      { id: 'v2', texto: 'Um vírus no computador da Lúcia trocou os dados da conta no boleto verdadeiro.', erro: 'O VirusTotal não achou vírus nenhum, e o boleto adulterado chegou anexo ao e-mail falso, não foi trocado no computador.' },
      { id: 'v3', texto: 'O golpista quebrou a senha do diretor por força bruta, tentando milhares de senhas direto no TecMail.', erro: 'O Splunk mostra que o login das 03h12 acertou a senha na primeira tentativa. A senha já era conhecida.' },
      { id: 'v4', texto: 'O fornecedor trocou de banco e a Lúcia digitou a conta errada.', erro: 'Marcos Teles nunca trocou de banco, e a conta "nova" foi aberta com documentos falsos. Não foi engano: foi golpe.' }
    ],
    medidas: [
      { id: 'm1', certo: true, texto: 'Ativar a verificação em duas etapas (2FA) no e-mail' },
      { id: 'm2', certo: true, texto: 'Confirmar por telefone, com um número já conhecido, qualquer troca de conta bancária' },
      { id: 'm3', certo: true, texto: 'Conferir o endereço do remetente e o link real antes de clicar ou pagar' },
      { id: 'm4', certo: true, texto: 'Usar uma senha forte e diferente em cada site' },
      { id: 'm5', texto: 'Responder ao e-mail perguntando se o pedido é verdadeiro', erro: 'Responder ao e-mail falso não confirma nada: o Reply-To manda a resposta direto para o golpista.' },
      { id: 'm6', texto: 'Usar a mesma senha forte em todas as contas', erro: 'Senha forte repetida cai inteira no primeiro vazamento. Cada conta precisa da sua.' },
      { id: 'm7', texto: 'Desligar o antivírus para o boleto abrir mais rápido', erro: 'Desligar o antivírus nunca ajuda. E este golpe nem usou vírus: usou enganação.' }
    ],
    errosSuspeito: {
      bruno: 'As tentativas do Bruno falharam no dia 14, vieram da casa dele e eram na conta antiga, desativada. O acesso que tomou a conta do diretor veio do servidor do golpe.',
      kaua: 'O Kauã foi quem avisou o suporte sobre a isca. Na madrugada de 16/12 o PC dele só baixou atualizações.',
      marcos: 'A conta foi aberta com documentos falsos no nome da empresa dele. Marcos é vítima, e mandou a fatura verdadeira com a conta de sempre.'
    },
    erroProva: 'Essa evidência mostra o golpe, mas não liga o acusado ao servidor 185.77.12.40. Qual registro mostra uma máquina dele conversando com esse servidor?'
  },

  final: {
    titulo: 'Incidente encerrado',
    paragrafos: [
      'Diante da captura de rede, Diego Farias para de negar.',
      'Contratado em novembro, ele percebeu que ninguém na Cinza Logística usava verificação em duas etapas. Em 12/12 alugou um servidor na Holanda com cartão pré-pago, registrou domínios parecidos e montou uma página falsa de login do TecMail.',
      'Em 15/12 o diretor, no hotel, digitou a senha na isca. Quando o estagiário reportou o e-mail estranho, Diego mandou apagar.',
      'Na madrugada de 16/12, fingindo fazer backup, Diego entrou no servidor por SSH e de lá acessou a conta do diretor. Criou uma regra para receber os e-mails sobre a Teles e descobriu a fatura de R$ 180 mil e a viagem a Recife.',
      'No dia 17, mandou o pedido falso por cinza1og.com.br. Só esqueceu que a rede do escritório guarda quem conversa com quem.',
      'O banco bloqueou parte do dinheiro. A Cinza Logística ativou o 2FA para todo mundo no dia seguinte.'
    ],
    licao: 'Você investigou como um perito de verdade: leu cabeçalhos, consultou domínios, cruzou logs com a captura de rede e ligou um IP a uma pessoa. E aprendeu as defesas: 2FA, senha única, desconfiar de urgência e confirmar pagamentos por outro canal.'
  },

  /* ---------------- DICAS DO TUX ---------------- */
  dicas: [
    { feito: j => j.tem('e_golpe'), vago: 'Comece pela vítima. O que tem de estranho no e-mail que a Lúcia recebeu?', direto: 'Abra o TecMail, conta da Lúcia, e-mail "URGENTE: pagamento Teles". Clique nos 4 trechos suspeitos: o remetente, o prazo, a conta nova e o pedido de segredo.' },
    { feito: j => j.tem('e_cabecalho'), vago: 'O nome no "De:" qualquer um inventa. Todo e-mail tem uma ficha técnica escondida.', direto: 'No mesmo e-mail, clique em "Ver cabeçalho" e marque as 3 linhas suspeitas: Received, Reply-To e Authentication-Results.' },
    { feito: j => j.tem('e_whois'), vago: 'Aquele domínio com o número 1... quando será que ele nasceu?', direto: 'Abra o WHOIS e pesquise cinza1og.com.br. No Terminal também funciona: whois cinza1og.com.br' },
    { feito: j => j.tem('e_servidor'), vago: 'Um IP apareceu no cabeçalho e no WHOIS. O que roda nessa máquina? Temos mandado para olhar.', direto: 'Abra o Nmap e varra 185.77.12.40.' },
    { feito: j => j.tem('c_origem'), vago: 'Já dá para ligar duas evidências sobre de onde o e-mail saiu.', direto: 'No Relatório, ligue "Cabeçalho do e-mail falso" a "O servidor do golpe".' },
    { feito: j => j.tem('e_login'), vago: 'Para escrever como o diretor, o golpista precisava ler os e-mails dele. Alguém entrou na conta?', direto: 'No Splunk, pesquise usuario=henrique.valenca e clique na linha das 03h12 (IP 185.77.12.40).' },
    { feito: j => j.tem('e_isca'), vago: 'Como o golpista conseguiu a senha do diretor? Olhe a caixa dele, dois dias antes.', direto: 'No TecMail, abra a conta do Henrique, e-mail "Sua senha expira hoje", clique no link e mande o endereço para o CyberChef. Use "URL decode" e depois "From Base64".' },
    { feito: j => j.tem('c_invasao'), vago: 'A isca e o login das 03h12 têm algo em comum.', direto: 'No Relatório, ligue "A isca: página falsa de login" a "Login das 03h12".' },
    { feito: j => j.tem('e_ssh'), vago: 'Alguém administra o servidor do golpe. Será que essa pessoa usou a rede do escritório?', direto: 'Abra o Wireshark (ou capturas/rede_escritorio_16-12.pcap), filtre ip.addr == 185.77.12.40 e clique numa linha SSH.' },
    { feito: j => j.tem('e_inventario'), vago: 'O IP 10.0.0.23 é de quem?', direto: 'Em Arquivos, abra empresa/inventario_rede.csv. Ou, no Wireshark, procure o pacote DHCP do 10.0.0.23.' },
    { feito: j => j.tem('c_suporte'), vago: 'Agora junte a sessão de madrugada com o dono da máquina.', direto: 'No Relatório, ligue "Sessão SSH de madrugada" a "Quem é 10.0.0.23".' },
    { feito: j => j.resolvido(), vago: 'Você já tem o necessário. Quem, como e qual registro amarra o culpado ao servidor? E o que teria evitado tudo?', direto: 'No Relatório final: Diego Farias, o vetor da página falsa + 2FA desligado, a prova "Sessão SSH de madrugada" e as 4 medidas certas (2FA, confirmar por telefone, conferir remetente/link, senha única).' }
  ]
};
