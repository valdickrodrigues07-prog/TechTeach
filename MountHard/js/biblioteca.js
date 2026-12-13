/* Enciclopédia visual de componentes. */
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
  const cats = [['todos', 'Tudo'], ['cpu', 'Processadores'], ['gpu', 'Placas de vídeo'], ['ram', 'Memórias RAM'], ['disco', 'SSD e HD'], ['fonte', 'Fontes'], ['cooler', 'Coolers'], ['gabinete', 'Gabinetes'], ['base', 'Extras']];
  const cores = { cpu: 'a-moss', gpu: 'a-sunset', ram: 'a-lake', disco: 'a-sun', fonte: 'a-berry', cooler: 'a-lake', gabinete: 'a-rock', base: 'a-moss' };
  const semAcento = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

  MH.route('biblioteca', 'Biblioteca de componentes', el => {
    let cat = 'todos', busca = '';
    el.innerHTML = `${MH.head('Expedição 02', 'Biblioteca de', 'componentes', 'Uma enciclopédia visual. Abra cada ficha para ganhar 8 m.')}
      <div class="filters">${cats.map(([id, n], i) => `<button type="button" class="chip" data-tab="${id}" aria-pressed="${i === 0}">${n}</button>`).join('')}</div>
      <label class="label" for="busca">Buscar componente</label><input type="search" id="busca" placeholder="Ex.: NVMe, pasta, DDR5…" style="max-width:420px;margin-bottom:20px">
      <div class="grid" id="cards"></div>`;
    const grade = MH.$('#cards', el);
    function pintar() {
      const lista = itens.map((it, i) => [it, i]).filter(([it]) => (cat === 'todos' || it[0] === cat) && semAcento(it.join(' ')).includes(semAcento(busca)));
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
        <div class="row between" style="margin-top:18px"><button type="button" class="btn alt small" data-nav="-1">← Anterior</button><button type="button" class="btn small" data-nav="1">Próxima ficha →</button></div>`)
        .querySelectorAll('[data-nav]').forEach(b => b.addEventListener('click', () => abrir((i + Number(b.dataset.nav) + itens.length) % itens.length)));
      pintar();
    }
    grade.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) abrir(Number(b.dataset.i)); });
    MH.tabs(MH.$('.filters', el), v => { cat = v; pintar(); });
    MH.$('#busca', el).addEventListener('input', e => { busca = e.target.value; pintar(); });
    pintar();
  });
})();
