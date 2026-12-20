/* Caso Nº 003 — "Frequência Morta". Só dados: o motor (../js/motor.js) lê este objeto.
   Solução (não conte aos alunos!): Dante Rocha gravou às 23h50 uma fala (com o jogo ainda 1 a 1) e
   montou um bloco de 25 minutos de músicas. Às 0h20 pôs o bloco no ar, subiu do 11º ao 12º pela escada
   recém-pintada, golpeou Augusto Ramos com o microfone antigo do escritório, largou a arma sob a lona
   dos pintores e voltou ao estúdio antes das 0h45, deixando pegadas de tinta no carpete.
   Motivo: Augusto ia levar ao advogado a fraude dos sorteios (todos os ganhadores moram no endereço de Dante).
   Prova decisiva: o cartucho do bloco 0h20, gravado às 23h50.
   Técnicas: álibi forjado e fonte questionável (a voz "ao vivo"), registros automáticos contra depoimentos,
   padrão escondido (endereço repetido), deduções em cadeia. Formato: veja o comentário de caso-001.js. */
window.CASO = {
  id: '003',
  titulo: 'Frequência Morta',
  vitima: 'Augusto Ramos',
  cidade: 'Porto Cinza',
  dificuldade: 'Difícil',

  introducao: {
    titulo: 'Rádio Maré FM, 1h25',
    paragrafos: [
      'Uma neblina grossa engoliu Porto Cinza. Do 12º andar do Edifício Atlântico, não se vê nem a rua.',
      'Augusto Ramos, dono da Rádio Maré FM, foi encontrado morto no escritório à 1h10, pela jornalista do plantão.',
      'Às 0h35, milhares de ouvintes escutavam Dante Rocha ao vivo no Madrugada Sem Fim, comentando o jogo. É o álibi mais famoso da cidade.',
      'Quatro pessoas estavam no prédio. Uma delas transformou a madrugada em silêncio, e vai jurar que você ouviu tudo pelo rádio.'
    ]
  },

  parceiro: {
    nome: 'Sargento Teco',
    retrato: { tipo: 'sargento', cor: '#5a6b85' },
    boasVindas: 'Prédio fechado, elevador registrando tudo e uma escada com tinta fresca. Isso aqui fala mais que locutor, detetive. Escute com atenção.'
  },

  /* ---------------- PISTAS ---------------- */
  pistas: {
    p_legista: { nome: 'Anotação da perícia', tipo: 'documento', texto: '“Golpe com objeto pesado na cabeça. Morte entre 0h20 e 0h40.”' },
    p_agenda: { nome: 'Agenda do Augusto', tipo: 'documento', texto: 'Na página de segunda-feira: “9h — advogado. Levar a lista dos sorteios. Chega de fazer vista grossa.”' },
    p_ficha: { nome: 'Ficha de funcionário', tipo: 'documento', texto: 'Na gaveta aberta, a ficha de Dante Rocha, locutor desde 2006. Endereço: Rua das Gaivotas, 40.' },
    p_janela: { nome: 'Janela aberta', tipo: 'objeto', texto: 'A janela do 12º andar está aberta para a neblina. No parapeito, uma camada de sereno intacta, sem marca de mão ou de sapato.' },
    p_carta: { nome: 'Carta da Rádio Litoral', tipo: 'documento', texto: 'Proposta de emprego da Rádio Litoral para Gilda Sampaio. Na margem, com a letra de Augusto: “Traidora. Vou processar.”' },
    p_prateleira: { nome: 'Prateleira dos troféus', tipo: 'objeto', texto: 'Entre troféus e discos de ouro, um suporte vazio com uma plaqueta: “Microfone da primeira transmissão, 1952”.' },
    p_logger: { nome: 'Fita de controle', tipo: 'documento', texto: 'A rádio grava tudo o que vai ao ar. Transcrição das 0h35, voz de Dante: “…e o clássico segue empatado, um a um, gente! Torçam comigo!”' },
    p_pegadas: { nome: 'Manchas no carpete', tipo: 'objeto', texto: 'Marcas de tinta cinza no carpete do estúdio, da porta até a cadeira do locutor.' },
    p_sorteio: { nome: 'Ganhadores dos sorteios', tipo: 'documento', texto: 'No quadro de cortiça, os ganhadores dos sorteios do programa nos últimos seis meses: seis nomes diferentes, todos com o mesmo endereço, Rua das Gaivotas, 40.' },
    p_fita: { nome: 'Cartucho do bloco 0h20', tipo: 'objeto', texto: 'Na gaveta da mesa de som, um cartucho com a etiqueta “Bloco 0h20–0h45 · músicas + fala · gravado 23h50”, na letra de Dante.' },
    p_elevador: { nome: 'Registro do elevador', tipo: 'documento', texto: 'Impressão automática: “23h05 · 11º → térreo. 0h15 · 12º → térreo. 0h50 · térreo → 12º. 1h08 · 11º → 12º. 1h12 · 12º → 11º.” Nenhuma outra viagem.' },
    p_placar: { nome: 'Telex de esportes', tipo: 'documento', texto: '“FINAL — Porto Cinza 2 x 1 Atlético do Sul. Gol da vitória às 23h52.”' },
    p_linha3: { nome: 'Registro da central telefônica', tipo: 'documento', texto: 'Linha 3 (redação): ligação para a Rede Nacional das 0h18 às 0h42.' },
    p_placa: { nome: 'Placa na escada', tipo: 'objeto', texto: 'Na porta da escada: “INTERDITADA — PINTURA FRESCA. Término: 23h.”' },
    p_microfone: { nome: 'Embaixo da lona', tipo: 'objeto', texto: 'No patamar da escada, embaixo da lona dos pintores: um microfone antigo de metal, muito pesado, com uma mancha escura na base.' },
    p_degraus: { nome: 'Degraus pintados', tipo: 'objeto', texto: 'A tinta cinza dos degraus está marcada por pegadas que sobem e descem, só no lance entre o 11º e o 12º andar.' },
    p_recibo: { nome: 'Recibo da farmácia', tipo: 'documento', texto: 'Farmácia 24 Horas Central, a dez minutos do prédio: remédio para o coração, pago às 0h32.' },
    p_camera: { nome: 'Câmera da portaria', tipo: 'documento', texto: 'Imagens da câmera da portaria, no térreo: Nestor dormindo na cadeira às 0h20, às 0h30 e às 0h40.' }
  },

  /* ---------------- CENAS ---------------- */
  cenas: [
    {
      id: 'escritorio',
      nome: 'Escritório do Augusto (12º)',
      texto: 'A neblina entra pela janela aberta e apaga as luzes da cidade. Sobre a mesa, papéis em ordem demais para uma noite de briga.',
      hotspots: [
        { id: 'h_janela', x: 4, y: 8, w: 38, h: 45, rotulo: 'Janela aberta', pista: 'p_janela' },
        { id: 'h_agenda', x: 56, y: 40, w: 15, h: 9, rotulo: 'Agenda na mesa', pista: 'p_agenda' },
        { id: 'h_carta', x: 73, y: 40, w: 13, h: 9, rotulo: 'Carta aberta', pista: 'p_carta' },
        { id: 'h_pasta', x: 88, y: 54, w: 20, h: 10, rotulo: 'Gaveta aberta', pista: 'p_ficha' },
        { id: 'h_pericia', x: 40, y: 64, w: 15, h: 15, rotulo: 'Prancheta da perícia', pista: 'p_legista' },
        { id: 'h_prateleira', x: 120, y: 22, w: 34, h: 16, rotulo: 'Prateleira dos troféus', pista: 'p_prateleira' }
      ],
      arte: `
<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Escritório no 12º andar: janela aberta para a neblina, mesa com agenda, carta e gaveta aberta, prancheta da perícia no chão e estante de troféus com um suporte vazio">
  <defs>
    <linearGradient id="c3e-parede" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16120f"/><stop offset="1" stop-color="#27201a"/></linearGradient>
    <linearGradient id="c3e-nevoa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4656"/><stop offset="1" stop-color="#1b2433"/></linearGradient>
    <radialGradient id="c3e-abajur" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#f2c46b" stop-opacity=".45"/><stop offset="1" stop-color="#f2c46b" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="160" height="64" fill="url(#c3e-parede)"/>
  <g stroke="#1e1813" stroke-width="1.1">${Array.from({ length: 20 }, (_, i) => `<path d="M${i * 8 + 4} 0 V64"/>`).join('')}</g>
  <rect y="64" width="160" height="26" fill="#100c09"/>
  <ellipse cx="86" cy="79" rx="44" ry="8" fill="#1d2a44" opacity=".55"/>
  <!-- janela aberta com neblina e luzes borradas -->
  <rect x="7" y="9" width="32" height="39" fill="url(#c3e-nevoa)"/>
  <g fill="#f2c46b" opacity=".25">${[[12, 38], [17, 41], [24, 37], [30, 42], [35, 39], [20, 44]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4"/>`).join('')}</g>
  <rect x="7" y="9" width="32" height="39" fill="#c9d3df" opacity=".12"/>
  <path d="M8 20 q8 -3 15 0 t15 0 M8 31 q8 -3 15 0 t15 0" stroke="#c9d3df" stroke-width="1.4" fill="none" opacity=".18"/>
  <rect x="7" y="9" width="32" height="39" fill="none" stroke="#3a2a1a" stroke-width="1.5"/>
  <path d="M23 9 V48" stroke="#3a2a1a" stroke-width="1"/>
  <polygon points="23,9 33,12 33,45 23,48" fill="#1b2433" stroke="#3a2a1a" stroke-width=".8" opacity=".9"/>
  <rect x="4" y="48" width="38" height="3" fill="#4a3220"/>
  <g fill="#cfe0f5" opacity=".55">${Array.from({ length: 16 }, (_, i) => `<circle cx="${(6 + i * 2.2).toFixed(1)}" cy="${48.6 + (i % 2) * .7}" r=".3"/>`).join('')}</g>
  <!-- quadro da rádio na parede -->
  <rect x="52" y="12" width="26" height="14" fill="#0e1624" stroke="#8a6a2c" stroke-width=".8"/>
  <text x="65" y="18.5" font-size="3.2" text-anchor="middle" font-family="Georgia, serif" fill="#f2c46b">MARÉ FM</text>
  <text x="65" y="23" font-size="2.2" text-anchor="middle" font-family="monospace" fill="#9fc0e8">98.7 · desde 1952</text>
  <!-- mesa -->
  <rect x="50" y="48" width="64" height="4" fill="#4a3220"/><rect x="52" y="52" width="60" height="12" fill="#2b1c12"/>
  <path d="M54 64 V72 M110 64 V72" stroke="#2b1c12" stroke-width="2"/>
  <!-- agenda aberta -->
  <path d="M58 46.6 l6 -2.6 l6 2.6 v1.6 l-6 -2.4 l-6 2.4z" fill="#efe7d3" stroke="#9d9380" stroke-width=".3"/>
  <path d="M59 45 l5 -2.2 l5 2.2" stroke="#3a3a6b" stroke-width=".25" fill="none"/>
  <rect x="57.6" y="47" width="12.8" height="1.4" fill="#6b2f2a"/>
  <!-- carta -->
  <rect x="75" y="43.4" width="9" height="5.4" fill="#e6dcc2" transform="rotate(-7 79.5 46)"/>
  <path d="M76.4 44.8 h6 M76.4 46 h5 M76.4 47.2 h4" stroke="#3a3a6b" stroke-width=".3" transform="rotate(-7 79.5 46)"/>
  <path d="M82 47.6 l1.6 -.6" stroke="#b8332c" stroke-width=".5" transform="rotate(-7 79.5 46)"/>
  <!-- abajur -->
  <path d="M106 48 V40" stroke="#8a6a2c" stroke-width=".8"/><path d="M102 40 h8 l-2 -5 h-4z" fill="#2f5a3a"/>
  <ellipse cx="106" cy="48" rx="18" ry="6" fill="url(#c3e-abajur)"/>
  <!-- gaveta aberta com a pasta -->
  <rect x="89" y="55" width="18" height="8" fill="#3a2516" stroke="#1a100a" stroke-width=".5"/>
  <rect x="91" y="53.4" width="12" height="3" fill="#c9a85a"/>
  <rect x="92.6" y="52.4" width="8" height="2" fill="#efe7d3"/>
  <circle cx="98" cy="61" r=".6" fill="#c9a85a"/>
  <!-- cadeira tombada -->
  <path d="M116 74 l10 -6 l3 4 l-10 6z" fill="#2a1d14"/><path d="M126 68 l6 -9" stroke="#2a1d14" stroke-width="1.6"/>
  <!-- contorno de giz -->
  <path d="M66 78 q4 -3 9 -2 l6 -2 q3 0 2 2 l-5 2 l9 1 q3 1 0 2 l-10 0 l-4 3 q-2 1 -2 -1 l2 -2 q-6 0 -7 -3z" fill="none" stroke="#e8e8e8" stroke-width=".55" stroke-dasharray="1.2 .7" opacity=".75"/>
  <!-- prancheta da perícia no chão -->
  <rect x="43" y="67" width="9" height="10" fill="#c9a85a" transform="rotate(14 47.5 72)"/>
  <rect x="44" y="68.6" width="7" height="7" fill="#efe7d3" transform="rotate(14 47.5 72)"/>
  <path d="M45 70.4 h4.6 M45 72 h4.6 M45 73.6 h3" stroke="#6b5a3a" stroke-width=".3" transform="rotate(14 47.5 72)"/>
  <!-- estante de troféus -->
  <rect x="120" y="8" width="36" height="56" fill="#24170e" stroke="#3a2a1a" stroke-width=".8"/>
  <g fill="#4a3220">${[22, 38, 52].map(y => `<rect x="120" y="${y}" width="36" height="1.6"/>`).join('')}</g>
  ${[124, 131].map(x => `<circle cx="${x + 2.5}" cy="15" r="3" fill="#0b0b0b" stroke="#c9a85a" stroke-width=".6"/><circle cx="${x + 2.5}" cy="15" r=".8" fill="#c9a85a"/>`).join('')}
  <rect x="140" y="11" width="12" height="9" fill="#1b2433" stroke="#8a6a2c" stroke-width=".5"/>
  <path d="M124 38 h4 v-2 h-1 v-4 q2 -1 2 -4 h-6 q0 3 2 4 v4 h-1z" fill="#c9a85a"/>
  <rect x="133" y="35.6" width="7" height="2.4" fill="#5a4630"/>
  <path d="M136.5 35.6 v-5" stroke="#8a8f99" stroke-width=".5" stroke-dasharray=".6 .5"/>
  <rect x="133.4" y="36.3" width="6.2" height="1" fill="#c9a85a"/>
  <path d="M145 38 h5 v-1.4 h-1.2 l1 -7 h-3.6 l1 7 h-1.2z" fill="#9fc0e8" opacity=".7"/>
  <g>${Array.from({ length: 10 }, (_, i) => `<rect x="${122 + i * 3.2}" y="${42 + (i % 2)}" width="2.4" height="${9 - (i % 2)}" fill="${['#3a4a6b', '#6b2f2a', '#8a6a2c', '#2f5a3a'][i % 4]}"/>`).join('')}</g>
</svg>`
    },
    {
      id: 'estudio',
      nome: 'Estúdio do Madrugada (11º)',
      texto: 'Espuma acústica nas paredes, a luz vermelha de NO AR ainda acesa e o cheiro de café frio. Daqui sai a voz que a cidade escuta de madrugada.',
      hotspots: [
        { id: 'h_logger', x: 4, y: 16, w: 26, h: 44, rotulo: 'Gravador de controle', pista: 'p_logger' },
        { id: 'h_sorteio', x: 34, y: 8, w: 26, h: 26, rotulo: 'Quadro de cortiça', pista: 'p_sorteio' },
        { id: 'h_pegadas', x: 100, y: 68, w: 46, h: 16, rotulo: 'Carpete', pista: 'p_pegadas' },
        { id: 'h_cartucho', x: 50, y: 55, w: 18, h: 9, rotulo: 'Gaveta da mesa de som', pista: 'p_fita', oculto: true }
      ],
      arte: `
<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Estúdio de rádio: gravador de rolo à esquerda, quadro de cortiça com papéis, mesa de som com microfone e luz de no ar, cadeira do locutor e porta à direita; manchas cinzentas no carpete">
  <defs>
    <pattern id="c3s-espuma" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#151b26"/><path d="M0 3 L3 0 L6 3 L3 6Z" fill="#1b2230"/></pattern>
    <radialGradient id="c3s-noar" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#ff5a4f" stop-opacity=".6"/><stop offset="1" stop-color="#ff5a4f" stop-opacity="0"/></radialGradient>
    <filter id="c3s-glow"><feGaussianBlur stdDeviation=".7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <rect width="160" height="66" fill="url(#c3s-espuma)"/>
  <rect y="66" width="160" height="24" fill="#1a1f29"/>
  <rect y="66" width="160" height="24" fill="#000" opacity=".25"/>
  <!-- luz NO AR -->
  <ellipse cx="80" cy="7" rx="16" ry="7" fill="url(#c3s-noar)"/>
  <g filter="url(#c3s-glow)"><rect x="72" y="4" width="16" height="6" rx="1" fill="#3a0d0b" stroke="#ff5a4f" stroke-width=".5"/>
  <text x="80" y="8.5" font-size="3.4" text-anchor="middle" font-family="monospace" font-weight="700" fill="#ff8a80">NO AR</text></g>
  <!-- gravador de controle (rolo) com a transcrição -->
  <rect x="6" y="18" width="22" height="40" rx="1" fill="#2a2f39" stroke="#4a5160" stroke-width=".5"/>
  ${[24, 36].map(y => `<circle cx="17" cy="${y}" r="5" fill="#0b0d11" stroke="#8a8f99" stroke-width=".5"/><circle cx="17" cy="${y}" r="1.2" fill="#8a8f99"/><path d="M17 ${y - 4} v8 M13 ${y} h8" stroke="#3c414c" stroke-width=".4"/>`).join('')}
  <rect x="9" y="44" width="16" height="3" fill="#0e2a1b"/><path d="M10 45.5 h9" stroke="#5fe08a" stroke-width=".4"/>
  <rect x="10" y="48.6" width="12" height="8" fill="#efe7d3" transform="rotate(-4 16 52)"/>
  <path d="M11.4 50.4 h9 M11.4 52 h8 M11.4 53.6 h9 M11.4 55.2 h6" stroke="#6b5a3a" stroke-width=".3" transform="rotate(-4 16 52)"/>
  <!-- quadro de cortiça -->
  <rect x="36" y="10" width="22" height="22" fill="#8a6a44" stroke="#3a2a1a" stroke-width=".8"/>
  <text x="47" y="14" font-size="2.2" text-anchor="middle" font-family="monospace" fill="#1b1712">GANHADORES</text>
  ${Array.from({ length: 6 }, (_, i) => { const x = 38 + (i % 3) * 6.6, y = 16 + Math.floor(i / 3) * 7.6; return `<rect x="${x}" y="${y}" width="5.4" height="6.2" fill="#efe7d3" transform="rotate(${(i % 2 ? 4 : -3)} ${x + 2.7} ${y + 3})"/><path d="M${x + .8} ${y + 2} h3.6 M${x + .8} ${y + 3.4} h3" stroke="#6b5a3a" stroke-width=".25"/><circle cx="${x + 2.7}" cy="${y + .6}" r=".5" fill="#b8332c"/>`; }).join('')}
  <!-- mesa de som -->
  <rect x="38" y="48" width="84" height="3.4" fill="#3a3f48"/>
  <rect x="40" y="51.4" width="80" height="14" fill="#232830"/>
  <g>${Array.from({ length: 14 }, (_, i) => `<rect x="${44 + i * 5}" y="44" width="1" height="4" fill="#0b0d11"/><rect x="${43.2 + i * 5}" y="${44.6 + (i * 7) % 3}" width="2.6" height="1.2" fill="${i % 4 ? '#c9c1ad' : '#f2c46b'}"/>`).join('')}</g>
  <rect x="98" y="42" width="18" height="6" rx=".6" fill="#2a2f39" stroke="#4a5160" stroke-width=".4"/>
  ${[101, 105, 109, 113].map(x => `<circle cx="${x}" cy="45" r="1" fill="#0b0d11" stroke="#5fe08a" stroke-width=".3"/>`).join('')}
  <!-- gaveta da mesa (cartuchos) -->
  <rect x="52" y="57" width="14" height="6" fill="#2a2f39" stroke="#14161b" stroke-width=".5"/>
  <rect x="56.5" y="59.2" width="5" height="1.2" rx=".5" fill="#8a8f99"/>
  <!-- braço do microfone -->
  <path d="M86 48 L90 34 L82 26" stroke="#8a8f99" stroke-width=".9" fill="none"/>
  <rect x="78" y="23" width="5" height="8" rx="2.4" fill="#1b1f27" stroke="#8a8f99" stroke-width=".5" transform="rotate(-30 80.5 27)"/>
  <!-- xícara de café -->
  <path d="M72 45 h4 l-.5 3 h-3z" fill="#e9dcbc"/><path d="M76 45.8 q1.4 .6 0 1.6" stroke="#e9dcbc" stroke-width=".5" fill="none"/>
  <!-- cadeira do locutor -->
  <path d="M94 54 h12 v14 h-12z" fill="#1b1f27" stroke="#3c414c" stroke-width=".5"/>
  <path d="M95 68 h10 v2 h-10z" fill="#2a2f39"/><path d="M100 70 v8 M94 79 h12" stroke="#3c414c" stroke-width="1.2"/>
  <!-- porta do estúdio -->
  <rect x="132" y="16" width="22" height="50" fill="#2a2f39" stroke="#4a5160" stroke-width=".8"/>
  <rect x="136" y="21" width="14" height="9" fill="#0b1422" stroke="#4a5160" stroke-width=".5"/>
  <circle cx="135.4" cy="42" r=".9" fill="#c9a85a"/>
  <text x="143" y="14" font-size="2.4" text-anchor="middle" font-family="monospace" fill="#8d9bb0">ESTÚDIO A</text>
  <!-- pegadas de tinta cinza no carpete, da porta até a cadeira -->
  <g fill="#9a9fa8" opacity=".55">${[[141, 80], [136, 77], [131, 80], [126, 76.4], [121, 79.4], [116, 75.6], [111, 78.6], [106, 75]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="1.9" ry=".9" transform="rotate(${i % 2 ? -12 : 8} ${x} ${y})"/>`).join('')}</g>
</svg>`
    },
    {
      id: 'corredor',
      nome: 'Corredor do 11º andar',
      texto: 'Um corredor estreito liga o estúdio, a redação e a escada. Do alto-falante no teto sai, baixinho, a programação da rádio.',
      hotspots: [
        { id: 'h_elevador', x: 33, y: 30, w: 15, h: 22, rotulo: 'Painel do elevador', pista: 'p_elevador' },
        { id: 'h_telex', x: 53, y: 40, w: 27, h: 20, rotulo: 'Telex da redação', pista: 'p_placar' },
        { id: 'h_pabx', x: 83, y: 22, w: 18, h: 24, rotulo: 'Central telefônica', pista: 'p_linha3' },
        { id: 'h_placa', x: 113, y: 8, w: 32, h: 14, rotulo: 'Placa na escada', pista: 'p_placa' },
        { id: 'h_degraus', x: 118, y: 26, w: 22, h: 36, rotulo: 'Degraus da escada', pista: 'p_degraus', oculto: true },
        { id: 'h_lona', x: 128, y: 64, w: 30, h: 18, rotulo: 'Lona dos pintores', pista: 'p_microfone' }
      ],
      arte: `
<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Corredor: porta do elevador com painel e impressora, porta de vidro da redação com um telex, central telefônica na parede e a porta da escada com placa de interditada, degraus pintados e uma lona no chão">
  <defs>
    <linearGradient id="c3c-parede" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#151c28"/><stop offset="1" stop-color="#222b3b"/></linearGradient>
    <radialGradient id="c3c-teto" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#e9dcbc" stop-opacity=".28"/><stop offset="1" stop-color="#e9dcbc" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="160" height="66" fill="url(#c3c-parede)"/>
  <rect y="66" width="160" height="24" fill="#191d24"/>
  <g stroke="#11141a" stroke-width=".4">${[70, 75, 82].map(y => `<path d="M0 ${y} H160"/>`).join('')}</g>
  <ellipse cx="70" cy="2" rx="40" ry="22" fill="url(#c3c-teto)"/>
  <!-- alto-falante do teto -->
  <circle cx="70" cy="3.4" r="2.6" fill="#2a2f39" stroke="#8a8f99" stroke-width=".4"/>
  <g stroke="#8a8f99" stroke-width=".3"><path d="M68.4 2.6 h3.2 M68 3.6 h4 M68.4 4.6 h3.2"/></g>
  <!-- elevador -->
  <rect x="6" y="16" width="26" height="50" fill="#3c414c" stroke="#5a616e" stroke-width=".8"/>
  <path d="M19 16 V66" stroke="#2a2f39" stroke-width=".8"/>
  <rect x="13" y="10" width="12" height="4.6" rx=".6" fill="#0b0d11"/>
  <text x="19" y="13.6" font-size="3.2" text-anchor="middle" font-family="monospace" fill="#f2c46b">11</text>
  <!-- painel com impressora do registro -->
  <rect x="35" y="32" width="11" height="18" rx="1" fill="#2a2f39" stroke="#4a5160" stroke-width=".5"/>
  <circle cx="40.5" cy="36" r="1.2" fill="#0b0d11" stroke="#f2c46b" stroke-width=".3"/>
  <circle cx="40.5" cy="40" r="1.2" fill="#0b0d11" stroke="#8a8f99" stroke-width=".3"/>
  <rect x="36.6" y="43" width="7.8" height="1.4" fill="#0b0d11"/>
  <path d="M37.2 44.4 h6.6 l-.4 6.6 h-5.8z" fill="#efe7d3"/>
  <path d="M38 46 h5 M38 47.3 h4 M38 48.6 h5" stroke="#6b5a3a" stroke-width=".25"/>
  <!-- porta de vidro da redação com o telex -->
  <rect x="52" y="16" width="28" height="50" fill="#0f1a28" stroke="#4a5160" stroke-width=".8"/>
  <rect x="52" y="16" width="28" height="50" fill="#9fc0e8" opacity=".06"/>
  <text x="66" y="22" font-size="2.6" text-anchor="middle" font-family="monospace" fill="#9fc0e8">REDAÇÃO</text>
  <rect x="54" y="52" width="24" height="2" fill="#4a3220"/>
  <rect x="57" y="45" width="16" height="7" rx="1" fill="#5a616e" stroke="#2a2f39" stroke-width=".5"/>
  <path d="M60 45 V40 h10 V45" fill="#efe7d3"/>
  <path d="M61 41.4 h8 M61 42.8 h6" stroke="#3a3a6b" stroke-width=".3"/>
  <g fill="#1b1f27">${Array.from({ length: 6 }, (_, i) => `<rect x="${58.4 + i * 2.3}" y="48.6" width="1.6" height="1.2"/>`).join('')}</g>
  <path d="M73 47 l4 6 l-3 4" stroke="#efe7d3" stroke-width=".7" fill="none"/>
  <!-- central telefônica -->
  <rect x="85" y="24" width="14" height="20" rx="1" fill="#3a3326" stroke="#5a4630" stroke-width=".6"/>
  <g>${Array.from({ length: 12 }, (_, i) => `<circle cx="${88 + (i % 4) * 2.7}" cy="${28 + Math.floor(i / 4) * 3}" r=".7" fill="${i === 2 ? '#f2c46b' : '#0b0d11'}"/>`).join('')}</g>
  <rect x="87" y="37" width="10" height="5" fill="#efe7d3"/>
  <path d="M88 38.4 h8 M88 39.8 h6" stroke="#6b5a3a" stroke-width=".25"/>
  <path d="M92 44 q-2 6 3 10" stroke="#1b1f27" stroke-width=".6" fill="none"/>
  <!-- porta da escada, aberta, com placa e degraus pintados -->
  <rect x="114" y="10" width="30" height="10" rx="1" fill="#f2c46b"/>
  <path d="M114 10 l4 0 l-4 4z M144 20 l-4 0 l4 -4z" fill="#1b1712"/>
  <text x="129" y="14.4" font-size="2.7" text-anchor="middle" font-family="monospace" font-weight="700" fill="#1b1712">INTERDITADA</text>
  <text x="129" y="18" font-size="2.2" text-anchor="middle" font-family="monospace" fill="#1b1712">PINTURA FRESCA</text>
  <rect x="118" y="24" width="22" height="42" fill="#0b0e14"/>
  <g>${Array.from({ length: 7 }, (_, i) => `<rect x="${119 + i * .6}" y="${58 - i * 5}" width="${20 - i * 1.2}" height="4" fill="#6f747d"/><rect x="${119 + i * .6}" y="${58 - i * 5}" width="${20 - i * 1.2}" height=".8" fill="#9a9fa8"/>`).join('')}</g>
  <g fill="#3c414c" opacity=".8">${[[123, 59.6], [131, 54.6], [125, 49.6], [133, 44.6], [126, 39.6], [132, 34.6]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.6" ry=".7"/>`).join('')}</g>
  <polygon points="140,24 148,21 148,69 140,66" fill="#2a2f39" stroke="#4a5160" stroke-width=".5"/>
  <!-- latas de tinta e lona -->
  <rect x="110" y="70" width="6" height="7" rx=".6" fill="#8a8f99"/><ellipse cx="113" cy="70" rx="3" ry=".9" fill="#9a9fa8"/>
  <path d="M130 66 q8 -3 16 -1 q8 1 11 4 l-1 12 q-12 3 -26 -1z" fill="#c9c1ad" opacity=".85"/>
  <path d="M134 70 q6 2 12 -1 M136 76 q8 1 16 -2" stroke="#8d8471" stroke-width=".5" fill="none"/>
  <g fill="#6f747d" opacity=".6"><circle cx="140" cy="72" r="1.2"/><circle cx="149" cy="75" r=".8"/><circle cx="136" cy="78" r=".9"/></g>
</svg>`
    }
  ],

  /* ---------------- SUSPEITOS ---------------- */
  suspeitos: [
    {
      id: 'dante',
      nome: 'Dante Rocha',
      papel: 'Locutor do Madrugada Sem Fim',
      bio: 'A voz mais conhecida das madrugadas de Porto Cinza, há quase vinte anos no ar. De madrugada opera a mesa de som sozinho.',
      retrato: { tipo: 'barba', cor: '#6b2f2a' },
      desvios: [
        'Meu bem, a cidade inteira me ouviu. Isso aí não muda nada.',
        'Pergunte aos ouvintes. Eles são minhas testemunhas.',
        'Você está procurando chifre em cabeça de cavalo, detetive.'
      ],
      falas: [
        {
          id: 'd1',
          texto: 'Fiquei ao vivo da meia-noite à uma, sem largar o microfone. A cidade inteira ouviu.',
          insistir: { texto: 'Às 0h35 eu até comentei o jogo com os ouvintes. Tem prova melhor que essa?' },
          contra: {
            pistas: ['d_gravado'],
            resposta: 'Tá bom, gravei uma fala antes do programa. Todo locutor faz isso para ir ao banheiro! Mas eu não saí do estúdio. O cartucho está na gaveta da mesa, pode olhar.',
            efeito: { hotspot: 'h_cartucho' }
          }
        },
        {
          id: 'd2',
          texto: 'Não pisei no 12º andar esta noite.',
          insistir: { texto: 'Para quê? O velho nem me cumprimentava mais.' },
          contra: {
            pistas: ['d_volta'],
            resposta: '…Subi, sim, pela escada, para não chamar o elevador. Queria conversar com ele. Mas, quando cheguei, ele já estava caído. Entrei em pânico e voltei correndo. Eu juro, detetive.'
          }
        },
        {
          id: 'd3',
          texto: 'O seu Augusto confiava em mim de olhos fechados.',
          insistir: { texto: 'Vinte anos de casa. Eu sou a voz desta rádio.' },
          contra: {
            pistas: ['d_fraude', 'p_agenda'],
            resposta: 'Os sorteios? Uma ajudinha para a família, coisa pequena. Ninguém morre por causa de uns prêmios de rádio.'
          }
        }
      ]
    },
    {
      id: 'cecilia',
      nome: 'Cecília Ramos',
      papel: 'Filha do dono e sócia',
      bio: 'Quer vender a rádio para uma rede nacional. O pai não aceitava de jeito nenhum. Herdeira de tudo, inclusive das dívidas.',
      retrato: { tipo: 'cabelo', cor: '#7a3b5e' },
      desvios: [
        'Você não sabe nada sobre mim e o meu pai.',
        'Isso não tem nada a ver comigo.',
        'Estou de luto, detetive. Seja rápido.'
      ],
      falas: [
        {
          id: 'ce1',
          texto: 'Saí do prédio às 23h30 e não voltei mais.',
          insistir: { texto: 'Fui para casa, chorar de raiva. Só voltei quando me ligaram.' },
          contra: {
            pistas: ['p_elevador'],
            resposta: 'Está bem. Saí às 0h15, para buscar o remédio do coração do meu pai na farmácia 24 horas, e voltei às 0h50. A porta dele estava fechada e eu achei que ele dormia. Fiquei na minha sala. Tenho o recibo aqui.',
            efeito: { pista: 'p_recibo' }
          }
        },
        {
          id: 'ce2',
          texto: 'Brigamos, sim. Meu pai não queria vender a rádio.',
          insistir: { texto: 'Às 22h40, aos gritos. Ele dizia que a rádio era a vida dele. Eu dizia que ela estava acabando com a minha.' }
        },
        {
          id: 'ce3',
          texto: 'Eu nem ouço esse programa.',
          insistir: { texto: 'Mas a Gilda ouve. Ela diz que a voz do Dante no corredor é o relógio dela de madrugada.' }
        }
      ]
    },
    {
      id: 'gilda',
      nome: 'Gilda Sampaio',
      papel: 'Jornalista do plantão',
      bio: 'Comanda o noticiário da madrugada. Foi quem encontrou o corpo, quando subiu à 1h08 para levar o roteiro do noticiário ao patrão.',
      retrato: { tipo: 'oculos', cor: '#2f5a3a' },
      desvios: [
        'Isso não é notícia, detetive.',
        'Confira as fontes antes de acusar.',
        'Não vejo relação nenhuma.'
      ],
      falas: [
        {
          id: 'g1',
          texto: 'Às 0h35 o Dante estava no ar. Eu ouvi a voz dele no alto-falante do corredor.',
          insistir: { texto: 'Ele falou do jogo, todo animado. Coitado, nem devia ter visto o telex com o resultado.' }
        },
        {
          id: 'g2',
          texto: 'Das 0h20 às 0h40 fiquei sozinha na redação.',
          insistir: { texto: 'Sozinha, mas pendurada no telefone: passei a matéria do jogo para a Rede Nacional pela linha 3. A central registra tudo.' }
        },
        {
          id: 'g3',
          texto: 'O seu Augusto e eu nos dávamos muito bem.',
          insistir: { texto: 'Ele era exigente, mas justo.' },
          contra: {
            pistas: ['p_carta'],
            resposta: 'Eu ia para a Rádio Litoral, sim. Ele descobriu ontem e me chamou de traidora. Mas trocar de emprego não é motivo para matar ninguém.'
          }
        }
      ]
    },
    {
      id: 'nestor',
      nome: 'Nestor Lima',
      papel: 'Porteiro da noite',
      bio: 'Cuida da portaria do Edifício Atlântico há quinze anos. Conhece cada morador, cada visitante e cada rangido do elevador.',
      retrato: { tipo: 'bone', cor: '#3a4a6b' },
      desvios: [
        'Isso aí eu não sei, não, senhor.',
        'Eu só cuido da portaria.',
        'Pode perguntar a qualquer morador.'
      ],
      falas: [
        {
          id: 'n1',
          texto: 'Depois da meia-noite, ninguém entrou nem saiu. Eu estava de olho.',
          insistir: { texto: 'De olho, sim, senhor. A portaria inteira à minha frente.' },
          contra: {
            pistas: ['p_elevador'],
            resposta: '…Eu cochilei. Doze horas de plantão, detetive. A câmera da portaria vai mostrar: dormi na cadeira até quase uma hora. Não conte para a dona Cecília.',
            efeito: { pista: 'p_camera' }
          }
        },
        {
          id: 'n2',
          texto: 'A escada está interditada desde as 23h.',
          insistir: {
            texto: 'Os pintores terminaram às 23h e desceram de elevador. Eu mesmo pus a placa. Tinta fresca: se alguém passou por ali, deixou marca nos degraus.',
            efeito: { hotspot: 'h_degraus' }
          }
        },
        {
          id: 'n3',
          texto: 'O seu Augusto era um bom patrão.',
          insistir: { texto: 'Pagava em dia e perguntava pela minha neta. Hoje em dia isso é raro.' }
        }
      ]
    }
  ],

  /* ---------------- DEDUÇÕES (mural) ---------------- */
  deducoes: [
    { id: 'd_gravado', a: 'p_logger', b: 'p_placar', nome: 'Não era ao vivo', texto: 'O jogo acabou 2 a 1 às 23h52, mas às 0h35 Dante dizia que estava 1 a 1. Aquela fala foi gravada antes das 23h52 e posta no ar depois.' },
    { id: 'd_brecha', a: 'p_fita', b: 'p_legista', nome: '25 minutos livres', texto: 'O bloco gravado tocou sozinho das 0h20 às 0h45. Quem o pôs no ar ficou livre exatamente no horário da morte.' },
    { id: 'd_arma', a: 'p_prateleira', b: 'p_microfone', nome: 'A arma do crime', texto: 'O microfone de 1952 sumiu da prateleira do escritório e apareceu embaixo da lona, na escada. É o objeto pesado da perícia.' },
    { id: 'd_escada', a: 'p_degraus', b: 'p_placa', nome: 'Alguém usou a escada', texto: 'A escada foi pintada até as 23h. As pegadas na tinta mostram que, depois disso, alguém subiu e desceu a pé entre o 11º e o 12º andar, sem usar o elevador.' },
    { id: 'd_volta', a: 'p_pegadas', b: 'd_escada', nome: 'O caminho da tinta', texto: 'A tinta cinza da escada vai até o estúdio do Madrugada Sem Fim e para na cadeira do locutor.' },
    { id: 'd_alibi_cecilia', a: 'p_recibo', b: 'p_elevador', nome: 'Cecília fora do prédio', texto: 'Cecília desceu às 0h15, pagou o remédio às 0h32 a dez minutos dali e só voltou às 0h50. Ela não estava no prédio na hora da morte.' },
    { id: 'd_alibi_gilda', a: 'p_linha3', b: 'p_legista', nome: 'Gilda ao telefone', texto: 'Das 0h18 às 0h42, Gilda falava com a Rede Nacional pela linha da redação, cobrindo todo o horário da morte.' },
    { id: 'd_alibi_nestor', a: 'p_camera', b: 'p_legista', nome: 'Nestor no térreo', texto: 'A câmera mostra Nestor dormindo na portaria durante todo o horário da morte, onze andares abaixo.' },
    { id: 'd_fraude', a: 'p_sorteio', b: 'p_ficha', nome: 'Os sorteios do Dante', texto: 'Todos os ganhadores dos sorteios moram na Rua das Gaivotas, 40: o endereço de Dante. Os prêmios iam para a família dele, e Augusto ia levar a lista ao advogado.' }
  ],

  /* ---------------- LINHA DO TEMPO (na ordem certa) ---------------- */
  linha: {
    requer: ['d_gravado', 'd_escada', 'p_fita'],
    eventos: [
      { id: 'e1', hora: '22h40', texto: 'Cecília e o pai discutem aos gritos' },
      { id: 'e2', hora: '23h00', texto: 'Os pintores terminam a escada e Nestor põe a placa' },
      { id: 'e3', hora: '23h50', texto: 'Dante grava uma fala com o jogo empatado' },
      { id: 'e4', hora: '23h52', texto: 'Sai o gol da vitória do Porto Cinza' },
      { id: 'e5', hora: '0h00', texto: 'Começa o Madrugada Sem Fim' },
      { id: 'e6', hora: '0h15', texto: 'Cecília desce de elevador' },
      { id: 'e7', hora: '0h20', texto: 'O bloco gravado entra no ar' },
      { id: 'e8', hora: '0h32', texto: 'Cecília paga o remédio na farmácia' },
      { id: 'e9', hora: '1h10', texto: 'Gilda encontra o corpo' }
    ]
  },

  /* ---------------- ACUSAÇÃO ---------------- */
  acusacao: {
    culpado: 'dante',
    prova: 'p_fita',
    como: [
      { id: 'k1', certo: true, texto: 'Pôs no ar um bloco gravado às 23h50, subiu pela escada recém-pintada, golpeou Augusto com o microfone antigo do escritório, largou a arma sob a lona e voltou ao estúdio antes de o bloco acabar.' },
      { id: 'k2', texto: 'Envenenou o café de Augusto antes de entrar no ar e passou o programa inteiro ao microfone.', erro: 'A perícia fala em golpe com objeto pesado. E o “ao vivo” das 0h35 era uma gravação.' },
      { id: 'k3', texto: 'Subiu de elevador durante o noticiário da 1h e atacou Augusto.', erro: 'A morte foi entre 0h20 e 0h40, e o elevador não fez nenhuma viagem do 11º ao 12º antes de 1h08.' },
      { id: 'k4', texto: 'Entrou no escritório pela janela, vindo da escada de incêndio.', erro: 'O sereno no parapeito está intacto. Ninguém passou pela janela.' }
    ],
    errosSuspeito: {
      cecilia: 'O elevador e o recibo mostram Cecília fora do prédio das 0h15 às 0h50. Às 0h32 ela pagava o remédio do pai, a dez minutos dali.',
      gilda: 'Das 0h18 às 0h42, Gilda estava ao telefone com a Rede Nacional pela linha 3. A morte foi entre 0h20 e 0h40.',
      nestor: 'A câmera da portaria mostra Nestor dormindo no térreo às 0h20, às 0h30 e às 0h40. Ele mentiu, mas por vergonha.'
    },
    erroProva: 'Essa prova não derruba o álibi do acusado: a cidade inteira o ouviu no ar às 0h35. O que mostra que aquela voz não era ao vivo?'
  },

  final: {
    titulo: 'Caso encerrado',
    paragrafos: [
      'Diante do cartucho, Dante Rocha fica em silêncio. Pela primeira vez em vinte anos, a voz da madrugada não tem o que dizer.',
      'Augusto tinha descoberto a fraude dos sorteios: seis prêmios em seis meses, todos para a Rua das Gaivotas, 40. Na segunda-feira, levaria a lista ao advogado.',
      'Às 23h50, com o jogo ainda empatado, Dante gravou uma fala animada e montou um bloco de 25 minutos. Às 0h20 pôs o bloco no ar, subiu a pé pela escada recém-pintada, discutiu com Augusto e o golpeou com o microfone de 1952. Na volta, largou a arma embaixo da lona e voltou ao estúdio antes das 0h45, deixando a tinta da escada no carpete.',
      'Para a cidade, ele nunca saiu do ar. Só não lembrou que um jogo de futebol não para de correr enquanto a fita espera na gaveta.',
      'A neblina começa a levantar. Em Porto Cinza, nem tudo o que se ouve é verdade.'
    ],
    licao: 'Você desconfiou da fonte: uma voz no rádio não prova que alguém estava ali. Cruzou registros automáticos (elevador, telefone, câmera, placar) com depoimentos, eliminou os álibis um a um e encadeou deduções até sobrar uma única explicação.'
  },

  /* ---------------- DICAS DO PARCEIRO ---------------- */
  dicas: [
    { feito: j => j.tem('p_legista') && j.tem('p_prateleira'), vago: 'Comece pelo escritório. A perícia e a estante têm algo a dizer.', direto: 'Em Cenas, no Escritório, examine a prancheta da perícia e a prateleira dos troféus.' },
    { feito: j => j.tem('d_arma'), vago: 'Falta uma peça na prateleira. Procure fora do escritório.', direto: 'No Corredor, examine a lona dos pintores. No Mural, ligue “Embaixo da lona” à “Prateleira dos troféus”.' },
    { feito: j => j.tem('p_elevador') && j.tem('p_placa'), vago: 'Neste prédio, as máquinas anotam quem se mexe.', direto: 'No Corredor, examine o painel do elevador e a placa na escada.' },
    { feito: j => j.quebrou('n1'), vago: 'O porteiro jura que ninguém se mexeu. O elevador discorda.', direto: 'Em Suspeitos, na fala do Nestor “Depois da meia-noite…”, clique em “Apresentar pista” e mostre o “Registro do elevador”.' },
    { feito: j => j.tem('d_escada'), vago: 'Se ninguém foi do 11º ao 12º de elevador, como o assassino chegou lá?', direto: 'Em Suspeitos, clique em “Insistir” na fala do Nestor sobre a escada. Examine os degraus no Corredor e, no Mural, ligue “Degraus pintados” à “Placa na escada”.' },
    { feito: j => j.tem('d_volta'), vago: 'Tinta fresca gruda na sola. Para onde ela foi?', direto: 'No Estúdio, examine o carpete. No Mural, ligue “Manchas no carpete” à dedução “Alguém usou a escada”.' },
    { feito: j => j.tem('p_logger') && j.tem('p_placar'), vago: 'O álibi do Dante é a própria voz. O que exatamente ele disse às 0h35?', direto: 'No Estúdio, examine o gravador de controle. No Corredor, examine o telex da redação.' },
    { feito: j => j.tem('d_gravado'), vago: 'Compare o que Dante disse no ar com o que o telex informa.', direto: 'No Mural, ligue a “Fita de controle” ao “Telex de esportes”.' },
    { feito: j => j.tem('p_fita'), vago: 'Agora você pode derrubar o álibi mais famoso da cidade.', direto: 'Em Suspeitos, na fala do Dante “Fiquei ao vivo…”, mostre a dedução “Não era ao vivo”. Depois examine a gaveta da mesa de som, no Estúdio.' },
    { feito: j => j.tem('d_alibi_cecilia') && j.tem('d_alibi_gilda') && j.tem('d_alibi_nestor'), vago: 'Antes de acusar, elimine os outros três. Cada um tem um registro a favor.', direto: 'Desminta a Cecília com o “Registro do elevador” e examine a central telefônica no Corredor. No Mural, ligue o “Recibo da farmácia” ao “Registro do elevador” e ligue o “Registro da central telefônica” e a “Câmera da portaria” à “Anotação da perícia”.' },
    { feito: j => j.tem('d_fraude'), vago: 'E o motivo? Procure algo que se repete onde não deveria.', direto: 'No Estúdio, examine o quadro de cortiça. No Escritório, examine a gaveta aberta. No Mural, ligue “Ganhadores dos sorteios” à “Ficha de funcionário”.' },
    { feito: j => j.linhaOk(), vago: 'Monte a noite: a briga, a tinta, a gravação, o gol, o programa, a saída de Cecília, o bloco, a farmácia e a descoberta.', direto: 'Na Linha do tempo: a briga vem antes dos pintores; a fala é gravada dois minutos antes do gol; o programa começa à meia-noite; Cecília desce antes de o bloco entrar no ar; a farmácia vem depois; o corpo é achado por último.' },
    { feito: j => j.resolvido(), vago: 'Quem pode estar em dois lugares ao mesmo tempo? Só quem deixou a voz no lugar dele.', direto: 'Acuse o Dante: o bloco gravado, a escada pintada, o microfone antigo e o cartucho do bloco 0h20.' }
  ]
};
