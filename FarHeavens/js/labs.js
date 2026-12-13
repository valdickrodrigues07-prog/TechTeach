/* Estações: Memory Clouds, Verb Rush, Caderno de revisão, Dicionário e Expressões. */
(() => {
  const { $, $$, esc } = FH;

  /** Carrega um arquivo de dados grande só quando a página precisa dele. */
  const carregados = {};
  function carregar(src) {
    if (!carregados[src]) carregados[src] = new Promise((ok, falha) => {
      const s = document.createElement('script');
      s.src = src; s.onload = ok;
      s.onerror = () => { delete carregados[src]; falha(new Error(src)); };
      document.head.append(s);
    });
    return carregados[src];
  }
  const carregando = '<div class="panel empty"><div class="ico">☁️</div><p>Carregando...</p></div>';
  const erroCarga = '<div class="panel empty"><div class="ico">⛈️</div><p>Não consegui carregar os dados. Recarregue a página.</p></div>';

  /* ================= Memory Clouds ================= */
  FH.route('memoria', 'Memory Clouds', (el, param) => {
    const temas = Object.keys(TEMAS);
    let tema = temas.includes(param) ? param : temas[0];
    el.innerHTML = `
      ${FH.head('Memória', 'Memory', 'Clouds', 'Vire as nuvens e encontre os pares: a palavra em inglês e o seu significado. Quanto menos jogadas, melhor.')}
      <div class="filters" id="temas">${temas.map(t => `<button class="chip" type="button" data-tab="${t}" aria-pressed="${t === tema}">${TEMAS[t].ico} ${TEMAS[t].nome}</button>`).join('')}</div>
      <div class="panel" id="jogo"></div>`;
    const box = $('#jogo', el);
    FH.tabs($('#temas', el), t => { tema = t; start(); });

    function start() {
      const pares = FH.shuffle(TEMAS[tema].palavras).slice(0, 6);
      const cartas = FH.shuffle(pares.flatMap(([en, pt, e], k) => [{ k, lado: 'en', txt: en, en }, { k, lado: 'pt', txt: pt, e, en }]));
      let abertas = [], jogadas = 0, achados = 0, trava = false;
      const inicio = Date.now();
      const rec = FH.store.get('rec:mem:' + tema, 0);
      box.innerHTML = `
        <div class="hud"><span>Jogadas <b id="mj">0</b></span><span>Pares <b id="mp">0/6</b></span><span>Recorde <b>${rec ? rec + ' jogadas' : '—'}</b></span></div>
        <div class="mem-grid">${cartas.map((c, i) => `<button class="card" type="button" data-i="${i}" aria-label="Carta ${i + 1}"><span class="in"><span class="face front">☁️</span><span class="face back">${c.lado === 'pt' ? `<small>${c.e}</small>` : ''}${esc(c.txt)}</span></span></button>`).join('')}</div>`;
      $$('.card', box).forEach(b => b.addEventListener('click', () => {
        const c = cartas[Number(b.dataset.i)];
        if (trava || b.classList.contains('flip') || b.classList.contains('done')) return;
        b.classList.add('flip');
        b.setAttribute('aria-label', c.txt);
        if (c.lado === 'en') FH.say(c.txt);
        abertas.push(b);
        if (abertas.length < 2) return;
        jogadas++;
        $('#mj', box).textContent = jogadas;
        const [a, d] = abertas.map(x => cartas[Number(x.dataset.i)]);
        if (a.k === d.k) {
          abertas.forEach(x => { x.classList.remove('flip'); x.classList.add('done'); });
          abertas = [];
          achados++;
          $('#mp', box).textContent = `${achados}/6`;
          if (achados === 6) FH.after(700, fim);
        } else {
          trava = true;
          FH.after(900, () => {
            abertas.forEach(x => { x.classList.remove('flip'); x.setAttribute('aria-label', 'Carta virada'); });
            abertas = []; trava = false;
          });
        }
      }));

      function fim() {
        const seg = Math.round((Date.now() - inicio) / 1000);
        const recorde = !rec || jogadas < rec;
        if (recorde) FH.store.set('rec:mem:' + tema, jogadas);
        box.innerHTML = `<div class="result"><span class="label">${TEMAS[tema].ico} ${TEMAS[tema].nome}</span><div class="big-result">${jogadas}</div>
          <p class="muted">jogadas em ${seg} s ${recorde ? '· 🏆 Novo recorde!' : ''}</p>
          <div class="row"><button class="btn" type="button" id="again">Jogar de novo</button><a class="btn alt" href="#/nuvens/${tema}">Testar no Cloud Pop</a></div></div>`;
        $('#again', box).addEventListener('click', start);
        FH.gain(100, 'mem:' + tema);
        if (jogadas <= 8) FH.confetti(40);
      }
    }
    start();
  });

  /* ================= Verb Rush ================= */
  FH.route('verbos', 'Verb Rush', el => {
    el.innerHTML = `
      ${FH.head('Verbos irregulares', 'Verb', 'Rush', 'Você tem 60 segundos. Escreva o passado simples de cada verbo e aperte Enter. Errou? A forma certa aparece e o verbo vai para o seu Caderno.')}
      <div class="panel quiz-box" id="jogo"></div>
      <div class="section-head"><h2>Tabela de consulta</h2><span class="label">${VERBOS.length} verbos</span></div>
      <div class="panel"><div class="table-wrap"><table><thead><tr><th>Base</th><th>Passado</th><th>Particípio</th><th>Português</th></tr></thead>
      <tbody>${VERBOS.map(v => `<tr><td><b>${v[0]}</b></td><td>${v[1]}</td><td>${v[2]}</td><td class="muted">${v[3]}</td></tr>`).join('')}</tbody></table></div></div>`;
    const box = $('#jogo', el);

    function intro() {
      box.innerHTML = `<div class="result"><span class="label">60 segundos</span><div class="big-result">⚡</div><p class="muted">Recorde: <b>${FH.store.get('rec:verbos', 0)}</b> verbos.</p><div class="row"><button class="btn" type="button" id="again">Começar</button></div></div>`;
      $('#again', box).addEventListener('click', start);
    }

    function start() {
      const fila = FH.shuffle(VERBOS);
      let i = 0, pontos = 0, fim0 = Date.now() + 60000, acabou = false;
      box.innerHTML = `
        <div class="hud"><span>Acertos <b id="vp">0</b></span><span>Tempo <b id="vt">60</b> s</span></div>
        <div class="meter" id="vm"><i></i></div>
        <div class="verb-card" style="margin-top:16px"><span class="label">passado simples de</span><span class="base" id="vb"></span><span class="muted" id="vpt"></span></div>
        <form id="vf" class="row" autocomplete="off"><input type="text" id="vi" aria-label="Passado do verbo" autocapitalize="off" spellcheck="false" style="flex:1"><button class="btn" type="submit">OK</button><button class="btn alt" type="button" id="pular">Pular</button></form>
        <p class="feed" id="vfeed" aria-live="polite"></p>`;
      const mostrar = () => { const v = fila[i % fila.length]; $('#vb', box).textContent = v[0]; $('#vpt', box).textContent = v[3]; $('#vi', box).value = ''; $('#vi', box).focus(); };
      const responder = texto => {
        if (acabou) return;
        const v = fila[i % fila.length];
        const certas = v[1].split('/');
        const feed = $('#vfeed', box);
        if (certas.includes(FH.norm(texto))) {
          pontos++;
          $('#vp', box).textContent = pontos;
          feed.className = 'feed ok';
          feed.textContent = `✓ ${v[0]} → ${v[1]}`;
        } else {
          feed.className = 'feed no';
          feed.textContent = `✗ ${v[0]} → ${v[1]} (${v[2]})`;
          FH.miss({ en: `${v[1]} (${v[0]})`, pt: `passado de "${v[3]}"`, e: '⚡' });
        }
        i++;
        mostrar();
      };
      $('#vf', box).addEventListener('submit', e => { e.preventDefault(); if ($('#vi', box).value.trim()) responder($('#vi', box).value); });
      $('#pular', box).addEventListener('click', () => responder(''));
      FH.every(200, () => {
        const resta = Math.max(0, fim0 - Date.now());
        $('#vt', box).textContent = Math.ceil(resta / 1000);
        $('#vm i', box).style.width = `${(resta / 60000) * 100}%`;
        $('#vm', box).classList.toggle('low', resta < 10000);
        if (resta <= 0 && !acabou) fim();
      });
      function fim() {
        acabou = true;
        const recorde = pontos > FH.store.get('rec:verbos', 0);
        if (recorde) FH.store.set('rec:verbos', pontos);
        box.innerHTML = `<div class="result"><span class="label">Tempo esgotado!</span><div class="big-result">${pontos}</div>
          <p class="muted">verbos certos ${recorde ? '· 🏆 Novo recorde!' : ''}</p><div class="row"><button class="btn" type="button" id="again">Jogar de novo</button></div></div>`;
        $('#again', box).addEventListener('click', start);
        if (pontos >= 10) FH.gain(100, 'verbo:10');
        if (pontos >= 20) { FH.gain(200, 'verbo:20'); FH.confetti(); }
      }
      mostrar();
    }
    intro();
  });

  /* ================= Caderno de revisão ================= */
  FH.route('caderno', 'Caderno', el => {
    el.innerHTML = `
      ${FH.head('Revisão inteligente', 'Seu', 'Caderno', 'Tudo o que você erra nos jogos vem parar aqui. Revise: acertou duas vezes seguidas, a palavra sai do caderno e você ganha altitude.')}
      <div id="area"></div>`;
    const area = $('#area', el);

    function lista() {
      const itens = Object.values(FH.notebook()).sort((a, b) => b.n - a.n);
      if (!itens.length) {
        area.innerHTML = `<div class="panel empty"><div class="ico">📒</div><h2>Caderno vazio</h2><p class="muted">Quando você errar algo nos jogos, a palavra aparece aqui para revisar. Que tal jogar um pouco?</p><div class="row center"><a class="btn" href="#/nuvens">Jogar Cloud Pop</a></div></div>`;
        return;
      }
      area.innerHTML = `
        <div class="panel" style="margin-bottom:20px"><div class="row between"><div><h2>${itens.length} para revisar</h2><p class="muted small-text" style="margin:0">Ordenadas pelas que você mais errou.</p></div>
          <button class="btn" type="button" id="revisar">Revisar agora →</button></div></div>
        <div class="word-list">${itens.map(it => `<div class="word-item"><span class="emo" aria-hidden="true">${it.e}</span><div><b>${esc(it.en)}</b><span class="pt">${esc(it.pt)}</span></div>
          <span class="tag ${it.n > 2 ? 'pink' : ''}" title="Vezes que errou">${it.n}×</span><button class="say" type="button" data-en="${esc(it.en)}" aria-label="Ouvir">🔊</button></div>`).join('')}</div>`;
      $$('.say', area).forEach(b => b.addEventListener('click', () => FH.say(b.dataset.en.replace(/\s*\(.*\)$/, ''))));
      $('#revisar', area).addEventListener('click', revisar);
    }

    function revisar() {
      const fila = FH.shuffle(Object.values(FH.notebook())).slice(0, 10);
      let i = 0, certos = 0;
      function pergunta() {
        const book = FH.notebook();
        const it = book[fila[i].en] || fila[i];
        const pool = [...new Set([...Object.keys(book), ...TODAS_PALAVRAS.map(p => p.en)])].filter(x => x !== it.en);
        const opcoes = FH.shuffle([it.en, ...FH.shuffle(pool).slice(0, 3)]);
        area.innerHTML = `<div class="panel quiz-box">
          <div class="hud"><span>Revisão <b>${i + 1}/${fila.length}</b></span><span>Certos <b>${certos}</b></span><a class="link-btn" href="#/caderno" id="sair">Parar</a></div>
          <div class="flash"><div><div class="emo">${it.e}</div><div class="pt">${esc(it.pt)}</div><span class="label">Qual é em inglês?</span></div></div>
          <div class="answers">${opcoes.map(o => `<button class="answer" type="button" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>
          <div id="fb" style="margin-top:12px" aria-live="polite"></div></div>`;
        $('#sair', area).addEventListener('click', e => { e.preventDefault(); lista(); });
        $$('.answer', area).forEach(b => b.addEventListener('click', () => {
          $$('.answer', area).forEach(x => { x.disabled = true; if (x.dataset.o === it.en) x.classList.add('ok'); });
          const livro = FH.notebook();
          const atual = livro[it.en];
          let msg;
          if (b.dataset.o === it.en) {
            certos++;
            if (atual) {
              atual.ok = (atual.ok || 0) + 1;
              if (atual.ok >= 2) { delete livro[it.en]; msg = '<p class="tip good">🎉 Aprendida! Saiu do caderno.</p>'; FH.gain(20, 'cad:' + it.en); }
              else msg = '<p class="tip good">Certo! Mais um acerto e ela sai do caderno.</p>';
            }
          } else {
            b.classList.add('no');
            if (atual) { atual.ok = 0; atual.n++; }
            msg = `<p class="tip bad">Era <b>${esc(it.en)}</b>. Ela continua no caderno.</p>`;
          }
          FH.saveNotebook(livro);
          FH.say(it.en.replace(/\s*\(.*\)$/, ''));
          $('#fb', area).innerHTML = (msg || '') + `<button class="btn" type="button" id="next" style="margin-top:10px">${i + 1 < fila.length ? 'Próxima →' : 'Terminar'}</button>`;
          $('#next', area).addEventListener('click', () => { i++; i < fila.length ? pergunta() : lista(); });
          $('#next', area).focus();
        }));
      }
      pergunta();
    }
    lista();
  });

  /* ================= Dicionário ================= */
  const CLASSES = { noun: 'substantivo', verb: 'verbo', adjective: 'adjetivo', adverb: 'advérbio', preposition: 'preposição', pronoun: 'pronome', conjunction: 'conjunção', determiner: 'determinante', number: 'numeral', interjection: 'interjeição' };
  const sem = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  FH.route('dicionario', 'Dicionário', (el, param) => {
    el.innerHTML = `
      ${FH.head('Dicionário', 'Dictionary', '· Dicionário', 'Procure em inglês ou em português. Cada palavra tem o significado em inglês, a tradução e um exemplo. Não achou? A busca online encontra qualquer palavra do inglês.')}
      <div id="area">${carregando}</div>`;
    carregar('js/dicionario-dados.js').then(montar).catch(() => { $('#area', el).innerHTML = erroCarga; });

    function montar() {
      const area = $('#area', el);
      const dados = DICIONARIO.map(([w, c, pt, def, ex]) => ({ w, c, pt, def, ex, k: sem(w + ' ' + pt) }));
      let filtro = 'todas', letra = '', termo = param || '', limite = 60;
      area.innerHTML = `
        <div class="panel" style="margin-bottom:18px">
          <div class="row"><input type="search" id="busca" placeholder="Digite uma palavra em inglês ou português" aria-label="Buscar palavra" value="${esc(termo)}" style="flex:1"><button class="btn cool" type="button" id="online">🌐 Buscar online</button><button class="btn alt" type="button" id="sorte">🎲 Aleatória</button></div>
          <div class="filters" id="classes" style="margin:14px 0 8px">${[['todas', 'Todas'], ['noun', 'Substantivos'], ['verb', 'Verbos'], ['adjective', 'Adjetivos'], ['adverb', 'Advérbios'], ['outras', 'Outras']].map(([k, n]) => `<button class="chip" type="button" data-tab="${k}" aria-pressed="${k === filtro}">${n}</button>`).join('')}</div>
          <div class="letters" id="letras">${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(l => `<button type="button" data-l="${l}">${l}</button>`).join('')}</div>
        </div>
        <div id="online-box"></div>
        <div class="row between" style="margin-bottom:12px"><span class="label" id="conta"></span></div>
        <div class="dict-list" id="lista"></div>
        <div class="row center" style="margin-top:18px"><button class="btn alt" type="button" id="mais" hidden>Mostrar mais</button></div>`;
      const filtrar = () => {
        const t = sem(termo.trim());
        return dados.filter(d =>
          (filtro === 'todas' || (filtro === 'outras' ? !['noun', 'verb', 'adjective', 'adverb'].includes(d.c) : d.c === filtro)) &&
          (!letra || d.w[0].toUpperCase() === letra) &&
          (!t || d.k.includes(t)))
          .sort((a, b) => {
            if (!t) return a.w.localeCompare(b.w);
            const pa = sem(a.w) === t ? 0 : sem(a.w).startsWith(t) ? 1 : 2, pb = sem(b.w) === t ? 0 : sem(b.w).startsWith(t) ? 1 : 2;
            return pa - pb || a.w.localeCompare(b.w);
          });
      };
      const cartao = d => `<article class="dict-card"><div class="row between"><div class="row"><b class="dw">${esc(d.w)}</b><button class="say" type="button" data-say="${esc(d.w)}" aria-label="Ouvir ${esc(d.w)}">🔊</button></div><span class="tag">${CLASSES[d.c] || d.c}</span></div>
        <p class="dpt">${esc(d.pt)}</p><p class="ddef">${esc(d.def)}</p><p class="dex"><button class="say mini" type="button" data-say="${esc(d.ex)}" aria-label="Ouvir o exemplo">🔊</button><i>${esc(d.ex)}</i></p></article>`;
      function pintar() {
        const lista = filtrar();
        $('#conta', area).textContent = `${lista.length} de ${dados.length} palavras`;
        $('#lista', area).innerHTML = lista.length ? lista.slice(0, limite).map(cartao).join('')
          : `<div class="panel empty"><div class="ico">🔍</div><p>Nenhuma palavra com "${esc(termo)}" na lista. Use a <b>busca online</b> para procurar em todo o inglês.</p></div>`;
        $('#mais', area).hidden = lista.length <= limite;
        $$('#letras button', area).forEach(b => b.classList.toggle('on', b.dataset.l === letra));
      }
      $('#lista', area).addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) FH.say(b.dataset.say); });
      $('#busca', area).addEventListener('input', e => { termo = e.target.value; letra = ''; limite = 60; pintar(); });
      $('#busca', area).addEventListener('keydown', e => { if (e.key === 'Enter' && termo.trim() && !filtrar().length) online(termo); });
      FH.tabs($('#classes', area), k => { filtro = k; limite = 60; pintar(); });
      $('#letras', area).addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        letra = letra === b.dataset.l ? '' : b.dataset.l; termo = ''; $('#busca', area).value = ''; limite = 60; pintar();
      });
      $('#mais', area).addEventListener('click', () => { limite += 60; pintar(); });
      $('#sorte', area).addEventListener('click', () => { const d = FH.pick(dados); termo = d.w; letra = ''; filtro = 'todas'; $('#busca', area).value = d.w; $$('#classes .chip', area).forEach(c => c.setAttribute('aria-pressed', String(c.dataset.tab === 'todas'))); pintar(); FH.say(d.w); });
      $('#online', area).addEventListener('click', () => online(termo));
      pintar();

      /* Busca online: significados em inglês (dictionaryapi.dev) e tradução (MyMemory). */
      async function online(q) {
        const box = $('#online-box', area);
        q = q.trim();
        if (!q) { box.innerHTML = '<p class="tip">Digite uma palavra na busca primeiro.</p>'; return; }
        box.innerHTML = '<div class="panel" style="margin-bottom:18px"><p class="muted">🌐 Procurando "' + esc(q) + '" na internet...</p></div>';
        const traduzir = async (texto, par) => {
          try {
            const r = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(texto)}&langpair=${par}`);
            const j = await r.json();
            const t = j && j.responseData && j.responseData.translatedText;
            return t && !/MYMEMORY WARNING|INVALID/i.test(t) ? t : '';
          } catch { return ''; }
        };
        const definir = async w => {
          try {
            const r = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(w.toLowerCase())}`);
            return r.ok ? await r.json() : null;
          } catch { return null; }
        };
        let palavra = q, entradas = await definir(q), veioDoPt = false;
        if (!entradas) {
          const ingles = await traduzir(q, 'pt-br|en');
          if (ingles && sem(ingles) !== sem(q)) { palavra = ingles.replace(/[.!?]+$/, ''); veioDoPt = true; entradas = await definir(palavra); }
        }
        const pt = veioDoPt ? q : await traduzir(palavra, 'en|pt-br');
        if (!entradas && !pt) {
          box.innerHTML = '<div class="panel" style="margin-bottom:18px"><p class="tip bad">Não encontrei essa palavra, ou você está sem internet. Confira a grafia e tente de novo.</p></div>';
          return;
        }
        const e0 = entradas && entradas[0];
        const fone = e0 && (e0.phonetic || (e0.phonetics || []).map(p => p.text).find(Boolean));
        const audio = e0 && (e0.phonetics || []).map(p => p.audio).find(a => a && /^https:\/\//.test(a));
        const sentidos = entradas ? entradas.flatMap(e => e.meanings || []).slice(0, 4) : [];
        box.innerHTML = `<div class="panel online-card" style="margin-bottom:18px">
          <div class="row between"><div class="row"><b class="dw">${esc(palavra)}</b>${fone ? `<span class="mono muted">${esc(fone)}</span>` : ''}<button class="say" type="button" id="on-say" aria-label="Ouvir">🔊</button></div><span class="tag good">🌐 online</span></div>
          ${pt ? `<p class="dpt">${veioDoPt ? `Você buscou em português: <b>${esc(q)}</b>` : esc(pt)}</p>` : ''}
          ${sentidos.length ? sentidos.map(m => `<div class="meaning"><span class="tag">${CLASSES[m.partOfSpeech] || esc(m.partOfSpeech)}</span><ol>${(m.definitions || []).slice(0, 3).map(d => `<li>${esc(d.definition)}${d.example ? `<br><i class="muted">"${esc(d.example)}"</i>` : ''}</li>`).join('')}</ol></div>`).join('')
            : '<p class="muted small-text">Sem definição em inglês disponível para esse termo.</p>'}
          <p class="muted small-text">Fontes: Free Dictionary API e MyMemory.</p></div>`;
        $('#on-say', box).addEventListener('click', () => {
          if (audio) { new Audio(audio).play().catch(() => FH.say(palavra)); } else FH.say(palavra);
        });
      }
      if (param && !filtrar().length) online(param);
    }
  });

  /* ================= Expressões ================= */
  const CATS = { dia: ['💬', 'Dia a dia'], trabalho: ['💼', 'Trabalho'], viagem: ['✈️', 'Viagem'], idioms: ['🌈', 'Idioms'], phrasal: ['🧩', 'Phrasal verbs'], girias: ['😎', 'Gírias e internet'], vida: ['🎒', 'Estudos e vida'] };

  FH.route('expressoes', 'Expressões', el => {
    el.innerHTML = `
      ${FH.head('Expressões', 'Expressions', '· Expressões', 'Expressões reais do inglês com tradução, significado, onde costumam ser usadas e um exemplo. Filtre por situação, busque ou teste o que aprendeu no quiz.')}
      <div id="area">${carregando}</div>`;
    carregar('js/expressoes-dados.js').then(montar).catch(() => { $('#area', el).innerHTML = erroCarga; });

    function montar() {
      const area = $('#area', el);
      const dados = EXPRESSOES.map(([en, pt, sig, uso, ex, cat]) => ({ en, pt, sig, uso, ex, cat, k: sem(en + ' ' + pt + ' ' + sig) }));
      const conta = c => dados.filter(d => d.cat === c).length;
      let cat = 'todas', termo = '', limite = 40;
      area.innerHTML = `
        <div class="panel" style="margin-bottom:18px">
          <div class="row"><input type="search" id="busca" placeholder="Busque em inglês ou português (ex.: luck, sorte, meeting)" aria-label="Buscar expressão" style="flex:1"><button class="btn gold" type="button" id="quiz">🎯 Quiz de expressões</button><button class="btn alt" type="button" id="sorte">🎲 Aleatória</button></div>
          <div class="filters" id="cats" style="margin:14px 0 0"><button class="chip" type="button" data-tab="todas" aria-pressed="true">Todas <small>· ${dados.length}</small></button>${Object.entries(CATS).map(([k, [i, n]]) => `<button class="chip" type="button" data-tab="${k}" aria-pressed="false">${i} ${n} <small>· ${conta(k)}</small></button>`).join('')}</div>
        </div>
        <div id="topo-exp"></div>
        <span class="label" id="conta"></span>
        <div class="exp-list" id="lista"></div>
        <div class="row center" style="margin-top:18px"><button class="btn alt" type="button" id="mais" hidden>Mostrar mais</button></div>`;
      const filtrar = () => {
        const t = sem(termo.trim());
        return dados.filter(d => (cat === 'todas' || d.cat === cat) && (!t || d.k.includes(t)));
      };
      const cartao = d => `<article class="exp-card"><div class="row between"><div class="row"><b class="ew">${esc(d.en)}</b><button class="say" type="button" data-say="${esc(d.en)}" aria-label="Ouvir">🔊</button></div><span class="tag">${CATS[d.cat] ? CATS[d.cat][0] + ' ' + CATS[d.cat][1] : esc(d.cat)}</span></div>
        <p class="ept">${esc(d.pt)}</p><p class="esig">${esc(d.sig)}</p><p class="euso">📍 ${esc(d.uso)}</p>
        <p class="dex"><button class="say mini" type="button" data-say="${esc(d.ex)}" aria-label="Ouvir o exemplo">🔊</button><i>${esc(d.ex)}</i></p></article>`;
      function pintar() {
        const lista = filtrar();
        $('#conta', area).textContent = `${lista.length} expressões`;
        $('#lista', area).innerHTML = lista.length ? lista.slice(0, limite).map(cartao).join('') : '<div class="panel empty"><div class="ico">🔍</div><p>Nenhuma expressão encontrada. Tente outra palavra.</p></div>';
        $('#mais', area).hidden = lista.length <= limite;
      }
      area.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) FH.say(b.dataset.say); });
      $('#busca', area).addEventListener('input', e => { termo = e.target.value; limite = 40; pintar(); });
      FH.tabs($('#cats', area), k => { cat = k; limite = 40; $('#topo-exp', area).innerHTML = ''; pintar(); });
      $('#mais', area).addEventListener('click', () => { limite += 40; pintar(); });
      $('#sorte', area).addEventListener('click', () => {
        const d = FH.pick(filtrar().length ? filtrar() : dados);
        $('#topo-exp', area).innerHTML = `<div class="spotlight"><span class="label">🎲 Expressão sorteada</span>${cartao(d)}</div>`;
        FH.say(d.en);
      });
      $('#quiz', area).addEventListener('click', quiz);
      pintar();

      function quiz() {
        const base = cat === 'todas' ? dados : dados.filter(d => d.cat === cat);
        const fila = FH.shuffle(base).slice(0, 10);
        const topo = $('#topo-exp', area);
        let i = 0, certos = 0;
        topo.scrollIntoView({ behavior: FH.reduceMotion ? 'auto' : 'smooth', block: 'start' });
        function pergunta() {
          const d = fila[i];
          const opcoes = FH.shuffle([d, ...FH.shuffle(base.filter(x => x.pt !== d.pt)).slice(0, 3)]);
          topo.innerHTML = `<div class="panel quiz-box" style="margin-bottom:20px">
            <div class="hud"><span>Quiz ${cat === 'todas' ? '' : CATS[cat][1]} <b>${i + 1}/${fila.length}</b></span><span>Certos <b>${certos}</b></span><button class="link-btn" type="button" id="qsair">Fechar quiz</button></div>
            <div class="sky-word"><span class="en" style="font-size:clamp(22px,4vw,34px);text-align:center">${esc(d.en)}</span><button class="say" type="button" data-say="${esc(d.en)}" aria-label="Ouvir">🔊</button></div>
            <p class="muted center" style="margin-top:-10px">O que significa?</p>
            <div class="answers">${opcoes.map(o => `<button class="answer" type="button" data-pt="${esc(o.pt)}">${esc(o.pt)}</button>`).join('')}</div>
            <div id="qfb" style="margin-top:12px" aria-live="polite"></div></div>`;
          FH.say(d.en);
          $('#qsair', topo).addEventListener('click', () => { topo.innerHTML = ''; });
          $$('.answer', topo).forEach(b => b.addEventListener('click', () => {
            $$('.answer', topo).forEach(x => { x.disabled = true; if (x.dataset.pt === d.pt) x.classList.add('ok'); });
            const ok = b.dataset.pt === d.pt;
            if (ok) certos++; else { b.classList.add('no'); FH.miss({ en: d.en, pt: d.pt, e: '💬' }); }
            $('#qfb', topo).innerHTML = `<p class="tip ${ok ? 'good' : 'bad'}">${esc(d.sig)}<br><span class="muted">📍 ${esc(d.uso)} · <i>${esc(d.ex)}</i></span></p>
              <button class="btn" type="button" id="qnext" style="margin-top:10px">${i + 1 < fila.length ? 'Próxima →' : 'Ver resultado'}</button>`;
            $('#qnext', topo).addEventListener('click', () => { i++; i < fila.length ? pergunta() : fim(); });
            $('#qnext', topo).focus();
          }));
        }
        function fim() {
          topo.innerHTML = `<div class="panel result" style="margin-bottom:20px"><span class="label">Quiz de expressões</span><div class="big-result">${certos}/${fila.length}</div>
            <p class="muted">${certos >= 8 ? 'Excelente! Você fala como nativo.' : 'As que você errou foram para o Caderno.'}</p>
            <div class="row"><button class="btn" type="button" id="qde">Outro quiz</button><button class="btn alt" type="button" id="qfe">Fechar</button></div></div>`;
          $('#qde', topo).addEventListener('click', quiz);
          $('#qfe', topo).addEventListener('click', () => { topo.innerHTML = ''; });
          if (certos >= 8) FH.gain(120, 'exp-quiz:' + cat);
        }
        pergunta();
      }
    }
  });
})();
