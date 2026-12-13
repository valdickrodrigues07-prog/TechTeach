/* Teco World (mundo virtual com desafios) e Open Doors (diálogos). */
(() => {
  const { $, $$, esc } = FH;

  /* ================= Open Doors ================= */
  const porta = cor => `<svg class="door-art" viewBox="0 0 64 84" aria-hidden="true">
    <path d="M6 82V30a26 26 0 0 1 52 0v52z" fill="#160f38" stroke="${cor}" stroke-width="3"/>
    <path d="M12 80V31a20 20 0 0 1 40 0v49z" fill="url(#ceu)"/>
    <defs><linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#ff8cc6"/></linearGradient></defs>
    <g class="leaf"><path d="M12 80V31a20 20 0 0 1 40 0v49z" fill="#fff4fb" stroke="#160f38" stroke-width="2"/><circle cx="44" cy="56" r="3" fill="${cor}"/></g>
  </svg>`;

  FH.route('portas', 'Open Doors', (el, param) => {
    const cena = PORTAS.find(p => p.id === param);
    const estrelas = FH.store.get('portas:stars', {});
    if (!cena) {
      const cores = { 'a-sky': '#8fd3ff', 'a-gold': '#ffd98a', 'a-lilac': '#c4a6ff', 'a-pink': '#ff8cc6', 'a-mint': '#9ff0d0' };
      el.innerHTML = `
        ${FH.head('Conversação', 'Open', 'Doors', 'Cada porta leva a uma situação real. Leia (ou ouça) o que a pessoa diz e escolha a melhor resposta. Errar não tira você da conversa: você tenta de novo e aprende o porquê.')}
        <div class="grid">${PORTAS.map(p => `<a class="tile ${p.cor}" href="#/portas/${p.id}">${porta(cores[p.cor])}<h3>${p.ico} ${p.nome}</h3><p>Fale com: ${p.quem}</p><span class="stars-mini">${'★'.repeat(estrelas[p.id] || 0)}${'☆'.repeat(3 - (estrelas[p.id] || 0))}</span></a>`).join('')}</div>`;
      FH.tilt(el);
      return;
    }

    el.innerHTML = `
      ${FH.head(`Open Doors · ${cena.ico}`, cena.nome, '', `Você está conversando com: ${cena.quem}. Escolha a melhor resposta em inglês.`)}
      <div class="panel quiz-box">
        <div class="hud"><span>Fala <b id="pf">1/${cena.falas.length}</b></span><span>Tentativas erradas <b id="pe">0</b></span><a class="link-btn" href="#/portas">← Outras portas</a></div>
        <div class="chat" id="chat"></div>
        <div id="opts"></div>
        <div id="fb" aria-live="polite" style="margin-top:12px"></div>
      </div>`;
    const chat = $('#chat', el), opts = $('#opts', el), fb = $('#fb', el);
    let k = 0, erros = 0;

    function fala() {
      const f = cena.falas[k];
      $('#pf', el).textContent = `${k + 1}/${cena.falas.length}`;
      const b = document.createElement('div');
      b.className = 'bubble npc';
      b.innerHTML = `<span class="who">${esc(cena.quem)}</span>${esc(f.npc)}<div class="row"><button class="say" type="button" aria-label="Ouvir">🔊</button><button class="link-btn small-text" type="button">ver tradução</button></div><span class="pt" hidden>${esc(f.pt)}</span>`;
      b.querySelector('.say').addEventListener('click', () => FH.say(f.npc));
      b.querySelector('.link-btn').addEventListener('click', e => { b.querySelector('.pt').hidden = false; e.target.remove(); });
      chat.append(b);
      chat.scrollTop = chat.scrollHeight;
      FH.say(f.npc);
      fb.innerHTML = '';
      opts.innerHTML = `<div class="answers">${FH.shuffle(f.r.map((r, i) => ({ r, i }))).map(({ r, i }) => `<button class="answer" type="button" data-i="${i}">${esc(r[0])}</button>`).join('')}</div>`;
      $$('.answer', opts).forEach(btn => btn.addEventListener('click', () => {
        const i = Number(btn.dataset.i);
        if (i === 0) {
          $$('.answer', opts).forEach(x => { x.disabled = true; });
          btn.classList.add('ok');
          fb.innerHTML = `<p class="tip good">${esc(f.r[0][1])}</p>`;
          const eu = document.createElement('div');
          eu.className = 'bubble me';
          eu.innerHTML = `<span class="who">Você</span>${esc(f.r[0][0])}`;
          FH.after(500, () => { chat.append(eu); chat.scrollTop = chat.scrollHeight; FH.say(f.r[0][0]); });
          FH.after(1900, () => { k++; k < cena.falas.length ? fala() : fim(); });
        } else {
          btn.classList.add('no'); btn.disabled = true;
          erros++;
          $('#pe', el).textContent = erros;
          fb.innerHTML = `<p class="tip bad"><b>Hmm...</b> ${esc(f.r[i][1])}</p>`;
        }
      }));
    }

    function fim() {
      const n = erros === 0 ? 3 : erros <= 2 ? 2 : 1;
      if (n > (estrelas[cena.id] || 0)) { estrelas[cena.id] = n; FH.store.set('portas:stars', estrelas); }
      opts.innerHTML = '';
      fb.innerHTML = `<div class="result"><span class="label">Porta aberta!</span><div class="stars-earned">${'★'.repeat(n)}${'☆'.repeat(3 - n)}</div>
        <p class="muted">${erros === 0 ? 'Conversa perfeita!' : `${erros} tentativa(s) errada(s).`}</p>
        <div class="row"><button class="btn" type="button" id="again">Conversar de novo</button><a class="btn alt" href="#/portas">Outra porta</a></div></div>`;
      $('#again', el).addEventListener('click', () => { chat.innerHTML = ''; k = 0; erros = 0; $('#pe', el).textContent = 0; fala(); });
      FH.gain(150, 'porta:' + cena.id);
      if (n === 3) FH.confetti(50);
    }
    fala();
  });
})();
