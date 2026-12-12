/* Tech Teach Programação: jogo "Criando TecoBot" (trilha Python).
   O código do aluno roda em Python de verdade no navegador, com o Pyodide.
   Carregado por index.html depois de script.js. */
(()=>{
const $=s=>document.querySelector(s),CDN='https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* Pedaços de código reaproveitados entre os níveis */
const LIMPA1=`def limpar(texto):
    return texto.lower().strip()
`;
const DIC=`respostas = {
    "oi": "Olá! Tudo bem?",
    "olá": "Olá! Tudo bem?",
    "tchau": "Até logo!",
    "nome": "Meu nome é TecoBot.",
    "python": "Python é a linguagem em que eu fui feito!",
}
`;
const LIMPA2=`def limpar(texto):
    texto = texto.lower().strip()
    for sinal in "!?.,;:":
        texto = texto.replace(sinal, "")
    return texto
`;
const NAO=`nao_entendi = [
    "Não entendi.",
    "Pode explicar de outro jeito?",
    "Ainda estou aprendendo isso. Me ensine com: aprenda palavra = resposta",
]
`;
const APR=`def aprender(palavra, resposta):
    respostas[limpar(palavra)] = resposta
`;
const RESP=`def responder(msg):
    # Comando especial: aprenda palavra = resposta
    if msg.lower().startswith("aprenda ") and "=" in msg:
        palavra, resposta = msg[8:].split("=", 1)
        aprender(palavra, resposta.strip())
        return "Aprendi! Agora sei falar sobre " + limpar(palavra) + "."
    for palavra in limpar(msg).split():
        if palavra in respostas:
            return respostas[palavra]
    return random.choice(nao_entendi)
`;
const CONV=`def conversar():
    print("TecoBot: Olá! Eu sou o TecoBot. Digite sair para encerrar.")
    while True:
        msg = input("Você: ")
        if limpar(msg) == "sair":
            print("TecoBot: Até a próxima!")
            break
        print("TecoBot:", responder(msg))

if __name__ == "__main__":
    conversar()
`;
const TOPO='# TecoBot: um chatbot em Python feito na Tech Teach\nimport random\n\n';

/* Os níveis: t título, x explicação, c código inicial, s uma solução, d dica, k teste em Python, e entradas digitadas pelo teste */
const LV=[
{t:'Fale, TecoBot!',
x:'Oi! Eu sou o <b>TecoBot</b>, o primo cinza do Teco. Ainda não sei falar nada, e é você quem vai me programar, em Python de verdade. Tudo começa com <code>print()</code>: ele mostra na tela o que estiver dentro dos parênteses. Um texto, em Python, se chama <b>string</b> e vai sempre entre aspas.<br><b>Missão:</b> faça o TecoBot dizer <code>Olá! Eu sou o TecoBot.</code>',
c:'# Linhas que começam com # são comentários: o Python ignora.\n# Escreva abaixo um print com a frase do TecoBot.\n\n',
s:'print("Olá! Eu sou o TecoBot.")\n',
d:'Escreva print, abra parênteses, coloque a frase entre aspas e feche: print("...")',
k:`_ok("Olá! Eu sou o TecoBot." in _saida(), "A saída precisa mostrar exatamente: Olá! Eu sou o TecoBot.")`},

{t:'Variáveis e f-strings',
x:'Um chatbot precisa guardar informações. Uma <b>variável</b> é um nome que guarda um valor: <code>nome_bot = "TecoBot"</code>. Aqui o <code>=</code> quer dizer "guarde este valor", e não "é igual". Números ficam sem aspas: <code>versao = 1</code>. Para colocar variáveis dentro de um texto, use uma <b>f-string</b>: um <code>f</code> antes das aspas e cada variável entre chaves, como <code>f"Oi, {nome}"</code>.<br><b>Missão:</b> usando as duas variáveis numa f-string, mostre <code>Olá! Eu sou o TecoBot, versão 1.</code>',
c:'nome_bot = "TecoBot"\nversao = 1\n\n# Use print com uma f-string que tenha {nome_bot} e {versao}\n\n',
s:'nome_bot = "TecoBot"\nversao = 1\n\nprint(f"Olá! Eu sou o {nome_bot}, versão {versao}.")\n',
d:'Comece com print(f"Olá! Eu sou o {nome_bot}, ... e complete com a versão. Não esqueça o f antes das aspas.',
k:`_ok(globals().get("nome_bot") == "TecoBot", 'Mantenha a variável nome_bot com o valor "TecoBot".')
_ok(globals().get("versao") == 1, "Mantenha a variável versao com o valor 1, sem aspas.")
_ok("Olá! Eu sou o TecoBot, versão 1." in _saida(), "A saída precisa ser: Olá! Eu sou o TecoBot, versão 1.")
_ok("{nome_bot}" in _codigo and "{versao}" in _codigo, "Use as variáveis dentro da f-string: {nome_bot} e {versao}.")`},

{t:'input(): o TecoBot ouve',
x:'Até agora o TecoBot só fala. Para ouvir, existe o <code>input()</code>: o programa para, espera a pessoa digitar e devolve o que ela digitou, sempre como string. O texto dentro dos parênteses é a pergunta mostrada antes. Guarde a resposta numa variável: <code>nome = input("Qual é o seu nome? ")</code>.<br>Aqui no site, o teste digita <code>Ana</code> por você.<br><b>Missão:</b> pergunte o nome e responda <code>Prazer, Ana!</code> usando a variável. Não escreva Ana no código: o bot tem que funcionar com qualquer nome.',
c:'# 1. Pergunte o nome com input e guarde numa variável\n\n# 2. Responda com print e uma f-string\n\n',
s:'nome = input("Qual é o seu nome? ")\nprint(f"Prazer, {nome}!")\n',
d:'Duas linhas: nome = input("Qual é o seu nome? ") e depois print(f"Prazer, {nome}!")',
e:['Ana'],
k:`_ok("input(" in _codigo, "Use input() para ouvir o nome.")
_ok("Prazer, Ana!" in _saida(), "Depois que a Ana digitar o nome, a saída deve mostrar: Prazer, Ana!")
_ok("Ana" not in _codigo, "Não escreva Ana no código: use a variável que guardou o input.")`},

{t:'Funções: def e return',
x:'Uma <b>função</b> é um bloco de código com nome, que você usa quantas vezes quiser. Ela é criada com <code>def</code>, recebe valores pelos <b>parâmetros</b> (aqui, <code>nome</code>) e devolve um resultado com <code>return</code>. Repare nos dois-pontos no fim da linha do <code>def</code> e nos 4 espaços antes das linhas de dentro: essa é a <b>indentação</b>, e é assim que o Python sabe o que pertence à função.<br><code>return</code> é diferente de <code>print</code>: o print só mostra na tela; o return entrega o valor para quem chamou a função.<br><b>Missão:</b> faça <code>saudar(nome)</code> devolver <code>Olá, Ana! Eu sou o TecoBot.</code> quando receber <code>"Ana"</code>, e o mesmo para qualquer nome.',
c:'def saudar(nome):\n    return ""  # troque "" por uma f-string com {nome}\n\nprint(saudar("Ana"))\nprint(saudar("Leo"))\n',
s:'def saudar(nome):\n    return f"Olá, {nome}! Eu sou o TecoBot."\n\nprint(saudar("Ana"))\nprint(saudar("Leo"))\n',
d:'Dentro da função: return f"Olá, {nome}! Eu sou o TecoBot."',
k:`_fn("saudar")
_ok(saudar("Ana") is not None, "A função não devolveu nada. Use return, e não print, dentro dela.")
_ok(saudar("Ana") == "Olá, Ana! Eu sou o TecoBot.", 'saudar("Ana") devolveu ' + repr(saudar("Ana")) + ', mas deveria ser "Olá, Ana! Eu sou o TecoBot."')
_ok(saudar("Bia") == "Olá, Bia! Eu sou o TecoBot.", 'Teste com outro nome: saudar("Bia") deveria devolver "Olá, Bia! Eu sou o TecoBot."')`},

{t:'Limpando o texto',
x:'As pessoas digitam de muitos jeitos: <code>OI</code>, <code>oi</code>, <code>  Oi  </code>. Para o TecoBot entender todos, antes de tudo ele <b>padroniza</b> o texto. Strings têm <b>métodos</b>, funções que vêm junto com elas e são chamadas com um ponto: <code>.lower()</code> deixa tudo minúsculo e <code>.strip()</code> tira os espaços das pontas. Dá para encadear: <code>texto.lower().strip()</code>.<br><b>Missão:</b> faça <code>limpar(texto)</code> devolver o texto em minúsculas e sem espaços nas pontas.',
c:'def limpar(texto):\n    return texto  # use .lower() e .strip()\n\nprint(limpar("  OI, TecoBot  "))\n',
s:LIMPA1+'\nprint(limpar("  OI, TecoBot  "))\n',
d:'return texto.lower().strip()',
k:`_fn("limpar")
_ok(limpar("  OI, TecoBot  ") == "oi, tecobot", 'limpar("  OI, TecoBot  ") devolveu ' + repr(limpar("  OI, TecoBot  ")) + ', mas deveria ser "oi, tecobot".')
_ok(limpar("TCHAU") == "tchau", 'limpar("TCHAU") deveria devolver "tchau".')`},

{t:'Decisões com if e else',
x:'Agora o TecoBot vai responder! Para decidir, usamos <code>if</code> (se) e <code>else</code> (senão). A comparação <code>==</code> pergunta se dois valores são iguais e dá <code>True</code> (verdadeiro) ou <code>False</code> (falso). Se a condição for verdadeira, roda o bloco do <code>if</code>; se não, roda o do <code>else</code>. Os dois terminam com dois-pontos e o bloco de dentro tem 4 espaços a mais.<br><b>Missão:</b> complete <code>responder(msg)</code>: se a mensagem limpa for <code>oi</code>, devolva <code>Olá! Tudo bem?</code>; senão, devolva <code>Não entendi.</code><br>Quando o código rodar sem erros, a conversa lá embaixo liga e você já pode falar com o seu TecoBot.',
c:LIMPA1+'\ndef responder(msg):\n    msg = limpar(msg)\n    if msg == "":   # troque "" pela palavra certa\n        return ""   # resposta para oi\n    else:\n        return ""   # resposta quando não entende\n\nprint(responder("Oi"))\nprint(responder("Qual é a capital da França?"))\n',
s:LIMPA1+'\ndef responder(msg):\n    msg = limpar(msg)\n    if msg == "oi":\n        return "Olá! Tudo bem?"\n    else:\n        return "Não entendi."\n\nprint(responder("Oi"))\nprint(responder("Qual é a capital da França?"))\n',
d:'A condição fica if msg == "oi": e os dois return devolvem "Olá! Tudo bem?" e "Não entendi.".',
k:`_fn("responder")
_ok(responder("Oi") == "Olá! Tudo bem?", 'responder("Oi") devolveu ' + repr(responder("Oi")) + ', mas deveria ser "Olá! Tudo bem?"')
_ok(responder("  OI ") == "Olá! Tudo bem?", 'responder("  OI ") também deve dar "Olá! Tudo bem?". Use o limpar.')
_ok(responder("banana") == "Não entendi.", 'Para qualquer outra mensagem, como "banana", devolva "Não entendi."')`},

{t:'Mais caminhos: elif, or e in',
x:'Um bot que só entende <code>oi</code> é pouco. Com <code>elif</code> (senão, se) você testa várias condições em ordem: a primeira verdadeira ganha e as outras são puladas. O operador <code>in</code> verifica se um texto está <b>dentro</b> de outro: <code>"oi" in "oi, tecobot"</code> dá <code>True</code>. E <code>or</code> (ou) junta duas condições: basta uma ser verdadeira.<br><b>Missão:</b> o TecoBot deve responder assim:<br>• mensagem com <code>oi</code> ou <code>olá</code>: <code>Olá! Tudo bem?</code><br>• com <code>tchau</code>: <code>Até logo!</code><br>• com <code>nome</code>: <code>Meu nome é TecoBot.</code><br>• qualquer outra: <code>Não entendi.</code>',
c:LIMPA1+'\ndef responder(msg):\n    msg = limpar(msg)\n    if "oi" in msg or "olá" in msg:\n        return "Olá! Tudo bem?"\n    # adicione um elif para tchau e outro para nome\n\n    else:\n        return "Não entendi."\n\nprint(responder("Tchau, TecoBot!"))\nprint(responder("Qual é o seu nome?"))\n',
s:LIMPA1+'\ndef responder(msg):\n    msg = limpar(msg)\n    if "oi" in msg or "olá" in msg:\n        return "Olá! Tudo bem?"\n    elif "tchau" in msg:\n        return "Até logo!"\n    elif "nome" in msg:\n        return "Meu nome é TecoBot."\n    else:\n        return "Não entendi."\n\nprint(responder("Tchau, TecoBot!"))\nprint(responder("Qual é o seu nome?"))\n',
d:'Antes do else, escreva: elif "tchau" in msg: e, na linha de baixo, com 8 espaços, return "Até logo!". Faça o mesmo para nome.',
k:`_fn("responder")
_ok(responder("Oi, TecoBot!") == "Olá! Tudo bem?", 'responder("Oi, TecoBot!") deveria dar "Olá! Tudo bem?"')
_ok(responder("Olá") == "Olá! Tudo bem?", 'responder("Olá") deveria dar "Olá! Tudo bem?"')
_ok(responder("Tchau!") == "Até logo!", 'responder("Tchau!") devolveu ' + repr(responder("Tchau!")) + ', mas deveria ser "Até logo!"')
_ok(responder("Qual é o seu nome?") == "Meu nome é TecoBot.", 'responder("Qual é o seu nome?") devolveu ' + repr(responder("Qual é o seu nome?")) + ', mas deveria ser "Meu nome é TecoBot."')
_ok(responder("Bom dia") == "Não entendi.", 'Uma mensagem desconhecida, como "Bom dia", deve dar "Não entendi."')`},

{t:'Dicionários: a memória de respostas',
x:'Com muitos assuntos, uma fila enorme de <code>elif</code> fica difícil de manter. Um <b>dicionário</b> guarda pares <b>chave: valor</b> entre chaves <code>{}</code>, separados por vírgula, como uma agenda: você procura pela chave e recebe o valor. <code>respostas["oi"]</code> busca a resposta da chave <code>oi</code>. Se a chave não existir, isso dá erro; por isso usamos <code>respostas.get(chave, padrão)</code>, que devolve o padrão quando não encontra nada.<br><b>Missão:</b> 1) adicione ao dicionário a chave <code>"python"</code>, com uma resposta que tenha a palavra Python. 2) faça <code>responder</code> devolver <code>respostas.get(msg, "Não entendi.")</code>.',
c:'respostas = {\n    "oi": "Olá! Tudo bem?",\n    "tchau": "Até logo!",\n    "nome": "Meu nome é TecoBot.",\n    # adicione aqui a chave "python"\n}\n\n'+LIMPA1+'\ndef responder(msg):\n    msg = limpar(msg)\n    return "Não entendi."  # troque por respostas.get(...)\n\nprint(responder("TCHAU"))\nprint(responder("python"))\n',
s:'respostas = {\n    "oi": "Olá! Tudo bem?",\n    "tchau": "Até logo!",\n    "nome": "Meu nome é TecoBot.",\n    "python": "Python é a linguagem em que eu fui feito!",\n}\n\n'+LIMPA1+'\ndef responder(msg):\n    msg = limpar(msg)\n    return respostas.get(msg, "Não entendi.")\n\nprint(responder("TCHAU"))\nprint(responder("python"))\n',
d:'No dicionário: "python": "Python é a linguagem em que eu fui feito!", (com a vírgula no fim). Na função: return respostas.get(msg, "Não entendi.")',
k:`_ok(isinstance(globals().get("respostas"), dict), "Mantenha o dicionário respostas.")
_ok("python" in respostas, 'Adicione a chave "python" ao dicionário respostas.')
_ok("Python" in str(respostas["python"]), 'A resposta da chave "python" precisa ter a palavra Python.')
_fn("responder")
_ok(responder("TCHAU") == "Até logo!", 'responder("TCHAU") devolveu ' + repr(responder("TCHAU")) + ', mas deveria ser "Até logo!". Use respostas.get(msg, ...).')
_ok(responder("python") == respostas["python"], 'responder("python") deve devolver a resposta guardada na chave "python".')
_ok(responder("abacaxi") == "Não entendi.", 'Uma chave que não existe, como "abacaxi", deve dar "Não entendi."')`},

{t:'Laço for: procurando palavras',
x:'O dicionário só encontra a mensagem inteira: <code>oi</code> funciona, mas <code>oi, tecobot!</code> não. A solução é quebrar a frase em palavras e testar uma por uma. O método <code>.split()</code> divide um texto nos espaços e devolve uma <b>lista</b>: <code>"oi tecobot".split()</code> vira <code>["oi", "tecobot"]</code>. O laço <code>for palavra in palavras:</code> repete o bloco uma vez para cada item da lista. Se a palavra for uma chave do dicionário (<code>palavra in respostas</code>), devolvemos a resposta na hora: o <code>return</code> encerra a função e o laço para junto.<br>Repare que o <code>limpar</code> ganhou um <code>for</code> que tira a pontuação, senão <code>oi,</code> seria diferente de <code>oi</code>. E testar palavra por palavra corrige um erro do nível 7: lá, <code>boa noite</code> virava um oi, porque <code>noite</code> tem "oi" dentro.<br><b>Missão:</b> complete o laço em <code>responder</code>.',
c:DIC+'\n'+LIMPA2+'\ndef responder(msg):\n    palavras = limpar(msg).split()\n    for palavra in palavras:\n        # se palavra for uma chave de respostas, devolva a resposta dela\n        pass\n    return "Não entendi."\n\nprint(responder("Oi, TecoBot!"))\nprint(responder("Qual é o seu nome?"))\nprint(responder("Boa noite"))\n',
s:DIC+'\n'+LIMPA2+'\ndef responder(msg):\n    palavras = limpar(msg).split()\n    for palavra in palavras:\n        if palavra in respostas:\n            return respostas[palavra]\n    return "Não entendi."\n\nprint(responder("Oi, TecoBot!"))\nprint(responder("Qual é o seu nome?"))\nprint(responder("Boa noite"))\n',
d:'Troque o pass por: if palavra in respostas: e, na linha de baixo, com 12 espaços, return respostas[palavra]',
k:`_fn("responder")
_ok(responder("Oi, TecoBot!") == "Olá! Tudo bem?", 'responder("Oi, TecoBot!") devolveu ' + repr(responder("Oi, TecoBot!")) + ', mas deveria ser "Olá! Tudo bem?"')
_ok(responder("Qual é o seu nome?") == "Meu nome é TecoBot.", 'responder("Qual é o seu nome?") deveria dar "Meu nome é TecoBot."')
_ok(responder("Você gosta de Python?") == respostas["python"], 'responder("Você gosta de Python?") deveria dar a resposta da chave "python".')
_ok(responder("Boa noite") == "Não entendi.", '"Boa noite" não tem nenhuma palavra do dicionário, então deve dar "Não entendi."')`},

{t:'Listas e sorteio com random',
x:'Repetir sempre <code>Não entendi.</code> deixa o bot com cara de robô (ele é um, mas não precisa parecer). Uma <b>lista</b> guarda vários valores em ordem, entre colchetes e separados por vírgula: <code>["a", "b", "c"]</code>. O Python já vem com <b>módulos</b> prontos, e para usar um você faz <code>import</code> no começo do arquivo. O módulo <code>random</code> tem <code>random.choice(lista)</code>, que sorteia um item da lista.<br>No fim do código, <code>for i in range(3):</code> repete 3 vezes, para você ver o sorteio acontecendo.<br><b>Missão:</b> deixe a lista <code>nao_entendi</code> com pelo menos 3 frases e, no fim de <code>responder</code>, devolva uma delas sorteada.',
c:'import random\n\n'+DIC+'\nnao_entendi = [\n    "Não entendi.",\n    # adicione pelo menos mais 2 frases, cada uma com vírgula no fim\n]\n\n'+LIMPA2+'\ndef responder(msg):\n    for palavra in limpar(msg).split():\n        if palavra in respostas:\n            return respostas[palavra]\n    return "Não entendi."  # sorteie uma frase de nao_entendi\n\nfor i in range(3):\n    print(responder("abacaxi"))\n',
s:'import random\n\n'+DIC+'\n'+NAO+'\n'+LIMPA2+'\ndef responder(msg):\n    for palavra in limpar(msg).split():\n        if palavra in respostas:\n            return respostas[palavra]\n    return random.choice(nao_entendi)\n\nfor i in range(3):\n    print(responder("abacaxi"))\n',
d:'Adicione duas frases na lista, como "Pode repetir?", e troque o último return por return random.choice(nao_entendi)',
k:`_ok(isinstance(globals().get("nao_entendi"), list), "Mantenha a lista nao_entendi.")
_ok(len(nao_entendi) >= 3, "A lista nao_entendi tem " + str(len(nao_entendi)) + " frase(s). Coloque pelo menos 3.")
_ok(all(isinstance(f, str) and f.strip() for f in nao_entendi), "Cada item da lista precisa ser uma frase entre aspas.")
_fn("responder")
_ok(responder("oi") == "Olá! Tudo bem?", 'responder("oi") ainda deve dar "Olá! Tudo bem?"')
_r = [responder("abacaxi") for _i in range(40)]
_ok(all(x in nao_entendi for x in _r), "Quando não entende, o TecoBot deve devolver uma frase da lista nao_entendi.")
_ok(len(set(_r)) > 1, "Parece que sai sempre a mesma frase. Use random.choice(nao_entendi).")`},

{t:'Ensinando o TecoBot',
x:'Um chatbot de verdade aprende coisas novas. Um dicionário pode mudar enquanto o programa roda: <code>respostas["pizza"] = "Eu adoro pizza!"</code> cria a chave, ou troca o valor se ela já existir. Como <code>respostas</code> foi criado fora das funções, é uma variável <b>global</b>: todas as funções enxergam o mesmo dicionário.<br>O <code>responder</code> ganhou um comando: <code>aprenda palavra = resposta</code>. Ele usa <code>msg[8:]</code>, que pega o texto a partir do 9º caractere (logo depois de "aprenda "), e <code>.split("=", 1)</code>, que corta no sinal de igual e entrega as duas partes para duas variáveis de uma vez.<br><b>Missão:</b> complete <code>aprender(palavra, resposta)</code> para guardar a resposta no dicionário, com a palavra limpa como chave.',
c:TOPO+DIC+'\n'+NAO+'\n'+LIMPA2+'\ndef aprender(palavra, resposta):\n    # guarde a resposta no dicionário, com limpar(palavra) como chave\n    pass\n\n'+RESP+'\naprender("pizza", "Eu adoro pizza! Mas só a de bytes.")\nprint(responder("Você gosta de pizza?"))\n',
s:TOPO+DIC+'\n'+NAO+'\n'+LIMPA2+'\n'+APR+'\n'+RESP+'\naprender("pizza", "Eu adoro pizza! Mas só a de bytes.")\nprint(responder("Você gosta de pizza?"))\n',
d:'Troque o pass por: respostas[limpar(palavra)] = resposta',
k:`_fn("aprender")
aprender("Bolo ", "Bolo de chocolate é o melhor!")
_ok(respostas.get("bolo") == "Bolo de chocolate é o melhor!", 'Depois de aprender("Bolo ", ...), a chave "bolo" (limpa) deve estar no dicionário.')
_ok(responder("Você gosta de bolo?") == "Bolo de chocolate é o melhor!", 'responder("Você gosta de bolo?") deveria usar a resposta aprendida.')
_ok(responder("aprenda gato = Miau!").startswith("Aprendi"), 'O comando "aprenda gato = Miau!" deveria responder "Aprendi!..."')
_ok(responder("Tem gato aí?") == "Miau!", 'Depois de "aprenda gato = Miau!", responder("Tem gato aí?") deveria dar "Miau!"')`},

{t:'while: a conversa não para',
x:'Até aqui, cada <code>print</code> fazia uma pergunta de teste. Uma conversa de verdade se repete: ouvir, responder, ouvir de novo. O laço <code>while</code> repete enquanto a condição for verdadeira, e <code>while True:</code> repete para sempre... até encontrar um <code>break</code>, que sai do laço.<br>Dentro dele: lemos a mensagem com <code>input</code>; se for <code>sair</code>, o bot se despede e dá <code>break</code>; senão, mostra a resposta.<br>No fim, <code>if __name__ == "__main__":</code> quer dizer "só comece a conversa se este arquivo for executado diretamente", e não quando outro programa o importar. Aqui no site, o teste digita <code>oi</code>, <code>qual seu nome?</code> e <code>sair</code>.<br><b>Missão:</b> complete o laço da função <code>conversar()</code>.',
c:TOPO+DIC+'\n'+NAO+'\n'+LIMPA2+'\n'+APR+'\n'+RESP+'\ndef conversar():\n    print("TecoBot: Olá! Eu sou o TecoBot. Digite sair para encerrar.")\n    while True:\n        msg = input("Você: ")\n        # 1. se limpar(msg) for "sair": mostre "TecoBot: Até a próxima!" e use break\n\n        # 2. senão: mostre "TecoBot:" e a resposta de responder(msg)\n\n\nif __name__ == "__main__":\n    conversar()\n',
s:TOPO+DIC+'\n'+NAO+'\n'+LIMPA2+'\n'+APR+'\n'+RESP+'\n'+CONV,
d:'Dentro do while: if limpar(msg) == "sair": com print("TecoBot: Até a próxima!") e break embaixo. Depois, fora do if, print("TecoBot:", responder(msg))',
e:['oi','qual seu nome?','sair'],
k:`_fn("conversar")
_ok("Olá! Tudo bem?" in _saida(), 'Quando a pessoa digita "oi", a conversa deve mostrar "Olá! Tudo bem?"')
_ok("Meu nome é TecoBot." in _saida(), 'Quando a pessoa pergunta o nome, a conversa deve mostrar "Meu nome é TecoBot."')
_ok("Até a próxima!" in _saida(), 'Quando a pessoa digita "sair", o TecoBot deve dizer "Até a próxima!" antes do break.')
_ok("break" in _codigo, "Use break para sair do while.")`},

{t:'TecoBot completo',
x:'Parabéns: você tem um chatbot inteiro, feito com print, variáveis, input, funções, métodos de texto, if/elif/else, dicionários, listas, for, while e módulos. Agora ele é seu.<br><b>Missão final:</b> dê mais personalidade ao TecoBot, com pelo menos 8 chaves no dicionário <code>respostas</code> (hoje são 5). Cada chave é uma palavra só, em minúsculas. Ideias: <code>escola</code>, <code>jogo</code>, <code>ajuda</code>, <code>obrigado</code>.<br>Depois, converse com ele aqui embaixo e clique em <b>Baixar tecobot.py</b>. Com o Python instalado no computador, abra o terminal na pasta do arquivo e rode <code>python tecobot.py</code>: o TecoBot conversa com você lá também.',
c:TOPO+DIC+'\n'+NAO+'\n'+LIMPA2+'\n'+APR+'\n'+RESP+'\n'+CONV,
s:TOPO+DIC.replace('}\n','    "escola": "Estudar é o melhor jeito de evoluir!",\n    "jogo": "Meu jogo favorito é o Tux Lógico.",\n    "obrigado": "De nada! Foi um prazer.",\n    "ajuda": "Pergunte meu nome, fale de Python ou me ensine com: aprenda palavra = resposta",\n}\n')+'\n'+NAO+'\n'+LIMPA2+'\n'+APR+'\n'+RESP+'\n'+CONV,
d:'Dentro do dicionário respostas, antes da chave de fechamento }, adicione linhas como "escola": "Estudar é o melhor jeito de evoluir!", com a vírgula no fim.',
e:['oi','sair'],
k:`_ok(isinstance(globals().get("respostas"), dict), "Mantenha o dicionário respostas.")
_ok(len(respostas) >= 8, "O dicionário respostas tem " + str(len(respostas)) + " chaves. A missão pede pelo menos 8.")
_ok(all(isinstance(v, str) and v.strip() for v in respostas.values()), "Cada resposta precisa ser um texto entre aspas, sem ficar vazio.")
_ok(all(isinstance(k, str) and k == limpar(k) and " " not in k for k in respostas), "As chaves devem ser uma palavra só, em minúsculas e sem pontuação, para o TecoBot encontrá-las.")
_fn("responder")
_ok(responder("oi") == respostas["oi"], 'responder("oi") deveria dar a resposta da chave "oi".')
_ok("Até a próxima!" in _saida(), 'A conversa deve terminar com "Até a próxima!" quando a pessoa digitar sair.')`}
];

/* Executor em Python: roda o código do aluno, simula o input, limita loops infinitos e aplica o teste do nível */
const RUNNER=`
import sys, io, json, traceback, contextlib
class _Falha(Exception):
    pass
_tt_ns = None
def _tt_trace():
    n = [0]
    def tr(frame, ev, arg):
        n[0] += 1
        if n[0] > 300000:
            raise RuntimeError("_LOOP_")
        return tr
    return tr
def _tt_erro(e):
    if isinstance(e, _Falha):
        return {"falha": str(e)}
    tipo = type(e).__name__
    linha = None
    if isinstance(e, SyntaxError) and e.filename == "tecobot.py":
        linha = e.lineno
        msg = e.msg
    else:
        msg = str(e)
        for f in traceback.extract_tb(e.__traceback__):
            if f.filename == "tecobot.py":
                linha = f.lineno
    if msg == "_LOOP_":
        tipo = "Loop"
    return {"tipo": tipo, "msg": msg, "linha": linha}
def _tt_corre(f, out):
    sys.settrace(_tt_trace())
    try:
        with contextlib.redirect_stdout(out):
            f()
    finally:
        sys.settrace(None)
def _tt_rodar(codigo, entradas, teste):
    global _tt_ns
    out = io.StringIO()
    fila = json.loads(entradas)
    def _input(p=""):
        out.write(str(p))
        if not fila:
            raise EOFError("_FIM_")
        v = fila.pop(0)
        out.write(v + "\\n")
        return v
    def _ok(cond, msg):
        if not cond:
            raise _Falha(msg)
    def _fn(nome):
        _ok(callable(ns.get(nome)), "Crie a função " + nome + " com def.")
    def _entradas(lista):
        fila[:] = lista
    ns = {"__name__": "__main__", "input": _input}
    r = {}
    try:
        cod = compile(codigo, "tecobot.py", "exec")
        _tt_corre(lambda: exec(cod, ns), out)
        if teste:
            ns.update(_ok=_ok, _fn=_fn, _saida=out.getvalue, _codigo=codigo, _entradas=_entradas)
            t = compile(teste, "<teste>", "exec")
            _tt_corre(lambda: exec(t, ns), out)
    except BaseException as e:
        r = _tt_erro(e)
    if callable(ns.get("responder")):
        _tt_ns = ns
    r["out"] = out.getvalue()
    r["chat"] = _tt_ns is not None
    return json.dumps(r)
def _tt_chat(msg):
    if _tt_ns is None:
        return json.dumps({"sem": 1})
    out = io.StringIO()
    res = []
    try:
        _tt_corre(lambda: res.append(_tt_ns["responder"](msg)), out)
    except BaseException as e:
        r = _tt_erro(e)
        r["out"] = out.getvalue()
        return json.dumps(r)
    v = res[0]
    return json.dumps({"out": out.getvalue(), "resp": "" if v is None else str(v)})
`;

/* Estado */
let py=null,pyP=null,fRun=null,fChat=null,cur=0,fails=0,done=new Set(),codes={},chatOn=false,busy=false;
try{done=new Set(JSON.parse(localStorage.getItem('tt-tecobot')||'[]'))}catch(e){}
try{codes=JSON.parse(localStorage.getItem('tt-tecobot-c')||'{}')}catch(e){}
const saveDone=()=>{try{localStorage.setItem('tt-tecobot',JSON.stringify([...done]))}catch(e){}};
let tSave=0;const saveCode=()=>{clearTimeout(tSave);tSave=setTimeout(()=>{codes[cur]=ed.value;try{localStorage.setItem('tt-tecobot-c',JSON.stringify(codes))}catch(e){}},300)};
const ed=$('#tbed'),gut=$('#tbn'),out=$('#tbo'),log=$('#tblog'),inp=$('#tbin');
const st=(m,c)=>{const e=$('#tbst');e.textContent=m;e.className=c||''};

/* Erros do Python em português */
function friendly(r){
const m=r.msg||'',l=r.linha?' (linha '+r.linha+')':'';
switch(r.tipo){
case 'SyntaxError':
if(/unterminated string|EOL while|unterminated triple/.test(m))return'Faltou fechar as aspas'+l+'. Todo texto abre e fecha com o mesmo tipo de aspas.';
if(/expected ':'/.test(m))return'Faltaram os dois-pontos (:) no fim da linha'+l+'. Linhas com def, if, elif, else, for e while terminam com :';
if(/never closed|unmatched|does not match/.test(m))return'Um parêntese, colchete ou chave ficou aberto ou sobrando'+l+'. Confira se cada ( [ { tem seu par.';
if(/f-string/.test(m))return'Problema na f-string'+l+'. Confira se cada { tem o seu }.';
if(/'=' .*'=='|Maybe you meant '=='/.test(m))return'Para comparar use == (dois iguais)'+l+'. Um = só serve para guardar valor.';
return'Erro de sintaxe'+l+': o Python não entendeu essa linha. Confira aspas, parênteses, vírgulas e os dois-pontos.';
case 'IndentationError':case 'TabError':
if(/unexpected indent/.test(m))return'Espaços a mais no começo da linha'+l+'. Ela só deve ter recuo se estiver dentro de um bloco.';
if(/expected an indented block/.test(m))return'Depois de uma linha com : o bloco precisa de recuo'+l+'. Coloque 4 espaços a mais (ou use pass).';
return'Erro de indentação'+l+'. Os recuos de um mesmo bloco precisam ter a mesma quantidade de espaços.';
case 'NameError':{const n=(m.match(/name '(.+?)'/)||[])[1];return'O nome '+(n?'"'+n+'" ':'')+'não existe'+l+'. Confira se escreveu igual (maiúsculas contam), se criou antes de usar e se o texto está entre aspas.'}
case 'TypeError':
if(/missing \d+ required positional/.test(m))return'Faltou passar um valor para a função'+l+'. Confira os parênteses da chamada.';
if(/takes \d+ positional argument/.test(m))return'Valores demais na chamada da função'+l+'.';
if(/can only concatenate str|unsupported operand/.test(m))return'Não dá para juntar texto com número usando +'+l+'. Use uma f-string ou str().';
if(/not callable/.test(m))return'Você usou parênteses em algo que não é função'+l+'.';
return'Tipo de valor errado'+l+': '+m;
case 'AttributeError':{const n=(m.match(/attribute '(.+?)'/)||[])[1];return'Esse valor não tem o método '+(n?'"'+n+'"':'usado')+l+'. Confira o nome: lower, strip, split, replace, get...'}
case 'KeyError':return'A chave '+m+' não existe no dicionário'+l+'. Use .get(chave, padrão) quando não tiver certeza.';
case 'IndexError':return'Posição fora da lista'+l+'. As posições começam em 0.';
case 'EOFError':return'O programa pediu mais mensagens do que o teste digitou'+l+'. Confira se o while tem o break quando a mensagem é sair.';
case 'Loop':return'Passos demais: parece um loop infinito'+l+'. Confira a condição do while e o break.';
case 'SystemExit':return'O programa foi encerrado com exit()'+l+'. Aqui use break para sair do laço.';
case 'RecursionError':return'Uma função chamou a si mesma sem parar'+l+'.';
default:return r.tipo+l+': '+m}
}

/* Editor: numeração de linhas, Tab, Enter com recuo e Ctrl+Enter */
let errLine=0;
function lines(){const n=ed.value.split('\n').length;let h='';for(let i=1;i<=n;i++)h+=i==errLine?'<b class="er">'+i+'</b>\n':i+'\n';gut.innerHTML=h;ed.style.height='auto';ed.style.height=ed.scrollHeight+(ed.scrollWidth>ed.clientWidth?14:0)+'px'}
function ins(t){ed.focus();if(!document.execCommand||!document.execCommand('insertText',false,t)){ed.setRangeText(t,ed.selectionStart,ed.selectionEnd,'end');ed.dispatchEvent(new Event('input'))}}
ed.addEventListener('keydown',e=>{
if((e.ctrlKey||e.metaKey)&&e.key=='Enter'){e.preventDefault();rodar();return}
if(e.key=='Escape'){ed.blur();return}
if(e.key=='Tab'&&!e.shiftKey){e.preventDefault();ins('    ');return}
if(e.key=='Tab'&&e.shiftKey){e.preventDefault();const s=ed.selectionStart,a=ed.value.lastIndexOf('\n',s-1)+1,m=ed.value.slice(a).match(/^ {1,4}/);if(m){ed.setSelectionRange(a,a+m[0].length);ins('');ed.setSelectionRange(Math.max(a,s-m[0].length),Math.max(a,s-m[0].length))}return}
if(e.key=='Enter'&&!e.shiftKey&&!e.isComposing){const s=ed.selectionStart,a=ed.value.lastIndexOf('\n',s-1)+1,ln=ed.value.slice(a,s),ind=ln.match(/^ */)[0]+(/:\s*(#.*)?$/.test(ln)?'    ':'');e.preventDefault();ins('\n'+ind)}
});
ed.addEventListener('input',()=>{errLine=0;lines();saveCode()});

/* Níveis */
function buildLv(){const el=$('#tbl');el.innerHTML='';LV.forEach((_,i)=>{const b=document.createElement('button');b.textContent=i+1;b.onclick=()=>load(i);el.append(b)})}
function markLv(){document.querySelectorAll('#tbl button').forEach((b,i)=>{b.className=(i==cur?'on ':'')+(done.has(i)?'dn':'');b.setAttribute('aria-label','Nível '+(i+1)+(done.has(i)?', concluído':''));b.title=LV[i].t})}
function load(i){
cur=i;fails=0;errLine=0;const l=LV[i];
$('#tbt').textContent='Nível '+(i+1)+' de '+LV.length+': '+l.t;
$('#tbx').innerHTML=l.x;
ed.value=codes[i]!=null?codes[i]:l.c;lines();
out.textContent='A saída do seu programa aparece aqui.';out.className='term';
$('#tbnx').hidden=true;$('#tbsol').hidden=true;$('#tbdl').hidden=i!=LV.length-1;st(py?'':'Clique em Rodar para executar o seu código.');markLv();
}
async function boot(){
if(py)return py;
if(!pyP){
$('#tbrun').disabled=true;st('Carregando o Python no navegador. Só demora na primeira vez...');
pyP=new Promise((ok,no)=>{if(window.loadPyodide)return ok();const s=document.createElement('script');s.src=CDN+'pyodide.js';s.onload=ok;s.onerror=no;document.head.append(s)})
.then(()=>loadPyodide({indexURL:CDN}))
.then(p=>{p.runPython(RUNNER);fRun=p.globals.get('_tt_rodar');fChat=p.globals.get('_tt_chat');py=p;
const k=[...done].filter(i=>i>=5).sort((a,b)=>b-a)[0];if(k!=null){try{setChat(JSON.parse(fRun(codes[k]!=null?codes[k]:LV[k].s,'["sair"]','')).chat)}catch(e){}}
st('Python pronto. Escreva o código e clique em Rodar (ou Ctrl+Enter).');return p})
.catch(()=>{pyP=null;st('Não foi possível carregar o Python. Confira a internet e tente de novo.','no')})
.finally(()=>{$('#tbrun').disabled=false});
}
return pyP;
}
async function rodar(){
if(busy)return;
if(!py){await boot();if(!py)return}
busy=true;const l=LV[cur];let r;
try{r=JSON.parse(fRun(ed.value,JSON.stringify(l.e||[]),l.k))}catch(e){r={tipo:'Erro',msg:String(e)}}
busy=false;
out.textContent=r.out||'(nada foi mostrado com print)';out.className='term';
setChat(r.chat);
errLine=r.linha||0;lines();
if(r.tipo){const f=friendly(r),s=document.createElement('span');s.className='err';s.textContent='\n'+r.tipo+(r.linha?' na linha '+r.linha:'')+': '+r.msg.replace('_LOOP_','loop infinito').replace('_FIM_','acabaram as mensagens');out.append(s);fail(f);return}
if(r.falha){fail('Quase! '+r.falha);return}
win();
}
function fail(m){fails++;st(m,'no');if(fails>=2)$('#tbsol').hidden=false}
function win(){
done.add(cur);saveDone();markLv();st(cur<LV.length-1?'Isso mesmo! Nível concluído.':'Você criou o TecoBot! Converse com ele aqui embaixo e baixe o tecobot.py.','ok');
$('#tbnx').hidden=cur>=LV.length-1;
const a=$('#tbav');a.classList.remove('hop');void a.offsetWidth;a.classList.add('hop');
if(!rm){const v=$('#tbed').parentNode;for(let i=0;i<20;i++){const e=document.createElement('i');e.className='cf';e.style.cssText='left:'+(4+i*4.8)+'%;background:'+['#6b7280','#9ca3af','#d6164f','#0b7285'][i%4]+';animation-delay:'+(i%5)*70+'ms';v.append(e);setTimeout(()=>e.remove(),1800)}}
}

/* Conversa com o TecoBot do aluno */
function setChat(on){chatOn=!!on;inp.disabled=!chatOn;$('#tbsend').disabled=!chatOn;inp.placeholder=chatOn?'Digite uma mensagem para o seu TecoBot':'A conversa liga quando o seu código tiver a função responder (nível 6)'}
function bubble(t,c){const d=document.createElement('div');d.className='msg '+c;d.textContent=t;log.append(d);log.scrollTop=log.scrollHeight;return d}
$('#tbform').onsubmit=e=>{
e.preventDefault();const m=inp.value.trim();if(!m||!chatOn||!py)return;inp.value='';bubble(m,'eu');
const w=bubble('digitando...','bot wt');
setTimeout(()=>{w.remove();let r;try{r=JSON.parse(fChat(m))}catch(x){r={tipo:'Erro',msg:String(x)}}
if(r.out&&r.out.trim())bubble(r.out.trim(),'bot pr');
if(r.tipo)bubble('Erro no seu código: '+friendly(r),'bot erro');
else if(r.sem)bubble('Ainda não tenho a função responder.','bot erro');
else bubble(r.resp||'(a função responder devolveu um texto vazio)','bot');
const a=$('#tbchav');a.classList.remove('hop');void a.offsetWidth;a.classList.add('hop')},rm?0:380);
};
$('#tbclr').onclick=()=>{log.innerHTML='';bubble('Oi! Eu sou o TecoBot que você está programando. Fale comigo!','bot')};

/* Botões */
$('#tbrun').onclick=rodar;
$('#tbdica').onclick=()=>st('Dica: '+LV[cur].d);
$('#tbsol').onclick=()=>{ed.value=LV[cur].s;errLine=0;lines();saveCode();st('Esta é uma solução possível. Leia linha por linha, entenda e clique em Rodar.')};
$('#tbrs').onclick=()=>{if(ed.value!=LV[cur].c&&!confirm('Voltar ao código inicial deste nível? O que você escreveu será apagado.'))return;ed.value=LV[cur].c;errLine=0;lines();saveCode();st('')};
$('#tbnx').onclick=()=>{load(cur+1);$('#python').scrollIntoView({behavior:rm?'auto':'smooth'})};
$('#tbdl').onclick=()=>{const b=new Blob([ed.value],{type:'text/x-python'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='tecobot.py';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};

/* Carrega o Python quando a seção abre */
const check=()=>{if(!$('#python').hidden){lines();boot()}};
addEventListener('hashchange',()=>setTimeout(check));
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('a[href="#python"]'))setTimeout(check,50)});
let rw=0;addEventListener('resize',()=>{if(rw!=innerWidth&&!$('#python').hidden){rw=innerWidth;lines()}});
buildLv();setChat(false);$('#tbclr').onclick();
load(Math.max(0,LV.findIndex((_,i)=>!done.has(i))));
check();
})();
