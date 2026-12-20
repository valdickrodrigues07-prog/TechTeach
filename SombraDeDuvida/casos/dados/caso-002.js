/* Caso Nº 002 — "O Quadro Trocado". Só dados: o motor (../js/motor.js) lê este objeto.
   Solução (não conte aos alunos!): Renata Coutinho, avaliadora da seguradora, trouxe a cópia enrolada
   num tubo de desenho e o deixou na chapelaria às 18h50. Às 21h04, quando o vigia saiu para atender
   a maternidade, ela pegou o crachá 07 na jaqueta dele, entrou na galeria às 21h08, trocou o quadro,
   quebrou a janela por dentro às 21h15 para simular um ladrão de fora e saiu às 21h19. Devolveu o
   crachá (virado ao contrário) e guardou a tela original no tubo nº 17.
   Prova decisiva: o tubo nº 17, com a tela original (o craquelado da foto das 20h55).
   Técnicas: leitura dupla (janela), fonte questionável (livro de ronda), segredos guardados,
   álibis por fotos da imprensa. Formato: veja o comentário de caso-001.js. */
window.CASO = {
  id: '002',
  titulo: 'O Quadro Trocado',
  vitima: 'A Dama do Farol',
  cidade: 'Porto Cinza',
  dificuldade: 'Médio',

  introducao: {
    titulo: 'Museu de Porto Cinza, 22h25',
    paragrafos: [
      'Noite de gala no museu: a exposição “Mestres do Porto” abriu com champanhe, imprensa e garoa fina lá fora.',
      'A estrela da noite é A Dama do Farol, de Aurélia Bastos, a pintura mais valiosa da cidade. Às 22h10, a diretora percebeu que o quadro na moldura é uma cópia.',
      'A janela da galeria está quebrada e todo mundo jura que o ladrão fugiu pelo jardim. O museu foi fechado e ninguém saiu desde então.',
      'Cinco pessoas tinham motivo, acesso ou conhecimento para essa troca. O original ainda pode estar mais perto do que parece.'
    ]
  },

  parceiro: {
    nome: 'Sargento Teco',
    retrato: { tipo: 'sargento', cor: '#5a6b85' },
    boasVindas: 'Ninguém morreu desta vez, detetive, mas tem gente suando frio. Fechei as portas. O quadro verdadeiro não sai daqui sem passar por nós.'
  },

  /* ---------------- PISTAS ---------------- */
  pistas: {
    p_copia: { nome: 'O quadro na moldura', tipo: 'objeto', texto: 'A tinta ainda cheira a verniz fresco. No canto inferior direito, a tela é lisa, sem nenhuma rachadura.' },
    p_janela: { nome: 'Janela quebrada', tipo: 'objeto', texto: 'Uma das vidraças da galeria está estilhaçada, com um buraco do tamanho de um punho.' },
    p_cacos: { nome: 'Cacos no gramado', tipo: 'objeto', texto: 'Os cacos de vidro estão espalhados lá fora, no gramado do jardim. No chão da galeria, nenhum.' },
    p_poeira: { nome: 'Peitoril empoeirado', tipo: 'objeto', texto: 'O peitoril da janela tem uma camada fina e contínua de poeira, sem marca de mão, joelho ou sapato.' },
    p_registro: { nome: 'Registro da porta', tipo: 'documento', texto: 'Painel eletrônico da Ala Leste: “21h00 — porta trancada (fim da visitação). 21h08 — crachá 07, entrada. 21h19 — crachá 07, saída. 22h10 — crachá 01, entrada.”' },
    p_seguro: { nome: 'Apólice do seguro', tipo: 'documento', texto: 'Anexada ao discurso da diretora: a apólice de A Dama do Farol. O valor segurado triplicou no mês passado.' },
    p_foto_2055: { nome: 'Foto das 20h55', tipo: 'documento', texto: 'Na câmera do fotógrafo, foto das 20h55: Ivone Prado posa ao lado de A Dama do Farol. No canto inferior direito da tela, um craquelado fino, como uma teia de aranha.' },
    p_foto_2110: { nome: 'Foto do discurso, 21h10', tipo: 'documento', texto: 'Foto das 21h10, tirada do fundo do salão: Helena no púlpito, Ivone na primeira fila e Bruno no bar, de taça na mão. Na terceira fila, uma cadeira vazia com um lenço vermelho no encosto.' },
    p_chapelaria: { nome: 'Lista da chapelaria', tipo: 'documento', texto: 'Itens guardados: “nº 9 — B. Saldanha: maleta (18h30). nº 12 — I. Prado: casaco de pele (19h40). nº 17 — R. Coutinho: sobretudo e tubo de desenho (18h50).”' },
    p_maleta: { nome: 'Maleta do Bruno', tipo: 'objeto', texto: 'Maleta nº 9: pincéis, tubos de tinta e um bloco de encomendas: “Cópias de quadros do museu — tamanho pôster e cartão-postal”.' },
    p_jaqueta: { nome: 'Jaqueta do vigia', tipo: 'objeto', texto: 'Pendurada na sala da guarda, a jaqueta de Lúcio. O crachá 07 está preso no bolso, com a foto virada para dentro.' },
    p_ronda: { nome: 'Livro de ronda', tipo: 'documento', texto: 'Letra de Lúcio: “21h00 — Ala Leste vazia, porta trancada. 21h10 a 21h30 — ronda pela Ala Leste. Tudo normal.”' },
    p_tubo: { nome: 'Tubo nº 17', tipo: 'objeto', texto: 'Dentro do tubo de Renata, enrolada entre laudos da seguradora: uma tela pintada. Uma dama, um farol e, no canto inferior direito, o craquelado em forma de teia.' },
    p_estalo: { nome: 'Depoimento: o estalo', tipo: 'depoimento', texto: 'Ivone: “Lá pelas 21h15 ouvi um estalo de vidro vindo da galeria. A Helena nem parou de falar.”' },
    p_ligacao: { nome: 'Depoimento: a maternidade', tipo: 'depoimento', texto: 'Lúcio: saiu às 21h04 para o estacionamento, para falar com a maternidade, e só voltou às 21h26. A jaqueta, com o crachá, ficou na sala da guarda.' },
    p_viu_renata: { nome: 'Depoimento: a chapelaria', tipo: 'depoimento', texto: 'Lúcio: às 21h04, a moça do lenço vermelho estava sozinha na chapelaria, mexendo num tubo comprido, ao lado da porta da sala da guarda.' },
    p_discussao: { nome: 'Depoimento: a discussão', tipo: 'depoimento', texto: 'Bruno: às 20h30, Ivone discutiu aos gritos com Helena no corredor. Queria o quadro de volta.' },
    p_semanas: { nome: 'Depoimento: como se faz uma cópia', tipo: 'depoimento', texto: 'Bruno: uma cópia daquele nível leva semanas e exige fotos do original em altíssima resolução, centímetro por centímetro.' },
    p_reavaliacao: { nome: 'Depoimento: a reavaliação', tipo: 'depoimento', texto: 'Helena: o seguro triplicou porque Renata reavaliou o quadro no mês passado. Ela passou uma semana no museu fotografando cada centímetro da tela.' }
  },

  /* ---------------- CENAS ---------------- */
  cenas: [
    {
      id: 'galeria',
      nome: 'Galeria Leste',
      texto: 'O holofote ainda ilumina a moldura dourada. Pela janela quebrada entram a garoa e o cheiro de grama molhada.',
      hotspots: [
        { id: 'h_janela', x: 8, y: 10, w: 26, h: 18, rotulo: 'Janela quebrada', pista: 'p_janela' },
        { id: 'h_jardim', x: 8, y: 29, w: 26, h: 18, rotulo: 'Jardim lá fora', pista: 'p_cacos' },
        { id: 'h_peitoril', x: 4, y: 47, w: 34, h: 7, rotulo: 'Peitoril da janela', pista: 'p_poeira' },
        { id: 'h_moldura', x: 57, y: 11, w: 46, h: 46, rotulo: 'A Dama do Farol', pista: 'p_copia' },
        { id: 'h_painel', x: 109, y: 31, w: 14, h: 18, rotulo: 'Painel de crachá', pista: 'p_registro' }
      ],
      arte: `
<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Galeria do museu: janela quebrada com o jardim lá fora, a pintura de uma dama com um farol numa moldura dourada e a porta com painel de crachá">
  <defs>
    <linearGradient id="c2g-parede" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141b29"/><stop offset="1" stop-color="#222c3f"/></linearGradient>
    <radialGradient id="c2g-spot" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#f2c46b" stop-opacity=".38"/><stop offset="1" stop-color="#f2c46b" stop-opacity="0"/></radialGradient>
    <linearGradient id="c2g-noite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1320"/><stop offset="1" stop-color="#18293d"/></linearGradient>
    <pattern id="c2g-piso" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#1b1e26"/><rect width="5" height="5" fill="#252a33"/><rect x="5" y="5" width="5" height="5" fill="#252a33"/></pattern>
  </defs>
  <rect width="160" height="62" fill="url(#c2g-parede)"/>
  <rect y="58" width="160" height="4" fill="#2c3549"/>
  <rect y="62" width="160" height="28" fill="url(#c2g-piso)"/>
  <rect y="62" width="160" height="28" fill="#000" opacity=".38"/>
  <ellipse cx="80" cy="67" rx="26" ry="3" fill="#f2c46b" opacity=".07"/>
  <!-- janela: noite, árvore, neblina e gramado com cacos -->
  <rect x="8" y="10" width="26" height="37" fill="url(#c2g-noite)"/>
  <path d="M15 47 V37" stroke="#070d16" stroke-width="1.4"/>
  <path d="M15 38 q-6 -2 -5 -7 q2 -5 6 -3 q4 -3 6 2 q3 5 -3 8z" fill="#070d16"/>
  <rect x="8" y="30" width="26" height="9" fill="#9fc0e8" opacity=".08"/>
  <rect x="8" y="40" width="26" height="7" fill="#10221a"/>
  <g fill="#d8e6f7" opacity=".9"><path d="M11 43 l1.8 -.9 l.4 1.5z"/><path d="M16.5 45 l1.3 -1.3 l.9 1.1z"/><path d="M22 42.4 l1.6 .2 l-.6 1.3z"/><path d="M26.5 44.6 l1.1 -1.1 l1 .9z"/><path d="M30 42.2 l1 1 l-1.2 .4z"/><path d="M19.5 46 l.9 -.6 l.3 .8z"/></g>
  <rect x="8" y="10" width="26" height="37" fill="none" stroke="#3c414c" stroke-width="1.4"/>
  <path d="M21 10 V47 M8 28 H34" stroke="#3c414c" stroke-width="1"/>
  <path d="M13.4 16.8 L16.6 16.4 L17.2 19.8 L14.3 21.1 L12.8 19z" fill="#04070b"/>
  <g stroke="#e3ecf8" stroke-width=".35" fill="none" opacity=".9"><path d="M15 19 L9 12 M15 19 L20 11 M15 19 L9 25 M15 19 L20.5 27 M15 19 L12.5 27.5 M11 15 L13 13.4 M17.5 23.5 L19.3 22.2"/></g>
  <!-- cortinas -->
  <path d="M0 6 H43" stroke="#8a6a2c" stroke-width="1"/>
  <path d="M1 6 H8 Q6.5 30 9 53 H1Z" fill="#3a1c24"/><path d="M41 6 H34 Q35.5 30 33 53 H41Z" fill="#3a1c24"/>
  <path d="M4 7 Q3 30 5 52 M38 7 Q39 30 37 52" stroke="#24101a" stroke-width=".7" fill="none"/>
  <!-- peitoril com poeira -->
  <rect x="5" y="47" width="32" height="3.6" fill="#cfc6b0"/>
  <rect x="5" y="47" width="32" height="1.2" fill="#e6dfcb"/>
  <g fill="#8d8471" opacity=".65">${Array.from({ length: 22 }, (_, i) => `<circle cx="${(6 + i * 1.42).toFixed(2)}" cy="${(48 + (i % 3) * .55).toFixed(2)}" r=".22"/>`).join('')}</g>
  <rect x="6" y="50.6" width="30" height="1.2" fill="#000" opacity=".3"/>
  <!-- quadro pequeno -->
  <rect x="44" y="20" width="10" height="13" fill="#5a4630"/><rect x="45" y="21" width="8" height="11" fill="#2f4058"/>
  <path d="M45 32 L48 26 L50 29 L51.5 27 L53 32Z" fill="#1b2433"/>
  <!-- holofote e a pintura -->
  <polygon points="80,4 58,56 102,56" fill="url(#c2g-spot)"/>
  <path d="M76 1.5 h8 l-2 3.2 h-4z" fill="#2a2f39"/>
  <rect x="58" y="12" width="44" height="36" fill="#8a6a2c"/>
  <rect x="59.6" y="13.6" width="40.8" height="32.8" fill="#c9a85a"/>
  <rect x="62" y="16" width="36" height="28" fill="#243552"/>
  <rect x="62" y="32" width="36" height="12" fill="#18293f"/>
  <path d="M63 35 q3 -1 6 0 t6 0 M78 38 q3 -1 6 0 t6 0 M64 41 q3 -1 6 0 t6 0" stroke="#9fc0e8" stroke-width=".35" fill="none" opacity=".6"/>
  <path d="M90 20 L98 16.5 V23.5z" fill="#f2c46b" opacity=".32"/>
  <path d="M87 33 L88.5 21 H91.5 L93 33Z" fill="#e9dcbc"/>
  <path d="M87.7 28.5 H92.3 M88.2 24.6 H91.8" stroke="#b8332c" stroke-width="1.2"/>
  <rect x="88.6" y="19" width="2.8" height="2.2" fill="#f2c46b"/>
  <path d="M69 44 Q70 35 73.5 32.6 Q72.5 29.5 74 28 Q76.6 26.8 77.4 29.2 Q77.9 31.2 76.4 32.4 Q80 34.6 80.5 44Z" fill="#4a1c30"/>
  <circle cx="75.4" cy="28.9" r="2" fill="#d9b99a"/>
  <path d="M73.4 28.6 q2 -3.4 4.1 0 q.1 -2.8 -2 -2.9 q-2.1 .1 -2.1 2.9z" fill="#1a0f0c"/>
  <rect x="72" y="51" width="16" height="4" fill="#c9a85a"/>
  <text x="80" y="53.9" font-size="2" text-anchor="middle" font-family="Georgia, serif" fill="#1b1712">A Dama do Farol</text>
  <!-- cordão de isolamento -->
  <g fill="#c9a85a"><rect x="59" y="58" width="1.6" height="14"/><rect x="99.4" y="58" width="1.6" height="14"/>
  <ellipse cx="59.8" cy="72" rx="2.5" ry=".8"/><ellipse cx="100.2" cy="72" rx="2.5" ry=".8"/><circle cx="59.8" cy="58" r="1.2"/><circle cx="100.2" cy="58" r="1.2"/></g>
  <path d="M60.5 59 Q80 66 99.5 59" stroke="#8f2721" stroke-width="1.3" fill="none"/>
  <!-- banco -->
  <rect x="66" y="78" width="28" height="3" fill="#2b1c12"/><path d="M68 81 V87 M92 81 V87" stroke="#2b1c12" stroke-width="1.4"/>
  <!-- painel de crachá e porta -->
  <rect x="112" y="33" width="9" height="14" rx="1" fill="#2a2f39" stroke="#4a5160" stroke-width=".5"/>
  <rect x="113.5" y="35" width="6" height="4" fill="#0e2a1b"/>
  <path d="M114.2 36.3 h4 M114.2 37.7 h2.8" stroke="#5fe08a" stroke-width=".4"/>
  <rect x="113.5" y="41" width="6" height="1" fill="#0b0d11"/>
  <circle cx="119.6" cy="45.4" r=".6" fill="#e05a4f"/>
  <rect x="126" y="20" width="24" height="42" fill="#24170e" stroke="#3a2a1a" stroke-width=".8"/>
  <rect x="128" y="22" width="9" height="38" fill="#2b1c12"/><rect x="139" y="22" width="9" height="38" fill="#2b1c12"/>
  <circle cx="137.6" cy="42" r=".7" fill="#c9a85a"/><circle cx="139.4" cy="42" r=".7" fill="#c9a85a"/>
  <text x="138" y="17" font-size="3" text-anchor="middle" font-family="monospace" fill="#8d9bb0">ALA LESTE</text>
  <rect x="153" y="44" width="4" height="9" rx="1.2" fill="#8f2721"/><path d="M154 44 v-2 h2" stroke="#2a2f39" stroke-width=".6" fill="none"/>
</svg>`
    },
    {
      id: 'salao',
      nome: 'Salão de festas',
      texto: 'Taças pela metade, cadeiras douradas fora de ordem e o púlpito ainda montado. A banda parou de tocar quando a notícia correu.',
      hotspots: [
        { id: 'h_pulpito', x: 17, y: 34, w: 23, h: 15, rotulo: 'Papéis no púlpito', pista: 'p_seguro' },
        { id: 'h_camera', x: 60, y: 38, w: 17, h: 34, rotulo: 'Câmera do fotógrafo', pista: 'p_foto_2055' },
        { id: 'h_notebook', x: 106, y: 41, w: 31, h: 17, rotulo: 'Notebook da imprensa', pista: 'p_foto_2110' }
      ],
      arte: `
<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Salão de festas: púlpito sobre um palco, câmera do fotógrafo num tripé, mesa com notebook e fileiras de cadeiras douradas; numa delas, um lenço vermelho">
  <defs>
    <linearGradient id="c2s-parede" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#111827"/><stop offset="1" stop-color="#1f283a"/></linearGradient>
    <radialGradient id="c2s-lustre" cx=".5" cy=".3" r=".6"><stop offset="0" stop-color="#f2c46b" stop-opacity=".5"/><stop offset="1" stop-color="#f2c46b" stop-opacity="0"/></radialGradient>
    <linearGradient id="c2s-janela" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1422"/><stop offset="1" stop-color="#22344c"/></linearGradient>
  </defs>
  <rect width="160" height="62" fill="url(#c2s-parede)"/>
  <rect y="60" width="160" height="30" fill="#24180f"/>
  <g stroke="#1a110a" stroke-width=".4">${[64, 68, 73, 79, 86].map(y => `<path d="M0 ${y} H160"/>`).join('')}</g>
  <!-- janelas altas com neblina -->
  ${[4, 144].map(x => `<rect x="${x}" y="8" width="12" height="42" fill="url(#c2s-janela)" stroke="#3c414c" stroke-width=".8"/><path d="M${x + 6} 8 V50 M${x} 29 H${x + 12}" stroke="#3c414c" stroke-width=".6"/><rect x="${x}" y="34" width="12" height="10" fill="#9fc0e8" opacity=".1"/>`).join('')}
  <!-- lustres -->
  ${[44, 122].map(x => `<circle cx="${x}" cy="8" r="12" fill="url(#c2s-lustre)"/><path d="M${x} 0 V4" stroke="#8a6a2c" stroke-width=".5"/><path d="M${x - 5} 6 Q${x} 10 ${x + 5} 6" stroke="#c9a85a" stroke-width=".8" fill="none"/><g fill="#f6e7b8">${[-4, -2, 0, 2, 4].map(d => `<circle cx="${x + d}" cy="${7.5 + Math.abs(d) * -.2}" r=".6"/>`).join('')}</g>`).join('')}
  <!-- faixa da exposição -->
  <path d="M54 3 H106 V13 L80 15.5 L54 13Z" fill="#4a1316"/>
  <text x="80" y="10" font-size="3.6" text-anchor="middle" font-family="Georgia, serif" fill="#f2c46b" letter-spacing=".4">MESTRES DO PORTO</text>
  <!-- palco e púlpito -->
  <rect x="4" y="70" width="48" height="5" fill="#3a2516"/><rect x="4" y="70" width="48" height="1.2" fill="#5a3a22"/>
  <path d="M20 46 H36 L34.5 70 H21.5Z" fill="#3a2516"/>
  <path d="M18 43.6 H38 L36.4 46.6 H19.6Z" fill="#4a3220"/>
  <circle cx="28" cy="56" r="3.4" fill="none" stroke="#c9a85a" stroke-width=".6"/>
  <text x="28" y="57.4" font-size="3.4" text-anchor="middle" font-family="Georgia, serif" fill="#c9a85a">M</text>
  <rect x="22.5" y="40.6" width="7" height="4" fill="#efe7d3" transform="rotate(-5 26 42.6)"/>
  <rect x="26" y="41" width="7" height="4" fill="#e3d8bc" transform="rotate(7 29.5 43)"/>
  <path d="M27 42 h4.5 M27 43.2 h3.5" stroke="#6b5a3a" stroke-width=".3" transform="rotate(7 29.5 43)"/>
  <circle cx="31.6" cy="44.2" r=".8" fill="#b8332c"/>
  <path d="M35 44 q2 -4 -1 -7.4" stroke="#8a8f99" stroke-width=".6" fill="none"/>
  <ellipse cx="33.8" cy="36.2" rx="1" ry="1.4" fill="#b9bec8"/>
  <!-- tripé e câmera -->
  <path d="M68.5 52 L62 72 M68.5 52 L68.5 73 M68.5 52 L75 72" stroke="#3c414c" stroke-width=".9"/>
  <rect x="64" y="44" width="9" height="7" rx="1" fill="#1b1f27" stroke="#4a5160" stroke-width=".4"/>
  <circle cx="68.5" cy="47.5" r="2.4" fill="#0b0d11" stroke="#8a8f99" stroke-width=".5"/>
  <circle cx="68.5" cy="47.5" r="1" fill="#2f4a6b"/>
  <rect x="65" y="40.6" width="4" height="3.2" fill="#d9d2c0"/>
  <!-- mesa da imprensa com notebook -->
  <rect x="106" y="54" width="34" height="2.4" fill="#efe7d3"/>
  <path d="M106 56.4 H140 L139 70 H107Z" fill="#d9d2c0" opacity=".85"/>
  <path d="M114 43.5 H130 L129.5 53 H114.5Z" fill="#1b1f27" stroke="#4a5160" stroke-width=".4"/>
  <g>${Array.from({ length: 6 }, (_, i) => `<rect x="${115.6 + (i % 3) * 4.6}" y="${45 + Math.floor(i / 3) * 3.8}" width="3.8" height="2.8" fill="${['#9fc0e8', '#f2c46b', '#b8332c'][i % 3]}" opacity=".55"/>`).join('')}</g>
  <path d="M112 53 H132 L133.2 54.4 H110.8Z" fill="#8a8f99"/>
  <path d="M135 49.6 h2.6 l-1.3 2.8z" fill="#f2c46b" opacity=".75"/><path d="M136.3 52.4 v1.6 M135.2 54 h2.2" stroke="#cfe0f5" stroke-width=".3"/>
  <!-- cadeiras douradas; uma com o lenço vermelho -->
  ${[0, 1].map(r => Array.from({ length: 8 }, (_, i) => { const x = 46 + i * 13 - r * 5, y = 74 + r * 8; return `<rect x="${x}" y="${y}" width="6" height="6.4" rx="1" fill="none" stroke="#c9a85a" stroke-width=".7"/><rect x="${x - .6}" y="${y + 6}" width="7.2" height="1.5" fill="#8a6a2c"/>`; }).join('')).join('')}
  <path d="M85 74.4 q3 -1 6 0 l-.6 5.6 q-1 -1.2 -1.6 .2 l-.8 -4.4 l-1.4 4.8 q-.6 -1.4 -1.4 -.4z" fill="#b8332c"/>
</svg>`
    },
    {
      id: 'chapelaria',
      nome: 'Chapelaria e sala da guarda',
      texto: 'Casacos numerados atrás do balcão e, ao lado, a porta entreaberta da sala da guarda. A chapeleira tinha ido assistir ao discurso.',
      hotspots: [
        { id: 'h_lista', x: 12, y: 49, w: 24, h: 10, rotulo: 'Lista da chapelaria', pista: 'p_chapelaria' },
        { id: 'h_maleta', x: 21, y: 34, w: 15, h: 13, rotulo: 'Maleta nº 9', pista: 'p_maleta' },
        { id: 'h_tubo', x: 44, y: 24, w: 11, h: 34, rotulo: 'Tubo nº 17', pista: 'p_tubo', oculto: true },
        { id: 'h_jaqueta', x: 73, y: 22, w: 17, h: 30, rotulo: 'Jaqueta do vigia', pista: 'p_jaqueta' },
        { id: 'h_ronda', x: 117, y: 38, w: 27, h: 13, rotulo: 'Livro de ronda', pista: 'p_ronda' }
      ],
      arte: `
<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chapelaria com casacos numerados, uma maleta e um tubo de desenho atrás do balcão; ao lado, uma jaqueta pendurada e a porta aberta da sala da guarda com uma mesa">
  <defs>
    <linearGradient id="c2c-parede" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#191410"/><stop offset="1" stop-color="#2a211a"/></linearGradient>
    <radialGradient id="c2c-luz" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#f2c46b" stop-opacity=".4"/><stop offset="1" stop-color="#f2c46b" stop-opacity="0"/></radialGradient>
    <radialGradient id="c2c-tela" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#9fc0e8" stop-opacity=".5"/><stop offset="1" stop-color="#9fc0e8" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="160" height="66" fill="url(#c2c-parede)"/>
  <rect y="66" width="160" height="24" fill="#120e0b"/>
  <g stroke="#0b0806" stroke-width=".4">${[70, 75, 82].map(y => `<path d="M0 ${y} H160"/>`).join('')}</g>
  <!-- placa e arara de casacos -->
  <text x="33" y="9" font-size="3.4" text-anchor="middle" font-family="Georgia, serif" fill="#c9a85a" letter-spacing=".5">CHAPELARIA</text>
  <path d="M5 18 H62" stroke="#8a8f99" stroke-width=".9"/>
  ${[9, 17, 31, 39, 58].map((x, i) => `<path d="M${x} 18 q-.6 -2 .6 -2.4" stroke="#8a8f99" stroke-width=".5" fill="none"/><path d="M${x - 4} 20 Q${x} 18 ${x + 4} 20 L${x + 5} 44 Q${x} 46 ${x - 5} 44Z" fill="${['#2c303a', '#3a2a2a', '#1f2a3a', '#3b3326', '#2a2f26'][i]}" stroke="#14161b" stroke-width=".4"/><rect x="${x - 1.4}" y="21" width="2.8" height="2" fill="#e9dcbc"/>`).join('')}
  <!-- maleta nº 9 na prateleira -->
  <rect x="22" y="38" width="13" height="8" rx="1" fill="#4a3220" stroke="#24170e" stroke-width=".5"/>
  <path d="M26 38 v-1.6 h5 v1.6" stroke="#24170e" stroke-width=".8" fill="none"/>
  <rect x="27.4" y="40.5" width="2.4" height="1.6" fill="#c9a85a"/>
  <text x="33.4" y="45" font-size="1.8" font-family="monospace" fill="#e9dcbc">9</text>
  <!-- tubo de desenho nº 17 -->
  <rect x="47" y="26" width="5" height="31" rx="2.2" fill="#3a4a5c" stroke="#1d2530" stroke-width=".5" transform="rotate(4 49.5 41)"/>
  <rect x="46.8" y="25.6" width="5.4" height="3" rx="1.2" fill="#1d2530" transform="rotate(4 49.5 41)"/>
  <rect x="47.6" y="33" width="3.8" height="2.4" fill="#e9dcbc" transform="rotate(4 49.5 41)"/>
  <text x="49.8" y="35" font-size="1.7" text-anchor="middle" font-family="monospace" fill="#1b1712" transform="rotate(4 49.5 41)">17</text>
  <!-- balcão com a lista -->
  <rect x="4" y="50" width="58" height="3" fill="#5a3a22"/>
  <rect x="5" y="53" width="56" height="15" fill="#3a2516"/>
  <path d="M5 60 H61" stroke="#2a1a10" stroke-width=".5"/>
  <rect x="15" y="50.6" width="14" height="5.6" fill="#efe7d3" transform="rotate(-3 22 53)"/>
  <path d="M16.6 52 h10 M16.6 53.3 h8 M16.6 54.6 h9" stroke="#6b5a3a" stroke-width=".3" transform="rotate(-3 22 53)"/>
  <path d="M31 51.6 l3.4 -1" stroke="#1b1712" stroke-width=".6"/>
  <circle cx="44" cy="49.4" r="1.4" fill="#c9a85a"/>
  <!-- pilar -->
  <rect x="64" y="0" width="6" height="66" fill="#2f251d"/>
  <!-- jaqueta do vigia no gancho -->
  <circle cx="81.5" cy="23.6" r=".9" fill="#8a8f99"/>
  <path d="M76 25 Q81.5 23 87 25 L89 50 Q81.5 52 74 50Z" fill="#1d2a44" stroke="#0c1220" stroke-width=".5"/>
  <path d="M81.5 25 V50" stroke="#0c1220" stroke-width=".5"/>
  <rect x="83" y="33" width="3.6" height="4.6" rx=".4" fill="#efe7d3"/>
  <rect x="83.5" y="35.8" width="2.6" height="1.2" fill="#6b5a3a"/>
  <text x="81.5" y="18" font-size="2.4" text-anchor="middle" font-family="monospace" fill="#8d9bb0">VIGIA</text>
  <!-- porta da sala da guarda, entreaberta -->
  <rect x="94" y="14" width="22" height="52" fill="#0a0c10"/>
  <polygon points="94,14 101,17 101,63 94,66" fill="#2b1c12" stroke="#3a2a1a" stroke-width=".5"/>
  <text x="105" y="11" font-size="2.6" text-anchor="middle" font-family="monospace" fill="#8d9bb0">SEGURANÇA</text>
  <!-- sala da guarda: monitor, luminária e mesa com o livro -->
  <rect x="116" y="0" width="44" height="66" fill="#141a24"/>
  <rect x="124" y="22" width="14" height="11" rx="1" fill="#1b1f27" stroke="#4a5160" stroke-width=".5"/>
  <rect x="125.4" y="23.4" width="11.2" height="8.2" fill="#0f1a26"/>
  <rect x="125.4" y="23.4" width="11.2" height="8.2" fill="url(#c2c-tela)"/>
  <path d="M126 26 h10 M126 28 h10 M126 30 h10" stroke="#9fc0e8" stroke-width=".2" opacity=".5"/>
  <path d="M150 44 V30 l-4 -3" stroke="#8a6a2c" stroke-width=".7" fill="none"/>
  <path d="M143 26 h6 l-1 -3 h-4z" fill="#2f5a3a"/>
  <ellipse cx="146" cy="44" rx="16" ry="6" fill="url(#c2c-luz)"/>
  <rect x="116" y="46" width="44" height="3" fill="#4a3220"/>
  <rect x="118" y="49" width="40" height="17" fill="#2b1c12"/>
  <path d="M121 43.4 h10 v3.2 h-10z" fill="#23432f"/>
  <path d="M131 43.4 h10 v3.2 h-10z" fill="#efe7d3"/>
  <path d="M132 44.4 h7 M132 45.5 h5" stroke="#3a3a6b" stroke-width=".3"/>
  <path d="M136 42.8 l3 -1.4" stroke="#1b1712" stroke-width=".5"/>
  <path d="M154 40 h3 l-.4 6 h-2.2z" fill="#e9dcbc" opacity=".8"/>
</svg>`
    }
  ],

  /* ---------------- SUSPEITOS ---------------- */
  suspeitos: [
    {
      id: 'helena',
      nome: 'Helena Vasconcelos',
      papel: 'Diretora do museu',
      bio: 'Organizou a exposição e fez o discurso da noite. O museu vive no vermelho, e a fama de A Dama do Farol era a esperança de salvar as contas.',
      retrato: { tipo: 'cabelo', cor: '#5a4630' },
      desvios: [
        'Detetive, eu tenho uma exposição para salvar. Isso não ajuda em nada.',
        'Não vejo relação. Próxima pergunta.',
        'Eu passei a noite diante de duzentas pessoas.'
      ],
      falas: [
        {
          id: 'h1',
          texto: 'Fiz o discurso das 21h às 21h20, sem sair do púlpito.',
          insistir: { texto: 'Às 21h a galeria é trancada, como em toda gala. Depois disso, só os crachás da equipe abrem aquela porta.' }
        },
        {
          id: 'h2',
          texto: 'O seguro do quadro? Coisa de rotina, como em qualquer museu.',
          insistir: { texto: 'Rotina, detetive. Papelada. Não há nada de interessante numa apólice.' },
          contra: {
            pistas: ['p_seguro'],
            resposta: 'Está bem, o valor triplicou. Mas não fui eu que inventei esse número: a Renata, da seguradora, reavaliou o quadro no mês passado. Passou uma semana aqui, fotografando cada centímetro com uma câmera enorme.',
            efeito: { pista: 'p_reavaliacao' }
          }
        },
        {
          id: 'h3',
          texto: 'Descobri a troca às 22h10, quando voltei à galeria.',
          insistir: { texto: 'Fui mostrar o quadro a um jornalista. Senti o cheiro de verniz antes mesmo de chegar perto. Verniz fresco, num quadro de oitenta anos.' }
        }
      ]
    },
    {
      id: 'bruno',
      nome: 'Bruno Saldanha',
      papel: 'Restaurador do museu',
      bio: 'Cuida das obras do acervo há seis anos. Tem mãos de cirurgião e sempre um pouco de tinta debaixo das unhas.',
      retrato: { tipo: 'oculos', cor: '#3a4a6b' },
      desvios: [
        'Isso não quer dizer o que você acha que quer dizer.',
        'Sou restaurador, não mágico. Próxima.',
        'Olhe com mais atenção, detetive. Como eu olho para uma tela.'
      ],
      falas: [
        {
          id: 'b1',
          texto: 'Entrei na galeria às 20h40 para ajustar a luz e saí às 20h50.',
          insistir: { texto: 'O quadro estava perfeito. Eu conheço cada rachadura daquela tela, cada uma. Aquilo que está na moldura agora não tem nenhuma.' }
        },
        {
          id: 'b2',
          texto: 'Eu nunca pintei cópia de quadro nenhum.',
          insistir: { texto: 'Eu restauro, detetive. Não falsifico.' },
          contra: {
            pistas: ['p_maleta'],
            resposta: 'Tá, eu pinto cópias pequenas para vender a turistas: pôster, cartão-postal. É para pagar o aluguel. Mas nada que engane alguém. Uma cópia como aquela leva semanas e exige fotos do original em altíssima resolução, centímetro por centímetro.',
            efeito: { pista: 'p_semanas' }
          }
        },
        {
          id: 'b3',
          texto: 'Durante o discurso eu fiquei no bar, no fundo do salão.',
          insistir: {
            texto: 'Do fundo, sim. Antes disso, às 20h30, vi a dona Ivone gritando com a Helena no corredor. Queria o quadro de volta, a qualquer custo.',
            efeito: { pista: 'p_discussao' }
          }
        }
      ]
    },
    {
      id: 'ivone',
      nome: 'Ivone Prado',
      papel: 'Colecionadora, dona do quadro',
      bio: 'Viúva de um armador rico. Emprestou A Dama do Farol ao museu há dois anos. Pérolas no pescoço e dívidas que ninguém comenta.',
      retrato: { tipo: 'coque', cor: '#7a3b5e' },
      desvios: [
        'Meu querido, isso é uma ofensa.',
        'Você sabe com quem está falando?',
        'Não tenho nada a dizer sobre isso.'
      ],
      falas: [
        {
          id: 'i1',
          texto: 'Fiquei na primeira fila durante todo o discurso.',
          insistir: {
            texto: 'Do começo ao fim. Lá pelas 21h15 ouvi um estalo de vidro vindo da galeria. A Helena nem parou de falar, então achei que fosse um garçom desastrado.',
            efeito: { pista: 'p_estalo' }
          }
        },
        {
          id: 'i2',
          texto: 'Não discuti com ninguém esta noite.',
          insistir: { texto: 'Uma senhora não discute em público, detetive.' },
          contra: {
            pistas: ['p_discussao'],
            resposta: 'Discuti, sim! Aquele quadro é meu, eu só o emprestei. Quero de volta para vender e pagar as dívidas que meu marido deixou. Por que eu roubaria uma coisa que já é minha?'
          }
        },
        {
          id: 'i3',
          texto: 'Esse quadro sempre me deu azar.',
          insistir: { texto: 'Meu marido o comprou no ano em que perdemos o primeiro navio. Às 20h55 eu ainda posei ao lado dele para os jornais. Foi a última vez que o vi de verdade.' }
        }
      ]
    },
    {
      id: 'lucio',
      nome: 'Lúcio Ferraz',
      papel: 'Vigia noturno',
      bio: 'Doze anos de museu e nenhuma ocorrência. Esta noite, não para de olhar o celular. O crachá 07 é dele.',
      retrato: { tipo: 'bone', cor: '#2f4a5a' },
      desvios: [
        'Isso aí eu não sei explicar, senhor.',
        'Eu só cuido das portas.',
        'Pode perguntar para qualquer um: eu nunca dei problema.'
      ],
      falas: [
        {
          id: 'l1',
          texto: 'Das 21h10 às 21h30 fiz a ronda na Ala Leste. Tudo normal. Está no livro.',
          insistir: { texto: 'Ronda de sempre: porta, janelas, alarme. Tudo no lugar.' },
          contra: {
            pistas: ['p_estalo'],
            resposta: '…Eu não estava lá. Minha mulher entrou em trabalho de parto. Tranquei a galeria às 21h e, às 21h04, fui para o estacionamento falar com a maternidade. Só voltei às 21h26. Deixei a jaqueta, com o crachá, na sala da guarda. Escrevi a ronda no livro para não perder o emprego. Minha filha nasceu às 21h20, detetive.',
            efeito: { pista: 'p_ligacao' }
          }
        },
        {
          id: 'l2',
          texto: 'Ninguém mexe nas minhas coisas.',
          insistir: {
            texto: 'Quer dizer… quando saí, às 21h04, a moça do lenço vermelho estava sozinha na chapelaria, mexendo num tubo comprido, bem do lado da porta da sala da guarda. A chapeleira tinha ido ver o discurso.',
            efeito: { pista: 'p_viu_renata' }
          }
        },
        {
          id: 'l3',
          texto: 'Meu crachá ficou comigo a noite inteira.',
          insistir: { texto: 'Preso aqui no peito, como sempre. Com a foto para fora, que é o regulamento.' },
          contra: {
            pistas: ['p_jaqueta', 'p_ligacao'],
            resposta: 'A jaqueta… é, ficou na sala da guarda. Mas eu sempre prendo o crachá com a foto para fora. Se está virado, alguém mexeu nele.'
          }
        }
      ]
    },
    {
      id: 'renata',
      nome: 'Renata Coutinho',
      papel: 'Avaliadora da seguradora',
      bio: 'Avalia obras de arte para a seguradora do museu. Fala baixo, anota tudo e nunca tira o lenço vermelho de seda.',
      retrato: { tipo: 'lenco', cor: '#4a3a5e' },
      desvios: [
        'Isso é uma suposição, detetive, não uma prova.',
        'Eu avalio provas o dia inteiro. Essa não vale nada.',
        'Interessante. Mas irrelevante.'
      ],
      falas: [
        {
          id: 'rn1',
          texto: 'Durante o discurso, fiquei sentada na terceira fila.',
          insistir: { texto: 'Terceira fila, à esquerda. Discurso longo, mas educado.' },
          contra: {
            pistas: ['p_foto_2110', 'd_alibis'],
            resposta: 'Saí por alguns minutos para retocar a maquiagem. Desde quando isso é crime?'
          }
        },
        {
          id: 'rn2',
          texto: 'Não cheguei perto da chapelaria desde que deixei meu sobretudo, às 18h50.',
          insistir: { texto: 'Por que eu iria até lá? Meu sobretudo não ia fugir.' },
          contra: {
            pistas: ['p_viu_renata', 'd_tubo'],
            resposta: 'Eu… fui buscar um laudo no meu tubo. Só isso. Pode olhar: são plantas e papéis da seguradora.',
            efeito: { hotspot: 'h_tubo' }
          }
        },
        {
          id: 'rn3',
          texto: 'Às 19h examinei o quadro: era o original.',
          insistir: { texto: 'Conheço aquela tela melhor do que a própria dona. Fotografei cada pincelada no mês passado.' }
        }
      ]
    }
  ],

  /* ---------------- DEDUÇÕES (mural) ---------------- */
  deducoes: [
    { id: 'd_autentica', a: 'p_foto_2055', b: 'p_copia', nome: 'Original às 20h55', texto: 'Na foto das 20h55, a tela tem o craquelado no canto. A tela da moldura agora é lisa. A troca aconteceu depois das 20h55.' },
    { id: 'd_por_dentro', a: 'p_janela', b: 'p_cacos', nome: 'Quebrada por dentro', texto: 'Se alguém quebrasse a janela de fora, os cacos cairiam dentro da galeria. Estão todos no gramado: o vidro foi quebrado de dentro para fora.' },
    { id: 'd_encenacao', a: 'p_poeira', b: 'd_por_dentro', nome: 'Ninguém saiu pela janela', texto: 'A janela foi quebrada por dentro e ninguém pisou no peitoril. É encenação: o quadro não saiu por ali e ainda está no prédio.' },
    { id: 'd_hora_troca', a: 'p_registro', b: 'd_autentica', nome: 'A troca foi às 21h08', texto: 'Depois das 20h55, a galeria só foi aberta uma vez antes da descoberta: com o crachá 07, das 21h08 às 21h19. A troca aconteceu nesses onze minutos.' },
    { id: 'd_alibis', a: 'p_foto_2110', b: 'd_hora_troca', nome: 'Três no salão', texto: 'Às 21h10, no meio da troca, Helena estava no púlpito, Ivone na primeira fila e Bruno no bar. Nenhum dos três estava na galeria. Quem deixou a cadeira vazia na terceira fila?' },
    { id: 'd_cracha', a: 'p_ligacao', b: 'p_jaqueta', nome: 'Crachá usado por outra pessoa', texto: 'Às 21h08, Lúcio falava com a maternidade no estacionamento, e o crachá estava na jaqueta, na sala da guarda. Alguém o pegou, abriu a galeria e o devolveu com pressa, virado ao contrário.' },
    { id: 'd_preparo', a: 'p_semanas', b: 'p_reavaliacao', nome: 'Uma cópia planejada', texto: 'A cópia levou semanas e exigiu fotos detalhadas do original. Só uma pessoa passou uma semana fotografando cada centímetro do quadro: Renata.' },
    { id: 'd_tubo', a: 'p_chapelaria', b: 'p_viu_renata', nome: 'O tubo da Renata', texto: 'O tubo comprido que Renata mexia às 21h04 é o nº 17, guardado na chapelaria desde as 18h50, ao lado da sala da guarda. Grande o bastante para uma tela enrolada.' }
  ],

  /* ---------------- LINHA DO TEMPO (na ordem certa) ---------------- */
  linha: {
    requer: ['d_hora_troca', 'd_cracha'],
    eventos: [
      { id: 'e1', hora: '18h50', texto: 'Renata deixa o sobretudo e um tubo de desenho na chapelaria' },
      { id: 'e2', hora: '19h00', texto: 'Renata examina o quadro para a seguradora' },
      { id: 'e3', hora: '20h30', texto: 'Ivone e Helena discutem no corredor' },
      { id: 'e4', hora: '20h55', texto: 'O fotógrafo registra Ivone ao lado do quadro original' },
      { id: 'e5', hora: '21h00', texto: 'A galeria é trancada e começa o discurso' },
      { id: 'e6', hora: '21h04', texto: 'Lúcio sai para falar com a maternidade' },
      { id: 'e7', hora: '21h08', texto: 'Alguém abre a galeria com o crachá 07' },
      { id: 'e8', hora: '21h15', texto: 'Um estalo de vidro vem da galeria' },
      { id: 'e9', hora: '22h10', texto: 'Helena descobre a cópia na moldura' }
    ]
  },

  /* ---------------- ACUSAÇÃO ---------------- */
  acusacao: {
    pergunta: 'Quem trocou A Dama do Farol?',
    culpado: 'renata',
    prova: 'p_tubo',
    como: [
      { id: 'k1', certo: true, texto: 'Pegou o crachá do vigia na sala da guarda, trocou o quadro pela cópia durante o discurso, quebrou a janela por dentro para simular um ladrão de fora e escondeu a tela original no tubo da chapelaria.' },
      { id: 'k2', texto: 'Entrou pela janela do jardim, trocou o quadro e fugiu pelo mesmo caminho.', erro: 'Os cacos estão do lado de fora e a poeira do peitoril está intacta. Ninguém passou pela janela.' },
      { id: 'k3', texto: 'Trocou o quadro às 19h, durante a avaliação, e passou o resto da noite no salão.', erro: 'A foto das 20h55 mostra o craquelado da tela original. Às 19h o quadro ainda era o verdadeiro.' },
      { id: 'k4', texto: 'Subornou o vigia para abrir a galeria e dividir o dinheiro do quadro.', erro: 'Lúcio estava no estacionamento, ao telefone com a maternidade. O crachá dele foi usado sem que ele soubesse.' }
    ],
    errosSuspeito: {
      helena: 'A foto das 21h10 mostra Helena no púlpito, diante de duzentas pessoas, bem no meio da troca.',
      bruno: 'Bruno esteve na galeria antes das 20h55, quando o quadro ainda era o original. Às 21h10, a foto o mostra no bar do salão.',
      ivone: 'Ivone está na primeira fila na foto das 21h10. E ninguém rouba o que já é seu.',
      lucio: 'Das 21h04 às 21h26, Lúcio estava no estacionamento, falando com a maternidade. Ele mentiu no livro de ronda, mas por medo de perder o emprego.'
    },
    erroProva: 'Essa pista mostra que algo está errado, mas não liga o acusado ao quadro verdadeiro. Onde está a tela original?'
  },

  final: {
    titulo: 'Caso encerrado',
    paragrafos: [
      'Diante do tubo aberto, Renata Coutinho ajeita o lenço vermelho e, pela primeira vez na noite, não tem nada a anotar.',
      'No mês passado, ela fotografou cada centímetro de A Dama do Farol e encomendou a cópia. Esta noite, trouxe a cópia enrolada num tubo de desenho e o deixou na chapelaria às 18h50, ao lado da sala da guarda.',
      'Às 21h04, quando o vigia saiu correndo para atender a maternidade, ela pegou o crachá 07 na jaqueta dele. Abriu a galeria às 21h08, trocou as telas e, às 21h15, quebrou a janela por dentro para que todos procurassem um ladrão no jardim.',
      'Às 21h19 devolveu o crachá, com a foto virada para dentro, e guardou o original no tubo nº 17. Na manhã seguinte, sairia com ele debaixo do braço, como sempre. Só não contava com uma foto das 20h55 e com uma janela que caiu para o lado errado.',
      'A garoa continua. Em Porto Cinza, até as obras-primas guardam segredos.'
    ],
    licao: 'Você testou a hipótese óbvia (o ladrão fugiu pela janela) contra os fatos e a descartou. Depois, fixou o horário da troca, eliminou suspeitos pelas fotos e desconfiou de um registro escrito que parecia confirmar tudo.'
  },

  /* ---------------- DICAS DO PARCEIRO ---------------- */
  dicas: [
    { feito: j => j.tem('p_copia') && j.tem('p_foto_2055'), vago: 'Comece pelo quadro. Compare o que está na moldura com o que alguém registrou mais cedo.', direto: 'Em Cenas, na Galeria, examine A Dama do Farol. Depois, no Salão, examine a câmera do fotógrafo.' },
    { feito: j => j.tem('d_autentica'), vago: 'A foto e a tela da moldura não mostram a mesma coisa.', direto: 'No Mural, ligue a “Foto das 20h55” ao “O quadro na moldura”.' },
    { feito: j => j.tem('d_encenacao'), vago: 'A janela quebrada parece óbvia demais. Repare de que lado caiu o vidro.', direto: 'Na Galeria, examine a janela, o jardim e o peitoril. No Mural, ligue “Janela quebrada” a “Cacos no gramado” e depois ligue o resultado ao “Peitoril empoeirado”.' },
    { feito: j => j.tem('d_hora_troca'), vago: 'Se a troca foi depois das 20h55, quem abriu aquela porta?', direto: 'Na Galeria, examine o painel de crachá. No Mural, ligue o “Registro da porta” à dedução “Original às 20h55”.' },
    { feito: j => j.tem('d_alibis'), vago: 'Com o horário da troca, procure quem estava longe da galeria.', direto: 'No Salão, examine o notebook da imprensa. No Mural, ligue a “Foto do discurso, 21h10” à dedução “A troca foi às 21h08”.' },
    { feito: j => j.tem('p_estalo'), vago: 'Alguém sentado bem perto da galeria pode ter ouvido algo.', direto: 'Em Suspeitos, escolha a Ivone e clique em “Insistir” na fala sobre a primeira fila.' },
    { feito: j => j.quebrou('l1'), vago: 'O livro de ronda descreve uma noite tranquila demais.', direto: 'Em Suspeitos, na fala do Lúcio sobre a ronda, clique em “Apresentar pista” e mostre o “Depoimento: o estalo”.' },
    { feito: j => j.tem('d_cracha'), vago: 'Se o vigia estava lá fora, onde estava o crachá dele?', direto: 'Na Chapelaria, examine a jaqueta do vigia. No Mural, ligue a “Jaqueta do vigia” ao “Depoimento: a maternidade”.' },
    { feito: j => j.tem('p_viu_renata'), vago: 'O vigia passou pela chapelaria quando saiu. Talvez tenha visto alguém.', direto: 'Em Suspeitos, escolha o Lúcio e clique em “Insistir” na fala “Ninguém mexe nas minhas coisas”.' },
    { feito: j => j.tem('p_tubo'), vago: 'Um objeto comprido, deixado cedo na chapelaria. Quem é a dona dele?', direto: 'Na Chapelaria, examine a lista. Ligue a “Lista da chapelaria” ao “Depoimento: a chapelaria”, mostre a dedução à Renata na fala sobre a chapelaria e examine o tubo nº 17.' },
    { feito: j => j.linhaOk(), vago: 'Organize a noite: a chegada, a avaliação, a discussão, a foto, o discurso e a troca.', direto: 'Na Linha do tempo: o tubo chega à chapelaria antes da avaliação; a discussão vem antes da foto; a galeria é trancada; Lúcio sai; o crachá abre a porta; o estalo; a descoberta.' },
    { feito: j => j.resolvido(), vago: 'Você já tem tudo. Quem trocou o quadro, como e onde está o original?', direto: 'Acuse a Renata: o crachá do vigia, a janela quebrada por dentro e o tubo nº 17.' }
  ]
};
