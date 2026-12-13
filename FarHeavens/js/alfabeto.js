/* Alfabeto: as 26 letras em inglês, treino de ouvido e soletração. */
(() => {
  const { $, $$, esc } = FH;

  // [letra, som do nome (jeito brasileiro de ler), palavra, tradução, emoji]
  const ABC = [
    ['A', 'êi', 'apple', 'maçã', '🍎'], ['B', 'bi', 'ball', 'bola', '⚽'], ['C', 'ci', 'cat', 'gato', '🐱'],
    ['D', 'di', 'dog', 'cachorro', '🐶'], ['E', 'i', 'egg', 'ovo', '🥚'], ['F', 'éf', 'fish', 'peixe', '🐟'],
    ['G', 'dji', 'grape', 'uva', '🍇'], ['H', 'êitch', 'house', 'casa', '🏠'], ['I', 'ái', 'ice', 'gelo', '🧊'],
    ['J', 'djêi', 'juice', 'suco', '🧃'], ['K', 'kêi', 'key', 'chave', '🔑'], ['L', 'él', 'lion', 'leão', '🦁'],
    ['M', 'ém', 'moon', 'lua', '🌙'], ['N', 'én', 'nose', 'nariz', '👃'], ['O', 'ôu', 'orange', 'laranja', '🍊'],
    ['P', 'pi', 'pen', 'caneta', '🖊️'], ['Q', 'kiú', 'queen', 'rainha', '👸'], ['R', 'ár', 'rain', 'chuva', '🌧️'],
    ['S', 'és', 'sun', 'sol', '☀️'], ['T', 'ti', 'tree', 'árvore', '🌳'], ['U', 'iú', 'umbrella', 'guarda-chuva', '☂️'],
    ['V', 'vi', 'violin', 'violino', '🎻'], ['W', 'dâbliu', 'water', 'água', '💧'], ['X', 'éks', 'xylophone', 'xilofone', '🎶'],
    ['Y', 'uái', 'yellow', 'amarelo', '🟨'], ['Z', 'zi', 'zebra', 'zebra', '🦓']
  ];
  // letras cujo nome em inglês confunde quem fala português
  const DIFICEIS = ['A', 'E', 'I', 'G', 'J', 'H', 'R', 'W', 'Y'];

  const soletrar = palavra => palavra.toUpperCase().split('').join('. ') + '.';

  FH.route('alfabeto', 'Alfabeto', el => {
    el.innerHTML = `
      ${FH.head('Primeiros passos', 'English', 'Alphabet', 'Toque numa letra para ouvir o nome dela em inglês. Depois teste o ouvido e aprenda a soletrar, como ao dizer seu nome ou e-mail.')}
      <div class="filters" id="modos">
        <button class="chip" type="button" data-tab="letras" aria-pressed="true">🔤 Letras</button>
        <button class="chip" type="button" data-tab="ouvir" aria-pressed="false">🎧 Qual é a letra?</button>
        <button class="chip" type="button" data-tab="soletrar" aria-pressed="false">✏️ Soletrando</button>
      </div>
      <div id="area"></div>`;
    const area = $('#area', el);
    let vez = 0; // muda a cada troca de modo, para cancelar avanços pendentes

    const modos = {
      letras() {
        area.innerHTML = `
          <div class="row" style="margin-bottom:14px">
            <button class="btn small" type="button" id="tudo">▶ Ouvir o alfabeto</button>
            <span class="muted small-text">Em amarelo, as letras que mais confundem.</span>
          </div>
          <div class="abc-grid">${ABC.map(([l, som, en, pt, e]) => `
            <div class="abc-card ${DIFICEIS.includes(l) ? 'hard' : ''}">
              <button type="button" class="abc-letter" data-say="${l}." aria-label="Ouvir a letra ${l}">${l}<small>${l.toLowerCase()}</small></button>
              <span class="abc-som">“${som}”</span>
              <button type="button" class="abc-word" data-say="${en}" aria-label="Ouvir a palavra ${en}"><span aria-hidden="true">${e}</span> <b>${en}</b><small>${pt}</small></button>
            </div>`).join('')}</div>`;
        $('#tudo', area).addEventListener('click', () => FH.say(soletrar(ABC.map(a => a[0]).join('')), .7));
        $$('[data-say]', area).forEach(b => b.addEventListener('click', () => FH.say(b.dataset.say)));
      },

      ouvir() {
        const rodada = FH.shuffle(ABC).slice(0, 10);
        let i = 0, acertos = 0;
        const item = () => {
          const [letra, som] = rodada[i];
          const opcoes = FH.shuffle([letra, ...FH.shuffle(ABC.map(a => a[0]).filter(l => l !== letra)).slice(0, 3)]);
          area.innerHTML = `
            <div class="panel quiz-box listen-stage">
              <div class="hud"><span>Letra <b>${i + 1}/${rodada.length}</b></span><span>Acertos <b>${acertos}</b></span></div>
              <button class="big-say" type="button" id="play" aria-label="Ouvir de novo">🔊</button>
              <div class="answers abc-options">${opcoes.map(o => `<button type="button" class="answer" data-l="${o}">${o}</button>`).join('')}</div>
              <p class="feed" id="feed" aria-live="polite"></p>
            </div>`;
          $('#play', area).addEventListener('click', () => FH.say(letra + '.'));
          $$('.answer', area).forEach(b => b.addEventListener('click', () => {
            const ok = b.dataset.l === letra;
            if (ok) { acertos++; FH.gain(5, 'abc:' + letra); }
            $$('.answer', area).forEach(x => { x.disabled = true; if (x.dataset.l === letra) x.classList.add('ok'); });
            if (!ok) b.classList.add('no');
            const feed = $('#feed', area);
            feed.className = `feed ${ok ? 'ok' : 'no'}`;
            feed.textContent = ok ? 'Correct!' : `Era a letra ${letra} (“${som}”).`;
            const atual = vez;
            FH.after(1400, () => {
              if (atual !== vez) return;
              i++;
              if (i < rodada.length) item(); else fim(acertos, rodada.length, 'ouvir');
            });
          }));
          FH.say(letra + '.');
        };
        item();
      },

      soletrar() {
        const rodada = FH.shuffle(ABC).slice(0, 6);
        let i = 0, acertos = 0;
        const item = () => {
          const [, , en, pt, e] = rodada[i];
          let resolvido = false;
          area.innerHTML = `
            <div class="panel quiz-box listen-stage">
              <div class="hud"><span>Palavra <b>${i + 1}/${rodada.length}</b></span><span>Acertos <b>${acertos}</b></span></div>
              <p class="muted">Ouça as letras e escreva a palavra que elas formam.</p>
              <button class="big-say" type="button" id="play" aria-label="Ouvir de novo">🔊</button>
              <button class="btn small alt" type="button" id="slow">🐢 Mais devagar</button>
              <form id="form" autocomplete="off"><input type="text" id="resp" aria-label="Palavra soletrada" placeholder="Escreva a palavra" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="btn" type="submit">Conferir</button></form>
              <div id="feed" aria-live="polite"></div>
            </div>`;
          $('#play', area).addEventListener('click', () => FH.say(soletrar(en), .7));
          $('#slow', area).addEventListener('click', () => FH.say(soletrar(en), .5));
          $('#form', area).addEventListener('submit', ev => {
            ev.preventDefault();
            if (resolvido) {
              i++;
              if (i < rodada.length) item(); else fim(acertos, rodada.length, 'soletrar');
              return;
            }
            const dito = FH.norm($('#resp', area).value).replace(/ /g, '');
            if (!dito) return;
            resolvido = true;
            const ok = dito === en;
            if (ok) { acertos++; FH.gain(10, 'abc:soletrar:' + en); }
            $('#resp', area).readOnly = true;
            $('#form button', area).textContent = i === rodada.length - 1 ? 'Ver resultado' : 'Próxima →';
            $('#feed', area).innerHTML = `<p class="tip ${ok ? 'good' : 'bad'}">${ok ? 'Great!' : 'Quase!'} <b>${esc(en.toUpperCase().split('').join(' - '))}</b> = ${e} ${en} (${pt})</p>`;
          });
          FH.say(soletrar(en), .7);
        };
        item();
      }
    };

    function fim(acertos, total, modo) {
      area.innerHTML = `
        <div class="panel quiz-box result">
          <div class="big-result">${acertos}/${total}</div>
          <p>${acertos === total ? 'Perfect! Você mandou muito bem.' : 'Bom treino! Volte às letras e tente de novo.'}</p>
          <button class="btn" type="button" id="denovo">Jogar de novo</button>
        </div>`;
      $('#denovo', area).addEventListener('click', () => modos[modo]());
      if (acertos === total) FH.confetti();
    }

    FH.tabs($('#modos', el), modo => {
      vez++;
      if (FH.canSpeak) speechSynthesis.cancel();
      modos[modo]();
    });
    modos.letras();
  });
})();
