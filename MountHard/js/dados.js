/* Catálogo do MountHard. Especificações são valores de referência dos fabricantes e podem variar;
   "índice" é uma estimativa didática de desempenho relativo, não um benchmark medido. */
const DADOS = (() => {
  const make = (keys, rows) => rows.map(r => Object.fromEntries(keys.map((k, i) => [k, r[i]])));

  /* max: consumo em turbo (W) · box: cooler na caixa · ig: vídeo integrado */
  const cpus = make(
    ['id', 'nome', 'socket', 'nucleos', 'threads', 'base', 'turbo', 'l3', 'tdp', 'max', 'ram', 'ig', 'box', 'jogo', 'multi'],
    [
      ['fx6300', 'AMD FX-6300', 'AM3+', 6, 6, 3.5, 4.1, 8, 95, 100, ['DDR3'], false, true, 11, 8],
      ['fx8350', 'AMD FX-8350', 'AM3+', 8, 8, 4.0, 4.2, 8, 125, 150, ['DDR3'], false, true, 14, 11],
      ['r1200', 'AMD Ryzen 3 1200', 'AM4', 4, 4, 3.1, 3.4, 8, 65, 70, ['DDR4'], false, true, 20, 10],
      ['r1600', 'AMD Ryzen 5 1600', 'AM4', 6, 12, 3.2, 3.6, 16, 65, 88, ['DDR4'], false, true, 28, 18],
      ['r1700', 'AMD Ryzen 7 1700', 'AM4', 8, 16, 3.0, 3.7, 16, 65, 90, ['DDR4'], false, true, 29, 24],
      ['r2600', 'AMD Ryzen 5 2600', 'AM4', 6, 12, 3.4, 3.9, 16, 65, 90, ['DDR4'], false, true, 32, 20],
      ['r2700x', 'AMD Ryzen 7 2700X', 'AM4', 8, 16, 3.7, 4.3, 16, 105, 140, ['DDR4'], false, true, 34, 27],
      ['r3200g', 'AMD Ryzen 3 3200G', 'AM4', 4, 4, 3.6, 4.0, 4, 65, 88, ['DDR4'], true, true, 26, 12],
      ['r3700x', 'AMD Ryzen 7 3700X', 'AM4', 8, 16, 3.6, 4.4, 32, 65, 88, ['DDR4'], false, true, 42, 32],
      ['i52500k', 'Intel Core i5-2500K', 'LGA1155', 4, 4, 3.3, 3.7, 6, 95, 110, ['DDR3'], true, true, 16, 7],
      ['i72600', 'Intel Core i7-2600', 'LGA1155', 4, 8, 3.4, 3.8, 8, 95, 100, ['DDR3'], true, true, 17, 9],
      ['i53470', 'Intel Core i5-3470', 'LGA1155', 4, 4, 3.2, 3.6, 6, 77, 80, ['DDR3'], true, true, 16, 7],
      ['i73770', 'Intel Core i7-3770', 'LGA1155', 4, 8, 3.4, 3.9, 8, 77, 90, ['DDR3'], true, true, 19, 10],
      ['i54460', 'Intel Core i5-4460', 'LGA1150', 4, 4, 3.2, 3.4, 6, 84, 84, ['DDR3'], true, true, 18, 8],
      ['i74790k', 'Intel Core i7-4790K', 'LGA1150', 4, 8, 4.0, 4.4, 8, 88, 115, ['DDR3'], true, true, 25, 12],
      ['i36100', 'Intel Core i3-6100', 'LGA1151', 2, 4, 3.7, 3.7, 3, 51, 51, ['DDR4'], true, true, 18, 7],
      ['i56400', 'Intel Core i5-6400', 'LGA1151', 4, 4, 2.7, 3.3, 6, 65, 65, ['DDR4'], true, true, 21, 9],
      ['i37100', 'Intel Core i3-7100', 'LGA1151', 2, 4, 3.9, 3.9, 3, 51, 51, ['DDR4'], true, true, 20, 8],
      ['i57400', 'Intel Core i5-7400', 'LGA1151', 4, 4, 3.0, 3.5, 6, 65, 65, ['DDR4'], true, true, 23, 10],
      ['i57500', 'Intel Core i5-7500', 'LGA1151', 4, 4, 3.4, 3.8, 6, 65, 65, ['DDR4'], true, true, 25, 11],
      ['i77700', 'Intel Core i7-7700', 'LGA1151', 4, 8, 3.6, 4.2, 8, 65, 90, ['DDR4'], true, true, 30, 14],
      ['i77700k', 'Intel Core i7-7700K', 'LGA1151', 4, 8, 4.2, 4.5, 8, 91, 95, ['DDR4'], true, false, 33, 15],
      ['i38100', 'Intel Core i3-8100', 'LGA1151 v2', 4, 4, 3.6, 3.6, 6, 65, 65, ['DDR4'], true, true, 27, 12],
      ['i58400', 'Intel Core i5-8400', 'LGA1151 v2', 6, 6, 2.8, 4.0, 9, 65, 90, ['DDR4'], true, true, 35, 18],
      ['i78700k', 'Intel Core i7-8700K', 'LGA1151 v2', 6, 12, 3.7, 4.7, 12, 95, 150, ['DDR4'], true, false, 43, 24],
      ['i59400f', 'Intel Core i5-9400F', 'LGA1151 v2', 6, 6, 2.9, 4.1, 9, 65, 90, ['DDR4'], false, true, 37, 18],
      ['i99900k', 'Intel Core i9-9900K', 'LGA1151 v2', 8, 16, 3.6, 5.0, 16, 95, 190, ['DDR4'], true, false, 50, 31],
      ['i510400f', 'Intel Core i5-10400F', 'LGA1200', 6, 12, 2.9, 4.3, 12, 65, 130, ['DDR4'], false, true, 41, 23],
      ['i710700k', 'Intel Core i7-10700K', 'LGA1200', 8, 16, 3.8, 5.1, 16, 125, 220, ['DDR4'], true, false, 49, 31],
      ['i511400f', 'Intel Core i5-11400F', 'LGA1200', 6, 12, 2.6, 4.4, 12, 65, 150, ['DDR4'], false, true, 46, 27],
      ['r3600', 'AMD Ryzen 5 3600', 'AM4', 6, 12, 3.6, 4.2, 32, 65, 88, ['DDR4'], false, true, 40, 25],
      ['r5500', 'AMD Ryzen 5 5500', 'AM4', 6, 12, 3.6, 4.2, 16, 65, 88, ['DDR4'], false, true, 46, 30],
      ['r5600', 'AMD Ryzen 5 5600', 'AM4', 6, 12, 3.5, 4.4, 32, 65, 88, ['DDR4'], false, true, 55, 34],
      ['r5600g', 'AMD Ryzen 5 5600G', 'AM4', 6, 12, 3.9, 4.4, 16, 65, 88, ['DDR4'], true, true, 47, 31],
      ['r5700x', 'AMD Ryzen 7 5700X', 'AM4', 8, 16, 3.4, 4.6, 32, 65, 88, ['DDR4'], false, false, 58, 43],
      ['r5800x3d', 'AMD Ryzen 7 5800X3D', 'AM4', 8, 16, 3.4, 4.5, 96, 105, 142, ['DDR4'], false, false, 72, 45],
      ['r5700g', 'AMD Ryzen 7 5700G', 'AM4', 8, 16, 3.8, 4.6, 16, 65, 88, ['DDR4'], true, true, 50, 40],
      ['r5900x', 'AMD Ryzen 9 5900X', 'AM4', 12, 24, 3.7, 4.8, 64, 105, 142, ['DDR4'], false, false, 63, 62],
      ['r5950x', 'AMD Ryzen 9 5950X', 'AM4', 16, 32, 3.4, 4.9, 64, 105, 142, ['DDR4'], false, false, 65, 74],
      ['r7500f', 'AMD Ryzen 5 7500F', 'AM5', 6, 12, 3.7, 5.0, 32, 65, 88, ['DDR5'], false, true, 68, 44],
      ['r7600', 'AMD Ryzen 5 7600', 'AM5', 6, 12, 3.8, 5.1, 32, 65, 88, ['DDR5'], true, true, 70, 46],
      ['r8600g', 'AMD Ryzen 5 8600G', 'AM5', 6, 12, 4.3, 5.0, 16, 65, 88, ['DDR5'], true, true, 62, 45],
      ['r9600x', 'AMD Ryzen 5 9600X', 'AM5', 6, 12, 3.9, 5.4, 32, 65, 88, ['DDR5'], true, false, 76, 52],
      ['r7700x', 'AMD Ryzen 7 7700X', 'AM5', 8, 16, 4.5, 5.4, 32, 105, 142, ['DDR5'], true, false, 76, 62],
      ['r7900x', 'AMD Ryzen 9 7900X', 'AM5', 12, 24, 4.7, 5.6, 64, 170, 230, ['DDR5'], true, false, 78, 82],
      ['r7950x3d', 'AMD Ryzen 9 7950X3D', 'AM5', 16, 32, 4.2, 5.7, 128, 120, 162, ['DDR5'], true, false, 91, 94],
      ['r9700x', 'AMD Ryzen 7 9700X', 'AM5', 8, 16, 3.8, 5.5, 32, 65, 88, ['DDR5'], true, false, 79, 63],
      ['r9900x', 'AMD Ryzen 9 9900X', 'AM5', 12, 24, 4.4, 5.6, 64, 120, 162, ['DDR5'], true, false, 81, 83],
      ['r7800x3d', 'AMD Ryzen 7 7800X3D', 'AM5', 8, 16, 4.2, 5.0, 96, 120, 162, ['DDR5'], true, false, 92, 58],
      ['r9800x3d', 'AMD Ryzen 7 9800X3D', 'AM5', 8, 16, 4.7, 5.2, 96, 120, 162, ['DDR5'], true, false, 100, 68],
      ['r9950x', 'AMD Ryzen 9 9950X', 'AM5', 16, 32, 4.3, 5.7, 64, 170, 230, ['DDR5'], true, false, 85, 100],
      ['r9950x3d', 'AMD Ryzen 9 9950X3D', 'AM5', 16, 32, 4.3, 5.7, 128, 170, 230, ['DDR5'], true, false, 99, 100],
      ['i312100', 'Intel Core i3-12100', 'LGA1700', 4, 8, 3.3, 4.3, 12, 60, 89, ['DDR4', 'DDR5'], true, true, 46, 22],
      ['i312100f', 'Intel Core i3-12100F', 'LGA1700', 4, 8, 3.3, 4.3, 12, 58, 89, ['DDR4', 'DDR5'], false, true, 46, 22],
      ['i512400f', 'Intel Core i5-12400F', 'LGA1700', 6, 12, 2.5, 4.4, 18, 65, 117, ['DDR4', 'DDR5'], false, true, 58, 34],
      ['i513400f', 'Intel Core i5-13400F', 'LGA1700', 10, 16, 2.5, 4.6, 20, 65, 148, ['DDR4', 'DDR5'], false, true, 61, 44],
      ['i514400f', 'Intel Core i5-14400F', 'LGA1700', 10, 16, 2.5, 4.7, 20, 65, 148, ['DDR4', 'DDR5'], false, true, 62, 45],
      ['i513600k', 'Intel Core i5-13600K', 'LGA1700', 14, 20, 3.5, 5.1, 24, 125, 181, ['DDR4', 'DDR5'], true, false, 76, 63],
      ['i514600k', 'Intel Core i5-14600K', 'LGA1700', 14, 20, 3.5, 5.3, 24, 125, 181, ['DDR4', 'DDR5'], true, false, 78, 65],
      ['i712700k', 'Intel Core i7-12700K', 'LGA1700', 12, 20, 3.6, 5.0, 25, 125, 190, ['DDR4', 'DDR5'], true, false, 70, 62],
      ['i713700k', 'Intel Core i7-13700K', 'LGA1700', 16, 24, 3.4, 5.4, 30, 125, 253, ['DDR4', 'DDR5'], true, false, 81, 79],
      ['i714700k', 'Intel Core i7-14700K', 'LGA1700', 20, 28, 3.4, 5.6, 33, 125, 253, ['DDR4', 'DDR5'], true, false, 84, 85],
      ['i913900k', 'Intel Core i9-13900K', 'LGA1700', 24, 32, 3.0, 5.8, 36, 125, 253, ['DDR4', 'DDR5'], true, false, 85, 92],
      ['i914900k', 'Intel Core i9-14900K', 'LGA1700', 24, 32, 3.2, 6.0, 36, 125, 253, ['DDR4', 'DDR5'], true, false, 87, 95],
      ['u5225f', 'Intel Core Ultra 5 225F', 'LGA1851', 10, 10, 3.3, 4.9, 20, 65, 121, ['DDR5'], false, true, 66, 46],
      ['u5245k', 'Intel Core Ultra 5 245K', 'LGA1851', 14, 14, 4.2, 5.2, 24, 125, 159, ['DDR5'], true, false, 73, 61],
      ['u7265k', 'Intel Core Ultra 7 265K', 'LGA1851', 20, 20, 3.9, 5.5, 30, 125, 250, ['DDR5'], true, false, 80, 86],
      ['u9285k', 'Intel Core Ultra 9 285K', 'LGA1851', 24, 24, 3.7, 5.7, 36, 125, 250, ['DDR5'], true, false, 83, 99]
    ]);

  /* placas-mãe genéricas por chipset · vrm: 1 básico, 2 bom, 3 robusto */
  const placas = make(
    ['id', 'nome', 'socket', 'ram', 'slots', 'maxRam', 'formato', 'm2', 'sata', 'vrm'],
    [
      ['970fx', '970 ATX (FX)', 'AM3+', 'DDR3', 4, 32, 'ATX', 0, 6, 1],
      ['b350', 'B350M', 'AM4', 'DDR4', 4, 64, 'mATX', 1, 4, 1],
      ['h61', 'H61M', 'LGA1155', 'DDR3', 2, 16, 'mATX', 0, 4, 1],
      ['h81', 'H81M', 'LGA1150', 'DDR3', 2, 16, 'mATX', 0, 4, 1],
      ['b250', 'B250M', 'LGA1151', 'DDR4', 4, 64, 'mATX', 1, 6, 1],
      ['z270', 'Z270 ATX', 'LGA1151', 'DDR4', 4, 64, 'ATX', 2, 6, 2],
      ['b365', 'B365M', 'LGA1151 v2', 'DDR4', 4, 64, 'mATX', 1, 6, 1],
      ['z390', 'Z390 ATX', 'LGA1151 v2', 'DDR4', 4, 128, 'ATX', 2, 6, 3],
      ['b460', 'B460M', 'LGA1200', 'DDR4', 4, 128, 'mATX', 1, 6, 2],
      ['z590', 'Z590 ATX', 'LGA1200', 'DDR4', 4, 128, 'ATX', 3, 6, 3],
      ['a520', 'A520M de entrada', 'AM4', 'DDR4', 2, 64, 'mATX', 1, 4, 1],
      ['b450', 'B450M', 'AM4', 'DDR4', 4, 128, 'mATX', 1, 4, 1],
      ['b550', 'B550M', 'AM4', 'DDR4', 4, 128, 'mATX', 2, 4, 2],
      ['x570', 'X570 ATX', 'AM4', 'DDR4', 4, 128, 'ATX', 2, 6, 3],
      ['a620', 'A620M de entrada', 'AM5', 'DDR5', 2, 96, 'mATX', 1, 4, 1],
      ['b650', 'B650M', 'AM5', 'DDR5', 4, 192, 'mATX', 2, 4, 2],
      ['b650e', 'B650E ATX', 'AM5', 'DDR5', 4, 192, 'ATX', 3, 4, 3],
      ['b850', 'B850 ATX', 'AM5', 'DDR5', 4, 192, 'ATX', 3, 4, 2],
      ['x870e', 'X870E ATX', 'AM5', 'DDR5', 4, 192, 'ATX', 4, 4, 3],
      ['h610', 'H610M DDR4', 'LGA1700', 'DDR4', 2, 64, 'mATX', 1, 4, 1],
      ['b760d4', 'B760M DDR4', 'LGA1700', 'DDR4', 4, 128, 'mATX', 2, 4, 2],
      ['b760d5', 'B760 ATX DDR5', 'LGA1700', 'DDR5', 4, 192, 'ATX', 3, 4, 2],
      ['z690d4', 'Z690 ATX DDR4', 'LGA1700', 'DDR4', 4, 128, 'ATX', 3, 6, 3],
      ['z790', 'Z790 ATX DDR5', 'LGA1700', 'DDR5', 4, 192, 'ATX', 4, 6, 3],
      ['h810', 'H810M de entrada', 'LGA1851', 'DDR5', 2, 96, 'mATX', 1, 4, 1],
      ['b860', 'B860M', 'LGA1851', 'DDR5', 4, 192, 'mATX', 2, 4, 2],
      ['z890', 'Z890 ATX', 'LGA1851', 'DDR5', 4, 192, 'ATX', 4, 4, 3]
    ]);

  const rams = make(['id', 'nome', 'tipo', 'gb', 'modulos', 'mts', 'cl'], [
    ['d3-8', '8 GB DDR3-1600 (2×4)', 'DDR3', 8, 2, 1600, 11],
      ['d3-16', '16 GB DDR3-1600 (2×8)', 'DDR3', 16, 2, 1600, 11],
      ['d4-8', '8 GB DDR4-3200 (1×8)', 'DDR4', 8, 1, 3200, 16],
    ['d4-16', '16 GB DDR4-3200 (2×8)', 'DDR4', 16, 2, 3200, 16],
    ['d4-16s', '16 GB DDR4-3200 (1×16)', 'DDR4', 16, 1, 3200, 16],
    ['d4-32', '32 GB DDR4-3600 (2×16)', 'DDR4', 32, 2, 3600, 18],
    ['d4-64', '64 GB DDR4-3200 (2×32)', 'DDR4', 64, 2, 3200, 16],
    ['d5-8', '8 GB DDR5-4800 (1×8)', 'DDR5', 8, 1, 4800, 40],
    ['d5-16', '16 GB DDR5-5600 (2×8)', 'DDR5', 16, 2, 5600, 40],
    ['d5-32', '32 GB DDR5-6000 (2×16)', 'DDR5', 32, 2, 6000, 30],
    ['d5-64', '64 GB DDR5-6000 (2×32)', 'DDR5', 64, 2, 6000, 30],
    ['d5-32x', '32 GB DDR5-6400 (2×16)', 'DDR5', 32, 2, 6400, 32],
    ['d5-96', '96 GB DDR5-6400 (2×48)', 'DDR5', 96, 2, 6400, 32]
  ]);

  /* len: comprimento típico em mm · psu: fonte recomendada */
  const gpus = make(['id', 'nome', 'vram', 'mem', 'bus', 'tdp', 'psu', 'len', 'idx', 'rt', 'up'], [
    ['gtx750ti', 'NVIDIA GeForce GTX 750 Ti', 2, 'GDDR5', 128, 60, 300, 145, 5, 0, 'FSR'],
      ['gtx960', 'NVIDIA GeForce GTX 960', 2, 'GDDR5', 128, 120, 400, 240, 8, 0, 'FSR'],
      ['gtx1050ti', 'NVIDIA GeForce GTX 1050 Ti', 4, 'GDDR5', 128, 75, 300, 170, 9, 0, 'FSR'],
      ['gtx1060', 'NVIDIA GeForce GTX 1060 6GB', 6, 'GDDR5', 192, 120, 400, 250, 16, 0, 'FSR'],
      ['gtx1070', 'NVIDIA GeForce GTX 1070', 8, 'GDDR5', 256, 150, 500, 267, 21, 0, 'FSR'],
      ['gtx1080ti', 'NVIDIA GeForce GTX 1080 Ti', 11, 'GDDR5X', 352, 250, 600, 270, 32, 0, 'FSR'],
      ['rtx2060', 'NVIDIA GeForce RTX 2060', 6, 'GDDR6', 192, 160, 500, 230, 27, 11, 'DLSS'],
      ['rtx2070s', 'NVIDIA GeForce RTX 2070 SUPER', 8, 'GDDR6', 256, 215, 650, 267, 36, 16, 'DLSS'],
      ['gtx1650', 'NVIDIA GeForce GTX 1650', 4, 'GDDR6', 128, 75, 300, 170, 11, 0, 'FSR'],
    ['rx570', 'AMD Radeon RX 570 4GB', 4, 'GDDR5', 256, 150, 450, 240, 12, 0, 'FSR'],
      ['rx580', 'AMD Radeon RX 580 8GB', 8, 'GDDR5', 256, 185, 500, 240, 15, 0, 'FSR'],
      ['rx5700xt', 'AMD Radeon RX 5700 XT', 8, 'GDDR6', 256, 225, 600, 272, 34, 0, 'FSR'],
      ['rx6600', 'AMD Radeon RX 6600', 8, 'GDDR6', 128, 132, 450, 200, 24, 10, 'FSR'],
    ['rx7600', 'AMD Radeon RX 7600', 8, 'GDDR6', 128, 165, 550, 210, 28, 16, 'FSR'],
    ['rx6700xt', 'AMD Radeon RX 6700 XT', 12, 'GDDR6', 192, 230, 650, 267, 38, 22, 'FSR'],
    ['rx7600xt', 'AMD Radeon RX 7600 XT', 16, 'GDDR6', 128, 190, 600, 250, 31, 19, 'FSR'],
    ['rx7700xt', 'AMD Radeon RX 7700 XT', 12, 'GDDR6', 192, 245, 700, 280, 45, 30, 'FSR'],
    ['rx7800xt', 'AMD Radeon RX 7800 XT', 16, 'GDDR6', 256, 263, 700, 280, 53, 36, 'FSR'],
    ['rx7900xtx', 'AMD Radeon RX 7900 XTX', 24, 'GDDR6', 384, 355, 800, 287, 73, 51, 'FSR'],
    ['rx9060xt', 'AMD Radeon RX 9060 XT 16GB', 16, 'GDDR6', 128, 160, 450, 250, 43, 34, 'FSR 4'],
    ['rx9070', 'AMD Radeon RX 9070', 16, 'GDDR6', 256, 220, 650, 290, 60, 49, 'FSR 4'],
    ['rx9070xt', 'AMD Radeon RX 9070 XT', 16, 'GDDR6', 256, 304, 750, 310, 68, 57, 'FSR 4'],
    ['rtx3050', 'NVIDIA GeForce RTX 3050 8GB', 8, 'GDDR6', 128, 130, 550, 232, 19, 14, 'DLSS'],
    ['rtx3060', 'NVIDIA GeForce RTX 3060 12GB', 12, 'GDDR6', 192, 170, 550, 242, 25, 19, 'DLSS'],
    ['rtx3080', 'NVIDIA GeForce RTX 3080 10GB', 10, 'GDDR6X', 320, 320, 750, 285, 49, 43, 'DLSS'],
    ['rtx4060', 'NVIDIA GeForce RTX 4060', 8, 'GDDR6', 128, 115, 550, 240, 30, 23, 'DLSS 3'],
    ['rtx4060ti', 'NVIDIA GeForce RTX 4060 Ti 8GB', 8, 'GDDR6', 128, 160, 550, 250, 37, 30, 'DLSS 3'],
    ['rtx4070', 'NVIDIA GeForce RTX 4070', 12, 'GDDR6X', 192, 200, 650, 260, 47, 41, 'DLSS 3'],
    ['rtx4070s', 'NVIDIA GeForce RTX 4070 SUPER', 12, 'GDDR6X', 192, 220, 650, 270, 55, 48, 'DLSS 3'],
    ['rtx4070tis', 'NVIDIA GeForce RTX 4070 Ti SUPER', 16, 'GDDR6X', 256, 285, 700, 305, 63, 57, 'DLSS 3'],
    ['rtx4080s', 'NVIDIA GeForce RTX 4080 SUPER', 16, 'GDDR6X', 256, 320, 750, 310, 75, 71, 'DLSS 3'],
    ['rtx4090', 'NVIDIA GeForce RTX 4090', 24, 'GDDR6X', 384, 450, 850, 340, 89, 86, 'DLSS 3'],
    ['rtx5060', 'NVIDIA GeForce RTX 5060', 8, 'GDDR7', 128, 145, 550, 245, 36, 30, 'DLSS 4'],
    ['rtx5060ti', 'NVIDIA GeForce RTX 5060 Ti 16GB', 16, 'GDDR7', 128, 180, 600, 260, 44, 39, 'DLSS 4'],
    ['rtx5070', 'NVIDIA GeForce RTX 5070', 12, 'GDDR7', 192, 250, 650, 280, 57, 52, 'DLSS 4'],
    ['rtx5070ti', 'NVIDIA GeForce RTX 5070 Ti', 16, 'GDDR7', 256, 300, 750, 305, 70, 65, 'DLSS 4'],
    ['rtx5080', 'NVIDIA GeForce RTX 5080', 16, 'GDDR7', 256, 360, 850, 330, 80, 76, 'DLSS 4'],
    ['rtx5090', 'NVIDIA GeForce RTX 5090', 32, 'GDDR7', 512, 575, 1000, 340, 100, 100, 'DLSS 4'],
    ['a750', 'Intel Arc A750', 8, 'GDDR6', 256, 225, 600, 270, 27, 21, 'XeSS'],
    ['b570', 'Intel Arc B570', 10, 'GDDR6', 160, 150, 600, 250, 29, 23, 'XeSS 2'],
    ['b580', 'Intel Arc B580', 12, 'GDDR6', 192, 190, 600, 272, 34, 29, 'XeSS 2']
  ]);

  const discos = make(['id', 'nome', 'porta', 'gb', 'mbs'], [
    ['hdd1', 'HD 1 TB 7200 RPM', 'sata', 1000, 180],
    ['hdd4', 'HD 4 TB 5400 RPM', 'sata', 4000, 160],
    ['hdd2', 'HD 2 TB 7200 RPM', 'sata', 2000, 200],
    ['ssd480', 'SSD SATA 480 GB', 'sata', 480, 530],
    ['ssd1', 'SSD SATA 1 TB', 'sata', 1000, 550],
    ['ssd2', 'SSD SATA 2 TB', 'sata', 2000, 550],
    ['nv3-500', 'SSD NVMe Gen3 500 GB', 'm2', 500, 3000],
    ['nv3', 'SSD NVMe Gen3 1 TB', 'm2', 1000, 3400],
    ['nv4', 'SSD NVMe Gen4 1 TB', 'm2', 1000, 5000],
    ['nv4-2', 'SSD NVMe Gen4 2 TB', 'm2', 2000, 7000],
    ['nv4-4', 'SSD NVMe Gen4 4 TB', 'm2', 4000, 7000],
    ['nv5', 'SSD NVMe Gen5 2 TB', 'm2', 2000, 12000]
  ]);

  const fontes = make(['id', 'nome', 'w', 'selo'], [
    ['gen500', '"500 W" genérica sem certificação', 300, 'sem selo'],
    ['p450', '450 W 80 Plus Bronze', 450, 'Bronze'],
    ['p550', '550 W 80 Plus Bronze', 550, 'Bronze'],
    ['p550g', '550 W 80 Plus Gold', 550, 'Gold'],
    ['p650b', '650 W 80 Plus Bronze', 650, 'Bronze'],
    ['p650', '650 W 80 Plus Gold', 650, 'Gold'],
    ['p750', '750 W 80 Plus Gold', 750, 'Gold'],
    ['p750b', '750 W 80 Plus Bronze', 750, 'Bronze'],
    ['p850', '850 W 80 Plus Gold', 850, 'Gold'],
    ['p1000', '1000 W 80 Plus Platinum', 1000, 'Platinum'],
    ['p1200', '1200 W 80 Plus Platinum', 1200, 'Platinum']
  ]);

  /* cap: calor que dá conta (W) · alt: altura (mm) · rad: radiador (mm) */
  const coolers = make(['id', 'nome', 'cap', 'alt', 'rad'], [
    ['box', 'Cooler da caixa do processador', 95, 60, 0],
    ['baixo', 'Cooler baixo (low profile)', 100, 47, 0],
    ['compacta', 'Torre compacta (92 mm)', 130, 135, 0],
    ['torre', 'Torre simples (1 ventoinha)', 160, 155, 0],
    ['dupla', 'Torre dupla (2 ventoinhas)', 230, 165, 0],
    ['aio120', 'Water cooler 120 mm', 150, 55, 120],
    ['aio240', 'Water cooler 240 mm', 250, 55, 240],
    ['aio360', 'Water cooler 360 mm', 320, 55, 360]
  ]);

  const gabinetes = make(['id', 'nome', 'formatos', 'gpu', 'cooler', 'rad'], [
    ['mini', 'Compacto mATX', ['mATX'], 280, 158, 0],
    ['eco', 'Mid Tower econômico', ['mATX', 'ATX'], 320, 160, 120],
    ['mid', 'Mid Tower ATX', ['mATX', 'ATX'], 360, 170, 240],
    ['air', 'Mid Tower airflow', ['mATX', 'ATX'], 400, 175, 360],
    ['full', 'Full Tower', ['mATX', 'ATX'], 430, 185, 360]
  ]);

  const arqAntigos = {
    fx6300: ['Piledriver', 2012],
    fx8350: ['Piledriver', 2012],
    r1200: ['Zen', 2017],
    r1600: ['Zen', 2017],
    r1700: ['Zen', 2017],
    r2600: ['Zen+', 2018],
    r2700x: ['Zen+', 2018],
    r3200g: ['Zen+', 2019],
    r3700x: ['Zen 2', 2019],
    i52500k: ['Sandy Bridge (2ª ger.)', 2011],
    i72600: ['Sandy Bridge (2ª ger.)', 2011],
    i53470: ['Ivy Bridge (3ª ger.)', 2012],
    i73770: ['Ivy Bridge (3ª ger.)', 2012],
    i54460: ['Haswell (4ª ger.)', 2014],
    i74790k: ['Haswell (4ª ger.)', 2014],
    i36100: ['Skylake (6ª ger.)', 2015],
    i56400: ['Skylake (6ª ger.)', 2015],
    i37100: ['Kaby Lake (7ª ger.)', 2017],
    i57400: ['Kaby Lake (7ª ger.)', 2017],
    i57500: ['Kaby Lake (7ª ger.)', 2017],
    i77700: ['Kaby Lake (7ª ger.)', 2017],
    i77700k: ['Kaby Lake (7ª ger.)', 2017],
    i38100: ['Coffee Lake (8ª ger.)', 2017],
    i58400: ['Coffee Lake (8ª ger.)', 2017],
    i78700k: ['Coffee Lake (8ª ger.)', 2017],
    i59400f: ['Coffee Lake (9ª ger.)', 2019],
    i99900k: ['Coffee Lake (9ª ger.)', 2018],
    i510400f: ['Comet Lake (10ª ger.)', 2020],
    i710700k: ['Comet Lake (10ª ger.)', 2020],
    i511400f: ['Rocket Lake (11ª ger.)', 2021]
  };

  /* mesmo socket não basta: alguns chipsets não aceitam certas gerações */
  const suporta = (placa, cpu) => placa.socket === cpu.socket
    && !(['a520', 'b550'].includes(placa.id) && ['r1200', 'r1600', 'r1700', 'r2600', 'r2700x', 'r3200g'].includes(cpu.id))
    && !(placa.id === 'b460' && cpu.id === 'i511400f');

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

  return { arqAntigos, suporta, cpus, placas, rams, gpus, discos, fontes, coolers, gabinetes, art };
})();
