/* Teco World RPG: itens das lojas, chefes, padrões de combate e cutscenes. */

/* tipo: consumivel (usa no mapa e na batalha), batalha (só na batalha), passivo (age sozinho), arma, armadura, acessorio.
   nivel: a partir de qual nível (0 = nível 1) a loja vende. */
const ITENS = {
  pao: { nome: 'Pão de Nuvem', ico: '🍞', tipo: 'consumivel', preco: 8, nivel: 0, cura: 10, desc: 'Recupera 10 de vida.' },
  maca: { nome: 'Maçã Encantada', ico: '🍎', tipo: 'consumivel', preco: 40, nivel: 0, cura: 999, bolha: 1, desc: 'Recupera toda a vida e, na batalha, ainda bloqueia o próximo golpe.' },
  cha: { nome: 'Chá de Estrela', ico: '🍵', tipo: 'consumivel', preco: 18, nivel: 1, cura: 25, desc: 'Recupera 25 de vida.' },
  pocao: { nome: 'Poção da Dica', ico: '🧪', tipo: 'batalha', preco: 12, nivel: 0, dica: 1, desc: 'Na batalha: a próxima pergunta perde uma opção errada.' },
  bolha: { nome: 'Escudo de Bolha', ico: '🫧', tipo: 'batalha', preco: 25, nivel: 1, bolha: 3, desc: 'Na batalha: bloqueia os 3 próximos golpes.' },
  ampulheta: { nome: 'Ampulheta Lunar', ico: '⏳', tipo: 'batalha', preco: 30, nivel: 2, lento: 1, desc: 'Na batalha: os ataques do chefe ficam 50% mais lentos no próximo turno.' },
  pergaminho: { nome: 'Pergaminho de Fogo', ico: '📜', tipo: 'batalha', preco: 35, nivel: 3, dano: 20, desc: 'Na batalha: causa 20 de dano direto no chefe.' },
  pena: { nome: 'Pena de Fênix', ico: '🪶', tipo: 'passivo', preco: 60, nivel: 2, desc: 'Se a vida do Teco chegar a zero, ele volta com metade da vida. Gasta 1.' },
  varinha: { nome: 'Varinha de Nuvem', ico: '🪄', tipo: 'arma', preco: 35, nivel: 0, atk: 3, desc: '+3 de ataque.' },
  espada: { nome: 'Espada Celestial', ico: '⚔️', tipo: 'arma', preco: 70, nivel: 1, atk: 6, desc: '+6 de ataque. Forjada com a luz das estrelas.' },
  grimorio: { nome: 'Grimório do Inglês', ico: '📖', tipo: 'arma', preco: 110, nivel: 2, atk: 8, roubo: 2, desc: '+8 de ataque, e cada golpe cura 2 de vida. Conhecimento é poder!' },
  arco: { nome: 'Arco Estelar', ico: '🏹', tipo: 'arma', preco: 150, nivel: 3, atk: 11, desc: '+11 de ataque.' },
  lanca: { nome: 'Lança do Arcanjo', ico: '🔱', tipo: 'arma', preco: 230, nivel: 4, atk: 15, desc: '+15 de ataque. A arma mais forte do céu.' },
  capa: { nome: 'Capa de Nuvem', ico: '🧥', tipo: 'armadura', preco: 40, nivel: 0, hp: 8, desc: '+8 de vida máxima.' },
  aureola: { nome: 'Auréola Protetora', ico: '😇', tipo: 'armadura', preco: 90, nivel: 1, hp: 15, desc: '+15 de vida máxima.' },
  serafim: { nome: 'Armadura Serafim', ico: '🛡️', tipo: 'armadura', preco: 170, nivel: 3, hp: 25, def: 1, desc: '+25 de vida máxima e −1 em todo dano recebido.' },
  trevo: { nome: 'Amuleto da Sorte', ico: '🍀', tipo: 'acessorio', preco: 60, nivel: 1, desc: '+30% de ouro em tudo.' },
  asas: { nome: 'Asas de Anjo', ico: '🕊️', tipo: 'acessorio', preco: 80, nivel: 2, desc: 'O Teco voa sobre as tempestades sem se machucar.' },
  cristal: { nome: 'Coração de Cristal', ico: '💗', tipo: 'acessorio', preco: 90, nivel: 2, desc: '+1 coração nos desafios dos moradores.' },
  anel: { nome: 'Anel do Tradutor', ico: '💍', tipo: 'acessorio', preco: 70, nivel: 3, desc: 'Mostra as traduções mesmo nos níveis sem tradução.' }
};

const LOJISTAS = [
  { nome: 'Merchant Nimbus', ico: '🧞' }, { nome: 'Rainbow Trader', ico: '🦄' }, { nome: 'Storm Smith', ico: '🧙‍♂️' },
  { nome: 'Star Seller', ico: '🧝' }, { nome: 'Golden Keeper', ico: '👼' }
];

/* Chefes. padroes: ataques do turno do chefe (um por turno, em rodízio). paz: quantas vezes o ACT precisa dar certo para poupar. */
const CHEFES = {
  L1: { nome: 'Grumbo', titulo: 'the Grumpy Rain Cloud', ico: '🌧️', hp: 30, atk: 3, paz: 2, ouro: 40, duracao: 5000, padroes: ['rain', 'puddles'],
    check: 'Uma nuvem resmungona que odeia barulho. Talvez ela só precise de gentileza.',
    falas: [['Grumbo is grumbling.', 'Grumbo está resmungando.'], ['It smells like wet clouds.', 'Tem cheiro de nuvem molhada.']],
    acts: [
      { q: 'Grumbo looks sad. Say something kind:', o: ['Your rain helps the flowers grow!', 'Your rain is very ugly.', 'I am rain yesterday.'] },
      { q: 'Grumbo asks: "Do you like rainy days?"', o: ['Yes, I do. They are peaceful.', 'Yes, I does.', 'No, I am a rainy.'] },
      { q: 'Invite Grumbo to be your friend:', o: ['Would you like to be my friend?', 'Do you want be my friend?', 'You like friend me?'] }] },
  L2: { nome: 'Prism', titulo: 'the Rainbow Jester', ico: '🃏', hp: 45, atk: 4, paz: 2, ouro: 80, duracao: 6000, padroes: ['bounce', 'wordcatch'],
    check: 'Um bobo da corte que mistura tudo. Ele adora uma boa risada.',
    falas: [['Prism juggles seven colors.', 'Prism faz malabarismo com sete cores.'], ['Prism is laughing at nothing.', 'Prism está rindo do nada.']],
    acts: [
      { q: 'Prism tells a joke. React politely:', o: ["Ha-ha! That's a funny joke!", 'Ha-ha! That is a fun joking!', 'I am laughing yesterday.'] },
      { q: 'Ask Prism about his colors:', o: ['What is your favorite color?', 'What your favorite color is?', 'Which color you favorite?'] },
      { q: 'Compliment his show:', o: ['Your show was amazing!', 'Your show was amazed!', 'Your show amazing was!'] }] },
  L3: { nome: 'Voltar', titulo: 'the Storm Titan', ico: '🌩️', hp: 60, atk: 5, paz: 3, ouro: 120, duracao: 6000, padroes: ['lightning', 'wind'],
    check: 'Um gigante zangado. No fundo, ele só quer ser ouvido.',
    falas: [['Thunder echoes everywhere.', 'Trovões ecoam por todo lado.'], ['Voltar is breathing heavily.', 'Voltar respira com força.']],
    acts: [
      { q: 'Voltar is shouting. Calm him down:', o: ["Take a deep breath. I'm listening.", 'Take a deep breath. I listening.', 'Breathe you deep, I am listen.'] },
      { q: 'Ask why he is angry:', o: ['Why are you so angry?', 'Why you are so angry?', 'Why are you so anger?'] },
      { q: 'Show empathy:', o: ['I understand how you feel.', 'I am understanding how you are feel.', 'I understand how do you feel.'] },
      { q: 'Offer to help:', o: ['How can I help you?', 'How can I helping you?', 'How I can help you?'] }] },
  L4: { nome: 'Nebula', titulo: 'the Comet Witch', ico: '🧙‍♀️', hp: 80, atk: 6, paz: 3, ouro: 160, duracao: 6500, padroes: ['comets', 'rings'],
    check: 'Uma bruxa que vive com pressa. Talvez ela precise desacelerar.',
    falas: [['Comets whistle past your head.', 'Cometas passam assobiando pela sua cabeça.'], ['Nebula checks her star clock.', 'Nebula olha seu relógio de estrelas.']],
    acts: [
      { q: 'Nebula is in a hurry. Suggest a break:', o: ["Why don't we slow down for a moment?", "Why we don't slow down for a moment?", "Why don't we slowing down for a moment?"] },
      { q: 'Compliment her magic:', o: ['Your magic is breathtaking.', 'Your magic is breathtaken.', 'Your magic breathes taking.'] },
      { q: 'Ask about her past:', o: ['Have you always lived among the stars?', 'Have you always live among the stars?', 'Did you always lived among the stars?'] },
      { q: 'Make a promise:', o: ["I won't let anyone hurt your sky.", "I won't let anyone to hurt your sky.", "I don't will let anyone hurt your sky."] }] },
  L5: { nome: 'King Hush', titulo: 'the Silent King', ico: '🤴', hp: 110, atk: 7, paz: 4, ouro: 250, duracao: 7000, padroes: ['walls', 'mix', 'comets'],
    check: 'O rei que roubou as palavras do céu. Ele tem medo de ser ouvido.',
    falas: [['The silence is deafening.', 'O silêncio é ensurdecedor.'], ['King Hush holds his crown tightly.', 'O Rei Hush segura a coroa com força.']],
    acts: [
      { q: 'The King is silent. Encourage him to speak:', o: ['Your voice deserves to be heard.', 'Your voice deserves being hear.', 'Your voice deserve to be heard.'] },
      { q: 'Ask what he fears:', o: ['What is it that you fear?', 'What is that you fear it?', 'What you fear is it?'] },
      { q: 'Remind him of the past:', o: ['Had you not stolen the words, the sky would still be singing.', 'Had you not stole the words, the sky would still sing.', 'If you had not stolen the words, the sky will still be singing.'] },
      { q: 'Offer friendship:', o: ['Not only can you keep your crown, but you can also have a friend.', 'Not only you can keep your crown, but also you can have a friend.', 'Not only can you keep your crown, but you also can to have a friend.'] }] }
};

/* Chefe do nível 2: no turno dele, toque só nas palavras certas. */
const CAPTURA = [
  { alvo: 'PEGUE SÓ OS VERBOS NO PASSADO', bom: ['went', 'saw', 'ate', 'took', 'made', 'bought', 'came', 'wrote'], mau: ['go', 'see', 'eat', 'take', 'make', 'buy', 'come', 'write'] },
  { alvo: 'PEGUE SÓ OS ANIMAIS', bom: ['cat', 'horse', 'bird', 'rabbit', 'cow', 'tiger'], mau: ['table', 'blue', 'run', 'happy', 'window', 'green'] },
  { alvo: 'PEGUE SÓ OS ADJETIVOS', bom: ['happy', 'tall', 'quick', 'beautiful', 'cold', 'brave'], mau: ['run', 'table', 'quickly', 'under', 'sing', 'apple'] }
];

/* Chefe final: muros de gramática. Passe pela abertura com a resposta certa (a primeira). */
const MUROS = [
  { q: 'Hardly ___ arrived when it rained.', o: ['had we', 'we had', 'did we'] },
  { q: 'I suggest that he ___ on time.', o: ['be', 'is being', 'will'] },
  { q: "It's high time we ___.", o: ['left', 'leaving', 'have leave'] },
  { q: 'There are ___ clouds today.', o: ['fewer', 'less', 'lesser'] },
  { q: 'The rain will ___ the crops.', o: ['affect', 'effect', 'affection'] },
  { q: 'Not only ___ fly, she sings.', o: ['does she', 'she does', 'she'] },
  { q: 'If I ___ you, I would rest.', o: ['were', 'am', 'be'] },
  { q: 'She denied ___ the crown.', o: ['stealing', 'to steal', 'steal'] }
];

/* Cutscenes: cada fala é [quem, inglês, português]. quem: narr, teco, ally (morador da fase) ou boss. */
const ALIADOS = { L1: ['Fairy Mia', '🧚'], L2: ['Princess Iris', '👸'], L3: ['Thunder Theo', '⚡'], L4: ['Astronomer Ada', '🔭'], L5: ['Queen Seraphina', '👑'] };
const CENAS = {
  intro: {
    L1: [['narr', 'Long ago, the sky was full of words.', 'Há muito tempo, o céu era cheio de palavras.'],
      ['narr', 'Then King Hush stole them all, and the clouds fell silent.', 'Então o Rei Hush roubou todas elas, e as nuvens ficaram em silêncio.'],
      ['teco', 'I will climb to the top of the sky and bring the words back!', 'Vou subir até o topo do céu e trazer as palavras de volta!'],
      ['ally', 'Help the people of each island, Teco. And watch out for the guardians!', 'Ajude o povo de cada ilha, Teco. E cuidado com os guardiões!'],
      ['ally', 'Oh, and visit the shop. Gold buys courage here!', 'Ah, e visite a loja. Aqui, ouro compra coragem!']],
    L2: [['ally', 'Teco! Prism the Jester mixed up all our colors and words!', 'Teco! O bobo Prism misturou todas as nossas cores e palavras!'],
      ['teco', "Don't worry, Princess. I'll set things right.", 'Não se preocupe, princesa. Vou consertar tudo.'],
      ['ally', 'He hides behind the Royal Garden gate. Be careful, he loves tricks.', 'Ele se esconde atrás do portão do Jardim Real. Cuidado, ele adora truques.']],
    L3: [['narr', 'Dark clouds cover the Storm Peaks.', 'Nuvens escuras cobrem os Picos da Tempestade.'],
      ['ally', 'Careful, Teco! The storms here can really hurt you.', 'Cuidado, Teco! As tempestades aqui podem te machucar de verdade.'],
      ['teco', "I'm not afraid of a little rain.", 'Não tenho medo de um pouco de chuva.'],
      ['ally', 'Voltar, the Storm Titan, is waiting at the peak. He is very angry.', 'Voltar, o Titã da Tempestade, espera no pico. Ele está muito zangado.']],
    L4: [['ally', 'Welcome to the Aurora Skies. Time runs faster here.', 'Bem-vindo aos Céus da Aurora. O tempo corre mais rápido aqui.'],
      ['ally', 'Nebula, the Comet Witch, cast a spell: you will have to answer quickly.', 'Nebula, a Bruxa dos Cometas, lançou um feitiço: você vai ter que responder rápido.'],
      ['teco', "Then let's not waste a second!", 'Então não vamos perder nem um segundo!']],
    L5: [['narr', 'At last, the Crown of Heaven.', 'Enfim, a Coroa do Céu.'],
      ['ally', 'Brave robot, no translations will help you here.', 'Robô corajoso, nenhuma tradução vai te ajudar aqui.'],
      ['ally', 'King Hush waits at the top. Only true understanding can defeat him.', 'O Rei Hush espera no topo. Só a compreensão verdadeira pode vencê-lo.'],
      ['teco', "I understand English now. I'm ready.", 'Agora eu entendo inglês. Estou pronto.']]
  },
  chefe: {
    L1: [['boss', 'Words, words, words! Too much noise! Go away!', 'Palavras, palavras, palavras! Barulho demais! Vá embora!'],
      ['teco', 'Words are not noise. They are doors!', 'Palavras não são barulho. São portas!'],
      ['boss', 'Then show me... if you can stay dry!', 'Então me mostre... se consegue ficar seco!']],
    L2: [['boss', 'Ha-ha! A little tin robot came to play!', 'Ha-ha! Um robozinho de lata veio brincar!'],
      ['boss', "Can you tell the past from the present? Let's find out!", 'Você sabe diferenciar passado de presente? Vamos descobrir!'],
      ['teco', 'Game on, Jester!', 'Valendo, bobo da corte!']],
    L3: [['narr', 'The ground shakes. Lightning splits the sky.', 'O chão treme. Um raio corta o céu.'],
      ['boss', 'WHO DARES TO CLIMB MY PEAKS?', 'QUEM OUSA ESCALAR MEUS PICOS?'],
      ['teco', 'Just a robot who wants to listen.', 'Só um robô que quer escutar.'],
      ['boss', 'THEN LISTEN TO MY THUNDER!', 'ENTÃO ESCUTE O MEU TROVÃO!']],
    L4: [['boss', 'Tick, tock, little robot. My comets never wait.', 'Tique-taque, robozinho. Meus cometas nunca esperam.'],
      ['teco', 'Neither do I!', 'Nem eu!']],
    L5: [['narr', 'The throne room is completely silent.', 'A sala do trono está em completo silêncio.'],
      ['boss', 'Silence... is perfect. Why do you want the words back?', 'O silêncio... é perfeito. Por que você quer as palavras de volta?'],
      ['teco', 'Because words connect people. English opens doors!', 'Porque as palavras conectam as pessoas. O inglês abre portas!'],
      ['boss', 'Then you will have to open mine.', 'Então você vai ter que abrir a minha.']]
  },
  vitoria: {
    L1: [['boss', 'Fine, fine... Maybe words are not so bad.', 'Tá bom, tá bom... Talvez as palavras não sejam tão ruins.'],
      ['narr', 'Grumbo floats away, and the first words return to the sky.', 'Grumbo vai embora flutuando, e as primeiras palavras voltam ao céu.']],
    L2: [['boss', 'You beat me at my own game! Ha... ha...', 'Você me venceu no meu próprio jogo! Ha... ha...'],
      ['narr', 'The colors of the kingdom shine again.', 'As cores do reino voltam a brilhar.']],
    L3: [['boss', 'You... are stronger than the storm.', 'Você... é mais forte que a tempestade.'],
      ['narr', 'The clouds open, and the sun touches the peaks.', 'As nuvens se abrem, e o sol toca os picos.']],
    L4: [['boss', 'Impossible! You were faster than my comets!', 'Impossível! Você foi mais rápido que meus cometas!'],
      ['narr', 'The aurora dances freely across the sky.', 'A aurora dança livre pelo céu.']],
    L5: [['boss', 'So... this is what words can do.', 'Então... é isso que as palavras podem fazer.'],
      ['narr', 'The stolen words fly out of the crown and fill the sky.', 'As palavras roubadas saem da coroa e enchem o céu.']]
  },
  paz: {
    L1: [['boss', 'Nobody ever said something kind to me before...', 'Ninguém nunca tinha me dito algo gentil...'],
      ['boss', 'Here. Take my rain. It will help your flowers grow.', 'Tome. Leve a minha chuva. Ela vai ajudar suas flores a crescer.']],
    L2: [['boss', "A friend who laughs at my jokes! I'll stop the tricks, I promise.", 'Um amigo que ri das minhas piadas! Vou parar com os truques, prometo.']],
    L3: [['boss', 'You listened to me... Thank you. The storm is over.', 'Você me escutou... Obrigado. A tempestade acabou.']],
    L4: [['boss', "You're right. I don't have to rush. Let's watch the stars together.", 'Você tem razão. Não preciso ter pressa. Vamos ver as estrelas juntos.']],
    L5: [['boss', 'A friend... I have never had one.', 'Um amigo... Eu nunca tive um.'],
      ['boss', 'Take the words back. The sky deserves to sing.', 'Leve as palavras de volta. O céu merece cantar.']]
  },
  final: [['narr', 'The words returned to the sky, and the clouds began to sing again.', 'As palavras voltaram ao céu, e as nuvens começaram a cantar de novo.'],
    ['teco', 'We did it! English really opens every door.', 'Conseguimos! O inglês realmente abre todas as portas.'],
    ['narr', 'THE END... or just the beginning?', 'FIM... ou apenas o começo?']]
};
