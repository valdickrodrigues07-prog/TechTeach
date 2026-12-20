/* Bancada 3D do "Monte seu PC".
   Todos os modelos são gerados aqui, por código (Three.js), com medidas aproximadas das peças reais.
   Unidade das medidas: milímetro. Eixos: -x traseira do gabinete, +x frente, +y topo, +z lateral de vidro. */
const PC3D = (() => {
  let libs = null;
  /* Navegadores sem importmap (Safari antes do 16.4): usa as versões +esm do jsDelivr, que já trazem os caminhos completos. */
  const TEM_MAPA = !!(window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports('importmap'));
  const CDN = 'https://cdn.jsdelivr.net/npm/three@0.170.0/';
  const lib = n => TEM_MAPA ? n : n === 'three' ? CDN + '+esm' : CDN + 'examples/jsm/' + n.slice(14) + '/+esm';
  const carregar = () => libs || (libs = Promise.all([
    import(lib('three')),
    import(lib('three/addons/controls/OrbitControls.js')),
    import(lib('three/addons/geometries/RoundedBoxGeometry.js')),
    import(lib('three/addons/environments/RoomEnvironment.js'))
  ]).catch(e => { libs = null; throw e; }));

  /* passo do montador correspondente a cada grupo do modelo */
  const PASSO = { cpu: 0, placa: 1, ram: 2, gpu: 3, discos: 4, fonte: 5, cooler: 6, gabinete: 7 };
  const CASOS = { mini: [390, 405, 205], mid: [455, 475, 215], full: [540, 545, 235], eco: [430, 455, 205], air: [480, 495, 232] }; // fundo, altura, largura

  async function criar(palco, { onPick } = {}) {
    const [THREE, { OrbitControls }, { RoundedBoxGeometry }, { RoomEnvironment }] = await carregar();
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const reduz = MH.reduceMotion;

    /* ---------- cena ---------- */
    const leve = !!(window.ModoLeve && window.ModoLeve.ativo); /* Modo leve: sem antialias, 1 pixel por pixel e sem sombras */
    const renderer = new THREE.WebGLRenderer({ antialias: !leve, powerPreference: leve ? 'low-power' : 'high-performance' });
    renderer.setPixelRatio(leve ? 1 : Math.min(devicePixelRatio, 2));
    renderer.shadowMap.enabled = !leve;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.domElement.setAttribute('aria-label', 'Modelo 3D do computador montado. Arraste para girar e use a rolagem para aproximar.');
    palco.prepend(renderer.domElement);

    const cena = new THREE.Scene();
    cena.background = new THREE.Color(0x141d1a);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const ambiente = pmrem.fromScene(new RoomEnvironment(), 0.04);
    cena.environment = ambiente.texture;
    cena.environmentIntensity = 0.8;

    const sol = new THREE.DirectionalLight(0xfff1dc, 1.8);
    sol.position.set(350, 700, 600);
    sol.castShadow = true;
    sol.shadow.mapSize.set(2048, 2048);
    Object.assign(sol.shadow.camera, { left: -500, right: 500, top: 500, bottom: -500, near: 100, far: 2000 });
    sol.shadow.bias = -0.0004;
    sol.shadow.normalBias = 1.5;
    const contra = new THREE.DirectionalLight(0x7cc8d8, 0.9);
    contra.position.set(-500, 200, -200);
    const rgb = new THREE.PointLight(0x49d6ff, 0, 600, 1.2);
    cena.add(sol, contra, rgb);

    const mesa = new THREE.Mesh(new THREE.CircleGeometry(700, 64), new THREE.MeshStandardMaterial({ color: 0x1b2a23, roughness: .85 }));
    mesa.rotation.x = -Math.PI / 2;
    mesa.receiveShadow = true;
    cena.add(mesa);

    const camera = new THREE.PerspectiveCamera(32, 1, 5, 6000);
    camera.position.set(420, 230, 1000);
    const orbita = new OrbitControls(camera, renderer.domElement);
    orbita.enableDamping = true;
    orbita.minDistance = 90;
    orbita.maxDistance = 1900;
    orbita.maxPolarAngle = Math.PI * .93;

    /* ---------- materiais e formas ---------- */
    const mat = (color, roughness = .55, metalness = .1, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
    const metal = (c = 0xc9ced1, r = .32) => mat(c, r, .95);
    const cobre = () => mat(0xc77b4a, .3, .95);
    const ouro = () => mat(0xe0bd62, .3, 1);
    const plastico = (c = 0x15171a, r = .5) => mat(c, r, .05);
    const luz = (c, i = 1.6) => mat(0x111111, .4, 0, { emissive: c, emissiveIntensity: i });

    function mesh(geo, m, x = 0, y = 0, z = 0, pai) {
      const o = new THREE.Mesh(geo, m);
      o.position.set(x, y, z);
      o.castShadow = o.receiveShadow = true;
      pai?.add(o);
      return o;
    }
    const caixa = (pai, w, h, d, m, x = 0, y = 0, z = 0, r = 0) =>
      mesh(r ? new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01)) : new THREE.BoxGeometry(w, h, d), m, x, y, z, pai);
    function cil(pai, r, h, m, x, y, z, eixo = 'y', seg = 32) {
      const o = mesh(new THREE.CylinderGeometry(r, r, h, seg), m, x, y, z, pai);
      if (eixo === 'x') o.rotation.z = Math.PI / 2;
      if (eixo === 'z') o.rotation.x = Math.PI / 2;
      return o;
    }
    /* muitas cópias iguais (aletas, pinos, contatos) numa só chamada de desenho */
    function varios(pai, geo, m, posicoes) {
      const o = new THREE.InstancedMesh(geo, m, posicoes.length), aux = new THREE.Object3D();
      posicoes.forEach(([x, y, z, rz = 0], i) => { aux.position.set(x, y, z); aux.rotation.set(0, 0, rz); aux.updateMatrix(); o.setMatrixAt(i, aux.matrix); });
      o.castShadow = o.receiveShadow = true;
      pai.add(o);
      return o;
    }
    const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    function tubo(pai, pontos, r, m, seg = 40) {
      return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pontos), seg, r, 10), m, 0, 0, 0, pai);
    }

    /* ---------- texturas desenhadas em canvas ---------- */
    function textura(w, h, desenhar) {
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      desenhar(c.getContext('2d'), w, h);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = renderer.capabilities.getMaxAnisotropy();
      return t;
    }
    /* etiqueta: linhas = [[texto, tamanho relativo, cor, peso]] */
    function etiqueta(pai, w, h, linhas, { fundo = null, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, faixa, brilho = 0, rugoso = .45, met = .1 } = {}) {
      const escala = Math.min(8, 1024 / Math.max(w, h));
      const t = textura(Math.ceil(w * escala), Math.ceil(h * escala), (g, W, H) => {
        if (fundo) { g.fillStyle = fundo; g.fillRect(0, 0, W, H); }
        if (faixa) { g.fillStyle = faixa; g.fillRect(0, 0, W * .06, H); }
        const total = linhas.reduce((s, l) => s + l[1] * 1.25, 0);
        let yy = H / 2 - (total * H) / 2;
        g.textAlign = 'center'; g.textBaseline = 'middle';
        linhas.forEach(([txt, tam, cor = '#fff', peso = 700]) => {
          g.font = `${peso} ${tam * H}px "Space Grotesk", Arial, sans-serif`;
          g.fillStyle = cor;
          g.fillText(txt, W / 2, yy + tam * H * .62, W * .9);
          yy += tam * H * 1.25;
        });
      });
      const m = mat(0xffffff, rugoso, met, { map: t, transparent: !fundo, polygonOffset: true, polygonOffsetFactor: -2 });
      if (brilho) { m.emissive.set(0xffffff); m.emissiveMap = t; m.emissiveIntensity = brilho; }
      const o = mesh(new THREE.PlaneGeometry(w, h), m, x, y, z, pai);
      o.rotation.set(rx, ry, rz);
      o.castShadow = false;
      return o;
    }
    /* sorteio com semente: a mesma peça sempre sai igual */
    const semente = s => { let a = [...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7); return () => (a = (a * 1664525 + 1013904223) >>> 0) / 4294967296; };

    function pcb(w, h, base, trilha, id, marcas) {
      const e = 4, sorte = semente(id);
      return textura(w * e, h * e, (g, W, H) => {
        g.fillStyle = base; g.fillRect(0, 0, W, H);
        g.strokeStyle = trilha; g.lineWidth = 1.6;
        for (let i = 0; i < 420; i++) {
          let x = sorte() * W, y = sorte() * H;
          const paralelas = 1 + Math.floor(sorte() * 4), dx = sorte() > .5 ? 1 : -1, a = 20 + sorte() * 120, b = 15 + sorte() * 60, horiz = sorte() > .5;
          for (let k = 0; k < paralelas; k++) {
            const o = k * 6;
            g.beginPath();
            g.moveTo(x + (horiz ? 0 : o), y + (horiz ? o : 0));
            g.lineTo(x + (horiz ? a * dx : o), y + (horiz ? o : a * dx));
            g.lineTo(x + (horiz ? (a + b) * dx : o + b), y + (horiz ? o + b : (a + b) * dx));
            g.stroke();
          }
        }
        for (let i = 0; i < 900; i++) { g.fillStyle = sorte() > .8 ? '#c9a95c' : trilha; g.beginPath(); g.arc(sorte() * W, sorte() * H, 1.6 + sorte() * 1.6, 0, 7); g.fill(); }
        g.fillStyle = '#e8ece6'; g.textBaseline = 'middle';
        marcas.forEach(([txt, u, v, tam]) => { g.font = `700 ${tam * e}px Arial, sans-serif`; g.fillText(txt, u * e, v * e); });
      });
    }

    /* ---------- ventoinha ---------- */
    function ventoinha(pai, lado, { x = 0, y = 0, z = 0, ry = 0, rx = 0, moldura = true, cor = 0x14171a, pa = 0x24292e, aro = null, esp = 25, n = 9, selo = 'TT' } = {}) {
      const g = new THREE.Group();
      g.position.set(x, y, z); g.rotation.set(rx, ry, 0);
      pai.add(g);
      const R = lado / 2, r = R * .9;
      if (moldura) {
        const s = new THREE.Shape(), c = R * .12;
        s.moveTo(-R + c, -R); s.lineTo(R - c, -R); s.quadraticCurveTo(R, -R, R, -R + c); s.lineTo(R, R - c); s.quadraticCurveTo(R, R, R - c, R);
        s.lineTo(-R + c, R); s.quadraticCurveTo(-R, R, -R, R - c); s.lineTo(-R, -R + c); s.quadraticCurveTo(-R, -R, -R + c, -R);
        s.holes.push(new THREE.Path().absarc(0, 0, r, 0, Math.PI * 2, true));
        [-1, 1].forEach(a => [-1, 1].forEach(b => s.holes.push(new THREE.Path().absarc(a * R * .82, b * R * .82, R * .07, 0, 7, true))));
        mesh(new THREE.ExtrudeGeometry(s, { depth: esp, bevelEnabled: false, curveSegments: 40 }), plastico(cor), 0, 0, -esp / 2, g);
        seq(4, i => { const a = i * Math.PI / 2 + Math.PI / 4; const b = caixa(g, r, 2.4, 2, plastico(cor), Math.cos(a) * r / 2, Math.sin(a) * r / 2, -esp / 2 + 2); b.rotation.z = a; });
      }
      const rotor = new THREE.Group();
      g.add(rotor);
      const rc = r * .34;
      const forma = new THREE.Shape();
      forma.moveTo(rc * .8, -rc * .35);
      forma.quadraticCurveTo(r * .7, -r * .34, r * .95, -r * .1);
      forma.quadraticCurveTo(r * 1.0, r * .18, r * .82, r * .42);
      forma.quadraticCurveTo(r * .56, r * .24, rc * .72, rc * .62);
      const geoPa = new THREE.ExtrudeGeometry(forma, { depth: 1.1, bevelEnabled: false, curveSegments: 14 });
      geoPa.translate(0, 0, -.55);
      geoPa.rotateX(.42);
      seq(n, i => { mesh(geoPa, plastico(pa, .38), 0, 0, 0, rotor).rotation.z = i * Math.PI * 2 / n; });
      cil(rotor, rc, esp * .5, plastico(cor, .35), 0, 0, 0, 'z');
      etiqueta(rotor, rc * 1.5, rc * 1.5, [[selo, .42, '#f2d277']], { z: esp * .25 + .4 });
      if (aro) mesh(new THREE.TorusGeometry(r * .985, R * .022, 8, 64), luz(aro, .25), 0, 0, esp / 2, g).userData.led = true;
      rotor.userData.gira = true;
      return g;
    }

    /* ---------- layout: onde a placa fica dentro do gabinete ---------- */
    function layout(b) {
      const gab = b.gabinete?.id || 'mid';
      let [D, H, W] = CASOS[gab];
      if (b.placa?.formato === 'ATX' && gab === 'mini') H = 405;
      const x0 = -D / 2 + 16, topo = H / 2 - (gab === 'mini' ? 34 : 48), zb = -W / 2 + 14;
      const atx = b.placa?.formato === 'ATX';
      const alt = b.placa ? (atx ? 305 : 244) : 244;
      return { D, H, W, x0, topo, zb, alt, piso: -H / 2, p: (u, v, h = 0) => V(x0 + u, topo - v, zb + h) };
    }

    /* ---------- gabinete ---------- */
    function gabinete(g, item, L) {
      const { D, H, W } = L;
      const chapa = mat(item.id === 'full' ? 0x1b1d20 : 0x222528, .42, .7), borda = mat(0x0e1012, .5, .4);
      const t = 3;
      caixa(g, D, t, W, chapa, 0, -H / 2, 0);
      caixa(g, D, H, t, chapa, 0, 0, -W / 2);
      /* topo vazado: moldura e grelha */
      [-1, 1].forEach(s => caixa(g, D, t, 24, chapa, 0, H / 2, s * (W / 2 - 12)));
      [-1, 1].forEach(s => caixa(g, 26, t, W - 48, chapa, s * (D / 2 - 13), H / 2, 0));
      varios(g, new THREE.BoxGeometry(2.4, 1.6, W - 48), borda, seq(Math.floor((D - 60) / 9), i => [-D / 2 + 32 + i * 9, H / 2, 0]));
      /* traseira: recorte de E/S, grelha e tampas PCIe */
      const xt = -D / 2;
      caixa(g, t, H, 18, chapa, xt, 0, -W / 2 + 9);
      caixa(g, t, H, 26, chapa, xt, 0, W / 2 - 13);
      caixa(g, t, 26, W - 44, chapa, xt, H / 2 - 13, -4);
      caixa(g, t, H * .36, W - 44, chapa, xt, -H / 2 + H * .18, -4);
      varios(g, new THREE.BoxGeometry(t + 1, 9, 110), metal(0x6d7378), seq(item.formatos.includes('ATX') ? 7 : 4, i => [xt, L.topo - 186 - i * 20, -W / 2 + 74]));
      /* frente de malha */
      const malha = textura(128, 128, c => {
        c.fillStyle = '#fff'; c.fillRect(0, 0, 128, 128); c.fillStyle = '#000';
        for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { c.beginPath(); c.arc(x * 8 + (y % 2) * 4, y * 8 + 4, 2.9, 0, 7); c.fill(); }
      });
      malha.wrapS = malha.wrapT = THREE.RepeatWrapping;
      malha.repeat.set(W / 45, H / 45);
      malha.colorSpace = THREE.NoColorSpace;
      mesh(new THREE.PlaneGeometry(W - 16, H - 16), mat(0x2b2f33, .4, .8, { alphaMap: malha, alphaTest: .4, side: THREE.DoubleSide }), D / 2 + 2, 0, 0, g).rotation.y = Math.PI / 2;
      [-1, 1].forEach(s => { caixa(g, 8, H, 9, borda, D / 2, 0, s * (W / 2 - 4), 2); caixa(g, 8, 9, W, borda, D / 2, s * (H / 2 - 4), 0, 2); });
      /* ventoinhas */
      const n = item.id === 'mini' ? 2 : 3, tam = 120;
      seq(n, i => ventoinha(g, tam, { x: D / 2 - 18, y: H / 2 - 74 - i * (item.id === 'mini' ? 128 : 126), z: 4, ry: -Math.PI / 2, aro: 0x49d6ff }));
      ventoinha(g, item.id === 'mini' ? 92 : 120, { x: xt + 15, y: L.topo - 82, z: -W / 2 + 92, ry: Math.PI / 2 });
      /* cobertura da fonte */
      const ys = -H / 2 + 100;
      caixa(g, D - 12, 2.5, W - 8, chapa, 0, ys, 0);
      caixa(g, D * .34, 11, 2.5, chapa, -D * .3, ys - 5.5, W / 2 - 6);
      etiqueta(g, 90, 9, [['TECH TEACH', .75, '#d8b45c']], { x: -D * .3, y: ys - 5.5, z: W / 2 - 4.4 });
      varios(g, new THREE.CylinderGeometry(3, 3.6, 7, 6), ouro(), [[0, 14], [150, 14], [226, 14], [0, 165], [226, 165], [0, L.alt - 16], [226, L.alt - 16]].map(([u, v]) => [L.x0 + 10 + u, L.topo - v, -W / 2 + 5]).map(a => a));
      /* pés, botões e quinas */
      [-1, 1].forEach(a => [-1, 1].forEach(c => cil(g, 13, 16, plastico(0x0b0c0d), a * (D / 2 - 40), -H / 2 - 9, c * (W / 2 - 30))));
      cil(g, 9, 4, metal(), D / 2 - 26, H / 2 + 3, W / 2 - 12);
      mesh(new THREE.TorusGeometry(10.5, 1, 8, 32), luz(0x49d6ff, .2), D / 2 - 26, H / 2 + 3, W / 2 - 12, g).rotation.x = Math.PI / 2;
      g.children[g.children.length - 1].userData.led = true;
      [0, 1].forEach(i => caixa(g, 13, 2.5, 6, metal(0x8d949a), D / 2 - 52 - i * 20, H / 2 + 2, W / 2 - 12));
      [-1, 1].forEach(a => caixa(g, 6, H, 6, borda, a * (D / 2 - 2), 0, W / 2 - 2, 2));
      [-1, 1].forEach(a => caixa(g, D, 6, 6, borda, 0, a * (H / 2 - 1), W / 2 - 2, 2));
      /* lateral de vidro temperado */
      const vidro = mesh(new THREE.PlaneGeometry(D - 12, H - 12), new THREE.MeshPhysicalMaterial({ color: 0x9fb8c4, transparent: true, opacity: .09, roughness: .03, metalness: 0, clearcoat: 1, depthWrite: false }), 0, 0, W / 2 + 1, g);
      vidro.castShadow = vidro.receiveShadow = false;
      vidro.userData.vidro = true;
    }

    /* ---------- placa-mãe ---------- */
    function placaMae(g, item, L) {
      const { p } = L, alt = L.alt, larg = 244;
      const nivel = item.vrm;
      const base = ['a520', 'h61', 'h81'].includes(item.id) ? '#10301f' : item.id === 'h610' ? '#14233a' : item.id === '970fx' ? '#2a1c12' : '#101214';
      const trilha = ['a520', 'h61', 'h81'].includes(item.id) ? '#1d4a31' : item.id === 'h610' ? '#20375a' : item.id === '970fx' ? '#46301f' : '#23272c';
      const acento = { '970fx': '#e5604c', b350: '#f4a259', h61: '#8b9298', h81: '#8b9298', b250: '#7cc8d8', z270: '#e5604c', b365: '#7cc8d8', z390: '#a98cf0', b460: '#7cc8d8', z590: '#49d6ff', a520: '#8b9298', b450: '#f4a259', b650e: '#9fd67a', b850: '#9fd67a', b760d5: '#7cc8d8', z690d4: '#a98cf0', h810: '#8b9298', a620: '#8b9298', h610: '#8b9298', b550: '#f4a259', b650: '#9fd67a', b760d4: '#7cc8d8', b860: '#7cc8d8', x570: '#e5604c', x870e: '#d8b45c', z790: '#a98cf0', z890: '#49d6ff' }[item.id] || '#9fd67a';
      const c = p(larg / 2, alt / 2, -1);
      caixa(g, larg, alt, 1.8, plastico(new THREE.Color(base).getHex()), c.x, c.y, c.z);
      const tex = pcb(larg, alt, base, trilha, item.id, [
        [item.nome, 62, alt > 250 ? 248 : 170, 9], [item.socket, 72, 122, 6], [`${item.ram} · ${item.slots} SLOTS`, 156, 164, 4.6], ['PCIEX16', 134, 181, 4], ['CPU_PWR', 58, 6, 3.6],
        ['ATX_24P', 206, 46, 3.6], ['SATA', 212, 172, 3.6], ['F_PANEL', 190, alt - 8, 3.6], ['AUDIO', 8, alt - 8, 3.6], ['TECH TEACH', 150, alt - 18, 5]
      ]);
      mesh(new THREE.PlaneGeometry(larg, alt), mat(0xffffff, .55, .2, { map: tex }), c.x, c.y, c.z + 1, g);
      /* furos de fixação */
      [[8, 8], [155, 8], [236, 8], [8, 165], [236, 165], [8, alt - 8], [236, alt - 8]].forEach(([u, v]) => { const a = p(u, v, .2); mesh(new THREE.RingGeometry(2.4, 5, 24), ouro(), a.x, a.y, a.z, g); });
      const bloco = (u, v, w, h, d, m, r = 0, z = 0) => { const a = p(u + w / 2, v + h / 2, z + d / 2); return caixa(g, w, h, d, m, a.x, a.y, a.z, r); };
      /* socket */
      const amd = item.socket.startsWith('AM');
      bloco(72, 52, 56, 56, 4, plastico(0x23262a), 2);
      bloco(77, 57, 46, 46, .6, mat(0xd9c27a, .35, .9), 0, 4);
      varios(g, new THREE.BoxGeometry(1, 1, .8), ouro(), seq(400, i => { const a = p(80 + (i % 20) * 2.1, 60 + Math.floor(i / 20) * 2.1, 4.8); return [a.x, a.y, a.z]; }));
      bloco(amd ? 67 : 68, 54, 3, 58, 7, metal(0x9aa0a5));
      bloco(130, 54, 3, 58, 7, metal(0x9aa0a5));
      const al = p(amd ? 134 : 135, 82, 7); cil(g, 1.4, 68, metal(), al.x, al.y, al.z, 'y', 8);
      /* E/S traseira */
      bloco(0, 14, 26, 150, 6, metal(0x8c9298));
      bloco(2, 14, 34, 148, nivel > 1 ? 40 : 30, mat(0x1c1f23, .3, .7), 7, 6);
      const portas = [[20, 14, 0x2f6fdd], [38, 14, 0x2f6fdd], [56, 16, 0x202225], [76, 14, 0xd2342f], [94, 13, 0x222222], [112, 16, 0xb0b4b8], [132, 9, 0x59b95b], [144, 9, 0xe880a8], [156, 9, 0x3f8fd8]];
      portas.forEach(([v, h, cor]) => { const a = p(-4, v + h / 2, 14); caixa(g, 16, h, 14, metal(0xb9bfc4), a.x, a.y, a.z, 1); const d = p(-12.3, v + h / 2, 14); caixa(g, 1, h - 3, 9, plastico(cor), d.x, d.y, d.z); });
      /* VRM: indutores, capacitores e dissipadores */
      const fases = 4 + nivel * 3;
      seq(fases, i => { const v = 26 + i * (112 / fases); bloco(52, v, 10, 112 / fases - 2, 8, plastico(0x3b3f44, .7), 1); });
      varios(g, new THREE.CylinderGeometry(3.4, 3.4, 9, 16).rotateX(Math.PI / 2), metal(0xbfc4c8), seq(fases + 3, i => { const a = p(66, 28 + i * (108 / (fases + 2)), 4.5); return [a.x, a.y, a.z]; }));
      const aletas = (u, v, w, h, alto, vertical) => {
        bloco(u, v, w, h, alto * .45, mat(0x2b2f34, .35, .85), 1.5);
        const n = Math.floor((vertical ? h : w) / 6);
        seq(n, i => bloco(vertical ? u : u + i * 6 + 1, vertical ? v + i * 6 + 1 : v, vertical ? w : 3.5, vertical ? 3.5 : h, alto * .55, mat(0x2b2f34, .35, .85), 0, alto * .45));
        bloco(vertical ? u + w / 2 - 1.5 : u + 6, vertical ? v + 6 : v + h / 2 - 1.5, vertical ? 3 : w - 12, vertical ? h - 12 : 3, 1.2, metal(new THREE.Color(acento).getHex(), .3), 0, alto);
      };
      aletas(37, 24, 13, 118, 10 + nivel * 9, true);
      if (nivel > 1) aletas(68, 12, 68, 20, 8 + nivel * 7, false);
      /* RAM */
      const us = item.slots === 4 ? [160, 170, 180, 190] : [170, 190];
      us.forEach((u, i) => {
        bloco(u - 3.2, 14, 6.4, 144, 7, plastico(nivel > 1 && i % 2 ? 0x55595f : 0x1b1d20), 1);
        bloco(u - .8, 20, 1.6, 132, .4, plastico(0x050505), 0, 7);
        bloco(u - 4, 6, 8, 8, 12, plastico(0xd9dcdf), 1.5); bloco(u - 4, 158, 8, 8, 12, plastico(0xd9dcdf), 1.5);
      });
      /* energia */
      bloco(226, 52, 11, 54, 13, plastico(0x101113), 1);
      varios(g, new THREE.BoxGeometry(3, 3, 1), plastico(0x000000), seq(24, i => { const a = p(229 + (i % 2) * 5, 55 + Math.floor(i / 2) * 4.3, 13.2); return [a.x, a.y, a.z]; }));
      bloco(38, 3, 22, 10, 12, plastico(0x101113), 1);
      /* PCIe */
      const slot = (v, w, reforco) => {
        bloco(42, v, w, 7.5, 11, reforco ? metal(0xaab0b5) : plastico(0x1d1f22), 1);
        bloco(45, v + 2.8, w - 6, 2, .4, plastico(0x030303), 0, 11);
        bloco(42 + w, v, 7, 7.5, 14, plastico(0xd9dcdf), 1.5);
      };
      slot(181, 89, nivel > 1);
      if (alt > 250) { slot(246, 89); slot(286, 25); } else slot(230, 25);
      /* chipset */
      const tam = nivel === 3 ? 58 : 40;
      bloco(170, 188, tam, tam, 9, mat(0x25292e, .32, .85), 4);
      const cs = p(170 + tam / 2, 188 + tam / 2, 9.4);
      etiqueta(g, tam * .8, tam * .5, [[item.id.replace(/d[45]$/, '').toUpperCase(), .5, acento]], { x: cs.x, y: cs.y, z: cs.z });
      if (nivel === 3) { const l = p(170 + tam / 2, 188 + tam - 5, 9.8); caixa(g, tam - 10, 2, 1, luz(new THREE.Color(acento).getHex(), .3), l.x, l.y, l.z).userData.led = true; }
      /* SATA, pilha, chips e capacitores */
      seq(item.sata, i => { const a = p(236, 178 + i * 9.5, 5); caixa(g, 16, 7.6, 10, plastico(0x2a2d31), a.x, a.y, a.z, 1); });
      const bat = p(148, alt > 250 ? 268 : 210, 2.5); cil(g, 10, 4, metal(0xd6dade, .25), bat.x, bat.y, bat.z, 'z'); etiqueta(g, 17, 10, [['CR2032', .45, '#222']], { x: bat.x, y: bat.y, z: bat.z + 2.2 });
      bloco(14, alt - 62, 12, 12, 2.4, plastico(0x0c0c0d)); bloco(150, 236, 9, 9, 2, plastico(0x0c0c0d)); bloco(212, 150, 10, 10, 2, plastico(0x0c0c0d));
      varios(g, new THREE.CylinderGeometry(2.8, 2.8, 8, 14).rotateX(Math.PI / 2), mat(0xd8b45c, .3, .9), seq(10, i => { const a = p(8 + (i % 5) * 7, alt - 44 + Math.floor(i / 5) * 9, 4); return [a.x, a.y, a.z]; }));
      const sorte = semente(item.id + 'smd');
      varios(g, new THREE.BoxGeometry(3, 1.6, 1), mat(0x8a6a48, .5, .3), seq(150, () => { const a = p(30 + sorte() * 200, 168 + sorte() * (alt - 178), .6); return [a.x, a.y, a.z, sorte() > .5 ? Math.PI / 2 : 0]; }));
      /* suportes M.2 vazios */
      posM2(item).forEach(([u, v]) => { bloco(u - 3, v + 7, 7, 8, 3.5, metal(0xb9bfc4)); const s = p(u + 82, v + 11, 2); cil(g, 2.6, 4, ouro(), s.x, s.y, s.z, 'z', 12); });
    }
    const posM2 = placa => (placa?.formato === 'ATX' ? [[60, 152], [60, 208], [60, 262], [146, 262]] : [[60, 152], [60, 204]]).slice(0, placa?.m2 ?? 1);

    /* ---------- processador ---------- */
    function cpu(g, item, L) {
      const intel = item.socket.startsWith('LGA');
      const w = intel ? 37.5 : 40, h = intel ? 45 : 40;
      const c = L.p(100, 80, 5.2);
      g.position.copy(c);
      caixa(g, w, h, 1.6, mat(intel ? 0x1f5a3a : 0x1d5c34, .5, .2), 0, 0, .8);
      varios(g, new THREE.BoxGeometry(1.4, .8, .7), mat(0x9a7b55, .4, .5), seq(36, i => [(-w / 2 + 3) + (i % 18) * ((w - 6) / 17), (i < 18 ? 1 : -1) * (h / 2 - 2.2), 1.9]));
      const s = new THREE.Shape();
      const a = w * .39, b = h * (intel ? .41 : .39);
      if (item.socket === 'AM5') {
        /* tampa recortada do AM5 */
        const pts = [[-a, -b], [-a * .45, -b], [-a * .45, -b * .72], [-a * .12, -b * .72], [-a * .12, -b], [a * .12, -b], [a * .12, -b * .72], [a * .45, -b * .72], [a * .45, -b], [a, -b],
          [a, -b * .45], [a * .72, -b * .45], [a * .72, b * .45], [a, b * .45], [a, b], [a * .45, b], [a * .45, b * .72], [-a * .45, b * .72], [-a * .45, b], [-a, b], [-a, b * .45], [-a * .72, b * .45], [-a * .72, -b * .45], [-a, -b * .45]];
        pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y));
      } else {
        s.moveTo(-a, -b); s.lineTo(a, -b); s.lineTo(a, b); s.lineTo(-a, b);
      }
      mesh(new THREE.ExtrudeGeometry(s, { depth: 2.6, bevelEnabled: true, bevelSize: .8, bevelThickness: .6, bevelSegments: 2 }), metal(0xc3c8cc, .34), 0, 0, 2, g);
      const partes = item.nome.split(' ');
      etiqueta(g, a * 1.55, b * 1.45, [[partes[0], .17, '#1c1f22'], [partes.slice(1, -1).join(' '), .13, '#1c1f22'], [partes[partes.length - 1], .24, '#0d0f11'], [`${item.socket} · ${item.nucleos}N/${item.threads}T`, .09, '#2c3136', 500]], { z: 5.35, rugoso: .35, met: .4 });
      const tri = new THREE.Shape(); tri.moveTo(0, 0); tri.lineTo(3.4, 0); tri.lineTo(0, 3.4);
      mesh(new THREE.ShapeGeometry(tri), ouro(), -w / 2 + .8, -h / 2 + .8, 1.75, g);
    }

    /* ---------- memória ---------- */
    function ram(g, item, L, placa) {
      const slots = placa?.slots || 4;
      const us = slots === 4 ? (item.modulos === 1 ? [170] : [170, 190]) : (item.modulos === 1 ? [190] : [170, 190]);
      const d5 = item.tipo === 'DDR5';
      const cor = d5 ? 0x1a1c20 : item.tipo === 'DDR3' ? 0x1f5f8a : item.mts >= 3600 ? 0x8f1f24 : 0x2d3a44;
      us.forEach(u => {
        const m = new THREE.Group();
        m.position.copy(L.p(u, 86, 7));
        g.add(m);
        caixa(m, 1.3, 133, 31, mat(0x123a25, .5, .2), 0, 0, 15.5);
        varios(m, new THREE.BoxGeometry(1.7, .62, 4), ouro(), seq(130, i => [0, -64 + i * .99 + (i > (d5 ? 63 : 68) ? 1.6 : 0), 2]));
        [-1, 1].forEach(s => {
          caixa(m, 2.4, 131, d5 ? 29 : 25, mat(cor, .34, .75), s * 1.9, 0, d5 ? 21 : 20, 1);
          varios(m, new THREE.BoxGeometry(.8, 2.2, 17), mat(0x0d0e10, .4, .8), seq(7, i => [s * 3.25, (i < 4 ? -52 + i * 6 : 16 + i * 6), 21]));
          etiqueta(m, 62, 19, [[`${item.gb / item.modulos} GB ${item.tipo}`, .42], [`${item.mts} MT/s · CL${item.cl}`, .28, '#d9dee3', 500]], { fundo: d5 ? '#24272d' : '#111316', faixa: d5 ? '#49d6ff' : '#f4a259', x: s * 3.45, z: 21, ry: s * Math.PI / 2, rz: s * Math.PI / 2 });
        });
        if (d5) caixa(m, 5, 124, 5, luz(0x8a6cff, .35), 0, 0, 37.5, 2).userData.led = true;
        else seq(12, i => caixa(m, 5.4, 6, 5, mat(cor, .34, .75), 0, -55 + i * 10, 34, 1));
      });
    }

    /* ---------- placa de vídeo ---------- */
    function gpu(g, item, L) {
      const nv = /^[rg]tx/.test(item.id), amd = item.id.startsWith('rx');
      const comp = item.len, alto = 112;
      const esp = item.tdp < 150 ? 38 : item.tdp < 250 ? 44 : item.tdp < 400 ? 54 : 62;
      const corpo = mat(item.id === 'rtx5090' || item.id === 'rtx5080' ? 0x2a2d31 : 0x17191c, .35, .7);
      const acento = nv ? 0x76b900 : amd ? 0xd9262c : 0x2a8cff;
      const aHex = nv ? '#76b900' : amd ? '#e0353b' : '#2a8cff';
      /* origem: canto traseiro junto ao slot; y desce, z sai da placa-mãe */
      g.position.copy(L.p(22, 182, 9));
      const cx = comp / 2;
      caixa(g, comp - 12, 1.6, alto - 6, mat(0x0f1a14, .5, .2), cx - 6, 0, alto / 2 + 2);
      caixa(g, 82, 1.7, 7, ouro(), 65, 0, 3);
      varios(g, new THREE.BoxGeometry(.5, 1.9, 7), plastico(0x0f1a14), seq(60, i => [26 + i * 1.33, 0, 3]));
      caixa(g, comp - 4, 3, alto - 4, mat(0x24272b, .28, .85), cx, 3.2, alto / 2 + 4, 1);
      varios(g, new THREE.BoxGeometry(3, .6, 46), plastico(0x07080a), seq(8, i => [comp - 62 + i * 6.5, 4.8, alto / 2 + 4]));
      etiqueta(g, Math.min(150, comp * .6), 40, [[item.nome.replace(/^(AMD|NVIDIA|Intel) /, ''), .36], [`${item.vram} GB ${item.mem}`, .24, aHex, 600]], { x: cx - 24, y: 4.9, z: alto / 2 + 4, rx: -Math.PI / 2, met: .5 });
      /* dissipador */
      varios(g, new THREE.BoxGeometry(.9, esp - 20, alto - 14), metal(0x9ea5aa, .4), seq(Math.floor((comp - 22) / 3.2), i => [12 + i * 3.2, -(esp - 20) / 2 - 2, alto / 2 + 4]));
      [20, 42, 64, 86].forEach(z => cil(g, 3, comp - 14, cobre(), cx, -6, z, 'x', 12));
      /* capa com as ventoinhas */
      const n = comp >= 270 ? 3 : 2;
      const raio = Math.min((comp - 16) / n / 2 - 2, 46);
      const capa = new THREE.Shape();
      capa.moveTo(2, 4); capa.lineTo(comp - 10, 4); capa.lineTo(comp, 16); capa.lineTo(comp, alto - 8); capa.lineTo(comp - 10, alto + 4); capa.lineTo(2, alto + 4);
      const xs = seq(n, i => 8 + (comp - 16) * (i + .5) / n);
      xs.forEach(x => capa.holes.push(new THREE.Path().absarc(x, alto / 2 + 4, raio, 0, Math.PI * 2, true)));
      mesh(new THREE.ExtrudeGeometry(capa, { depth: 10, bevelEnabled: true, bevelSize: 1, bevelThickness: 1, curveSegments: 40 }).rotateX(Math.PI / 2), corpo, 0, -esp + 17, 0, g);
      xs.forEach(x => {
        ventoinha(g, raio * 2 / .9, { x, y: -esp + 12, z: alto / 2 + 4, rx: Math.PI / 2, moldura: false, esp: 12, n: 11, selo: nv ? item.nome.match(/[RG]TX/)[0] : amd ? 'RX' : 'ARC' });
        mesh(new THREE.TorusGeometry(raio + 1, 1.3, 8, 56), metal(acento, .3), x, -esp + 6.5, alto / 2 + 4, g).rotation.x = Math.PI / 2;
      });
      /* lateral visível: nome, faixa iluminada e conector de energia */
      caixa(g, comp - 4, esp - 8, 4, corpo, cx, -esp / 2 + 2, alto + 3, 1.5);
      etiqueta(g, Math.min(comp * .62, 190), esp * .5, [[nv ? 'GEFORCE ' + item.nome.match(/[RG]TX.*/)[0].replace(/ \d+GB$/, '') : item.nome.replace(/^(AMD|Intel) /, '').replace(/ \d+GB$/, '').toUpperCase(), .62]], { x: cx - comp * .1, y: -esp / 2 + 1, z: alto + 5.2, brilho: .35 });
      caixa(g, comp * .2, 3, 1, luz(acento, .7), comp * .84, -esp / 2 + 2, alto + 5.4).userData.led = true;
      const pinos = item.tdp >= 300 || (nv && item.tdp >= 200) ? 1 : item.tdp > 200 ? 2 : 1;
      seq(pinos, i => caixa(g, 20, 9, 9, plastico(0x08090a), comp * .82 - i * 23, 1, alto + 1, 1));
      /* espelho traseiro com as saídas */
      caixa(g, 2, esp + 4, alto + 2, metal(), -2, -esp / 2 + 4, alto / 2 + 6);
      caixa(g, 14, esp, 2, metal(), -8, -esp / 2 + 4, alto + 8);
      seq(4, i => caixa(g, 5, 7, i === 3 ? 15 : 17, plastico(0x050505), -3.5, -6, 20 + i * 23));
      varios(g, new THREE.BoxGeometry(2.6, 3, 70), plastico(0x222528), seq(5, i => [-2.2, -16 - i * ((esp - 20) / 5), alto / 2 + 6]));
      g.userData.cabo = V(comp * .82, 1, alto + 8).add(g.position);
      g.userData.ponta = g.position.x + comp + 16;
    }

    /* ---------- armazenamento ---------- */
    function discos(g, lista, L, placa) {
      const m2s = posM2(placa);
      let iM2 = 0, iH = 0, iS = 0;
      const xb = L.D / 2 - 118;
      lista.forEach(d => {
        const u = new THREE.Group();
        g.add(u);
        u.userData.nome = d.nome;
        const cap = d.gb >= 1000 ? `${d.gb / 1000} TB` : `${d.gb} GB`;
        if (d.porta === 'm2') {
          const sobra = iM2 >= (placa?.m2 ?? 4);
          const [mu, mv] = m2s[iM2] || [60, 152 + iM2 * 26];
          iM2++;
          u.position.copy(L.p(mu + 40, mv + 11, sobra ? 60 : 4.6));
          const g5 = d.id.startsWith('nv5');
          caixa(u, 80, 22, .9, mat(g5 ? 0x101214 : 0x0f3b39, .45, .3), 0, 0, 0);
          varios(u, new THREE.BoxGeometry(3.6, .5, 1.1), ouro(), seq(20, i => [-38.2, -9.5 + i + (i > 13 ? 1.6 : 0), 0]));
          caixa(u, 12, 12, 1.4, metal(0x9aa0a5, .25), -26, 0, 1.1);
          [-4, 16].forEach(x => caixa(u, 17, 15, 1.3, plastico(0x0b0b0c, .35), x, 0, 1.05));
          if (g5) {
            caixa(u, 70, 22, 5, metal(0x3c4147), 2, 0, 4.4, 1);
            varios(u, new THREE.BoxGeometry(66, 1.4, 6), metal(0x50565d), seq(7, i => [2, -9 + i * 3, 9.8]));
          }
          etiqueta(u, 46, 15, [[`NVMe ${g5 ? 'Gen5' : d.id.startsWith('nv3') ? 'Gen3' : 'Gen4'} · ${cap}`, .42], [`até ${d.mbs} MB/s`, .3, '#f2d277', 500]], { fundo: '#1b1d22', x: 7, z: g5 ? 13 : 2 });
          if (sobra) u.userData.erro = true;
        } else if (d.id.startsWith('hdd')) {
          u.position.set(xb, L.piso + 17 + iH++ * 28, -18);
          caixa(u, 147, 25, 101.6, metal(0x9aa0a6, .38), 0, 0, 0, 3);
          caixa(u, 140, 3, 94, plastico(0x1f4a32), 0, -13, 0);
          cil(u, 43, 1.6, metal(0xc6cbd0, .2), -18, 13, 0);
          cil(u, 8, 2.4, metal(0x777d83), -18, 13.4, 0);
          [-66, 0, 66].forEach(x => [-45, 45].forEach(z => cil(u, 3, 2, metal(0x4a4e52), x, 13, z, 'y', 10)));
          etiqueta(u, 92, 70, [['HARD DRIVE', .12, '#111'], [cap, .26, '#111'], [`${d.nome.match(/\d+ RPM/)[0]} · SATA 6 Gb/s`, .09, '#222', 500], ['||||||||||||||||||||||||', .14, '#111', 400]], { fundo: '#eef0ec', x: 18, y: 14.6, rx: -Math.PI / 2 });
          etiqueta(u, 100, 17, [[d.nome, .55, '#111']], { fundo: '#e8eae6', z: 51.2 });
        } else {
          u.position.set(xb - iS * 6, L.piso + 45, L.W / 2 - 24 - iS * 11);
          iS++;
          caixa(u, 100, 70, 7, mat(0x1d2025, .3, .8), 0, 0, 0, 3);
          etiqueta(u, 88, 56, [['SSD', .3], [cap, .22, '#7cc8d8'], ['2,5" · SATA III', .11, '#b9c2c9', 500]], { fundo: '#23272e', faixa: '#49d6ff', z: 3.7, met: .4 });
          caixa(u, 5, 40, 4, plastico(0x050505), 51.5, -4, 0);
        }
      });
    }

    /* ---------- fonte ---------- */
    function fonte(g, item, L) {
      const generica = item.selo === 'sem selo';
      const comp = generica ? 125 : item.w >= 850 ? 170 : item.w >= 650 ? 155 : 140;
      const corSelo = { Bronze: '#b5763c', Gold: '#d8b45c', Platinum: '#cfd6dc' }[item.selo] || '#777';
      g.position.set(-L.D / 2 + comp / 2 + 4, L.piso + 46, -L.W / 2 + 80);
      const corpo = generica ? metal(0x9a9d9c, .55) : mat(0x141619, .45, .65);
      caixa(g, comp, 86, 150, corpo, 0, 0, 0, 3);
      etiqueta(g, comp - 18, 64, generica
        ? [['SUPER POWER', .2, '#333'], ['"500 W"', .3, '#a01818'], ['sem certificação', .14, '#333', 500]]
        : [['TECH TEACH POWER', .17, '#fff'], [`${item.w} W`, .36, corSelo], [`80 PLUS ${item.selo.toUpperCase()}`, .16, corSelo]],
        { fundo: generica ? '#d9d6c8' : '#1b1e23', faixa: corSelo, z: 75.3, met: .3 });
      /* grelha e ventoinha no topo, para ficar visível */
      ventoinha(g, Math.min(120, comp - 20), { y: 38, rx: -Math.PI / 2, moldura: false, esp: 8, n: generica ? 7 : 9 });
      [14, 26, 38, 50].forEach(r => mesh(new THREE.TorusGeometry(r, 1, 6, 48), metal(0x8d949a), 0, 45, 0, g).rotation.x = Math.PI / 2);
      caixa(g, 118, 1.4, 2, metal(0x8d949a), 0, 45.4, 0); caixa(g, 2, 1.4, 118, metal(0x8d949a), 0, 45.4, 0);
      /* traseira: tomada e chave */
      caixa(g, 3, 24, 32, plastico(0x050505), -comp / 2 - 1, -10, 35);
      caixa(g, 4, 18, 12, plastico(0xb52a2a), -comp / 2 - 1, -10, -5);
      if (!generica) varios(g, new THREE.BoxGeometry(2, 9, 16), plastico(0x050505), seq(8, i => [comp / 2 + .5, i % 2 ? -18 : 4, -54 + Math.floor(i / 2) * 36]));
      g.userData.saida = V(comp / 2, 0, 20).add(g.position);
    }

    /* ---------- coolers ---------- */
    function cooler(g, item, L, b) {
      const base = L.p(100, 80, 10.6);
      const amd = !b.cpu || b.cpu.socket.startsWith('AM');
      if (item.id === 'box') {
        g.position.copy(base);
        if (amd) {
          caixa(g, 46, 46, 7, metal(), 0, 0, 3.5);
          varios(g, new THREE.BoxGeometry(1.4, 88, 24), metal(0xb9c0c5), seq(30, i => [-43 + i * 2.96, 0, 18]));
          ventoinha(g, 92, { z: 44, esp: 22, n: 7, selo: 'BOX' });
        } else {
          cil(g, 17, 26, metal(), 0, 0, 13, 'z');
          varios(g, new THREE.BoxGeometry(28, 1.2, 26), metal(0xb9c0c5), seq(52, i => { const a = i * Math.PI * 2 / 52; return [Math.cos(a) * 30, Math.sin(a) * 30, 14, a]; }));
          ventoinha(g, 92, { z: 40, moldura: false, esp: 18, n: 7, selo: 'BOX' });
          mesh(new THREE.TorusGeometry(44, 2.4, 8, 56), plastico(), 0, 0, 40, g);
          [-1, 1].forEach(x => [-1, 1].forEach(y => { caixa(g, 34, 6, 4, plastico(), x * 30, y * 30, 34).rotation.z = x * y * Math.PI / 4; cil(g, 4.5, 40, plastico(0x222427), x * 40, y * 40, 14, 'z', 12); }));
        }
      } else if (item.id === 'baixo') {
        g.position.copy(base);
        caixa(g, 42, 42, 7, cobre(), 0, 0, 3.5, 1.5);
        [-27, -9, 9, 27].forEach(y => tubo(g, [V(20, y * .4, 6), V(0, y, 9), V(-38, y, 14), V(-40, y, 26)], 2.8, cobre()));
        varios(g, new THREE.BoxGeometry(94, 94, .7), metal(0xc3cacf, .36), seq(6, i => [0, 0, 12 + i * 2.6]));
        ventoinha(g, 92, { z: 33, esp: 14 });
      } else if (!item.rad) {
        g.position.copy(base);
        const dupla = item.id === 'dupla', alto = item.alt - 8;
        const fan = item.id === 'compacta' ? 92 : 120;
        caixa(g, 42, 42, 9, cobre(), 0, 0, 4.5, 1.5);
        caixa(g, 46, 22, 7, metal(), 0, 0, 12, 2);
        const torres = dupla ? [-34, 34] : [-4];
        const larg = dupla ? 40 : 48;
        torres.forEach(cx => {
          varios(g, new THREE.BoxGeometry(larg, 122, .8), metal(0xc3cacf, .36), seq(Math.floor((alto - 36) / 3.4), i => [cx, 0, 34 + i * 3.4]));
          caixa(g, larg + 2, 124, 3, mat(0x1b1d21, .3, .85), cx, 0, alto, 1.5);
          etiqueta(g, larg - 8, 60, [['TECH TEACH', .11, '#d8b45c']], { x: cx, z: alto + 1.7, rz: Math.PI / 2 });
          [-38, -13, 13, 38].forEach(y => { cil(g, 3.4, 6, cobre(), cx, y, alto + 4, 'z', 16); });
        });
        [-38, -13, 13, 38].forEach(y => torres.forEach(cx => tubo(g, [V(0, y * .3, 8), V(cx * .55, y * .7, 14), V(cx, y, 34), V(cx, y, alto / 2), V(cx, y, alto + 3)], 3.1, cobre())));
        const zf = Math.max(alto - fan / 2 - 2, fan / 2 + 2);
        if (dupla) { ventoinha(g, 120, { x: 0, z: zf, ry: -Math.PI / 2 }); ventoinha(g, 120, { x: 68, z: zf + 8, ry: -Math.PI / 2 }); }
        else ventoinha(g, fan, { x: 33, z: zf, ry: -Math.PI / 2 });
      } else {
        const n = item.rad / 120, comp = item.rad + 37;
        const bomba = base.clone();
        g.position.set(0, 0, 0);
        const bg = new THREE.Group();
        bg.position.copy(bomba);
        g.add(bg);
        caixa(bg, 58, 58, 8, cobre(), 0, 0, 4, 2);
        cil(bg, 37, 40, mat(0x14161a, .25, .8), 0, 0, 28, 'z', 48);
        mesh(new THREE.TorusGeometry(33, 2, 10, 64), luz(0x49d6ff, .5), 0, 0, 48.5, bg).userData.led = true;
        etiqueta(bg, 52, 52, [['TT', .34, '#f2d277'], ['AIO ' + item.rad, .14, '#cfd6dc', 500]], { z: 48.6 });
        const xr = Math.max(-L.D / 2 + 8 + comp / 2, -20), yr = L.H / 2 - 18;
        caixa(g, comp, 3, 120, mat(0x101215, .4, .6), xr, yr + 12, 12);
        caixa(g, comp, 3, 120, mat(0x101215, .4, .6), xr, yr - 13, 12);
        varios(g, new THREE.BoxGeometry(.7, 23, 112), metal(0x3b4147, .5), seq(Math.floor((comp - 40) / 2.6), i => [xr - comp / 2 + 21 + i * 2.6, yr, 12]));
        [-1, 1].forEach(s => caixa(g, 18, 29, 120, mat(0x17191d, .35, .65), xr + s * (comp / 2 - 9), yr, 12, 3));
        seq(n, i => ventoinha(g, 120, { x: xr - item.rad / 2 + 60 + i * 120, y: yr - 27, z: 12, rx: Math.PI / 2, aro: 0x49d6ff }));
        const xf = xr - comp / 2 + 9;
        [-13, 13].forEach(dz => {
          const ini = V(bomba.x + 36, bomba.y + dz, bomba.z + 28);
          tubo(g, [ini, V(ini.x + 34, ini.y + 8, ini.z + 20), V(ini.x + 20, (ini.y + yr) / 2 + 20, 40 + dz), V(xf + 40, yr - 52, 34 + dz * 1.6), V(xf, yr - 14, 12 + dz * 2)], 6.4, mat(0x0c0d0f, .75, .1), 70);
          cil(bg, 8, 16, metal(0x33373c), 40, dz, 28, 'x', 16);
        });
      }
    }

    /* ---------- cabos ---------- */
    function cabos(g, b, L, partes) {
      const psu = partes.fonte?.userData.saida;
      if (!psu) return;
      const manga = mat(0x18191c, .85, .05), claro = mat(0x3a3d42, .85, .05);
      const feixe = (fim, n, meio, passo, eixo) => seq(n, i => {
        const d = (i - (n - 1) / 2) * passo;
        const off = V(eixo === 'x' ? d : 0, eixo === 'y' ? d : 0, i % 2 ? 2.4 : 0);
        tubo(g, [psu.clone().add(V(0, 0, d * .5)), ...meio.map(m => m.clone().add(off)), fim.clone().add(off)], 1.7, i % 3 ? manga : claro, 48);
      });
      const yc = L.piso + 108, xg = L.x0 + 262;
      if (b.placa) {
        feixe(L.p(238, 79, 16), 10, [V(psu.x + 30, psu.y, psu.z), V(xg, yc, L.zb + 10), V(xg + 8, L.topo - 110, L.zb + 14), V(xg - 4, L.topo - 80, L.zb + 30)], 4.6, 'y');
        feixe(L.p(49, 5, 14), 4, [V(psu.x + 14, psu.y + 4, L.zb - 6), V(L.x0 + 6, yc + 10, L.zb - 8), V(L.x0 + 4, L.topo + 4, L.zb - 6), V(L.x0 + 46, L.topo + 16, L.zb + 6)], 4.4, 'x');
      }
      const ag = partes.gpu?.userData.cabo;
      if (ag) {
        const ponta = Math.min(partes.gpu.userData.ponta, L.D / 2 - 50);
        feixe(ag, 6, [V(psu.x + 36, psu.y + 6, L.zb + 30), V(ponta, yc, L.zb + 34), V(ponta + 8, ag.y - 6, L.zb + 70), V(ponta, ag.y + 16, ag.z - 6), V(ag.x + 14, ag.y + 14, ag.z + 16)], 3.4, 'x');
      }
    }

    /* ---------- montagem da cena ---------- */
    const partes = {}, assinaturas = {}, itensAtuais = {};
    let dados = null, centroH = 0;

    function descartar(o) {
      o.traverse(n => {
        n.geometry?.dispose();
        [].concat(n.material || []).forEach(m => { m.map?.dispose(); m.alphaMap?.dispose(); m.dispose(); });
      });
      o.removeFromParent();
    }

    const EXPLODE = { cpu: V(0, 0, 190), cooler: V(-30, 90, 390), ram: V(150, 120, 170), gpu: V(40, -40, 300), discos: V(260, 0, 130), fonte: V(-190, -10, 280), placa: V(0, 0, 80), cabos: V(0, 0, 0), gabinete: V(0, 0, 0) };

    function atualizar(b) {
      dados = b;
      const L = layout(b);
      const temGpu = b.gpu && b.gpu.id !== 'nenhuma';
      const itens = {
        gabinete: b.gabinete, placa: b.placa, cpu: b.cpu, ram: b.ram, gpu: temGpu ? b.gpu : null,
        discos: b.discos.length ? b.discos : null, fonte: b.fonte, cooler: b.cooler,
        cabos: b.fonte && (b.placa || temGpu) ? true : null
      };
      const lugar = `${b.gabinete?.id}|${b.placa?.id}`;
      let novo = false;
      Object.entries(itens).forEach(([k, item]) => {
        const id = !item ? '' : k === 'discos' ? item.map(d => d.id).join() : k === 'cabos' ? [b.fonte.id, b.gpu?.id].join() : item.id;
        const sig = id && `${id}|${lugar}|${k === 'cooler' ? b.cpu?.socket : ''}`;
        if (assinaturas[k] === sig) return;
        const trocou = itensAtuais[k] !== id;
        assinaturas[k] = sig; itensAtuais[k] = id;
        if (partes[k]) { descartar(partes[k]); delete partes[k]; }
        if (!item) return;
        const raiz = new THREE.Group(), g = new THREE.Group();
        raiz.add(g);
        if (k === 'gabinete') gabinete(g, item, L);
        else if (k === 'placa') placaMae(g, item, L);
        else if (k === 'cpu') cpu(g, item, L);
        else if (k === 'ram') ram(g, item, L, b.placa);
        else if (k === 'gpu') gpu(g, item, L);
        else if (k === 'discos') discos(g, item, L, b.placa);
        else if (k === 'fonte') fonte(g, item, L);
        else if (k === 'cooler') cooler(g, item, L, b);
        else cabos(g, b, L, Object.fromEntries(Object.entries(partes).map(([n, r]) => [n, r.children[0]])));
        raiz.userData = { chave: k, nome: k === 'discos' ? '' : k === 'cabos' ? 'Cabos de energia' : item.nome, entra: trocou && !reduz && k !== 'cabos' ? 0 : 1 };
        partes[k] = raiz;
        cena.add(raiz);
        novo = novo || trocou;
      });

      /* conflitos: a peça não encaixa → fica suspensa e marcada em vermelho */
      const caso = b.gabinete;
      const ruim = {
        cpu: b.cpu && b.placa && !DADOS.suporta(b.placa, b.cpu),
        ram: b.ram && ((b.placa && b.ram.tipo !== b.placa.ram) || (b.cpu && !b.cpu.ram.includes(b.ram.tipo))),
        gpu: temGpu && caso && b.gpu.len > caso.gpu,
        cooler: b.cooler && caso && (b.cooler.rad ? b.cooler.rad > caso.rad : b.cooler.alt > caso.cooler),
        placa: b.placa && caso && !caso.formatos.includes(b.placa.formato)
      };
      Object.entries(partes).forEach(([k, raiz]) => {
        const errado = !!ruim[k];
        raiz.userData.suspenso = errado && (k === 'cpu' || k === 'ram') ? (k === 'cpu' ? 45 : 30) : 0;
        raiz.traverse(n => {
          if (!n.isMesh || n.userData.led) return;
          const marcado = errado || n.parent?.userData.erro;
          [].concat(n.material).forEach(m => {
            if (!m.emissive || m.emissiveMap) return;
            if (marcado) { m.emissive.set(0x8a1408); m.userData.erro = true; }
            else if (m.userData.erro) { m.emissive.set(0); m.userData.erro = false; }
          });
        });
      });

      /* centraliza na altura da mesa */
      centroH = L.H / 2 + 18;
      Object.values(partes).forEach(r => { r.userData.baseY = centroH; });
      return novo;
    }

    /* ---------- câmera ---------- */
    let voo = null, explodido = 0, alvoExplodido = 0, foco = null;
    const ESCONDE = { cpu: ['cooler', 'cabos'], placa: ['cooler', 'gpu', 'ram', 'cabos'], ram: ['cooler', 'cabos'], discos: ['gpu', 'cabos'], fonte: ['cabos'] };
    function voar(pos, alvo) {
      if (reduz) { camera.position.copy(pos); orbita.target.copy(alvo); return; }
      voo = { t: 0, de: camera.position.clone(), deAlvo: orbita.target.clone(), para: pos, alvo };
    }
    function geral() {
      const L = layout(dados || { discos: [] });
      foco = null;
      const d = Math.max(L.H, L.D) * (alvoExplodido ? 3.3 : 2.2) / Math.min(1, camera.aspect * .95);
      voar((alvoExplodido ? V(.75, .3, .7) : V(.34, .2, .92)).normalize().multiplyScalar(d).add(V(0, L.H / 2, 0)), V(0, L.H / 2 + 10, 0));
    }
    const DIRECOES = { cpu: V(.25, .15, 1), cooler: V(.55, .25, .8), ram: V(.75, .15, .65), gpu: V(.25, -.12, 1), discos: V(.2, .15, 1), fonte: V(-.1, .5, .9), placa: V(.1, .05, 1) };
    function focar(k) {
      const raiz = partes[k];
      if (!raiz || k === 'gabinete') return geral();
      foco = k;
      const antes = raiz.position.clone();
      raiz.position.set(0, raiz.userData.baseY, raiz.userData.suspenso).addScaledVector(EXPLODE[k], alvoExplodido);
      raiz.updateMatrixWorld(true);
      const caixaP = new THREE.Box3().setFromObject(raiz);
      raiz.position.copy(antes);
      const centro = caixaP.getCenter(V(0, 0, 0)), tam = caixaP.getSize(V(0, 0, 0)).length();
      voar(DIRECOES[k].clone().normalize().multiplyScalar(Math.max(170, tam * 1.75 / Math.min(1, camera.aspect))).add(centro), centro);
    }
    orbita.addEventListener('start', () => { voo = null; orbita.autoRotate = false; });

    /* ---------- energia ---------- */
    let energia = null; // null | { ok, t }
    function ligar(ok) {
      energia = { ok, t: 0 };
      rgb.color.set(ok ? 0x49d6ff : 0xff3b2a);
    }
    function desligar() { energia = null; }

    /* ---------- apontar e clicar nas peças ---------- */
    const raio = new THREE.Raycaster(), ponteiro = new THREE.Vector2(), dica = MH.$('.pc3d-dica', palco);
    let aperto = null;
    function acertar(e) {
      const r = renderer.domElement.getBoundingClientRect();
      ponteiro.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
      raio.setFromCamera(ponteiro, camera);
      for (const hit of raio.intersectObjects(Object.values(partes).filter(r => r.visible), true)) {
        if (hit.object.userData.vidro) continue;
        let o = hit.object, nome = '';
        while (o && !o.userData.chave) { nome = nome || o.userData.nome; o = o.parent; }
        if (o) return { chave: o.userData.chave, nome: nome || o.userData.nome, x: e.clientX - r.left, y: e.clientY - r.top };
      }
      return null;
    }
    renderer.domElement.addEventListener('pointermove', e => {
      if (e.buttons) { dica.hidden = true; return; }
      const a = acertar(e);
      dica.hidden = !a;
      renderer.domElement.style.cursor = a && a.chave in PASSO ? 'pointer' : 'grab';
      if (a) { dica.textContent = a.nome; dica.style.left = a.x + 'px'; dica.style.top = a.y + 'px'; }
    });
    renderer.domElement.addEventListener('pointerleave', () => { dica.hidden = true; });
    renderer.domElement.addEventListener('pointerdown', e => { aperto = [e.clientX, e.clientY]; });
    renderer.domElement.addEventListener('pointerup', e => {
      if (!aperto || Math.hypot(e.clientX - aperto[0], e.clientY - aperto[1]) > 6) return;
      const a = acertar(e);
      if (a && a.chave in PASSO) { onPick?.(PASSO[a.chave]); focar(a.chave); }
    });

    /* ---------- laço ---------- */
    const relogio = new THREE.Clock();
    const observador = new ResizeObserver(() => {
      const w = palco.clientWidth, h = palco.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    });
    observador.observe(palco);
    const suave = t => 1 - Math.pow(1 - t, 3);

    renderer.setAnimationLoop(() => {
      const dt = Math.min(relogio.getDelta(), .05);
      if (!palco.isConnected) return destruir();
      explodido += (alvoExplodido - explodido) * Math.min(1, dt * 6);
      Object.entries(partes).forEach(([k, raiz]) => {
        const u = raiz.userData;
        u.entra = Math.min(1, u.entra + dt * 1.1);
        const falta = 1 - suave(u.entra);
        raiz.position.set(0, u.baseY, u.suspenso).addScaledVector(EXPLODE[k], explodido);
        if (k === 'gabinete') raiz.position.y += falta * 60;
        else raiz.position.addScaledVector(k === 'discos' ? V(120, 40, 260) : k === 'fonte' ? V(0, 30, 320) : V(0, 90, 300), falta);
        raiz.visible = !(ESCONDE[foco] || []).includes(k) && !(k === 'cabos' && explodido > .04);
        const vivo = energia && (energia.ok ? Math.min(1, energia.t / 1.4) : (energia.t < 1.6 && Math.sin(energia.t * 14) > 0 ? .3 : 0));
        raiz.traverse(n => {
          if (n.userData.gira) n.rotation.z -= dt * 16 * (vivo || 0);
          if (n.userData.led) n.material.emissiveIntensity = .25 + (vivo || 0) * 2.2;
        });
      });
      if (energia) energia.t += dt;
      rgb.position.set(0, centroH, 40);
      rgb.intensity += ((energia ? (energia.ok ? 900 : (Math.sin(energia.t * 7) > 0 ? 1400 : 100)) : 0) - rgb.intensity) * .1;
      if (voo) {
        voo.t = Math.min(1, voo.t + dt * 1.3);
        const k = suave(voo.t);
        camera.position.lerpVectors(voo.de, voo.para, k);
        orbita.target.lerpVectors(voo.deAlvo, voo.alvo, k);
        if (voo.t === 1) voo = null;
      }
      orbita.update();
      renderer.render(cena, camera);
    });

    let morto = false;
    function destruir() {
      if (morto) return;
      morto = true;
      renderer.setAnimationLoop(null);
      observador.disconnect();
      orbita.dispose();
      Object.values(partes).forEach(descartar);
      mesa.geometry.dispose(); mesa.material.dispose();
      ambiente.dispose(); pmrem.dispose();
      renderer.dispose(); renderer.forceContextLoss();
      renderer.domElement.remove();
    }

    return {
      atualizar, focar, geral, ligar, desligar, destruir,
      explodir(sim) { alvoExplodido = sim ? 1 : 0; if (reduz) explodido = alvoExplodido; geral(); },
      vidro() { partes.gabinete?.traverse(n => { if (n.userData.vidro) n.visible = !n.visible; }); },
      girar() { voo = null; orbita.autoRotate = !orbita.autoRotate; return orbita.autoRotate; }
    };
  }

  return { criar };
})();
