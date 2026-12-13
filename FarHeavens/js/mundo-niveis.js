/* Teco World: níveis 2 a 5 (gerado a partir dos dados revisados). */
const NIVEIS_EXTRA = [
 {
  "id": "L2",
  "nome": "Rainbow Kingdom",
  "pt": "Reino Arco-íris",
  "cefr": "A2",
  "tema": 1,
  "metros": 80,
  "ceu": 400,
  "regras": {
   "vidas": 0,
   "tempo": 0,
   "dicas": true,
   "traducao": true
  },
  "ilhas": [
   [
    "Market Square",
    "Praça do Mercado"
   ],
   [
    "Rainbow Castle",
    "Castelo Arco-íris"
   ],
   [
    "Royal Garden",
    "Jardim Real"
   ]
  ],
  "pontes": [
   3,
   5
  ],
  "zonas": [
   [
    "..T.T..",
    ".1.T...",
    ".S.T.h.",
    "...T...",
    ".T...T.",
    ".T.2.T.",
    "......."
   ],
   [
    ".T...T.",
    ".T.3.T.",
    ".T...T.",
    "...T...",
    "hT...Tc",
    "...4...",
    ".T...T."
   ],
   [
    "...*...",
    ".T.T.T.",
    ".5.....",
    "TTT.TT.",
    ".....6.",
    ".TT....",
    "......."
   ]
  ],
  "moradores": {
   "1": {
    "nome": "Princess Iris",
    "ico": "👸",
    "oi": "Welcome to the Rainbow Kingdom, little robot!",
    "pt": "Bem-vindo ao Reino Arco-íris, pequeno robô!",
    "desafios": [
     {
      "t": "choice",
      "q": "Yesterday I ___ a beautiful rainbow.",
      "pt": "Ontem eu vi um arco-íris lindo.",
      "o": [
       "saw",
       "see",
       "seeing"
      ],
      "h": "\"Yesterday\" pede o passado. \"See\" é irregular."
     },
     {
      "t": "type",
      "q": "Escreva o passado de \"go\":",
      "a": [
       "went"
      ],
      "h": "É um verbo irregular: go → w..."
     },
     {
      "t": "listen",
      "say": "We had a big party at the castle last night.",
      "o": [
       "We had a big party at the castle last night.",
       "We have a big party at the castle last night.",
       "We had a big party at the palace last night."
      ],
      "h": "Preste atenção no verbo e no lugar."
     },
     {
      "t": "order",
      "a": "Princess Iris wrote a long letter.",
      "pt": "A Princesa Iris escreveu uma carta longa."
     }
    ]
   },
   "2": {
    "nome": "Merchant Max",
    "ico": "🧑‍💼",
    "oi": "Come and buy the best fruit in the market!",
    "pt": "Venha comprar as melhores frutas do mercado!",
    "desafios": [
     {
      "t": "choice",
      "q": "How ___ does this apple cost?",
      "pt": "Quanto custa esta maçã?",
      "o": [
       "much",
       "many",
       "more"
      ],
      "h": "Para perguntar preço, usamos \"How much\"."
     },
     {
      "t": "type",
      "q": "Complete com \"some\" ou \"any\": \"There isn't ___ milk left.\"",
      "a": [
       "any"
      ],
      "h": "Em frases negativas, usamos \"any\"."
     },
     {
      "t": "listen",
      "say": "These shoes cost forty dollars.",
      "o": [
       "These shoes cost forty dollars.",
       "These shoes cost fourteen dollars.",
       "Those shoes cost forty dollars."
      ],
      "h": "Forty = 40; fourteen = 14."
     },
     {
      "t": "order",
      "a": "How many oranges do you want?",
      "pt": "Quantas laranjas você quer?"
     }
    ]
   },
   "3": {
    "nome": "Gardener Rosie",
    "ico": "👩‍🌾",
    "oi": "Hello! My garden has flowers of every color.",
    "pt": "Olá! Meu jardim tem flores de todas as cores.",
    "desafios": [
     {
      "t": "choice",
      "q": "There ___ three red flowers in the garden.",
      "pt": "Há três flores vermelhas no jardim.",
      "o": [
       "are",
       "is",
       "be"
      ],
      "h": "Plural (three flowers) pede \"there are\"."
     },
     {
      "t": "type",
      "q": "Escreva a preposição em inglês que significa \"embaixo de\" (The cat is ___ the table.):",
      "a": [
       "under",
       "underneath",
       "beneath",
       "below"
      ],
      "h": "Começa com \"u\"."
     },
     {
      "t": "listen",
      "say": "The cat is sleeping under the bench.",
      "o": [
       "The cat is sleeping under the bench.",
       "The cat is sleeping on the bench.",
       "The cat is sleeping under the branch."
      ],
      "h": "Onde o gato está? E embaixo de quê?"
     },
     {
      "t": "order",
      "a": "There are two swans in the pond.",
      "pt": "Há dois cisnes no lago."
     }
    ]
   },
   "4": {
    "nome": "Knight Leo",
    "ico": "🛡️",
    "oi": "I protect the castle day and night!",
    "pt": "Eu protejo o castelo dia e noite!",
    "desafios": [
     {
      "t": "choice",
      "q": "The castle tower is ___ than the bridge.",
      "pt": "A torre do castelo é mais alta que a ponte.",
      "o": [
       "taller",
       "tallest",
       "more tall"
      ],
      "h": "Comparativo de adjetivo curto: + -er."
     },
     {
      "t": "type",
      "q": "Escreva o superlativo de \"big\" (o maior):",
      "a": [
       "the biggest",
       "biggest"
      ],
      "h": "Dobre a última consoante e acrescente -est."
     },
     {
      "t": "listen",
      "say": "My horse is faster than yours.",
      "o": [
       "My horse is faster than yours.",
       "My horse is fatter than yours.",
       "My house is faster than yours."
      ],
      "h": "Faster = mais rápido; fatter = mais gordo."
     },
     {
      "t": "order",
      "a": "Leo is the bravest knight in the kingdom.",
      "pt": "Leo é o cavaleiro mais corajoso do reino."
     }
    ]
   },
   "5": {
    "nome": "Baker Bella",
    "ico": "👩‍🍳",
    "oi": "Good morning! I baked fresh bread for you.",
    "pt": "Bom dia! Eu assei pão fresquinho para você.",
    "desafios": [
     {
      "t": "choice",
      "q": "Tomorrow I am ___ bake a chocolate cake.",
      "pt": "Amanhã eu vou fazer um bolo de chocolate.",
      "o": [
       "going to",
       "go to",
       "going"
      ],
      "h": "Futuro planejado: am/is/are + going to + verbo."
     },
     {
      "t": "type",
      "q": "Complete com a forma negativa de \"can\": \"I ___ swim, but I can cook.\"",
      "a": [
       "can't",
       "can’t",
       "cannot",
       "can not"
      ],
      "h": "Negativa de can: can + not."
     },
     {
      "t": "listen",
      "say": "I usually wake up at six o'clock.",
      "o": [
       "I usually wake up at six o'clock.",
       "I usually wake up at seven o'clock.",
       "I usually make a cake at six o'clock."
      ],
      "h": "Que horas ela acorda?"
     },
     {
      "t": "order",
      "a": "We are going to buy some bread.",
      "pt": "Nós vamos comprar um pouco de pão."
     }
    ]
   },
   "6": {
    "nome": "Guard Oliver",
    "ico": "💂",
    "oi": "Are you lost? I can help you find the way.",
    "pt": "Você está perdido? Eu posso te ajudar a encontrar o caminho.",
    "desafios": [
     {
      "t": "choice",
      "q": "The market opens ___ Monday.",
      "pt": "O mercado abre na segunda-feira.",
      "o": [
       "on",
       "in",
       "at"
      ],
      "h": "Com dias da semana, usamos \"on\"."
     },
     {
      "t": "type",
      "q": "Escreva em inglês: \"vire à esquerda\"",
      "a": [
       "turn left",
       "turn to the left"
      ],
      "h": "Turn = virar; left = esquerda."
     },
     {
      "t": "listen",
      "say": "Go straight and turn right at the bank.",
      "o": [
       "Go straight and turn right at the bank.",
       "Go straight and turn left at the bank.",
       "Go straight and turn right at the park."
      ],
      "h": "Direita ou esquerda? E onde?"
     },
     {
      "t": "order",
      "a": "Can you tell me the way to the castle?",
      "pt": "Você pode me dizer o caminho para o castelo?"
     }
    ]
   }
  }
 },
 {
  "id": "L3",
  "nome": "Storm Peaks",
  "pt": "Picos da Tempestade",
  "cefr": "B1",
  "tema": 2,
  "metros": 100,
  "ceu": 500,
  "regras": {
   "vidas": 3,
   "tempo": 0,
   "dicas": true,
   "traducao": true
  },
  "ilhas": [
   [
    "Thunder Valley",
    "Vale do Trovão"
   ],
   [
    "Lightning Ridge",
    "Crista dos Raios"
   ],
   [
    "Eye of the Storm",
    "Olho da Tempestade"
   ]
  ],
  "pontes": [
   2,
   4
  ],
  "zonas": [
   [
    ".......",
    ".1~~~..",
    ".S...~.",
    "~~~.~..",
    "...~...",
    ".2.....",
    "..~~..."
   ],
   [
    "..~....",
    ".3~.~4.",
    "..~.~..",
    "..~.~..",
    "..~.~..",
    ".......",
    "~~T~T~~"
   ],
   [
    ".~.*.~.",
    ".~...~.",
    ".~.~.~.",
    "...~...",
    ".~.~.6.",
    ".~5~.~.",
    "...~..."
   ]
  ],
  "moradores": {
   "1": {
    "nome": "Thunder Theo",
    "ico": "⚡",
    "oi": "Welcome to Storm Peaks, have you ever seen so much lightning?",
    "pt": "Bem-vindo aos Picos da Tempestade, você já viu tantos raios?",
    "desafios": [
     {
      "t": "choice",
      "q": "I ___ to Paris last year.",
      "pt": "Eu fui a Paris no ano passado.",
      "o": [
       "went",
       "have gone",
       "have been going"
      ],
      "h": "Tempo definido no passado (last year) pede o passado simples."
     },
     {
      "t": "listen",
      "say": "I've lived here for ten years.",
      "o": [
       "I've lived here for ten years.",
       "I lived here for ten years.",
       "I've lived here for two years."
      ],
      "h": "Preste atenção no 've e no número."
     },
     {
      "t": "dictado",
      "say": "Have you ever been to the mountains?",
      "a": [
       "have you ever been to the mountains"
      ],
      "h": "Pergunta no present perfect com 'ever'."
     },
     {
      "t": "order",
      "a": "I have never seen such a big storm.",
      "pt": "Eu nunca vi uma tempestade tão grande."
     }
    ]
   },
   "2": {
    "nome": "Captain Gale",
    "ico": "🌪️",
    "oi": "If you stay close to me, you will be safe from the wind!",
    "pt": "Se você ficar perto de mim, vai estar a salvo do vento!",
    "desafios": [
     {
      "t": "choice",
      "q": "If it rains tomorrow, we ___ at home.",
      "pt": "Se chover amanhã, nós vamos ficar em casa.",
      "o": [
       "will stay",
       "would stay",
       "stayed"
      ],
      "h": "First conditional: if + presente, will + verbo."
     },
     {
      "t": "type",
      "q": "Complete com o verbo 'have' (second conditional): If I ___ wings, I would fly.",
      "a": [
       "had"
      ],
      "h": "Situação imaginária: if + passado simples."
     },
     {
      "t": "dictado",
      "say": "If you miss the bus, you will be late.",
      "a": [
       "if you miss the bus you will be late",
       "if you miss the bus you'll be late"
      ],
      "h": "First conditional com 'miss' (perder) e 'late' (atrasado)."
     },
     {
      "t": "order",
      "a": "I wish I could fly like the wind.",
      "pt": "Eu queria poder voar como o vento."
     }
    ]
   },
   "3": {
    "nome": "Doctor Drizzle",
    "ico": "🌧️",
    "oi": "Feeling under the weather? Let me take a look at you.",
    "pt": "Não está se sentindo bem? Deixe-me dar uma olhada em você.",
    "desafios": [
     {
      "t": "choice",
      "q": "You look sick. You ___ see a doctor.",
      "pt": "Você parece doente. Você deveria ir ao médico.",
      "o": [
       "should",
       "shouldn't",
       "mustn't"
      ],
      "h": "Para dar um conselho, use 'should'."
     },
     {
      "t": "listen",
      "say": "You must not drink this water.",
      "o": [
       "You must not drink this water.",
       "You must drink this water.",
       "You must not drink the water."
      ],
      "h": "Escute com atenção: é uma proibição."
     },
     {
      "t": "dictado",
      "say": "I have a headache and a sore throat.",
      "a": [
       "i have a headache and a sore throat"
      ],
      "h": "headache = dor de cabeça; sore throat = dor de garganta."
     },
     {
      "t": "order",
      "a": "You don't have to pay for the medicine.",
      "pt": "Você não precisa pagar pelo remédio."
     }
    ]
   },
   "4": {
    "nome": "Professor Cirrus",
    "ico": "☁️",
    "oi": "I used to teach the clouds, and now I enjoy teaching robots!",
    "pt": "Eu costumava ensinar as nuvens, e agora gosto de ensinar robôs!",
    "desafios": [
     {
      "t": "choice",
      "q": "I enjoy ___ in the rain.",
      "pt": "Eu gosto de caminhar na chuva.",
      "o": [
       "walking",
       "to walk",
       "walk"
      ],
      "h": "Depois de 'enjoy' vem o verbo com -ing."
     },
     {
      "t": "type",
      "q": "Complete com duas palavras (hábito do passado): I ___ live by the sea, but now I live in the mountains.",
      "a": [
       "used to"
      ],
      "h": "Algo que você fazia antes e não faz mais."
     },
     {
      "t": "order",
      "a": "She wants to learn how to fly a plane.",
      "pt": "Ela quer aprender a pilotar um avião."
     },
     {
      "t": "dictado",
      "say": "My grandfather used to tell stories about storms.",
      "a": [
       "my grandfather used to tell stories about storms"
      ],
      "h": "grandfather = avô; used to = costumava."
     }
    ]
   },
   "5": {
    "nome": "Skyler the Pilot",
    "ico": "✈️",
    "oi": "Fasten your seatbelt, we are flying through the storm today!",
    "pt": "Aperte o cinto, hoje vamos voar através da tempestade!",
    "desafios": [
     {
      "t": "choice",
      "q": "Our plane will ___ off in ten minutes.",
      "pt": "Nosso avião vai decolar em dez minutos.",
      "o": [
       "take",
       "make",
       "put"
      ],
      "h": "Phrasal verb que significa decolar."
     },
     {
      "t": "listen",
      "say": "We need to check in before noon.",
      "o": [
       "We need to check in before noon.",
       "We need to check out before noon.",
       "We need to check in after noon."
      ],
      "h": "Atenção: 'in' ou 'out'? 'before' ou 'after'?"
     },
     {
      "t": "dictado",
      "say": "Have you ever lost your luggage at the airport?",
      "a": [
       "have you ever lost your luggage at the airport"
      ],
      "h": "luggage = bagagem; airport = aeroporto."
     },
     {
      "t": "order",
      "a": "The flight was canceled because of the storm.",
      "pt": "O voo foi cancelado por causa da tempestade."
     }
    ]
   },
   "6": {
    "nome": "Old Nimbus",
    "ico": "🏔️",
    "oi": "This is the peak where all the storms are born, my friend.",
    "pt": "Este é o pico onde todas as tempestades nascem, meu amigo.",
    "desafios": [
     {
      "t": "choice",
      "q": "That's the man ___ fixed our roof.",
      "pt": "Aquele é o homem que consertou o nosso telhado.",
      "o": [
       "who",
       "which",
       "where"
      ],
      "h": "Para pessoas, use 'who'."
     },
     {
      "t": "type",
      "q": "Complete com o pronome relativo para coisas: I lost the book ___ you gave me.",
      "a": [
       "which",
       "that"
      ],
      "h": "Para coisas, use 'which' ou 'that'."
     },
     {
      "t": "order",
      "a": "I think this job is too stressful.",
      "pt": "Eu acho que este trabalho é estressante demais."
     },
     {
      "t": "dictado",
      "say": "The town where I grew up is very quiet.",
      "a": [
       "the town where i grew up is very quiet"
      ],
      "h": "grew up = cresci; quiet = tranquila."
     }
    ]
   }
  }
 },
 {
  "id": "L4",
  "nome": "Aurora Skies",
  "pt": "Céus da Aurora",
  "cefr": "B2",
  "tema": 3,
  "metros": 120,
  "ceu": 600,
  "regras": {
   "vidas": 3,
   "tempo": 30,
   "dicas": false,
   "traducao": true
  },
  "ilhas": [
   [
    "Comet Bay",
    "Baía dos Cometas"
   ],
   [
    "Star Observatory",
    "Observatório Estelar"
   ],
   [
    "Aurora Lights",
    "Luzes da Aurora"
   ]
  ],
  "pontes": [
   1,
   5
  ],
  "zonas": [
   [
    "........",
    ".1~.~...",
    "..~.~.~.",
    ".S~...~.",
    "..~~~.~.",
    "..2.....",
    "~.....~~"
   ],
   [
    ".~...~..",
    "...~.~3.",
    "~~.~.~..",
    "...~....",
    ".~~~~~~.",
    ".4.~....",
    "........"
   ],
   [
    "~..*..~.",
    "~.~~~.~.",
    "..~5..~.",
    ".~~~~.~.",
    "......6.",
    ".~~~...~",
    "........"
   ]
  ],
  "moradores": {
   "1": {
    "nome": "Astronomer Ada",
    "ico": "🔭",
    "oi": "Welcome to the observatory, where the stars are studied every night.",
    "pt": "Bem-vindo ao observatório, onde as estrelas são estudadas todas as noites.",
    "desafios": [
     {
      "t": "choice",
      "q": "The new telescope ___ next month.",
      "pt": "O novo telescópio será instalado no mês que vem.",
      "o": [
       "will be installed",
       "will install",
       "is installing",
       "will be install"
      ],
      "h": "Voz passiva no futuro: will be + particípio (installed). O telescópio não instala nada; ele é instalado."
     },
     {
      "t": "choice",
      "q": "The comet ___ by a young student last year.",
      "pt": "O cometa foi descoberto por um jovem estudante no ano passado.",
      "o": [
       "was discovered",
       "has been discovered",
       "discovered",
       "was discover"
      ],
      "h": "Com 'last year' (tempo terminado) usamos o passado simples na passiva: was + particípio."
     },
     {
      "t": "order",
      "a": "Every photo of the eclipse was taken by our robot.",
      "pt": "Todas as fotos do eclipse foram tiradas pelo nosso robô."
     },
     {
      "t": "dictado",
      "say": "The northern lights can be seen clearly from this hill.",
      "a": [
       "The northern lights can be seen clearly from this hill."
      ],
      "h": "Passiva com verbo modal: can be + particípio (seen)."
     },
     {
      "t": "type",
      "q": "Passe para a voz passiva: 'They are repairing the dome.' → 'The dome ___ repaired.' (2 palavras)",
      "a": [
       "is being"
      ],
      "h": "Presente contínuo na passiva: is/are + being + particípio."
     }
    ]
   },
   "2": {
    "nome": "Radio Rina",
    "ico": "📡",
    "oi": "I pass on every message that comes from the stars.",
    "pt": "Eu repasso toda mensagem que vem das estrelas.",
    "desafios": [
     {
      "t": "choice",
      "q": "'Where do you live?' → He asked me where ___.",
      "pt": "Ele me perguntou onde eu morava.",
      "o": [
       "I lived",
       "did I live",
       "do I live"
      ],
      "h": "Em perguntas indiretas não há inversão nem 'do/did': sujeito + verbo (where I lived)."
     },
     {
      "t": "choice",
      "q": "She told ___ that the meteor shower would start at midnight.",
      "pt": "Ela me disse que a chuva de meteoros começaria à meia-noite.",
      "o": [
       "me",
       "to me",
       "for me"
      ],
      "h": "'Tell' vai direto para a pessoa, sem preposição: told me. (Com 'say' seria: said to me.)"
     },
     {
      "t": "order",
      "a": "She asked me if I had seen the comet.",
      "pt": "Ela me perguntou se eu tinha visto o cometa."
     },
     {
      "t": "dictado",
      "say": "He said that he would call me when the storm ended.",
      "a": [
       "He said that he would call me when the storm ended.",
       "He said that he'd call me when the storm ended.",
       "He said he would call me when the storm ended.",
       "He said he'd call me when the storm ended."
      ],
      "h": "No reported speech, 'will' vira 'would'."
     },
     {
      "t": "listen",
      "say": "She told us not to touch the telescope.",
      "o": [
       "She told us not to touch the telescope.",
       "She told us not to touch the telescopes.",
       "She told him not to touch the telescope."
      ],
      "h": "Preste atenção em 'us' e no singular 'telescope'."
     }
    ]
   },
   "3": {
    "nome": "Comet Kai",
    "ico": "☄️",
    "oi": "If I had flown more slowly, I would have seen more planets!",
    "pt": "Se eu tivesse voado mais devagar, eu teria visto mais planetas!",
    "desafios": [
     {
      "t": "choice",
      "q": "If we had left earlier, we ___ the eclipse.",
      "pt": "Se tivéssemos saído mais cedo, teríamos visto o eclipse.",
      "o": [
       "would have seen",
       "will have seen",
       "would have saw",
       "had seen"
      ],
      "h": "Third conditional: if + had + particípio, would have + particípio (seen, não saw)."
     },
     {
      "t": "choice",
      "q": "I wish I ___ more money to buy a telescope.",
      "pt": "Eu queria ter mais dinheiro para comprar um telescópio (agora).",
      "o": [
       "had",
       "have",
       "will have"
      ],
      "h": "Desejo sobre o presente: wish + passado simples (I wish I had)."
     },
     {
      "t": "type",
      "q": "Complete com o verbo 'know': 'If only I ___ about the meteor shower yesterday!' (2 palavras)",
      "a": [
       "had known",
       "'d known"
      ],
      "h": "Arrependimento sobre o passado: if only + had + particípio."
     },
     {
      "t": "order",
      "a": "I wish I had taken more photos of the aurora.",
      "pt": "Eu queria ter tirado mais fotos da aurora."
     },
     {
      "t": "dictado",
      "say": "If you had told me earlier, I would have helped you.",
      "a": [
       "If you had told me earlier, I would have helped you.",
       "If you'd told me earlier, I would have helped you.",
       "If you had told me earlier, I'd have helped you.",
       "If you'd told me earlier, I'd have helped you.",
       "If you had told me earlier, I would've helped you.",
       "If you'd told me earlier, I would've helped you."
      ],
      "h": "Third conditional: had told... would have helped."
     }
    ]
   },
   "4": {
    "nome": "Captain Nova",
    "ico": "🚀",
    "oi": "Buckle up, we are about to take off into the night sky!",
    "pt": "Apertem os cintos, estamos prestes a decolar rumo ao céu noturno!",
    "desafios": [
     {
      "t": "choice",
      "q": "The mission was ___ because of the storm.",
      "pt": "A missão foi cancelada por causa da tempestade.",
      "o": [
       "called off",
       "called up",
       "called in"
      ],
      "h": "'Call off' = cancelar. 'Call up' = telefonar/convocar."
     },
     {
      "t": "choice",
      "q": "What does 'once in a blue moon' mean?",
      "pt": "O que significa a expressão 'once in a blue moon'?",
      "o": [
       "very rarely",
       "every month",
       "only at night",
       "very quickly"
      ],
      "h": "'Once in a blue moon' = muito raramente, quase nunca."
     },
     {
      "t": "choice",
      "q": "Which sentence is correct?",
      "pt": "Qual frase está correta?",
      "o": [
       "Please turn it off before you leave.",
       "Please turn off it before you leave.",
       "Please it turn off before you leave."
      ],
      "h": "Phrasal verb separável com pronome: o pronome fica no meio (turn it off)."
     },
     {
      "t": "order",
      "a": "I can't put up with this noise anymore.",
      "pt": "Eu não aguento mais esse barulho."
     },
     {
      "t": "dictado",
      "say": "Don't give up on your dreams, even when things get hard.",
      "a": [
       "Don't give up on your dreams, even when things get hard.",
       "Do not give up on your dreams, even when things get hard."
      ],
      "h": "'Give up on' = desistir de."
     }
    ]
   },
   "5": {
    "nome": "Professor Orion",
    "ico": "🌌",
    "oi": "Actually, I am not a real professor, but I love teaching!",
    "pt": "Na verdade, eu não sou um professor de verdade, mas adoro ensinar!",
    "desafios": [
     {
      "t": "choice",
      "q": "Could you ___ me a favor and hold this map?",
      "pt": "Você poderia me fazer um favor e segurar este mapa?",
      "o": [
       "do",
       "make",
       "give"
      ],
      "h": "Collocation fixa: do someone a favor."
     },
     {
      "t": "choice",
      "q": "'Actually, I live near the observatory.' Here, 'actually' means...",
      "pt": "Falso cognato: qual é o sentido de 'actually' nesta frase?",
      "o": [
       "na verdade",
       "atualmente",
       "finalmente"
      ],
      "h": "'Actually' = na verdade. 'Atualmente' em inglês é 'currently' ou 'nowadays'."
     },
     {
      "t": "listen",
      "say": "I have to do my homework before I make dinner.",
      "o": [
       "I have to do my homework before I make dinner.",
       "I have to do my homework before I made dinner.",
       "I had to do my homework before I make dinner."
      ],
      "h": "Ouça bem 'have to' e 'make' (presente)."
     },
     {
      "t": "order",
      "a": "He pretended that he didn't know the answer.",
      "pt": "Ele fingiu que não sabia a resposta."
     },
     {
      "t": "dictado",
      "say": "We should take a break and have a cup of tea.",
      "a": [
       "We should take a break and have a cup of tea."
      ],
      "h": "Collocations: take a break, have a cup of tea."
     }
    ]
   },
   "6": {
    "nome": "Stargazer Sol",
    "ico": "🌠",
    "oi": "Although the night is cold, the sky has never looked so beautiful.",
    "pt": "Embora a noite esteja fria, o céu nunca pareceu tão bonito.",
    "desafios": [
     {
      "t": "choice",
      "q": "___ the clouds, we could still see the aurora.",
      "pt": "Apesar das nuvens, ainda conseguimos ver a aurora.",
      "o": [
       "Despite",
       "Although",
       "However",
       "Unless"
      ],
      "h": "'Despite' vem antes de substantivo (the clouds). 'Although' precisa de uma oração com verbo."
     },
     {
      "t": "choice",
      "q": "You won't see the stars ___ you turn off the lights.",
      "pt": "Você não vai ver as estrelas a menos que apague as luzes.",
      "o": [
       "unless",
       "despite",
       "however"
      ],
      "h": "'Unless' = a menos que, se não."
     },
     {
      "t": "type",
      "q": "Complete com um conector (1 palavra, começa com H): 'It was very late. ___, we kept watching the sky.'",
      "a": [
       "However",
       "however"
      ],
      "h": "Conector de contraste no início da frase, seguido de vírgula: However (no entanto)."
     },
     {
      "t": "order",
      "a": "We are looking forward to seeing the aurora.",
      "pt": "Estamos ansiosos para ver a aurora."
     },
     {
      "t": "dictado",
      "say": "Despite the cold weather, thousands of people came to watch.",
      "a": [
       "Despite the cold weather, thousands of people came to watch."
      ],
      "h": "'Despite' + substantivo: despite the cold weather."
     }
    ]
   }
  }
 },
 {
  "id": "L5",
  "nome": "Heaven's Crown",
  "pt": "Coroa do Céu",
  "cefr": "C1",
  "tema": 4,
  "metros": 150,
  "ceu": 800,
  "regras": {
   "vidas": 2,
   "tempo": 25,
   "dicas": false,
   "traducao": false
  },
  "ilhas": [
   [
    "Golden Stairs",
    "Escadaria Dourada"
   ],
   [
    "Crystal Palace",
    "Palácio de Cristal"
   ],
   [
    "The Crown",
    "A Coroa"
   ]
  ],
  "pontes": [
   3,
   3
  ],
  "zonas": [
   [
    ".~...~...",
    ".~.1.~.~.",
    ".~.~.~.~.",
    "S..~...~.",
    "~~.~~~.~.",
    ".2.....~.",
    ".~~~~~..."
   ],
   [
    ".......~.",
    ".~~~~~.~.",
    ".~3..~.~.",
    ".~.~.~.~.",
    ".~.~...~.",
    "...~.~~~.",
    "~~.4....."
   ],
   [
    "~~.~*~.~.",
    ".~.~.~.~.",
    ".~.....~.",
    "...~~~.~.",
    "~~.~6~.~.",
    ".5.~...~.",
    "...~~~..."
   ]
  ],
  "moradores": {
   "1": {
    "nome": "Queen Seraphina",
    "ico": "👑",
    "oi": "Welcome to Heaven's Crown, where only the finest English is spoken.",
    "pt": "Bem-vindo à Coroa do Céu, onde só se fala o inglês mais refinado.",
    "desafios": [
     {
      "t": "choice",
      "q": "Never ___ such a magnificent palace.",
      "pt": "Nunca vi um palácio tão magnífico.",
      "o": [
       "have I seen",
       "I have seen",
       "I saw"
      ],
      "h": "Com advérbio negativo no início da frase (Never), há inversão: auxiliar antes do sujeito."
     },
     {
      "t": "choice",
      "q": "The council insisted that the knight ___ present at dawn.",
      "pt": "O conselho insistiu que o cavaleiro estivesse presente ao amanhecer.",
      "o": [
       "be",
       "to be",
       "being"
      ],
      "h": "Subjuntivo: insist that + sujeito + verbo na forma base (be)."
     },
     {
      "t": "order",
      "a": "Not only did she win the war, but she also restored peace.",
      "pt": "Ela não só venceu a guerra, como também restaurou a paz."
     },
     {
      "t": "dictado",
      "say": "It is high time we put an end to these endless arguments.",
      "a": [
       "It is high time we put an end to these endless arguments.",
       "It's high time we put an end to these endless arguments."
      ],
      "h": "It's high time + passado: já passou da hora de fazer algo."
     },
     {
      "t": "type",
      "q": "Complete with affect or effect: The new law will have a huge ___ on small businesses.",
      "a": [
       "effect"
      ],
      "h": "Effect é substantivo (efeito); affect é verbo (afetar)."
     }
    ]
   },
   "2": {
    "nome": "Oracle Orion",
    "ico": "🔮",
    "oi": "I can see your future, little robot, but first you must prove your wisdom.",
    "pt": "Posso ver seu futuro, pequeno robô, mas primeiro você deve provar sua sabedoria.",
    "desafios": [
     {
      "t": "choice",
      "q": "If I had studied medicine, I ___ a doctor now.",
      "pt": "Se eu tivesse estudado medicina, seria médico agora.",
      "o": [
       "would be",
       "would have been",
       "will be"
      ],
      "h": "Condicional misto: passado na condição (had studied) e resultado no presente (would be... now)."
     },
     {
      "t": "choice",
      "q": "From her silence, I ___ that she was unhappy.",
      "pt": "Pelo silêncio dela, deduzi que ela estava infeliz.",
      "o": [
       "inferred",
       "implied",
       "inferenced"
      ],
      "h": "Infer = deduzir (quem ouve); imply = insinuar (quem fala)."
     },
     {
      "t": "listen",
      "say": "Had I known about the storm, I would have stayed at home.",
      "o": [
       "Had I known about the storm, I would have stayed at home.",
       "Had I known about the storm, I wouldn't have stayed at home.",
       "If I'd known about the storm, I would have stayed at home."
      ],
      "h": "Had I known = If I had known (inversão formal)."
     },
     {
      "t": "order",
      "a": "Hardly had she finished speaking when the sky turned dark.",
      "pt": "Mal ela tinha terminado de falar, o céu escureceu."
     },
     {
      "t": "dictado",
      "say": "If you had listened to my warning, you would not be in trouble now.",
      "a": [
       "If you had listened to my warning, you would not be in trouble now.",
       "If you'd listened to my warning, you wouldn't be in trouble now.",
       "If you had listened to my warning, you wouldn't be in trouble now.",
       "If you'd listened to my warning, you would not be in trouble now."
      ],
      "h": "Condicional misto: passado na condição, consequência no presente."
     }
    ]
   },
   "3": {
    "nome": "Lady Aurelia",
    "ico": "✨",
    "oi": "Every word in this palace must be chosen with elegance and precision.",
    "pt": "Cada palavra neste palácio deve ser escolhida com elegância e precisão.",
    "desafios": [
     {
      "t": "choice",
      "q": "There are ___ clouds in the sky today than yesterday.",
      "pt": "Há menos nuvens no céu hoje do que ontem.",
      "o": [
       "fewer",
       "less",
       "lesser"
      ],
      "h": "Fewer com substantivos contáveis (clouds); less com incontáveis."
     },
     {
      "t": "choice",
      "q": "Which sentence is correct?",
      "pt": "Qual frase está correta?",
      "o": [
       "What I need is a long holiday.",
       "What I need it is a long holiday.",
       "What do I need is a long holiday."
      ],
      "h": "Cleft sentence: What + sujeito + verbo + is... (sem inversão e sem pronome extra)."
     },
     {
      "t": "order",
      "a": "It was not until midnight that the king returned.",
      "pt": "Só à meia-noite o rei voltou."
     },
     {
      "t": "dictado",
      "say": "What impressed me most was the kindness of the people in the palace.",
      "a": [
       "What impressed me most was the kindness of the people in the palace."
      ],
      "h": "Cleft sentence com What para dar ênfase."
     },
     {
      "t": "type",
      "q": "Complete: I'd rather you ___ (tell) nobody about our secret.",
      "a": [
       "told"
      ],
      "h": "Would rather + outro sujeito + passado simples."
     }
    ]
   },
   "4": {
    "nome": "Sir Valorian",
    "ico": "🛡️",
    "oi": "Stand tall, traveller, for only the bravest reach the crown of the sky.",
    "pt": "Erga a cabeça, viajante, pois só os mais corajosos alcançam a coroa do céu.",
    "desafios": [
     {
      "t": "choice",
      "q": "The knights had to ___ the attack until help arrived.",
      "pt": "Os cavaleiros tiveram que repelir o ataque até a ajuda chegar.",
      "o": [
       "fend off",
       "give off",
       "show off"
      ],
      "h": "Fend off = repelir, defender-se de."
     },
     {
      "t": "choice",
      "q": "After weeks of hesitation, the knight finally decided to bite the ___ and face the dragon.",
      "pt": "Depois de semanas de hesitação, o cavaleiro finalmente decidiu encarar a situação e enfrentar o dragão.",
      "o": [
       "bullet",
       "bread",
       "sword"
      ],
      "h": "Bite the bullet = encarar algo difícil com coragem."
     },
     {
      "t": "order",
      "a": "Under no circumstances should you open this ancient door.",
      "pt": "Em hipótese alguma você deve abrir esta porta antiga."
     },
     {
      "t": "listen",
      "say": "Little did they know that the battle had already been won.",
      "o": [
       "Little did they know that the battle had already been won.",
       "Little did they know that the battle had already begun.",
       "Little did they know that the battle would already be won."
      ],
      "h": "Little did they know = mal sabiam eles."
     },
     {
      "t": "dictado",
      "say": "Rarely have I met a warrior who was so brave and so humble.",
      "a": [
       "Rarely have I met a warrior who was so brave and so humble."
      ],
      "h": "Rarely no início da frase pede inversão: have I met."
     }
    ]
   },
   "5": {
    "nome": "Scholar Lumina",
    "ico": "📜",
    "oi": "In my library, formal language is the key that opens every door.",
    "pt": "Na minha biblioteca, a linguagem formal é a chave que abre todas as portas.",
    "desafios": [
     {
      "t": "choice",
      "q": "Which is the most formal way to start a letter of complaint?",
      "pt": "Qual é a forma mais formal de começar uma carta de reclamação?",
      "o": [
       "I am writing to express my dissatisfaction with your service.",
       "I'm writing 'cause I'm not happy with your service.",
       "Just wanted to say your service is pretty bad."
      ],
      "h": "Registro formal: sem contrações, sem gírias, vocabulário preciso."
     },
     {
      "t": "choice",
      "q": "After a long debate, the committee finally ___ a decision.",
      "pt": "Depois de um longo debate, o comitê finalmente chegou a uma decisão.",
      "o": [
       "reached",
       "did",
       "got"
      ],
      "h": "Collocation: reach a decision (ou make a decision), nunca do a decision."
     },
     {
      "t": "type",
      "q": "Complete the formal phrase with ONE word: We look forward to ___ from you.",
      "a": [
       "hearing"
      ],
      "h": "Look forward to + verbo com -ing."
     },
     {
      "t": "order",
      "a": "Should you require any further information, do not hesitate to contact us.",
      "pt": "Caso precise de mais informações, não hesite em nos contatar."
     },
     {
      "t": "dictado",
      "say": "The board recommended that the proposal be reviewed before the end of the month.",
      "a": [
       "The board recommended that the proposal be reviewed before the end of the month."
      ],
      "h": "Subjuntivo: recommend that + sujeito + be + particípio."
     }
    ]
   },
   "6": {
    "nome": "Elder Zephyr",
    "ico": "🌬️",
    "oi": "You have reached the summit of the sky; now show me what you have truly learned.",
    "pt": "Você chegou ao topo do céu; agora me mostre o que realmente aprendeu.",
    "desafios": [
     {
      "t": "choice",
      "q": "Which sentence is correct?",
      "pt": "Qual frase está correta?",
      "o": [
       "Seldom does the wind blow this strongly.",
       "Seldom the wind blows this strongly.",
       "Seldom does the wind blows this strongly."
      ],
      "h": "Seldom no início pede inversão (does + sujeito) e verbo na forma base."
     },
     {
      "t": "choice",
      "q": "Don't worry about the details now; we'll cross that bridge when we ___ to it.",
      "pt": "Não se preocupe com os detalhes agora; resolveremos isso quando chegar a hora.",
      "o": [
       "come",
       "go",
       "arrive"
      ],
      "h": "Cross that bridge when we come to it = lidar com o problema quando ele surgir."
     },
     {
      "t": "listen",
      "say": "I would rather you didn't mention it to anyone.",
      "o": [
       "I would rather you didn't mention it to anyone.",
       "I would rather you don't mention it to anyone.",
       "I would rather you hadn't mentioned it to anyone."
      ],
      "h": "Would rather + outro sujeito + passado (didn't mention)."
     },
     {
      "t": "order",
      "a": "So beautiful was the view that nobody could speak.",
      "pt": "A vista era tão bonita que ninguém conseguia falar."
     },
     {
      "t": "dictado",
      "say": "Only after the storm had passed did we understand how lucky we were.",
      "a": [
       "Only after the storm had passed did we understand how lucky we were."
      ],
      "h": "Only after + oração, depois inversão: did we understand."
     }
    ]
   }
  }
 }
];
