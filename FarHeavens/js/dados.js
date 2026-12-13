/* Dados dos jogos do FarHeavens. Cada palavra: [inglês, português, emoji]. */
const TEMAS = {
  viagem: { nome: 'Viagem', ico: '✈️', palavras: [
    ['airport', 'aeroporto', '🛫'], ['passport', 'passaporte', '🛂'], ['suitcase', 'mala', '🧳'], ['ticket', 'passagem; ingresso', '🎫'],
    ['map', 'mapa', '🗺️'], ['beach', 'praia', '🏖️'], ['train', 'trem', '🚆'], ['flight', 'voo', '✈️'],
    ['island', 'ilha', '🏝️'], ['mountain', 'montanha', '⛰️'], ['boat', 'barco', '⛵'], ['bridge', 'ponte', '🌉']] },
  comida: { nome: 'Comida', ico: '🍓', palavras: [
    ['apple', 'maçã', '🍎'], ['bread', 'pão', '🍞'], ['cheese', 'queijo', '🧀'], ['egg', 'ovo', '🥚'],
    ['chicken', 'frango', '🍗'], ['rice', 'arroz', '🍚'], ['water', 'água', '💧'], ['milk', 'leite', '🥛'],
    ['strawberry', 'morango', '🍓'], ['carrot', 'cenoura', '🥕'], ['cake', 'bolo', '🎂'], ['coffee', 'café', '☕']] },
  casa: { nome: 'Casa', ico: '🏠', palavras: [
    ['kitchen', 'cozinha', '🍳'], ['bedroom', 'quarto', '🛏️'], ['bathroom', 'banheiro', '🛁'], ['window', 'janela', '🪟'],
    ['door', 'porta', '🚪'], ['chair', 'cadeira', '🪑'], ['key', 'chave', '🔑'], ['mirror', 'espelho', '🪞'],
    ['stairs', 'escada', '🪜'], ['garden', 'jardim', '🌷'], ['clock', 'relógio de parede', '🕰️'], ['roof', 'telhado', '🏠']] },
  trabalho: { nome: 'Trabalho', ico: '💼', palavras: [
    ['meeting', 'reunião', '🤝'], ['boss', 'chefe', '👔'], ['salary', 'salário', '💰'], ['deadline', 'prazo', '⏰'],
    ['interview', 'entrevista', '🎙️'], ['coworker', 'colega de trabalho', '👥'], ['office', 'escritório', '🏢'], ['schedule', 'agenda; horário', '📅'],
    ['report', 'relatório', '📊'], ['goal', 'meta; objetivo', '🎯'], ['contract', 'contrato', '📝'], ['customer', 'cliente', '🛍️']] },
  tecnologia: { nome: 'Tecnologia', ico: '💻', palavras: [
    ['keyboard', 'teclado', '⌨️'], ['screen', 'tela', '🖥️'], ['password', 'senha', '🔒'], ['battery', 'bateria', '🔋'],
    ['charger', 'carregador', '🔌'], ['printer', 'impressora', '🖨️'], ['file', 'arquivo', '📄'], ['folder', 'pasta', '🗂️'],
    ['update', 'atualização', '🔄'], ['search', 'pesquisa; busca', '🔍'], ['network', 'rede', '🌐'], ['headphones', 'fones de ouvido', '🎧']] },
  sentimentos: { nome: 'Sentimentos', ico: '💖', palavras: [
    ['happy', 'feliz', '😄'], ['sad', 'triste', '😢'], ['angry', 'bravo; irritado', '😠'], ['tired', 'cansado', '😴'],
    ['scared', 'com medo', '😱'], ['proud', 'orgulhoso', '🏆'], ['bored', 'entediado', '🥱'], ['excited', 'animado', '🤩'],
    ['worried', 'preocupado', '😟'], ['calm', 'calmo', '😌'], ['surprised', 'surpreso', '😲'], ['shy', 'tímido', '🙈']] }
};
const TODAS_PALAVRAS = Object.entries(TEMAS).flatMap(([tema, t]) => t.palavras.map(([en, pt, e]) => ({ en, pt, e, tema })));

/* Listen & Write: [inglês, português] */
const OUVIR = {
  facil: { nome: 'Palavras', palavras: [
    ['sky', 'céu'], ['cloud', 'nuvem'], ['door', 'porta'], ['dream', 'sonho'], ['beautiful', 'bonito; lindo'], ['friend', 'amigo'],
    ['music', 'música'], ['window', 'janela'], ['morning', 'manhã'], ['yellow', 'amarelo'], ['kitchen', 'cozinha'], ['tomorrow', 'amanhã']] },
  medio: { nome: 'Frases curtas', palavras: [
    ['How are you?', 'Como você está?'], ['Nice to meet you.', 'Prazer em conhecer você.'], ['Good morning.', 'Bom dia.'],
    ['I am hungry.', 'Estou com fome.'], ['See you later.', 'Até mais tarde.'], ['Thank you very much.', 'Muito obrigado.'],
    ['Where is the bathroom?', 'Onde fica o banheiro?'], ['I like pizza.', 'Eu gosto de pizza.'], ['What time is it?', 'Que horas são?'],
    ['Can you help me?', 'Você pode me ajudar?'], ['My name is Anna.', 'Meu nome é Anna.'], ['It is very cold today.', 'Está muito frio hoje.']] },
  dificil: { nome: 'Frases longas', palavras: [
    ['I would like a cup of coffee, please.', 'Eu gostaria de uma xícara de café, por favor.'],
    ['How much does this ticket cost?', 'Quanto custa esta passagem?'],
    ['I have been studying English for two years.', 'Estudo inglês há dois anos.'],
    ['Could you speak more slowly, please?', 'Você poderia falar mais devagar, por favor?'],
    ['We are going to the beach this weekend.', 'Vamos à praia neste fim de semana.'],
    ['She works at a big company downtown.', 'Ela trabalha numa empresa grande no centro.'],
    ['I did not understand the question.', 'Eu não entendi a pergunta.'],
    ['The flight was delayed because of the rain.', 'O voo atrasou por causa da chuva.'],
    ['Do you know where the train station is?', 'Você sabe onde fica a estação de trem?'],
    ['If I have time, I will call you tonight.', 'Se eu tiver tempo, te ligo hoje à noite.']] }
};

/* Speak Up: frases para falar no microfone */
const FALAR = [
  ['Hello, nice to meet you.', 'Olá, prazer em conhecer você.', 'Fácil'],
  ['Good morning, everyone!', 'Bom dia, pessoal!', 'Fácil'],
  ['I love learning English.', 'Eu amo aprender inglês.', 'Fácil'],
  ['Thank you so much.', 'Muito obrigado.', 'Fácil'],
  ['Where is the nearest station?', 'Onde fica a estação mais próxima?', 'Médio'],
  ['Can I have a glass of water, please?', 'Pode me dar um copo de água, por favor?', 'Médio'],
  ['I am looking forward to the trip.', 'Estou ansioso pela viagem.', 'Médio'],
  ['The weather is beautiful today.', 'O tempo está lindo hoje.', 'Médio'],
  ['What do you do for a living?', 'Com o que você trabalha?', 'Médio'],
  ['I would like to make a reservation.', 'Eu gostaria de fazer uma reserva.', 'Difícil'],
  ['Practice makes perfect.', 'A prática leva à perfeição.', 'Difícil'],
  ['English opens many doors around the world.', 'O inglês abre muitas portas pelo mundo.', 'Difícil']
];

/* Sky Stairs: a primeira opção é a certa (o jogo embaralha). */
const GRAMATICA = [
  { s: 'She ___ a teacher.', o: ['is', 'are', 'am'], pt: 'Ela é professora.', why: 'Com he, she e it, o verbo to be fica "is".' },
  { s: 'They ___ from Brazil.', o: ['are', 'is', 'am'], pt: 'Eles são do Brasil.', why: 'Com they, we e you, o verbo to be fica "are".' },
  { s: 'I ___ hungry right now.', o: ['am', 'is', 'are'], pt: 'Estou com fome agora.', why: 'Com I, o verbo to be é sempre "am".' },
  { s: 'He ___ to work every day.', o: ['goes', 'go', 'going'], pt: 'Ele vai ao trabalho todo dia.', why: 'No presente simples, he/she/it ganham -s ou -es: go → goes.' },
  { s: 'We ___ pizza last night.', o: ['ate', 'eat', 'eaten'], pt: 'Comemos pizza ontem à noite.', why: '"Last night" pede o passado. O passado de eat é ate.' },
  { s: 'I have ___ apple.', o: ['an', 'a', 'some'], pt: 'Eu tenho uma maçã.', why: 'Use "an" antes de som de vogal: an apple.' },
  { s: 'She is ___ university student.', o: ['a', 'an', 'some'], pt: 'Ela é estudante universitária.', why: '"University" começa com som de "iu" (consoante), então é "a".' },
  { s: 'The book is ___ the table.', o: ['on', 'in', 'at'], pt: 'O livro está em cima da mesa.', why: '"On" indica algo sobre uma superfície.' },
  { s: 'I was born ___ 2005.', o: ['in', 'on', 'at'], pt: 'Eu nasci em 2005.', why: 'Anos e meses usam "in".' },
  { s: 'The meeting is ___ Monday.', o: ['on', 'in', 'at'], pt: 'A reunião é na segunda-feira.', why: 'Dias da semana e datas usam "on".' },
  { s: "Let's meet ___ 7 o'clock.", o: ['at', 'in', 'on'], pt: 'Vamos nos encontrar às 7 horas.', why: 'Horários exatos usam "at".' },
  { s: '___ you like coffee?', o: ['Do', 'Does', 'Are'], pt: 'Você gosta de café?', why: 'Perguntas no presente com you, I, we e they usam "Do".' },
  { s: '___ she speak English?', o: ['Does', 'Do', 'Is'], pt: 'Ela fala inglês?', why: 'Com he, she e it, a pergunta usa "Does" e o verbo fica na forma base.' },
  { s: "I ___ like horror movies.", o: ["don't", "doesn't", "isn't"], pt: 'Eu não gosto de filmes de terror.', why: 'Negativa no presente com I usa "don\'t".' },
  { s: 'He ___ have a car.', o: ["doesn't", "don't", "isn't"], pt: 'Ele não tem carro.', why: 'Negativa com he, she e it usa "doesn\'t" + verbo base.' },
  { s: 'Look! It ___ raining.', o: ['is', 'does', 'has'], pt: 'Olha! Está chovendo.', why: 'Presente contínuo: to be + verbo com -ing.' },
  { s: 'Yesterday I ___ my grandmother.', o: ['visited', 'visit', 'visits'], pt: 'Ontem eu visitei minha avó.', why: 'Verbos regulares no passado ganham -ed.' },
  { s: '___ you go to the party last Saturday?', o: ['Did', 'Do', 'Were'], pt: 'Você foi à festa sábado passado?', why: 'Pergunta no passado simples: Did + verbo na forma base.' },
  { s: 'This is ___ book. It belongs to me.', o: ['my', 'me', 'I'], pt: 'Este é o meu livro. Ele pertence a mim.', why: '"My" é o possessivo de I.' },
  { s: 'Maria loves ___ dog.', o: ['her', 'his', 'she'], pt: 'A Maria ama o cachorro dela.', why: 'O possessivo de she é "her".' },
  { s: 'There ___ two cats in the garden.', o: ['are', 'is', 'be'], pt: 'Há dois gatos no jardim.', why: 'Para plural, use "there are".' },
  { s: 'There ___ a bank near here.', o: ['is', 'are', 'have'], pt: 'Há um banco perto daqui.', why: 'Para singular, use "there is".' },
  { s: 'My sister is ___ than me.', o: ['taller', 'more tall', 'tallest'], pt: 'Minha irmã é mais alta que eu.', why: 'Adjetivos curtos ganham -er + than no comparativo.' },
  { s: 'This is the ___ day of my life!', o: ['best', 'better', 'good'], pt: 'Este é o melhor dia da minha vida!', why: 'O superlativo de good é best.' },
  { s: 'English is ___ than Latin.', o: ['easier', 'more easy', 'easiest'], pt: 'O inglês é mais fácil que o latim.', why: 'Adjetivo terminado em -y troca o y por -ier: easy → easier.' },
  { s: 'I ___ call you tomorrow.', o: ['will', 'am', 'did'], pt: 'Eu te ligo amanhã.', why: 'Futuro com will + verbo na forma base.' },
  { s: 'We are ___ to travel next month.', o: ['going', 'go', 'went'], pt: 'Vamos viajar no mês que vem.', why: '"Be going to" + verbo fala de planos.' },
  { s: 'I have ___ been to London.', o: ['never', 'no', 'none'], pt: 'Eu nunca fui a Londres.', why: 'No present perfect, "never" fica entre have e o particípio.' },
  { s: 'She ___ lived here since 2019.', o: ['has', 'have', 'is'], pt: 'Ela mora aqui desde 2019.', why: 'Present perfect com he/she/it usa "has".' },
  { s: "You ___ wear a seatbelt. It's the law.", o: ['must', 'might', 'could'], pt: 'Você deve usar cinto de segurança. É a lei.', why: '"Must" indica obrigação.' },
  { s: '___ I open the window?', o: ['Can', 'Do', 'Am'], pt: 'Posso abrir a janela?', why: '"Can" serve para pedir permissão.' },
  { s: 'How ___ water do you drink?', o: ['much', 'many', 'lot'], pt: 'Quanta água você bebe?', why: '"Much" vai com coisas que não se contam, como água.' },
  { s: 'How ___ brothers do you have?', o: ['many', 'much', 'lot'], pt: 'Quantos irmãos você tem?', why: '"Many" vai com coisas que se contam.' }
];

/* Open Doors: diálogos. Em cada fala, a primeira resposta é a certa (o jogo embaralha). */
const PORTAS = [
  { id: 'aeroporto', nome: 'Aeroporto', ico: '✈️', quem: 'Check-in agent', cor: 'a-sky', falas: [
    { npc: 'Good morning! Can I see your passport, please?', pt: 'Bom dia! Posso ver seu passaporte, por favor?', r: [
      ['Sure, here you are.', 'Perfeito! "Here you are" é o jeito educado de entregar algo.'],
      ['Yes, I am a passport.', 'Isso quer dizer "Sim, eu sou um passaporte".'],
      ["No, thank you, I'm fine.", 'Assim você recusa algo oferecido, não entrega o passaporte.']] },
    { npc: 'Thank you. Do you have any bags to check?', pt: 'Obrigado. Você tem malas para despachar?', r: [
      ['Yes, just this suitcase.', 'Isso! "Check a bag" é despachar a mala.'],
      ['I check every day.', 'Fora de contexto: "eu confiro todo dia".'],
      ['My bag is the sky.', 'Bonito, mas não faz sentido: "minha mala é o céu".']] },
    { npc: 'Would you prefer a window or an aisle seat?', pt: 'Prefere assento na janela ou no corredor?', r: [
      ['A window seat, please.', 'Ótimo! "Aisle" (corredor) se pronuncia "ail".'],
      ['I prefer the kitchen.', '"Kitchen" é cozinha.'],
      ['Yes, I would.', 'A pergunta oferece duas opções; "yes" não escolhe nenhuma.']] },
    { npc: 'Here is your boarding pass. Your gate is B12. Have a nice flight!', pt: 'Aqui está seu cartão de embarque. Seu portão é o B12. Boa viagem!', r: [
      ['Thank you! Have a nice day.', 'Perfeito, educado e natural.'],
      ["You're welcome!", '"You\'re welcome" responde a um "thank you"; aqui é você quem agradece.'],
      ['Goodbye, gate!', 'Você estaria se despedindo do portão.']] }
  ] },
  { id: 'restaurante', nome: 'Restaurante', ico: '🍝', quem: 'Waiter', cor: 'a-gold', falas: [
    { npc: 'Hi! Are you ready to order?', pt: 'Oi! Já pode fazer o pedido?', r: [
      ["Yes, I'd like the chicken salad, please.", 'Isso! "I\'d like" é o jeito educado de pedir.'],
      ["Yes, I'm ready to sleep.", 'Você disse que está pronto para dormir.'],
      ['I ordered yesterday.', '"Eu pedi ontem" não responde à pergunta.']] },
    { npc: 'Great choice. Anything to drink?', pt: 'Ótima escolha. Algo para beber?', r: [
      ['A glass of orange juice, please.', 'Perfeito: um copo de suco de laranja.'],
      ['I drink every food.', 'Não faz sentido: "eu bebo toda comida".'],
      ['Yes, I am a drink.', 'Você disse "eu sou uma bebida".']] },
    { npc: 'How is everything?', pt: 'Está tudo bem com a comida?', r: [
      ["It's delicious, thank you!", 'Ótimo! O garçom fica feliz.'],
      ['Everything is a word.', '"Everything é uma palavra." Verdade, mas não ajuda.'],
      ["I'm twenty years old.", 'Ele não perguntou sua idade.']] },
    { npc: 'Would you like some dessert?', pt: 'Gostaria de uma sobremesa?', r: [
      ['No, thanks. Can I have the check, please?', 'Isso! "Check" (ou "bill") é a conta.'],
      ["Yes, I'd like the door.", 'Você pediu a porta.'],
      ['I am dessert.', 'Você disse "eu sou sobremesa".']] }
  ] },
  { id: 'hotel', nome: 'Hotel', ico: '🏨', quem: 'Receptionist', cor: 'a-lilac', falas: [
    { npc: 'Welcome to the Sky Hotel! Do you have a reservation?', pt: 'Bem-vindo ao Sky Hotel! Você tem uma reserva?', r: [
      ["Yes, it's under the name Silva.", 'Perfeito! "Under the name" é "no nome de".'],
      ['Yes, I reserve you.', 'Não faz sentido: "sim, eu reservo você".'],
      ['No, I have a suitcase.', 'Ter uma mala não é ter reserva.']] },
    { npc: "Perfect. You're in room 304, on the third floor.", pt: 'Perfeito. Você está no quarto 304, no terceiro andar.', r: [
      ['Great! What time is breakfast?', 'Ótima pergunta para fazer no check-in.'],
      ['Third floor is my name.', 'Você disse que seu nome é "terceiro andar".'],
      ["I'm not a room.", '"Eu não sou um quarto."']] },
    { npc: 'Breakfast is from 7 to 10 a.m. Do you need anything else?', pt: 'O café da manhã é das 7 às 10h. Precisa de mais alguma coisa?', r: [
      ["What's the Wi-Fi password?", 'Isso! A pergunta mais feita em qualquer hotel.'],
      ['I need seven to ten.', 'Você repetiu o horário sem sentido.'],
      ['Breakfast is my friend.', '"O café da manhã é meu amigo."']] },
    { npc: "It's on your key card. Enjoy your stay!", pt: 'Está no seu cartão-chave. Aproveite a estadia!', r: [
      ['Thanks a lot!', 'Perfeito!'],
      ['Stay with me!', 'Você pediu para a pessoa ficar com você.'],
      ['Enjoy you too.', 'O certo seria "Thanks, you too!".']] }
  ] },
  { id: 'entrevista', nome: 'Entrevista', ico: '💼', quem: 'Interviewer', cor: 'a-pink', falas: [
    { npc: 'Hello! Please, have a seat. How are you today?', pt: 'Olá! Sente-se, por favor. Como você está hoje?', r: [
      ["I'm fine, thank you. And you?", 'Perfeito: educado e natural.'],
      ["I'm a seat.", '"Eu sou uma cadeira."'],
      ['Today is Tuesday.', 'Ele perguntou como você está, não o dia.']] },
    { npc: 'Tell me a little about yourself.', pt: 'Fale um pouco sobre você.', r: [
      ["I'm a web developer and I love solving problems.", 'Ótimo começo de entrevista!'],
      ["I'm little.", 'Você disse "eu sou pequeno".'],
      ['Yourself is good.', 'Não faz sentido.']] },
    { npc: 'Why do you want to work here?', pt: 'Por que você quer trabalhar aqui?', r: [
      ['Because I want to grow and learn with your team.', 'Resposta forte e positiva!'],
      ['Because here is a place.', '"Porque aqui é um lugar."'],
      ["I don't work.", '"Eu não trabalho" não ajuda na entrevista.']] },
    { npc: 'Great! Do you have any questions for us?', pt: 'Ótimo! Você tem alguma pergunta para nós?', r: [
      ['Yes. What are the next steps in the process?', 'Perfeito! Mostra interesse.'],
      ['No, I have answers.', '"Não, eu tenho respostas."'],
      ['Questions are hard.', '"Perguntas são difíceis."']] }
  ] },
  { id: 'rua', nome: 'Na rua', ico: '🗺️', quem: 'Local', cor: 'a-mint', falas: [
    { npc: 'Hi! You look lost. Can I help you?', pt: 'Oi! Você parece perdido. Posso ajudar?', r: [
      ['Yes, please. Where is the subway station?', 'Isso! "Subway" é metrô nos EUA.'],
      ['Yes, I lost.', 'O certo seria "I\'m lost" (estou perdido).'],
      ["No, I'm look.", 'Frase errada: "I\'m look" não existe.']] },
    { npc: 'Go straight for two blocks and turn left.', pt: 'Siga reto por dois quarteirões e vire à esquerda.', r: [
      ['Two blocks and then left. Got it!', 'Ótimo! Repetir a instrução confirma que você entendeu.'],
      ['Turn me left?', '"Me vira à esquerda?"'],
      ['I go straight to home.', 'Fora de contexto.']] },
    { npc: "It's next to a big bookstore. You can't miss it.", pt: 'Fica ao lado de uma livraria grande. Não tem como errar.', r: [
      ['Is it far from here?', 'Boa pergunta para saber a distância.'],
      ["I can't miss you.", '"Não posso sentir sua falta."'],
      ['Bookstore is food.', '"Livraria é comida."']] },
    { npc: "No, it's about a five-minute walk.", pt: 'Não, uns cinco minutos a pé.', r: [
      ['Perfect. Thank you so much!', 'Perfeito!'],
      ['Five minutes is my age.', '"Cinco minutos é minha idade."'],
      ['Walk you!', 'Não faz sentido.']] }
  ] }
];

/* Verb Rush: [base, passado, particípio, português] */
const VERBOS = [
  ['be', 'was/were', 'been', 'ser; estar'], ['go', 'went', 'gone', 'ir'], ['have', 'had', 'had', 'ter'], ['do', 'did', 'done', 'fazer'],
  ['eat', 'ate', 'eaten', 'comer'], ['drink', 'drank', 'drunk', 'beber'], ['see', 'saw', 'seen', 'ver'], ['come', 'came', 'come', 'vir'],
  ['take', 'took', 'taken', 'pegar; levar'], ['make', 'made', 'made', 'fazer; fabricar'], ['get', 'got', 'gotten', 'conseguir; obter'],
  ['give', 'gave', 'given', 'dar'], ['know', 'knew', 'known', 'saber; conhecer'], ['think', 'thought', 'thought', 'pensar'],
  ['say', 'said', 'said', 'dizer'], ['buy', 'bought', 'bought', 'comprar'], ['bring', 'brought', 'brought', 'trazer'],
  ['write', 'wrote', 'written', 'escrever'], ['speak', 'spoke', 'spoken', 'falar'], ['read', 'read', 'read', 'ler'],
  ['run', 'ran', 'run', 'correr'], ['swim', 'swam', 'swum', 'nadar'], ['sleep', 'slept', 'slept', 'dormir'],
  ['find', 'found', 'found', 'encontrar'], ['begin', 'began', 'begun', 'começar'], ['fly', 'flew', 'flown', 'voar'],
  ['forget', 'forgot', 'forgotten', 'esquecer'], ['leave', 'left', 'left', 'sair; deixar'], ['feel', 'felt', 'felt', 'sentir'],
  ['teach', 'taught', 'taught', 'ensinar'], ['sing', 'sang', 'sung', 'cantar'], ['win', 'won', 'won', 'vencer; ganhar'],
  ['pay', 'paid', 'paid', 'pagar'], ['meet', 'met', 'met', 'conhecer; encontrar'], ['send', 'sent', 'sent', 'enviar'],
  ['build', 'built', 'built', 'construir'], ['choose', 'chose', 'chosen', 'escolher'], ['drive', 'drove', 'driven', 'dirigir']
];

/* Falas do Teco na página inicial */
const FALAS = [
  'Oi! Eu sou o Teco. Bora subir até o céu falando inglês?',
  'Dica: "actually" não é "atualmente". Significa <i>na verdade</i>.',
  '"Pretend" é <i>fingir</i>, não "pretender". Cuidado com os falsos cognatos!',
  'Errou uma palavra? Ela vai para o seu Caderno, e eu te ajudo a revisar.',
  'Fale em voz alta! No Speak Up eu escuto você pelo microfone.',
  '"Push" é <i>empurrar</i> e "pull" é <i>puxar</i>. Olhe a porta antes!',
  'Cada jogo vale metros. Nos 3500 m o céu vira Paraíso!',
  'Me leve ao Teco World: lá eu preciso da sua ajuda para atravessar as ilhas.'
];
