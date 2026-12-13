/* Catálogo do MountHard. Especificações são valores de referência dos fabricantes e podem variar;
   "índice" é uma estimativa didática de desempenho relativo, não um benchmark medido. */
const DADOS = (() => {
  const make = (keys, rows) => rows.map(r => Object.fromEntries(keys.map((k, i) => [k, r[i]])));

  /* max: consumo em turbo (W) · box: cooler na caixa · ig: vídeo integrado */
  const cpus = make(
    ['id', 'nome', 'socket', 'nucleos', 'threads', 'base', 'turbo', 'l3', 'tdp', 'max', 'ram', 'ig', 'box', 'jogo', 'multi'],
    [
      ['r5600', 'AMD Ryzen 5 5600', 'AM4', 6, 12, 3.5, 4.4, 32, 65, 88, ['DDR4'], false, true, 55, 34],
      ['r5600g', 'AMD Ryzen 5 5600G', 'AM4', 6, 12, 3.9, 4.4, 16, 65, 88, ['DDR4'], true, true, 47, 31],
      ['r5700x', 'AMD Ryzen 7 5700X', 'AM4', 8, 16, 3.4, 4.6, 32, 65, 88, ['DDR4'], false, false, 58, 43],
      ['r5800x3d', 'AMD Ryzen 7 5800X3D', 'AM4', 8, 16, 3.4, 4.5, 96, 105, 142, ['DDR4'], false, false, 72, 45],
      ['r7600', 'AMD Ryzen 5 7600', 'AM5', 6, 12, 3.8, 5.1, 32, 65, 88, ['DDR5'], true, true, 70, 46],
      ['r8600g', 'AMD Ryzen 5 8600G', 'AM5', 6, 12, 4.3, 5.0, 16, 65, 88, ['DDR5'], true, true, 62, 45],
      ['r9600x', 'AMD Ryzen 5 9600X', 'AM5', 6, 12, 3.9, 5.4, 32, 65, 88, ['DDR5'], true, false, 76, 52],
      ['r7800x3d', 'AMD Ryzen 7 7800X3D', 'AM5', 8, 16, 4.2, 5.0, 96, 120, 162, ['DDR5'], true, false, 92, 58],
      ['r9800x3d', 'AMD Ryzen 7 9800X3D', 'AM5', 8, 16, 4.7, 5.2, 96, 120, 162, ['DDR5'], true, false, 100, 68],
      ['r9950x', 'AMD Ryzen 9 9950X', 'AM5', 16, 32, 4.3, 5.7, 64, 170, 230, ['DDR5'], true, false, 85, 100],
      ['i312100f', 'Intel Core i3-12100F', 'LGA1700', 4, 8, 3.3, 4.3, 12, 58, 89, ['DDR4', 'DDR5'], false, true, 46, 22],
      ['i512400f', 'Intel Core i5-12400F', 'LGA1700', 6, 12, 2.5, 4.4, 18, 65, 117, ['DDR4', 'DDR5'], false, true, 58, 34],
      ['i513600k', 'Intel Core i5-13600K', 'LGA1700', 14, 20, 3.5, 5.1, 24, 125, 181, ['DDR4', 'DDR5'], true, false, 76, 63],
      ['i514600k', 'Intel Core i5-14600K', 'LGA1700', 14, 20, 3.5, 5.3, 24, 125, 181, ['DDR4', 'DDR5'], true, false, 78, 65],
      ['i714700k', 'Intel Core i7-14700K', 'LGA1700', 20, 28, 3.4, 5.6, 33, 125, 253, ['DDR4', 'DDR5'], true, false, 84, 85],
      ['i914900k', 'Intel Core i9-14900K', 'LGA1700', 24, 32, 3.2, 6.0, 36, 125, 253, ['DDR4', 'DDR5'], true, false, 87, 95],
      ['u5245k', 'Intel Core Ultra 5 245K', 'LGA1851', 14, 14, 4.2, 5.2, 24, 125, 159, ['DDR5'], true, false, 73, 61],
      ['u7265k', 'Intel Core Ultra 7 265K', 'LGA1851', 20, 20, 3.9, 5.5, 30, 125, 250, ['DDR5'], true, false, 80, 86],
      ['u9285k', 'Intel Core Ultra 9 285K', 'LGA1851', 24, 24, 3.7, 5.7, 36, 125, 250, ['DDR5'], true, false, 83, 99]
    ]);

  /* placas-mãe genéricas por chipset · vrm: 1 básico, 2 bom, 3 robusto */
  const placas = make(
    ['id', 'nome', 'socket', 'ram', 'slots', 'maxRam', 'formato', 'm2', 'sata', 'vrm'],
    [
      ['a520', 'A520M de entrada', 'AM4', 'DDR4', 2, 64, 'mATX', 1, 4, 1],
      ['b550', 'B550M', 'AM4', 'DDR4', 4, 128, 'mATX', 2, 4, 2],
      ['x570', 'X570 ATX', 'AM4', 'DDR4', 4, 128, 'ATX', 2, 6, 3],
      ['a620', 'A620M de entrada', 'AM5', 'DDR5', 2, 96, 'mATX', 1, 4, 1],
      ['b650', 'B650M', 'AM5', 'DDR5', 4, 192, 'mATX', 2, 4, 2],
      ['x870e', 'X870E ATX', 'AM5', 'DDR5', 4, 192, 'ATX', 4, 4, 3],
      ['h610', 'H610M DDR4', 'LGA1700', 'DDR4', 2, 64, 'mATX', 1, 4, 1],
      ['b760d4', 'B760M DDR4', 'LGA1700', 'DDR4', 4, 128, 'mATX', 2, 4, 2],
      ['z790', 'Z790 ATX DDR5', 'LGA1700', 'DDR5', 4, 192, 'ATX', 4, 6, 3],
      ['b860', 'B860M', 'LGA1851', 'DDR5', 4, 192, 'mATX', 2, 4, 2],
      ['z890', 'Z890 ATX', 'LGA1851', 'DDR5', 4, 192, 'ATX', 4, 4, 3]
    ]);

  const rams = make(['id', 'nome', 'tipo', 'gb', 'modulos', 'mts', 'cl'], [
    ['d4-8', '8 GB DDR4-3200 (1×8)', 'DDR4', 8, 1, 3200, 16],
    ['d4-16', '16 GB DDR4-3200 (2×8)', 'DDR4', 16, 2, 3200, 16],
    ['d4-32', '32 GB DDR4-3600 (2×16)', 'DDR4', 32, 2, 3600, 18],
    ['d5-16', '16 GB DDR5-5600 (2×8)', 'DDR5', 16, 2, 5600, 40],
    ['d5-32', '32 GB DDR5-6000 (2×16)', 'DDR5', 32, 2, 6000, 30],
    ['d5-64', '64 GB DDR5-6000 (2×32)', 'DDR5', 64, 2, 6000, 30]
  ]);

  /* len: comprimento típico em mm · psu: fonte recomendada */
  const gpus = make(['id', 'nome', 'vram', 'mem', 'bus', 'tdp', 'psu', 'len', 'idx', 'rt', 'up'], [
    ['rx6600', 'AMD Radeon RX 6600', 8, 'GDDR6', 128, 132, 450, 200, 24, 10, 'FSR'],
    ['rx7600', 'AMD Radeon RX 7600', 8, 'GDDR6', 128, 165, 550, 210, 28, 16, 'FSR'],
    ['rx7800xt', 'AMD Radeon RX 7800 XT', 16, 'GDDR6', 256, 263, 700, 280, 53, 36, 'FSR'],
    ['rx9060xt', 'AMD Radeon RX 9060 XT 16GB', 16, 'GDDR6', 128, 160, 450, 250, 43, 34, 'FSR 4'],
    ['rx9070', 'AMD Radeon RX 9070', 16, 'GDDR6', 256, 220, 650, 290, 60, 49, 'FSR 4'],
    ['rx9070xt', 'AMD Radeon RX 9070 XT', 16, 'GDDR6', 256, 304, 750, 310, 68, 57, 'FSR 4'],
    ['rtx3060', 'NVIDIA GeForce RTX 3060 12GB', 12, 'GDDR6', 192, 170, 550, 242, 25, 19, 'DLSS'],
    ['rtx4060', 'NVIDIA GeForce RTX 4060', 8, 'GDDR6', 128, 115, 550, 240, 30, 23, 'DLSS 3'],
    ['rtx4060ti', 'NVIDIA GeForce RTX 4060 Ti 8GB', 8, 'GDDR6', 128, 160, 550, 250, 37, 30, 'DLSS 3'],
    ['rtx4070s', 'NVIDIA GeForce RTX 4070 SUPER', 12, 'GDDR6X', 192, 220, 650, 270, 55, 48, 'DLSS 3'],
    ['rtx5060', 'NVIDIA GeForce RTX 5060', 8, 'GDDR7', 128, 145, 550, 245, 36, 30, 'DLSS 4'],
    ['rtx5060ti', 'NVIDIA GeForce RTX 5060 Ti 16GB', 16, 'GDDR7', 128, 180, 600, 260, 44, 39, 'DLSS 4'],
    ['rtx5070', 'NVIDIA GeForce RTX 5070', 12, 'GDDR7', 192, 250, 650, 280, 57, 52, 'DLSS 4'],
    ['rtx5070ti', 'NVIDIA GeForce RTX 5070 Ti', 16, 'GDDR7', 256, 300, 750, 305, 70, 65, 'DLSS 4'],
    ['rtx5080', 'NVIDIA GeForce RTX 5080', 16, 'GDDR7', 256, 360, 850, 330, 80, 76, 'DLSS 4'],
    ['rtx5090', 'NVIDIA GeForce RTX 5090', 32, 'GDDR7', 512, 575, 1000, 340, 100, 100, 'DLSS 4'],
    ['b580', 'Intel Arc B580', 12, 'GDDR6', 192, 190, 600, 272, 34, 29, 'XeSS 2']
  ]);

  const discos = make(['id', 'nome', 'porta', 'gb', 'mbs'], [
    ['hdd1', 'HD 1 TB 7200 RPM', 'sata', 1000, 180],
    ['hdd2', 'HD 2 TB 7200 RPM', 'sata', 2000, 200],
    ['ssd480', 'SSD SATA 480 GB', 'sata', 480, 530],
    ['ssd1', 'SSD SATA 1 TB', 'sata', 1000, 550],
    ['nv3', 'SSD NVMe Gen3 1 TB', 'm2', 1000, 3400],
    ['nv4', 'SSD NVMe Gen4 1 TB', 'm2', 1000, 5000],
    ['nv4-2', 'SSD NVMe Gen4 2 TB', 'm2', 2000, 7000],
    ['nv5', 'SSD NVMe Gen5 2 TB', 'm2', 2000, 12000]
  ]);

  const fontes = make(['id', 'nome', 'w', 'selo'], [
    ['gen500', '"500 W" genérica sem certificação', 300, 'sem selo'],
    ['p450', '450 W 80 Plus Bronze', 450, 'Bronze'],
    ['p550', '550 W 80 Plus Bronze', 550, 'Bronze'],
    ['p650', '650 W 80 Plus Gold', 650, 'Gold'],
    ['p750', '750 W 80 Plus Gold', 750, 'Gold'],
    ['p850', '850 W 80 Plus Gold', 850, 'Gold'],
    ['p1000', '1000 W 80 Plus Platinum', 1000, 'Platinum']
  ]);

  /* cap: calor que dá conta (W) · alt: altura (mm) · rad: radiador (mm) */
  const coolers = make(['id', 'nome', 'cap', 'alt', 'rad'], [
    ['box', 'Cooler da caixa do processador', 95, 60, 0],
    ['torre', 'Torre simples (1 ventoinha)', 160, 155, 0],
    ['dupla', 'Torre dupla (2 ventoinhas)', 230, 165, 0],
    ['aio240', 'Water cooler 240 mm', 250, 55, 240],
    ['aio360', 'Water cooler 360 mm', 320, 55, 360]
  ]);

  const gabinetes = make(['id', 'nome', 'formatos', 'gpu', 'cooler', 'rad'], [
    ['mini', 'Compacto mATX', ['mATX'], 280, 158, 0],
    ['mid', 'Mid Tower ATX', ['mATX', 'ATX'], 360, 170, 240],
    ['full', 'Full Tower', ['mATX', 'ATX'], 430, 185, 360]
  ]);

  /* ---------- Ilustrações ---------- */
  const fan = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#0c1a14" stroke="#9fd67a" stroke-width="3"/>
    <g class="fan">${[0, 72, 144, 216, 288].map(a => `<path transform="rotate(${a} ${x} ${y})" d="M${x} ${y}q${r * .65} -${r * .2} ${r * .3} -${r * .85}q-${r * .5} ${r * .1} -${r * .3} ${r * .85}" fill="#3f6651"/>`).join('')}</g>
    <circle cx="${x}" cy="${y}" r="${r * .2}" fill="#f4a259"/>`;
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const shapes = {
    cpu: `${range(9, i => `<path d="M${64 + i * 13} 8v12M${64 + i * 13} 120v12" stroke="#f2d277" stroke-width="5"/>`)}
      <rect x="54" y="18" width="132" height="104" rx="8" fill="#2f6b4a"/><rect x="72" y="32" width="96" height="76" rx="10" fill="#cfd8d5" stroke="#0b1510" stroke-width="3"/>
      <path d="M92 80l20-30 14 20 8-10 16 20z" fill="#3f6651"/><text x="120" y="98" text-anchor="middle" font-size="11" fill="#0b1510" font-family="monospace" font-weight="700">CPU</text>`,
    gpu: `<rect x="14" y="30" width="212" height="76" rx="9" fill="#24463a" stroke="#9fd67a" stroke-width="2"/><rect x="6" y="22" width="10" height="100" fill="#cfd8d5"/>
      ${fan(72, 68, 30)}${fan(166, 68, 30)}<rect x="46" y="106" width="100" height="12" fill="#f2d277"/>`,
    ram: `<path d="M18 40h204v62H128v-6h-10v6H18z" fill="#14532d" stroke="#9fd67a" stroke-width="2"/>
      ${range(8, i => `<rect x="${28 + i * 24}" y="52" width="17" height="30" rx="2" fill="#0b1510" stroke="#56705f"/>`)}
      ${range(30, i => i === 15 ? '' : `<rect x="${24 + i * 6.5}" y="90" width="3.5" height="12" fill="#f2d277"/>`)}`,
    ssd: `<rect x="50" y="18" width="140" height="104" rx="10" fill="#33453d" stroke="#9fd67a" stroke-width="2"/><rect x="66" y="34" width="108" height="50" rx="5" fill="#f1f5ec"/>
      <text x="120" y="66" text-anchor="middle" font-size="17" font-weight="700" fill="#0b1510" font-family="monospace">SSD 2.5"</text><path d="M70 104h40M128 104h26" stroke="#f2d277" stroke-width="10"/>`,
    nvme: `<path d="M16 46h196v12a10 10 0 000 22v12H16v-20h8v-8h-8z" fill="#123b3a" stroke="#7cc8d8" stroke-width="2"/>
      ${range(9, i => `<rect x="14" y="${48 + i * 4.6}" width="14" height="2.4" fill="#f2d277"/>`)}
      <rect x="44" y="56" width="34" height="26" rx="2" fill="#0b1510"/><rect x="92" y="54" width="46" height="30" rx="2" fill="#0b1510"/><rect x="148" y="54" width="46" height="30" rx="2" fill="#0b1510"/>`,
    hdd: `<rect x="54" y="6" width="132" height="128" rx="10" fill="#8fa29c" stroke="#0b1510" stroke-width="3"/><circle cx="114" cy="62" r="46" fill="#d8e2df"/>
      <g class="platter"><circle cx="114" cy="62" r="44" fill="none" stroke="#8fa29c" stroke-dasharray="30 16" stroke-width="3"/></g><circle cx="114" cy="62" r="12" fill="#3b4b47"/>
      <g class="arm"><path d="M176 112L130 76" stroke="#3b4b47" stroke-width="9" stroke-linecap="round"/></g><circle cx="176" cy="112" r="10" fill="#3b4b47"/>`,
    psu: `<rect x="34" y="20" width="172" height="100" rx="8" fill="#22332c" stroke="#f4a259" stroke-width="2"/>${fan(92, 70, 40)}
      <rect x="150" y="38" width="40" height="26" rx="4" fill="#0b1510"/><rect x="156" y="78" width="28" height="18" rx="3" fill="#e5907c"/>
      <path d="M206 40q28 6 22 40M206 60q14 10 8 50" stroke="#f2d277" stroke-width="5" fill="none"/>`,
    cooler: `${range(9, i => `<rect x="62" y="${16 + i * 10}" width="116" height="6" rx="2" fill="#cfd8d5"/>`)}
      <path d="M90 106v18M120 106v18M150 106v18" stroke="#c8895a" stroke-width="8"/><rect x="72" y="122" width="96" height="12" rx="3" fill="#c8895a"/>${fan(120, 58, 36)}`,
    aio: `<rect x="20" y="14" width="200" height="52" rx="8" fill="#22332c" stroke="#7cc8d8" stroke-width="2"/>${fan(72, 40, 22)}${fan(168, 40, 22)}
      <path d="M100 66q-10 40 6 50M140 66q10 40-6 50" stroke="#3b4b47" stroke-width="9" fill="none"/><circle cx="120" cy="112" r="24" fill="#0b1510" stroke="#7cc8d8" stroke-width="4"/>`,
    case: `<rect x="62" y="6" width="116" height="126" rx="9" fill="#22332c" stroke="#9db0ab" stroke-width="3"/><rect x="74" y="18" width="68" height="100" rx="4" fill="#7cc8d833" stroke="#7cc8d8"/>
      ${fan(108, 46, 18)}${fan(108, 90, 18)}<circle cx="160" cy="24" r="5" fill="#9fd67a"/><path d="M154 40h14M154 48h14" stroke="#9db0ab" stroke-width="3"/><path d="M76 134v4M164 134v4" stroke="#9db0ab" stroke-width="9"/>`,
    mobo: `<rect x="44" y="6" width="152" height="128" rx="6" fill="#14532d" stroke="#9fd67a" stroke-width="2"/><rect x="72" y="20" width="44" height="44" rx="4" fill="#cfd8d5"/>
      ${range(4, i => `<rect x="${130 + i * 13}" y="16" width="7" height="58" fill="#0b1510"/>`)}<rect x="62" y="84" width="112" height="8" fill="#f2d277"/><rect x="62" y="104" width="80" height="8" fill="#0b1510"/><rect x="152" y="100" width="30" height="24" rx="3" fill="#3b4b47"/><rect x="36" y="18" width="14" height="50" fill="#9db0ab"/>`,
    fan: `<rect x="56" y="6" width="128" height="128" rx="12" fill="#22332c" stroke="#9db0ab" stroke-width="3"/>${fan(120, 70, 54)}`,
    card: `<path d="M36 34h178v66H112v14H62v-14H36z" fill="#123b3a" stroke="#7cc8d8" stroke-width="2"/><rect x="24" y="24" width="12" height="96" fill="#cfd8d5"/>
      <rect x="62" y="52" width="40" height="30" rx="3" fill="#0b1510"/><rect x="124" y="50" width="62" height="34" rx="4" fill="#cfd8d5"/>${range(7, i => `<rect x="${66 + i * 6.5}" y="102" width="3.5" height="12" fill="#f2d277"/>`)}`,
    monitor: `<rect x="34" y="8" width="172" height="100" rx="8" fill="#22332c" stroke="#9db0ab" stroke-width="3"/><rect x="44" y="18" width="152" height="80" fill="#7cc8d855"/>
      <path d="M44 98l46-46 30 30 22-20 54 36z" fill="#3f6651"/><path d="M108 108h24l6 20h-36z" fill="#9db0ab"/><rect x="82" y="128" width="76" height="8" rx="4" fill="#9db0ab"/>`,
    teclado: `<rect x="14" y="34" width="212" height="76" rx="10" fill="#22332c" stroke="#9fd67a" stroke-width="2"/>
      ${range(3, r => range(11, i => `<rect x="${24 + i * 17.5 + r * 3}" y="${44 + r * 16}" width="13" height="11" rx="2" fill="#cfd8d5"/>`))}<rect x="68" y="94" width="104" height="9" rx="2" fill="#f4a259"/>`,
    mouse: `<rect x="80" y="14" width="80" height="116" rx="40" fill="#cfd8d5" stroke="#0b1510" stroke-width="4"/><path d="M80 62h80M120 14v48" stroke="#0b1510" stroke-width="3"/><rect x="113" y="28" width="14" height="24" rx="7" fill="#f4a259"/>`,
    headset: `<path d="M62 86V70a58 58 0 01116 0v16" fill="none" stroke="#9db0ab" stroke-width="10"/><rect x="48" y="72" width="32" height="50" rx="12" fill="#3f6651" stroke="#9fd67a" stroke-width="2"/><rect x="160" y="72" width="32" height="50" rx="12" fill="#3f6651" stroke="#9fd67a" stroke-width="2"/><path d="M64 122q4 14 44 10" fill="none" stroke="#f4a259" stroke-width="5"/>`,
    ups: `<rect x="66" y="14" width="108" height="116" rx="10" fill="#22332c" stroke="#f4a259" stroke-width="2"/><rect x="82" y="28" width="76" height="30" rx="4" fill="#7cc8d855"/><path d="M126 66l-20 30h13l-5 24 22-33h-13z" fill="#f2d277"/>`,
    cabo: `<path d="M56 70C100 10 140 130 184 70" fill="none" stroke="#3f6651" stroke-width="10"/><rect x="18" y="52" width="40" height="36" rx="6" fill="#cfd8d5" stroke="#0b1510" stroke-width="3"/><rect x="182" y="52" width="40" height="36" rx="6" fill="#cfd8d5" stroke="#0b1510" stroke-width="3"/><path d="M8 62h10M8 78h10M222 62h10M222 78h10" stroke="#f2d277" stroke-width="5"/>`,
    cmos: `<circle cx="120" cy="70" r="55" fill="#cfd8d5" stroke="#0b1510" stroke-width="4"/><circle cx="120" cy="70" r="44" fill="none" stroke="#8fa29c" stroke-width="2"/>
      <text x="120" y="66" text-anchor="middle" font-size="20" font-weight="700" fill="#0b1510" font-family="monospace">CR2032</text><text x="120" y="90" text-anchor="middle" font-size="18" fill="#0b1510">+ 3V</text>`,
    pasta: `<path d="M40 52l120-10v56L40 88z" fill="#cfd8d5" stroke="#0b1510" stroke-width="3"/><rect x="160" y="54" width="30" height="32" fill="#3b4b47"/><rect x="190" y="62" width="22" height="16" rx="3" fill="#f4a259"/>
      <circle cx="220" cy="100" r="9" fill="#9db0ab"/><path d="M32 52v36" stroke="#9db0ab" stroke-width="12"/><text x="98" y="76" text-anchor="middle" font-size="13" font-weight="700" fill="#0b1510" font-family="monospace">THERMAL</text>`
  };
  const art = (type, cls = 'art') => `<svg class="${cls}" viewBox="0 0 240 140" aria-hidden="true">${shapes[type] || shapes.cpu}</svg>`;

  return { cpus, placas, rams, gpus, discos, fontes, coolers, gabinetes, art };
})();
