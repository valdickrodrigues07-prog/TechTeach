/* Caso Nº 001 — "A Última Nota". Só dados: o motor (../js/motor.js) lê este objeto.
   Solução (não conte aos alunos!): Caio Moreira matou Otávio às 22h50 com a estatueta,
   baixou a chave geral às 23h e acertou o relógio em 23h10 para criar uma hora falsa.
   Prova decisiva: o ticket do estacionamento (entrada 22h41).

   Formato:
   - cenas[].hotspots: x, y, w, h nas unidades do desenho (viewBox 160 x 90). oculto: só aparece depois de um efeito.
   - suspeitos[].falas: insistir (pergunta mais) e contra (pistas ou deduções que desmentem a fala).
   - efeito: { pista: 'id' } dá uma pista; { hotspot: 'id' } revela um ponto numa cena.
   - deducoes: ligar a + b no mural gera a dedução (a e b podem ser pistas ou deduções).
   - linha: eventos na ordem certa; o motor embaralha.
   - dicas: na ordem do caso; a primeira ainda não feita é a que o parceiro dá. */
window.CASO = {
  id: '001',
  titulo: 'A Última Nota',
  vitima: 'Otávio Lemos',
  cidade: 'Porto Cinza',
  dificuldade: 'Médio',

  introducao: {
    titulo: 'Clube Lua Azul, 23h52',
    paragrafos: [
      'Chove sobre Porto Cinza desde as oito da noite, sem trégua.',
      'Otávio Lemos, dono do clube de jazz Lua Azul, foi encontrado morto no escritório às 23h40, pelo barman. Pouco antes, a luz do clube tinha caído por quinze minutos.',
      'O relógio da parede está quebrado, parado em 23h10. Todo mundo já decidiu que essa é a hora do crime. Você ainda não.',
      'Quatro pessoas estavam no clube. Ninguém vai embora até você descobrir quem está mentindo.'
    ]
  },

  parceiro: {
    nome: 'Sargento Nogueira',
    retrato: { tipo: 'sargento', cor: '#5a6b85' },
    boasVindas: 'A cena é sua, detetive. Examine tudo, aperte quem precisar e me chame se travar. Eu cuido do café.'
  },

  /* ---------------- PISTAS ---------------- */
  pistas: {
    p_comanda: { nome: 'Comandas do bar', tipo: 'documento', texto: 'Severino registrou pedidos no balcão às 22h48 e às 22h52. A primeira comanda de Rafael na noite é das 23h05.' },
    p_setlist: { nome: 'Repertório da Marina', tipo: 'documento', texto: 'Show das 22h30 às 23h, sem intervalo. Durante todo esse tempo Marina ficou no palco, à vista do salão inteiro.' },
    p_guarda: { nome: 'Guarda-chuva do Caio', tipo: 'objeto', texto: 'Guarda-chuva preto com as iniciais C.M., no porta-guarda-chuvas da entrada. Está completamente seco.' },
    p_chuva: { nome: 'Boletim do rádio', tipo: 'documento', texto: '“Temporal sem trégua sobre Porto Cinza desde as 20h. Chuva forte até a madrugada.”' },
    p_ticket: { nome: 'Ticket do estacionamento', tipo: 'documento', texto: 'No bolso do sobretudo de Caio: ticket do Estacionamento Central, do outro lado do beco. Entrada: 22h41. Saída: em aberto.' },
    p_relogio: { nome: 'Relógio parado', tipo: 'objeto', texto: 'Relógio de parede com o vidro quebrado. Os ponteiros pararam em 23h10. Parece marcar a hora do crime.' },
    p_legista: { nome: 'Anotação da perícia', tipo: 'documento', texto: '“Pela temperatura do corpo: morte entre 22h30 e 23h00. Golpe com objeto pesado. Nenhum sinal de veneno.”' },
    p_estante: { nome: 'Marca na estante', tipo: 'objeto', texto: 'Uma marca limpa na poeira da prateleira. Ali ficava a estatueta de bronze de um saxofone, prêmio do clube. Ela sumiu.' },
    p_carta: { nome: 'Rascunho de carta', tipo: 'documento', texto: 'Letra de Otávio, endereçada ao advogado: “Amanhã entrego as provas do desfalque. Não posso mais proteger o C.”' },
    p_livro: { nome: 'Livro-caixa', tipo: 'documento', texto: 'O livro-caixa do clube está com três páginas arrancadas, justamente as dos saques dos últimos meses.' },
    p_contrato: { nome: 'Contrato rasgado', tipo: 'documento', texto: 'Na lixeira do escritório, o contrato de Marina rasgado em quatro pedaços.' },
    p_estatueta: { nome: 'Estatueta no beco', tipo: 'objeto', texto: 'Na lixeira do beco, embrulhada num pano do bar: a estatueta de saxofone. Limpa demais, como se tivesse sido lavada na chuva.' },
    p_bituca: { nome: 'Bitucas sob o toldo', tipo: 'objeto', texto: 'Debaixo do toldo da porta dos fundos, três bitucas de cigarrilha com cheiro de cereja, secas. Alguém esperou aqui um bom tempo.' },
    p_quadro: { nome: 'Quadro de força', tipo: 'objeto', texto: 'A alavanca da chave geral foi baixada à mão. Nenhuma marca de raio ou curto-circuito: o apagão foi provocado.' },
    p_baque: { nome: 'Depoimento: o baque', tipo: 'depoimento', texto: 'Marina: “Entre a segunda e a terceira música, lá pelas 22h50, ouvi um baque forte vindo do escritório.”' },
    p_venda: { nome: 'Depoimento: a venda', tipo: 'depoimento', texto: 'Severino: Otávio ia vender o clube. Depois de 20 anos atrás daquele balcão, Severino ficaria sem emprego.' },
    p_divida: { nome: 'Depoimento: a dívida', tipo: 'depoimento', texto: 'Rafael deve dinheiro a um agiota, e o tio negou ajuda na semana passada. Ele é o único herdeiro.' }
  },

  /* ---------------- CENAS ---------------- */
  cenas: [
    {
      id: 'salao',
      nome: 'Salão do clube',
      texto: 'Mesas vazias, copos pela metade e o palco ainda iluminado. O cheiro de fumaça e chuva entra pela porta da frente.',
      hotspots: [
        { id: 'h_setlist', x: 31, y: 41, w: 11, h: 15, rotulo: 'Estante de partitura', pista: 'p_setlist' },
        { id: 'h_comanda', x: 107, y: 43, w: 12, h: 11, rotulo: 'Comandas no balcão', pista: 'p_comanda' },
        { id: 'h_radio', x: 137, y: 40, w: 15, h: 13, rotulo: 'Rádio do bar', pista: 'p_chuva' },
        { id: 'h_guarda', x: 71, y: 51, w: 11, h: 21, rotulo: 'Porta-guarda-chuvas', pista: 'p_guarda' },
        { id: 'h_sobretudo', x: 83, y: 29, w: 13, h: 29, rotulo: 'Sobretudo do Caio', pista: 'p_ticket', oculto: true }
      ],
      arte: `
<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Salão do clube de jazz: palco à esquerda, porta do escritório, cabideiro e bar à direita">
  <defs>
    <linearGradient id="s-parede" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1220"/><stop offset="1" stop-color="#1a2233"/></linearGradient>
    <linearGradient id="s-piso" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a130d"/><stop offset="1" stop-color="#070605"/></linearGradient>
    <radialGradient id="s-spot" cx=".5" cy="1" r=".7"><stop offset="0" stop-color="#f2c46b" stop-opacity=".5"/><stop offset="1" stop-color="#f2c46b" stop-opacity="0"/></radialGradient>
    <filter id="s-glow"><feGaussianBlur stdDeviation=".8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <rect width="160" height="62" fill="url(#s-parede)"/>
  <path d="M0 48 H160" stroke="#2a3548" stroke-width=".6"/>
  <g stroke="#1f2a3c" stroke-width=".4">${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 10 + 5} 48 V62"/>`).join('')}</g>
  <rect y="62" width="160" height="28" fill="url(#s-piso)"/>
  <g stroke="#2a1d13" stroke-width=".4">${[66, 71, 77, 84].map(y => `<path d="M0 ${y} H160"/>`).join('')}</g>
  <!-- letreiro neon -->
  <g filter="url(#s-glow)">
    <path d="M66 5 a6 6 0 1 0 6 9 a4.5 4.5 0 1 1 -6 -9z" fill="none" stroke="#9fc0e8" stroke-width=".9"/>
    <text x="76" y="13" font-family="Georgia, serif" font-style="italic" font-size="7.5" fill="#9fc0e8">Lua Azul</text>
  </g>
  <!-- palco -->
  <polygon points="28,0 6,57 50,57" fill="url(#s-spot)"/>
  <rect x="0" y="56" width="57" height="7" fill="#3a2516"/><rect x="0" y="56" width="57" height="1.4" fill="#5a3a22"/>
  <path d="M0 0 H9 Q7 30 10 56 H0Z" fill="#4a1316"/><path d="M57 0 H47 Q50 30 46 56 H57Z" fill="#4a1316"/>
  <path d="M3 0 Q2 28 4 56 M52 0 Q54 28 51 56" stroke="#2e0a0c" stroke-width=".8" fill="none"/>
  <!-- piano -->
  <path d="M11 44 H25 Q27 44 27 47 V52 H11Z" fill="#06080c" stroke="#2a3548" stroke-width=".4"/>
  <rect x="12" y="49" width="13" height="1.6" fill="#d9d2c0"/><path d="M13 52 V56 M25 52 V56" stroke="#06080c" stroke-width="1"/>
  <!-- microfone -->
  <path d="M27 40 V56 M24 56 H30" stroke="#8a8f99" stroke-width=".8"/><circle cx="27" cy="39" r="1.4" fill="#b9bec8"/>
  <!-- estante de partitura com o repertório -->
  <path d="M37 47 V56 M34 56 H40" stroke="#7a7f88" stroke-width=".7"/>
  <rect x="33" y="42" width="8" height="5.5" fill="#efe7d3" transform="rotate(-6 37 45)"/>
  <path d="M34.5 43.5 h5 M34.5 45 h4 M34.5 46.4 h3" stroke="#6b5a3a" stroke-width=".35" transform="rotate(-6 37 45)"/>
  <!-- porta do escritório com fita policial -->
  <rect x="59" y="25" width="14" height="37" fill="#24170e" stroke="#3a2a1a" stroke-width=".8"/>
  <rect x="61" y="28" width="10" height="7" fill="#f2c46b" opacity=".18"/>
  <circle cx="71" cy="45" r=".8" fill="#c9a85a"/>
  <path d="M57 36 L75 46 M57 46 L75 36" stroke="#f2c46b" stroke-width="1.6"/>
  <text x="66" y="23" font-size="2.6" font-family="monospace" text-anchor="middle" fill="#8d9bb0">ESCRITÓRIO</text>
  <!-- porta-guarda-chuvas -->
  <rect x="73" y="60" width="8" height="11" rx="1" fill="#2a2f39" stroke="#454c59" stroke-width=".5"/>
  <path d="M76 60 V52 q0 -2 2 -2" stroke="#0b0d11" stroke-width="1.3" fill="none"/>
  <path d="M74 60 l2 -7 l2 7" fill="#0f1218"/>
  <!-- cabideiro com o sobretudo -->
  <path d="M89 28 V71 M84 71 H94" stroke="#3a2a1a" stroke-width="1.1"/>
  <path d="M86 30 L92 30" stroke="#3a2a1a" stroke-width="1"/>
  <path d="M85.5 31 Q89 29 92.5 31 L95 54 Q89 56 83 54Z" fill="#2c303a" stroke="#41475a" stroke-width=".5"/>
  <path d="M89 31 V54 M86 40 h2" stroke="#1d2028" stroke-width=".5"/>
  <!-- mesas -->
  <ellipse cx="100" cy="73" rx="9" ry="2.4" fill="#2b1c12"/><path d="M100 75 V84" stroke="#2b1c12" stroke-width="1.2"/>
  <circle cx="100" cy="70" r="1.8" fill="#f2c46b" opacity=".7"/>
  <ellipse cx="38" cy="80" rx="10" ry="2.6" fill="#2b1c12"/><path d="M38 82 V89" stroke="#2b1c12" stroke-width="1.2"/>
  <path d="M35 77 h2.5 v2.5 h-2.5z" fill="#9fc0e8" opacity=".35"/>
  <!-- bar -->
  <rect x="104" y="20" width="56" height="27" fill="#140e0a"/>
  <g>${[24, 33, 42].map(y => `<rect x="105" y="${y + 3}" width="55" height=".8" fill="#3a2a1a"/>`).join('')}</g>
  <g>${Array.from({ length: 22 }, (_, i) => { const x = 107 + i * 2.4, y = [24, 33, 42][i % 3], h = 3 + (i * 7 % 3); const c = ['#6b2f2a', '#2f5a3a', '#8a6a2c', '#3a4a6b'][i % 4]; return `<rect x="${x}" y="${y + 3 - h}" width="1.6" height="${h}" fill="${c}" opacity=".85"/>`; }).join('')}</g>
  <rect x="104" y="52" width="56" height="12" fill="#2b1c12"/><rect x="102" y="50" width="58" height="2.5" fill="#4a3220"/>
  <!-- comandas espetadas -->
  <path d="M112 50 V45" stroke="#9a9a9a" stroke-width=".4"/>
  <rect x="109.5" y="45.5" width="5" height="3.5" fill="#efe7d3" transform="rotate(8 112 47)"/>
  <rect x="110" y="46.6" width="5" height="3.5" fill="#e2d4b0" transform="rotate(-6 112 48)"/>
  <!-- copos e rádio -->
  <path d="M122 47 h2 l-.3 3 h-1.4z M127 47.5 h2 l-.3 2.5 h-1.4z" fill="#9fc0e8" opacity=".5"/>
  <rect x="139" y="43" width="11" height="7" rx="1.5" fill="#5a3a22" stroke="#2a1a10" stroke-width=".5"/>
  <circle cx="142.5" cy="46.5" r="2" fill="#2a1a10"/><rect x="145.5" y="44.8" width="3.3" height="1.4" fill="#f2c46b" opacity=".8"/>
  <path d="M141 43 L139 39" stroke="#8a8f99" stroke-width=".4"/>
  <!-- banquetas -->
  <g fill="#3a2a1a">${[110, 122, 134, 146].map(x => `<rect x="${x}" y="65" width="5" height="1.4"/><rect x="${x + 2}" y="66" width="1" height="9"/>`).join('')}</g>
</svg>`
    },
    {
      id: 'escritorio',
      nome: 'Escritório do Otávio',
      texto: 'A luz da rua entra pelas persianas em faixas. A perícia já levou o corpo, mas deixou o contorno de giz e muitas perguntas.',
      hotspots: [
        { id: 'h_relogio', x: 19, y: 9, w: 17, h: 32, rotulo: 'Relógio de parede', pista: 'p_relogio' },
        { id: 'h_pericia', x: 12, y: 51, w: 16, h: 16, rotulo: 'Prancheta da perícia', pista: 'p_legista' },
        { id: 'h_carta', x: 67, y: 43, w: 15, h: 9, rotulo: 'Papéis na mesa', pista: 'p_carta' },
        { id: 'h_livro', x: 87, y: 43, w: 15, h: 9, rotulo: 'Livro-caixa', pista: 'p_livro' },
        { id: 'h_contrato', x: 43, y: 59, w: 13, h: 16, rotulo: 'Lixeira', pista: 'p_contrato' },
        { id: 'h_estante', x: 124, y: 26, w: 23, h: 14, rotulo: 'Estante de prêmios', pista: 'p_estante' }
      ],
      arte: `
<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Escritório: relógio quebrado na parede, mesa com papéis, janela com persianas e estante">
  <defs>
    <linearGradient id="e-parede" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b140f"/><stop offset="1" stop-color="#2a1f17"/></linearGradient>
    <radialGradient id="e-abajur" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#f2c46b" stop-opacity=".45"/><stop offset="1" stop-color="#f2c46b" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="160" height="64" fill="url(#e-parede)"/>
  <g stroke="#241a13" stroke-width="1.2">${Array.from({ length: 20 }, (_, i) => `<path d="M${i * 8 + 4} 0 V64"/>`).join('')}</g>
  <rect y="64" width="160" height="26" fill="#120d0a"/>
  <ellipse cx="78" cy="78" rx="46" ry="9" fill="#3a1618" opacity=".7"/>
  <ellipse cx="78" cy="78" rx="40" ry="7" fill="none" stroke="#5a2a20" stroke-width=".6"/>
  <!-- janela com persiana e chuva -->
  <rect x="86" y="8" width="28" height="30" fill="#0d1a2c" stroke="#3a2a1a" stroke-width="1.4"/>
  <g stroke="#9fc0e8" stroke-width=".3" opacity=".6">${Array.from({ length: 12 }, (_, i) => `<path d="M${88 + i * 2.2} ${10 + (i * 5) % 20} l-.6 3"/>`).join('')}</g>
  <g fill="#3a2e22">${Array.from({ length: 9 }, (_, i) => `<rect x="86" y="${9 + i * 3.3}" width="28" height="1.3"/>`).join('')}</g>
  <!-- faixas de luz da persiana no chão -->
  <g fill="#9fc0e8" opacity=".06">${Array.from({ length: 5 }, (_, i) => `<polygon points="${70 + i * 9},64 ${76 + i * 9},64 ${64 + i * 12},90 ${56 + i * 12},90"/>`).join('')}</g>
  <!-- relógio quebrado: 23h10 -->
  <rect x="23" y="27" width="9" height="13" fill="#3a2516" stroke="#1a100a" stroke-width=".6"/>
  <path d="M27.5 28 V37" stroke="#c9a85a" stroke-width=".5"/><circle cx="27.5" cy="37.5" r="1.4" fill="#c9a85a"/>
  <circle cx="27.5" cy="19" r="8.5" fill="#3a2516" stroke="#1a100a" stroke-width=".8"/>
  <circle cx="27.5" cy="19" r="7" fill="#e9dcbc"/>
  <g stroke="#1b1712" stroke-width=".35">${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${(27.5 + Math.sin(a) * 6).toFixed(2)} ${(19 - Math.cos(a) * 6).toFixed(2)} L${(27.5 + Math.sin(a) * 6.8).toFixed(2)} ${(19 - Math.cos(a) * 6.8).toFixed(2)}"/>`; }).join('')}</g>
  <path d="M27.5 19 L26.1 15.5" stroke="#1b1712" stroke-width=".9" stroke-linecap="round"/>
  <path d="M27.5 19 L32.4 16.2" stroke="#1b1712" stroke-width=".6" stroke-linecap="round"/>
  <path d="M22 14 L26 18 L24 22 M29 13 L28 18 L33 21 M26 18 L31 24" stroke="#fff" stroke-width=".3" fill="none" opacity=".8"/>
  <!-- cadeira com a prancheta da perícia -->
  <rect x="13" y="58" width="14" height="3" fill="#2a1d14"/><path d="M14 61 V72 M26 61 V72" stroke="#2a1d14" stroke-width="1.2"/>
  <rect x="14.5" y="53" width="8" height="10" fill="#c9a85a" transform="rotate(-12 18 58)"/>
  <rect x="15.5" y="54.5" width="6" height="7" fill="#efe7d3" transform="rotate(-12 18 58)"/>
  <path d="M16 56 h4 M16 57.6 h4 M16 59.2 h3" stroke="#6b5a3a" stroke-width=".3" transform="rotate(-12 18 58)"/>
  <!-- mesa -->
  <rect x="48" y="50" width="64" height="4" fill="#4a3220"/><rect x="50" y="54" width="60" height="10" fill="#2b1c12"/>
  <path d="M52 64 V72 M108 64 V72" stroke="#2b1c12" stroke-width="2"/>
  <!-- abajur -->
  <path d="M107 50 V42" stroke="#8a6a2c" stroke-width=".8"/><path d="M103 42 h8 l-2 -5 h-4z" fill="#2f5a3a"/>
  <ellipse cx="107" cy="50" rx="18" ry="6" fill="url(#e-abajur)"/>
  <!-- papéis (carta) e livro-caixa -->
  <rect x="69" y="45.5" width="10" height="5" fill="#efe7d3" transform="rotate(-8 74 48)"/>
  <rect x="71" y="46" width="10" height="5" fill="#e6dcc2" transform="rotate(5 76 48)"/>
  <path d="M72.5 47 h6 M72.5 48.3 h5" stroke="#3a3a6b" stroke-width=".3" transform="rotate(5 76 48)"/>
  <path d="M89 46 h11 v4.5 h-11z" fill="#23432f"/><path d="M94.5 46 v4.5" stroke="#efe7d3" stroke-width=".5"/>
  <path d="M95 46.6 h4 M95 47.8 h4" stroke="#efe7d3" stroke-width=".3"/>
  <path d="M100 46.4 l1.5 -1.2 M100 48 l1.8 -.6" stroke="#efe7d3" stroke-width=".4"/>
  <!-- copo de uísque -->
  <path d="M60 47 h3 l-.4 3 h-2.2z" fill="#c9852a" opacity=".7"/>
  <!-- contorno de giz -->
  <path d="M64 76 q4 -3 9 -2 l6 -2 q3 0 2 2 l-5 2 l9 1 q3 1 0 2 l-10 0 l-4 3 q-2 1 -2 -1 l2 -2 q-6 0 -7 -3z" fill="none" stroke="#e8e8e8" stroke-width=".55" stroke-dasharray="1.2 .7" opacity=".75"/>
  <path d="M84 72 l2 -2 l1 1 l-1 2z" fill="#f2c46b"/><text x="85.3" y="72.2" font-size="1.8" font-family="monospace" fill="#1b1712">1</text>
  <!-- lixeira com papel rasgado -->
  <path d="M45 63 h9 l-1 11 h-7z" fill="#3a3f48" stroke="#22262d" stroke-width=".5"/>
  <path d="M46 63 l2 -3 l2 2 l2 -3 l1.5 4" fill="#efe7d3" stroke="#9d9380" stroke-width=".3"/>
  <!-- estante -->
  <rect x="122" y="10" width="30" height="54" fill="#24170e" stroke="#3a2a1a" stroke-width=".8"/>
  <g fill="#4a3220">${[22, 36, 50].map(y => `<rect x="122" y="${y}" width="30" height="1.6"/>`).join('')}</g>
  <g>${Array.from({ length: 10 }, (_, i) => `<rect x="${124 + i * 2.6}" y="${14 + (i % 3)}" width="2" height="${8 - (i % 3)}" fill="${['#6b2f2a', '#2f5a3a', '#3a4a6b', '#8a6a2c'][i % 4]}"/>`).join('')}</g>
  <!-- prateleira dos prêmios: um troféu, a marca limpa e um disco -->
  <path d="M125 36 h4 v-2 h-1 v-4 q2 -1 2 -4 h-6 q0 3 2 4 v4 h-1z" fill="#c9a85a"/>
  <rect x="133" y="29" width="6" height="7" fill="none" stroke="#e9dcbc" stroke-width=".4" stroke-dasharray=".8 .5" opacity=".7"/>
  <rect x="133" y="35.4" width="6" height=".6" fill="#5a4630"/>
  <circle cx="146" cy="31" r="4" fill="#0b0b0b" stroke="#2a2a2a" stroke-width=".4"/><circle cx="146" cy="31" r="1" fill="#b8332c"/>
  <g>${Array.from({ length: 8 }, (_, i) => `<rect x="${124 + i * 3.4}" y="${41 + (i % 2)}" width="2.6" height="${9 - (i % 2)}" fill="${['#3a4a6b', '#6b2f2a', '#8a6a2c', '#2f5a3a'][i % 4]}"/>`).join('')}</g>
</svg>`
    },
    {
      id: 'beco',
      nome: 'Beco dos fundos',
      texto: 'A porta dos fundos dá para um beco estreito que termina na rua do Estacionamento Central. A água escorre pelos tijolos.',
      hotspots: [
        { id: 'h_quadro', x: 11, y: 33, w: 15, h: 17, rotulo: 'Quadro de força', pista: 'p_quadro', oculto: true },
        { id: 'h_bituca', x: 37, y: 65, w: 13, h: 10, rotulo: 'Chão sob o toldo', pista: 'p_bituca' },
        { id: 'h_lixeira', x: 109, y: 47, w: 30, h: 28, rotulo: 'Lixeira do beco', pista: 'p_estatueta' }
      ],
      arte: `
<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Beco escuro e molhado: porta dos fundos com toldo, quadro de força na parede e uma lixeira grande">
  <defs>
    <pattern id="b-tijolo" width="8" height="4" patternUnits="userSpaceOnUse">
      <rect width="8" height="4" fill="#2a1a16"/><path d="M0 0 H8 M0 2 H8 M4 0 V2 M0 2 V4 M8 2 V4" stroke="#170e0c" stroke-width=".4"/>
    </pattern>
    <radialGradient id="b-luz" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#f2c46b" stop-opacity=".45"/><stop offset="1" stop-color="#f2c46b" stop-opacity="0"/></radialGradient>
    <linearGradient id="b-chao" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#10151e"/><stop offset="1" stop-color="#05070b"/></linearGradient>
    <filter id="b-glow"><feGaussianBlur stdDeviation=".7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <rect width="160" height="90" fill="#070b12"/>
  <!-- fundo do beco: rua com o estacionamento -->
  <rect x="62" y="20" width="36" height="44" fill="#0f1726"/>
  <rect x="66" y="40" width="28" height="24" fill="#141d2c"/>
  <g filter="url(#b-glow)"><rect x="67" y="31" width="26" height="6" rx="1" fill="none" stroke="#e05a4f" stroke-width=".6"/>
  <text x="80" y="35.4" font-size="2.6" font-family="monospace" text-anchor="middle" fill="#ff8a80">ESTACIONAMENTO</text></g>
  <circle cx="88" cy="44" r="5" fill="#f2c46b" opacity=".08"/>
  <!-- paredes em perspectiva -->
  <polygon points="0,0 62,14 62,66 0,90" fill="url(#b-tijolo)"/>
  <polygon points="160,0 98,14 98,66 160,90" fill="url(#b-tijolo)"/>
  <polygon points="0,0 62,14 62,66 0,90" fill="#000" opacity=".35"/>
  <polygon points="160,0 98,14 98,66 160,90" fill="#000" opacity=".5"/>
  <!-- chão molhado -->
  <polygon points="0,90 62,66 98,66 160,90" fill="url(#b-chao)"/>
  <ellipse cx="44" cy="80" rx="14" ry="2.6" fill="#f2c46b" opacity=".12"/>
  <ellipse cx="82" cy="72" rx="9" ry="1.5" fill="#9fc0e8" opacity=".12"/>
  <ellipse cx="120" cy="84" rx="16" ry="2.4" fill="#9fc0e8" opacity=".08"/>
  <!-- porta dos fundos, toldo e luminária -->
  <polygon points="30,32 45,35 45,66 30,70" fill="#2a3038" stroke="#454c59" stroke-width=".5"/>
  <circle cx="42.5" cy="51" r=".8" fill="#9a9a9a"/>
  <polygon points="25,29 50,34 52,38 24,33" fill="#4a1316"/>
  <circle cx="37" cy="27" r="1.4" fill="#f2c46b"/>
  <polygon points="37,28 22,74 56,72" fill="url(#b-luz)"/>
  <!-- bitucas sob o toldo -->
  <g stroke-linecap="round"><path d="M40 70.5 l2.4 -.6" stroke="#e9dcbc" stroke-width=".8"/><path d="M42.4 69.9 l.6 -.15" stroke="#8a3a2a" stroke-width=".8"/>
  <path d="M44 71.6 l2 .4" stroke="#e9dcbc" stroke-width=".8"/><path d="M45.5 69.2 l1.8 -.9" stroke="#e9dcbc" stroke-width=".8"/></g>
  <!-- quadro de força -->
  <polygon points="13,36 23,38 23,49 13,48" fill="#5b616b" stroke="#2a2f36" stroke-width=".6"/>
  <path d="M18.5 39.5 l-2 4 h2 l-1.5 3.5 l3 -4.5 h-2 l1.5 -3z" fill="#f2c46b"/>
  <path d="M23 42 q6 2 7 -8" stroke="#1d2027" stroke-width=".8" fill="none"/>
  <!-- lixeira grande -->
  <polygon points="111,52 137,50 138,74 112,75" fill="#1e3a2c" stroke="#0d1d15" stroke-width=".7"/>
  <polygon points="110,52 138,50 136,46 112,48" fill="#2a4d3a" stroke="#0d1d15" stroke-width=".6"/>
  <path d="M116 54 V72 M124 53 V72 M132 52 V72" stroke="#16301f" stroke-width=".6"/>
  <path d="M118 48 q4 -4 9 -2 l3 2" fill="#c9c1ad" stroke="#7a7262" stroke-width=".4"/>
  <path d="M121 46.5 q1 -2.5 3 -1.5" stroke="#c9a85a" stroke-width="1" fill="none"/>
  <!-- caixas e canos -->
  <rect x="140" y="64" width="10" height="9" fill="#3a2a1a" transform="rotate(-4 145 68)"/>
  <path d="M104 0 V60" stroke="#1d2027" stroke-width="1.6"/><path d="M56 0 V58" stroke="#1d2027" stroke-width="1.2"/>
  <!-- escada de incêndio -->
  <g stroke="#1b2029" stroke-width=".7" fill="none"><path d="M140 8 L152 6 M140 8 V20 M152 6 V18 M140 20 L152 18 M142 10 L150 8.6 M142 14 L150 12.6"/></g>
  <!-- gotas na luz -->
  <g stroke="#cfe0f5" stroke-width=".35" opacity=".55">${Array.from({ length: 14 }, (_, i) => `<path d="M${28 + (i * 37) % 26} ${36 + (i * 13) % 34} l-.6 2.4"/>`).join('')}</g>
</svg>`
    }
  ],

  /* ---------------- SUSPEITOS ---------------- */
  suspeitos: [
    {
      id: 'marina',
      nome: 'Marina Duarte',
      papel: 'Cantora do Lua Azul',
      bio: 'A voz mais famosa de Porto Cinza. O contrato dela com o clube acabava este mês, e Otávio não queria renovar.',
      retrato: { tipo: 'cabelo', cor: '#7a3b5e' },
      desvios: [
        'Se você veio me acusar, detetive, traga algo melhor do que isso.',
        'Isso não prova nada. Eu cantei a noite inteira.',
        'Pergunte a qualquer um no salão. Eu não saí daquele palco.'
      ],
      falas: [
        {
          id: 'm1',
          texto: 'Cantei sem parar das 22h30 às 23h.',
          insistir: {
            texto: 'Sem parar… bom, entre a segunda e a terceira música, lá pelas 22h50, ouvi um baque forte vindo do escritório. Achei que fosse o Otávio derrubando alguma coisa.',
            efeito: { pista: 'p_baque' }
          }
        },
        {
          id: 'm2',
          texto: 'Quando a luz caiu, eu estava sozinha no camarim.',
          insistir: { texto: 'Sozinha, sim. Ninguém pode confirmar. Eu sei muito bem como isso soa, detetive.' }
        },
        {
          id: 'm3',
          texto: 'Eu nem sabia que o Otávio ia me dispensar.',
          insistir: { texto: 'Por que eu saberia? Ele era sempre gentil comigo… na frente dos outros.' },
          contra: {
            pistas: ['p_contrato'],
            resposta: 'Está bem, eu sabia. Ele rasgou o contrato na minha cara às 22h. Saí chorando do escritório e subi no palco meia hora depois. Mas eu não o matei.'
          }
        }
      ]
    },
    {
      id: 'caio',
      nome: 'Caio Moreira',
      papel: 'Sócio do clube',
      bio: 'Sócio de Otávio há dez anos. Terno caro, dívidas mais caras ainda. Está sempre com uma cigarrilha de cereja entre os dedos.',
      retrato: { tipo: 'chapeu', cor: '#3a4a6b' },
      desvios: [
        'Você está perdendo tempo comigo, detetive. Vá atrás da cantora.',
        'Interessante. E daí?',
        'Meu advogado vai adorar ouvir isso.'
      ],
      falas: [
        {
          id: 'c1',
          texto: 'Cheguei às 23h25, vindo direto da rua. Que chuva dos diabos!',
          insistir: { texto: 'Estacionei longe e vim a pé. Encharcado, como pode ver… bem, quase.' },
          contra: {
            pistas: ['p_guarda', 'd_seco'],
            resposta: 'Hum… Está bem. Cheguei um pouco antes e fiquei debaixo do toldo dos fundos, fumando, esperando a chuva diminuir. Isso é crime agora? Meu sobretudo está ali no cabideiro, se quiser revirar.',
            efeito: { hotspot: 'h_sobretudo' }
          }
        },
        {
          id: 'c2',
          texto: 'Às 23h10 eu ainda estava no carro, preso no trânsito.',
          insistir: { texto: 'Trânsito de dia de chuva. Você sabe como é Porto Cinza.' },
          contra: {
            pistas: ['p_ticket'],
            resposta: '…Um ticket não prova nada. Eu precisava pensar antes de entrar, só isso. Precisava pensar.'
          }
        },
        {
          id: 'c3',
          texto: 'Otávio era como um irmão para mim. Nunca brigamos.',
          insistir: { texto: 'Dez anos de sociedade. Brigas? Coisa pequena, de negócio.' },
          contra: {
            pistas: ['p_carta', 'd_motivo'],
            resposta: 'Ele exagerava! Era um empréstimo, eu ia devolver cada centavo. Ele não precisava envolver advogado…'
          }
        }
      ]
    },
    {
      id: 'severino',
      nome: 'Severino Alves',
      papel: 'Barman há 20 anos',
      bio: 'Conhece cada garrafa e cada segredo do Lua Azul. Foi quem encontrou o corpo, às 23h40.',
      retrato: { tipo: 'bigode', cor: '#5a3a22' },
      desvios: [
        'Com todo o respeito, detetive, isso não tem nada a ver comigo.',
        'Eu só sirvo bebidas. Não sei o que dizer.',
        'Pergunte às comandas. Elas não mentem.'
      ],
      falas: [
        {
          id: 's1',
          texto: 'Fiquei atrás do balcão a noite toda.',
          insistir: {
            texto: 'Só saí quando a luz caiu. Fui ao quadro de força, lá nos fundos, e religuei às 23h15. Uma coisa me encucou: a chave geral estava baixada, como se alguém tivesse puxado a alavanca. Tempestade não faz isso.',
            efeito: { hotspot: 'h_quadro' }
          }
        },
        {
          id: 's2',
          texto: 'Encontrei o patrão às 23h40, quando fui levar o uísque dele.',
          insistir: { texto: 'Ele pedia sempre às 23h30. Com o apagão, atrasei um pouco. Quando abri a porta… meu Deus.' }
        },
        {
          id: 's3',
          texto: 'Eu não tinha nada contra o seu Otávio.',
          insistir: {
            texto: '…Ele ia vender o clube. Vinte anos atrás daquele balcão e eu ia para a rua. Mas eu jamais faria mal a ele.',
            efeito: { pista: 'p_venda' }
          }
        }
      ]
    },
    {
      id: 'rafael',
      nome: 'Rafael Lemos',
      papel: 'Sobrinho e herdeiro',
      bio: 'Único parente de Otávio. Jovem, nervoso, olha para a porta a cada pergunta.',
      retrato: { tipo: 'jovem', cor: '#2f5a3a' },
      desvios: [
        'Eu… não sei do que você está falando.',
        'Isso não tem nada a ver comigo, eu juro.',
        'Posso ir embora? Eu não fiz nada.'
      ],
      falas: [
        {
          id: 'r1',
          texto: 'Estou no clube desde as 22h, bebendo no bar.',
          insistir: { texto: 'Desde as dez, sim. Pode perguntar pro Severino… ou não, deixa ele trabalhar.' },
          contra: {
            pistas: ['p_comanda'],
            resposta: 'Tá bom, tá bom! Cheguei às 23h. Vim pedir dinheiro ao meu tio. No escuro, bati na porta do escritório lá pelas 23h10 e ninguém respondeu. Fiquei com medo de contar e acharem que fui eu.'
          }
        },
        {
          id: 'r2',
          texto: 'Meu tio e eu nos dávamos muito bem.',
          insistir: {
            texto: 'Bem… mais ou menos. Eu devo dinheiro para uma gente perigosa. Pedi ajuda semana passada e ele negou. Mas eu não mataria meu tio por isso!',
            efeito: { pista: 'p_divida' }
          }
        }
      ]
    }
  ],

  /* ---------------- DEDUÇÕES (mural) ---------------- */
  deducoes: [
    { id: 'd_horafalsa', a: 'p_relogio', b: 'p_legista', nome: 'A hora é falsa', texto: 'A perícia diz que Otávio morreu entre 22h30 e 23h, mas o relógio marca 23h10. Alguém quebrou o relógio depois e acertou os ponteiros para enganar a polícia.' },
    { id: 'd_horareal', a: 'p_baque', b: 'p_legista', nome: 'Crime às 22h50', texto: 'O baque que Marina ouviu às 22h50 cai dentro do horário da perícia. Essa é a hora real do crime.' },
    { id: 'd_seco', a: 'p_guarda', b: 'p_chuva', nome: 'Caio já estava lá dentro', texto: 'Chovia forte desde as 20h. Quem chega da rua às 23h25 não tem guarda-chuva seco. Caio estava no clube havia muito tempo.' },
    { id: 'd_arma', a: 'p_estante', b: 'p_estatueta', nome: 'A arma do crime', texto: 'A estatueta que sumiu da estante é o objeto pesado da perícia. O assassino saiu pelos fundos e a jogou na lixeira do beco.' },
    { id: 'd_apagao', a: 'p_quadro', b: 'd_horafalsa', nome: 'Um apagão de propósito', texto: 'Alguém baixou a chave geral às 23h para montar a cena do relógio no escuro, sem testemunhas.' },
    { id: 'd_motivo', a: 'p_carta', b: 'p_livro', nome: 'O desfalque do sócio', texto: 'Otávio descobriu que “C.” tirava dinheiro do caixa e ia entregar as provas ao advogado. Caio tinha um motivo forte.' },
    { id: 'd_alibi_marina', a: 'p_setlist', b: 'd_horareal', nome: 'Álibi da Marina', texto: 'Às 22h50 Marina estava no palco, diante do salão inteiro. Ela não pode ser a assassina.' },
    { id: 'd_alibi_bar', a: 'p_comanda', b: 'd_horareal', nome: 'Severino e Rafael fora', texto: 'Às 22h50 Severino registrava pedidos no balcão, e Rafael só chegou às 23h05. Nenhum dos dois estava no escritório na hora do crime.' }
  ],

  /* ---------------- LINHA DO TEMPO (na ordem certa) ---------------- */
  linha: {
    requer: ['d_horafalsa', 'd_horareal', 'p_ticket'],
    eventos: [
      { id: 'e1', hora: '22h00', texto: 'Otávio rasga o contrato da Marina no escritório' },
      { id: 'e2', hora: '22h30', texto: 'Marina começa o show no palco' },
      { id: 'e3', hora: '22h41', texto: 'Caio estaciona do outro lado do beco' },
      { id: 'e4', hora: '22h50', texto: 'Um baque no escritório: Otávio é atacado' },
      { id: 'e5', hora: '23h00', texto: 'A chave geral é baixada e o clube fica no escuro' },
      { id: 'e6', hora: '23h05', texto: 'Rafael faz o primeiro pedido no bar' },
      { id: 'e7', hora: '23h25', texto: 'Caio aparece dizendo que acabou de chegar' },
      { id: 'e8', hora: '23h40', texto: 'Severino encontra o corpo' }
    ]
  },

  /* ---------------- ACUSAÇÃO ---------------- */
  acusacao: {
    culpado: 'caio',
    prova: 'p_ticket',
    como: [
      { id: 'k1', certo: true, texto: 'Golpeou Otávio com a estatueta às 22h50, jogou a arma no beco e, no apagão que ele mesmo provocou, acertou o relógio em 23h10 para criar uma hora falsa.' },
      { id: 'k2', texto: 'Envenenou o uísque de Otávio e esperou o efeito, longe do escritório.', erro: 'A perícia fala em golpe com objeto pesado e nenhum sinal de veneno.' },
      { id: 'k3', texto: 'Aproveitou o apagão das 23h para entrar no escritório e atacar Otávio no escuro.', erro: 'Segundo a perícia, Otávio morreu antes das 23h. O apagão veio depois do crime.' },
      { id: 'k4', texto: 'Brigou com Otávio às 23h10; o relógio quebrou na queda e parou nessa hora.', erro: 'O relógio não parou sozinho: os ponteiros foram acertados de propósito. 23h10 é uma hora falsa.' }
    ],
    errosSuspeito: {
      marina: 'O promotor ri da acusação: às 22h50, a hora real do crime, Marina cantava diante de um salão cheio.',
      severino: 'As comandas colocam Severino no balcão às 22h48 e às 22h52. Ele não teve tempo de ir ao escritório.',
      rafael: 'Rafael só fez o primeiro pedido às 23h05, depois da hora real do crime. Ele mentiu, mas por medo.'
    },
    erroProva: 'Essa prova não coloca o acusado no clube na hora do crime. Qual pista mostra a hora em que ele chegou de verdade?'
  },

  final: {
    titulo: 'Caso encerrado',
    paragrafos: [
      'Diante do ticket, Caio Moreira acende uma última cigarrilha e desiste de mentir.',
      'Ele chegou às 22h41 e entrou pelos fundos para implorar que Otávio não o denunciasse. A conversa virou briga e, às 22h50, ele golpeou o sócio com a estatueta de bronze.',
      'Saiu pela porta dos fundos, lavou a estatueta na chuva e a jogou na lixeira do beco. Às 23h baixou a chave geral e, no escuro, quebrou o relógio e acertou os ponteiros em 23h10: uma hora em que Marina estava sozinha no camarim e Rafael batia à porta do escritório.',
      'Esperou sob o toldo, fumando, e às 23h25 entrou fingindo que acabava de chegar da rua. Só esqueceu que ninguém atravessa um temporal com o guarda-chuva seco.',
      'A chuva continua. Porto Cinza sempre tem outro segredo.'
    ],
    licao: 'Você usou o pensamento lógico: comparou depoimentos com fatos, achou contradições, eliminou suspeitos pelos álibis e montou a ordem dos acontecimentos.'
  },

  /* ---------------- DICAS DO PARCEIRO ---------------- */
  dicas: [
    { feito: j => j.tem('p_relogio') && j.tem('p_legista'), vago: 'Comece pela cena do crime. O escritório guarda mais do que um contorno de giz.', direto: 'Na aba Cenas, vá ao Escritório e examine o relógio e a prancheta da perícia.' },
    { feito: j => j.tem('d_horafalsa'), vago: 'O relógio e a perícia contam histórias diferentes sobre a mesma morte.', direto: 'No Mural, ligue o “Relógio parado” à “Anotação da perícia”.' },
    { feito: j => j.tem('p_baque'), vago: 'Alguém estava bem perto do escritório na hora certa e pode ter ouvido algo.', direto: 'Em Suspeitos, escolha a Marina e clique em “Insistir” na fala sobre o show.' },
    { feito: j => j.tem('d_horareal'), vago: 'Agora você tem uma pista de horário que bate com a perícia.', direto: 'No Mural, ligue o “Depoimento: o baque” à “Anotação da perícia”.' },
    { feito: j => j.tem('p_setlist') && j.tem('p_comanda'), vago: 'Com a hora real em mãos, procure onde cada um estava às 22h50.', direto: 'No Salão, examine a estante de partitura e as comandas no balcão.' },
    { feito: j => j.tem('d_alibi_marina') && j.tem('d_alibi_bar'), vago: 'Elimine quem tem álibi para a hora real.', direto: 'No Mural, ligue “Crime às 22h50” ao “Repertório da Marina” e depois às “Comandas do bar”.' },
    { feito: j => j.tem('d_seco') || j.quebrou('c1'), vago: 'Sobrou um suspeito. Ele diz que veio da rua, mas olhe bem para as coisas dele.', direto: 'No Salão, examine o porta-guarda-chuvas e o rádio. Depois ligue os dois no Mural.' },
    { feito: j => j.quebrou('c1'), vago: 'Hora de apertar o Caio com o que você descobriu.', direto: 'Em Suspeitos, na fala do Caio “Cheguei às 23h25…”, clique em “Apresentar pista” e mostre o guarda-chuva ou a dedução “Caio já estava lá dentro”.' },
    { feito: j => j.tem('p_ticket'), vago: 'O Caio deixou algo pendurado no salão. Ele mesmo ofereceu.', direto: 'No Salão, examine o sobretudo do Caio no cabideiro.' },
    { feito: j => j.linhaOk(), vago: 'Organize os fatos. A ordem dos acontecimentos revela o plano.', direto: 'Na Linha do tempo: o contrato rasgado vem primeiro; o show começa antes de Caio estacionar; o baque vem antes do apagão; Caio “chega” depois do Rafael; o corpo é achado por último.' },
    { feito: j => j.resolvido(), vago: 'Você já tem tudo. Quem, como e qual prova amarra o culpado à hora real?', direto: 'Acuse o Caio: a estatueta, a hora falsa no relógio e o ticket do estacionamento.' }
  ]
};
