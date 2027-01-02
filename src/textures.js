import * as THREE from 'three';

// Deterministic PRNG for repeatable procedural stone/slate textures
function mulberry32(seed) {
  let t = seed >>> 0;
  return function () {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function configureRepeat(tex, isColor = true) {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates traditional Pyrenean stone masonry (diffuse + bump).
 */
function generateStonePair(seed, palette, options = {}) {
  const size = 512;
  const rng = mulberry32(seed);
  const diffCanvas = makeCanvas(size, size);
  const bumpCanvas = makeCanvas(size, size);
  const dctx = diffCanvas.getContext('2d');
  const bctx = bumpCanvas.getContext('2d');

  // Mortar background
  dctx.fillStyle = palette.mortar;
  dctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#383838';
  bctx.fillRect(0, 0, size, size);

  const rows = options.rows || 14;
  const rowH = size / rows;
  const gap = options.gap || 3.5;

  for (let r = 0; r < rows; r++) {
    const y0 = r * rowH;
    const h = rowH - gap;
    let x = -rng() * 48;
    while (x < size + 48) {
      const wBase = options.ashlar ? 58 + rng() * 54 : 38 + rng() * 64;
      const w = wBase - gap;
      const jitterY = options.ashlar ? (rng() - 0.5) * 1.6 : (rng() - 0.5) * 4.5;
      const jitterH = options.ashlar ? (rng() - 0.5) * 1.5 : (rng() - 0.5) * 5.0;

      const baseCol = palette.stones[Math.floor(rng() * palette.stones.length)];
      const shade = 0.86 + rng() * 0.28;
      const cr = Math.min(255, Math.max(0, Math.round(baseCol[0] * shade)));
      const cg = Math.min(255, Math.max(0, Math.round(baseCol[1] * shade)));
      const cb = Math.min(255, Math.max(0, Math.round(baseCol[2] * shade)));

      const drawStone = (ox) => {
        const sx = x + ox;
        const sy = y0 + jitterY + gap * 0.5;
        const sh = Math.max(8, h + jitterH);
        const rad = options.ashlar ? 2.5 : 5.5;

        dctx.beginPath();
        dctx.roundRect(sx, sy, w, sh, rad);
        dctx.fillStyle = `rgb(${cr},${cg},${cb})`;
        dctx.fill();

        // Subtle weathering highlight/shadow along stone bevel
        const grad = dctx.createLinearGradient(sx, sy, sx, sy + sh);
        grad.addColorStop(0, 'rgba(255,248,236,0.12)');
        grad.addColorStop(0.75, 'rgba(0,0,0,0)');
        grad.addColorStop(1, 'rgba(0,0,0,0.22)');
        dctx.fillStyle = grad;
        dctx.fill();

        // Subtle lichen/warm fleck specks
        for (let k = 0; k < 5; k++) {
          const fx = sx + rng() * w;
          const fy = sy + rng() * sh;
          const fr = 1 + rng() * 3;
          dctx.fillStyle = rng() > 0.5 ? 'rgba(255,250,240,0.06)' : 'rgba(30,28,22,0.09)';
          dctx.fillRect(fx, fy, fr, fr);
        }

        // Bump height
        const bv = Math.round(145 + rng() * 90);
        bctx.beginPath();
        bctx.roundRect(sx, sy, w, sh, rad);
        bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
        bctx.fill();
      };

      drawStone(0);
      if (x < 0) drawStone(size);
      if (x + w > size) drawStone(-size);

      x += wBase;
    }
  }

  // Fine mineral grain across entire masonry tile
  for (let i = 0; i < 3600; i++) {
    const gx = rng() * size;
    const gy = rng() * size;
    const a = 0.04 + rng() * 0.07;
    dctx.fillStyle = rng() > 0.5 ? `rgba(255,248,230,${a})` : `rgba(25,22,18,${a})`;
    dctx.fillRect(gx, gy, 1.5, 1.5);
  }

  return {
    map: configureRepeat(new THREE.CanvasTexture(diffCanvas), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(bumpCanvas), false),
  };
}

/**
 * Generates traditional Sobrarbe roof slabs (losa/pizarra) or aged clay tile (teja árabe).
 */
function generateRoofPair(seed, type = 'slate') {
  const size = 512;
  const rng = mulberry32(seed);
  const diffCanvas = makeCanvas(size, size);
  const bumpCanvas = makeCanvas(size, size);
  const dctx = diffCanvas.getContext('2d');
  const bctx = bumpCanvas.getContext('2d');

  if (type === 'slate') {
    dctx.fillStyle = '#2d3135';
    dctx.fillRect(0, 0, size, size);
    bctx.fillStyle = '#303030';
    bctx.fillRect(0, 0, size, size);

    const rows = 18;
    const rowH = size / rows;
    for (let r = 0; r < rows; r++) {
      const y = r * rowH;
      let x = -30 + (r % 2) * 18;
      while (x < size + 30) {
        const w = 34 + rng() * 26;
        const h = rowH - 2;
        const base = 66 + Math.floor(rng() * 34);
        const warm = Math.floor(rng() * 10);
        const cool = Math.floor(rng() * 12);
        const rr = base + warm;
        const gg = base + 3 + Math.floor(warm * 0.5);
        const bb = base + cool;

        dctx.fillStyle = `rgb(${rr},${gg},${bb})`;
        dctx.fillRect(x, y, w - 2, h);

        // Occasional subtle mountain lichen/moss patch
        if (rng() > 0.86) {
          dctx.fillStyle = `rgba(116, 128, 72, ${0.18 + rng() * 0.22})`;
          dctx.fillRect(x + rng() * 6, y + rng() * 6, w * 0.45, h * 0.45);
        }

        // Overlap shadow under each slab course
        dctx.fillStyle = 'rgba(10, 12, 14, 0.45)';
        dctx.fillRect(x, y + h - 3, w - 2, 3);

        const bv = Math.round(130 + (rng() * 90));
        bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
        bctx.fillRect(x, y, w - 2, h - 2);
        x += w;
      }
    }
  } else {
    // Aged Pyrenean clay barrel tile (teja árabe)
    dctx.fillStyle = '#5a3a29';
    dctx.fillRect(0, 0, size, size);
    bctx.fillStyle = '#404040';
    bctx.fillRect(0, 0, size, size);

    const cols = 16;
    const rows = 10;
    const cw = size / cols;
    const rh = size / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * cw;
        const y = r * rh;
        const tone = rng();
        const rr = Math.round(145 + tone * 38);
        const gg = Math.round(86 + tone * 26);
        const bb = Math.round(56 + tone * 18);

        const grad = dctx.createLinearGradient(x, y, x + cw, y);
        grad.addColorStop(0, `rgb(${rr - 32},${gg - 20},${bb - 14})`);
        grad.addColorStop(0.45, `rgb(${rr + 12},${gg + 8},${bb + 5})`);
        grad.addColorStop(1, `rgb(${rr - 40},${gg - 26},${bb - 18})`);
        dctx.fillStyle = grad;
        dctx.fillRect(x, y, cw, rh - 2);

        dctx.fillStyle = 'rgba(20,10,5,0.4)';
        dctx.fillRect(x, y + rh - 4, cw, 4);

        const bg = bctx.createLinearGradient(x, y, x + cw, y);
        bg.addColorStop(0, '#3a3a3a');
        bg.addColorStop(0.5, '#eaeaea');
        bg.addColorStop(1, '#3a3a3a');
        bctx.fillStyle = bg;
        bctx.fillRect(x, y, cw, rh - 2);
      }
    }
  }

  return {
    map: configureRepeat(new THREE.CanvasTexture(diffCanvas), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(bumpCanvas), false),
  };
}

/**
 * Generates subtle micro-grain ground bump map for close-up realism on top of PNOA orthophoto.
 */
function generateGroundDetailBump() {
  const size = 256;
  const rng = mulberry32(99123);
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 6000; i++) {
    const v = Math.round(90 + rng() * 80);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    const s = 1 + rng() * 3;
    ctx.fillRect(rng() * size, rng() * size, s, s);
  }
  const tex = configureRepeat(new THREE.CanvasTexture(c), false);
  tex.repeat.set(90, 90);
  return tex;
}

export function createMaterialLibrary() {
  const stonePalettes = [
    {
      // 0: Warm Sobrarbe limestone/sandstone
      mortar: '#8f8574',
      stones: [
        [176, 162, 141],
        [163, 148, 127],
        [184, 173, 152],
        [149, 136, 118],
      ],
      opts: { rows: 14, ashlar: true, gap: 3.0 },
    },
    {
      // 1: Weathered grey Pyrenean mountain stone
      mortar: '#77746d',
      stones: [
        [145, 142, 134],
        [130, 127, 120],
        [158, 154, 145],
        [120, 118, 112],
      ],
      opts: { rows: 15, ashlar: false, gap: 3.5 },
    },
    {
      // 2: Light lime-mortared rubble (traditional white-ish plaster peeks)
      mortar: '#b2a896',
      stones: [
        [192, 181, 163],
        [176, 165, 148],
        [162, 153, 138],
        [200, 190, 174],
      ],
      opts: { rows: 13, ashlar: false, gap: 4.5 },
    },
    {
      // 3: Dark aged borda/barn stone
      mortar: '#696054',
      stones: [
        [126, 114, 99],
        [112, 102, 89],
        [140, 126, 109],
        [104, 94, 82],
      ],
      opts: { rows: 16, ashlar: false, gap: 3.5 },
    },
  ];

  const stones = stonePalettes.map((pal, i) => {
    const { map, bumpMap } = generateStonePair(1000 + i * 137, pal, pal.opts);
    return {
      map,
      bumpMap,
      createMaterial(repeatU = 1, repeatV = 1) {
        const m = map.clone();
        const b = bumpMap.clone();
        m.repeat.set(repeatU, repeatV);
        b.repeat.set(repeatU, repeatV);
        m.needsUpdate = true;
        b.needsUpdate = true;
        return new THREE.MeshStandardMaterial({
          map: m,
          bumpMap: b,
          bumpScale: 0.08,
          roughness: 0.92,
          metalness: 0.02,
        });
      },
    };
  });

  const slatePair = generateRoofPair(3001, 'slate');
  const tilePair = generateRoofPair(3009, 'tile');
  const roofs = [slatePair, tilePair];

  const churchStonePair = generateStonePair(
    777,
    {
      mortar: '#887f70',
      stones: [
        [168, 157, 139],
        [154, 144, 127],
        [179, 169, 151],
        [146, 137, 121],
      ],
    },
    { rows: 18, ashlar: true, gap: 2.5 }
  );

  return {
    stones,
    roofs,
    churchStone: churchStonePair,
    groundDetailBump: generateGroundDetailBump(),
    darkTimber: new THREE.MeshStandardMaterial({ color: 0x4b3525, roughness: 0.88, metalness: 0.02 }),
    oakDoor: new THREE.MeshStandardMaterial({ color: 0x3b2618, roughness: 0.85, metalness: 0.05 }),
    lintelStone: new THREE.MeshStandardMaterial({ color: 0xa49a89, roughness: 0.9, metalness: 0.02 }),
    darkGlass: new THREE.MeshStandardMaterial({
      color: 0x1b242a,
      roughness: 0.25,
      metalness: 0.35,
    }),
    iron: new THREE.MeshStandardMaterial({ color: 0x26282a, roughness: 0.55, metalness: 0.72 }),
    shutterColors: [
      new THREE.MeshStandardMaterial({ color: 0x354b3a, roughness: 0.82 }), // forest green
      new THREE.MeshStandardMaterial({ color: 0x5c3c28, roughness: 0.82 }), // warm walnut
      new THREE.MeshStandardMaterial({ color: 0x3a4956, roughness: 0.82 }), // slate blue
    ],
    belfryDark: new THREE.MeshStandardMaterial({ color: 0x151412, roughness: 0.95 }),
    highlightLineMat: new THREE.LineBasicMaterial({
      color: 0xe5ad6a,
      transparent: true,
      opacity: 0.9,
    }),
    ...createC01Materials(),
    ...createC14Materials(),
    ...createC12Materials(),
    ...createC15Materials(),
    ...createC02Materials(),
    ...createC13Materials(),
    ...createC06Materials(),
    ...createC07Materials(),
    ...createC03Materials(),
    ...createPlazaNorthMaterials(),
    ...createC26Materials(),
    ...createC27Materials(),
    ...createC10Materials(),
    ...createVillageGroundMaterials(),
    ...createC08Materials(),
    ...createC23Materials(),
    ...createC16Materials(),
    ...createC32Materials(),
    ...createC25Materials(),
    ...createC33Materials(),
    ...createC31C34Materials(),
    ...createC05Materials(),
    ...createC18Materials(),
    ...createC45Materials(),
    ...createC34HuertoMaterials(),
    ...createC44Materials(),
  };
}

/**
 * Generates procedural architectural textures for Casa C-01 (C/ Única, nº 22):
 * rough burgundy-terracotta tirolesa stucco, decorative painted cream frieze bands,
 * cream plaster trim, warm stained wood, vertical-slat garage gate, and subtle base patch.
 */
function createC01Materials() {
  const rng = mulberry32(220194);

  // 1. Rough burgundy-terracotta stucco ("revoco tirolesa") diffuse + heavy pebbled bump
  const sSize = 512;
  const sc = makeCanvas(sSize, sSize);
  const sb = makeCanvas(sSize, sSize);
  const sctx = sc.getContext('2d');
  const sbctx = sb.getContext('2d');
  sctx.fillStyle = '#904847';
  sctx.fillRect(0, 0, sSize, sSize);
  sbctx.fillStyle = '#808080';
  sbctx.fillRect(0, 0, sSize, sSize);

  // Broad subtle tonal mottling
  for (let i = 0; i < 65; i++) {
    const cx = rng() * sSize;
    const cy = rng() * sSize;
    const r = 36 + rng() * 68;
    const g = sctx.createRadialGradient(cx, cy, 4, cx, cy, r);
    const warm = rng() > 0.45;
    g.addColorStop(0, warm ? 'rgba(164, 86, 80, 0.16)' : 'rgba(104, 48, 48, 0.18)');
    g.addColorStop(1, 'rgba(144, 72, 71, 0)');
    sctx.fillStyle = g;
    sctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }

  // Dense rough pebbled tirolesa grain
  for (let i = 0; i < 18000; i++) {
    const x = rng() * sSize;
    const y = rng() * sSize;
    const sz = 1.2 + rng() * 3.1;
    const t = rng();
    if (t > 0.62) {
      sctx.fillStyle = `rgba(176, 98, 92, ${0.22 + rng() * 0.25})`;
      sbctx.fillStyle = `rgb(${200 + Math.floor(rng() * 55)},${200 + Math.floor(rng() * 55)},${200 + Math.floor(rng() * 55)})`;
    } else if (t < 0.34) {
      sctx.fillStyle = `rgba(92, 42, 42, ${0.25 + rng() * 0.28})`;
      sbctx.fillStyle = `rgb(${40 + Math.floor(rng() * 55)},${40 + Math.floor(rng() * 55)},${40 + Math.floor(rng() * 55)})`;
    } else {
      sctx.fillStyle = `rgba(146, 74, 72, ${0.18 + rng() * 0.2})`;
      sbctx.fillStyle = `rgb(${120 + Math.floor(rng() * 45)},${120 + Math.floor(rng() * 45)},${120 + Math.floor(rng() * 45)})`;
    }
    sctx.fillRect(x, y, sz, sz);
    sbctx.fillRect(x, y, sz, sz);
  }

  const c01StuccoMap = configureRepeat(new THREE.CanvasTexture(sc), true);
  const c01StuccoBump = configureRepeat(new THREE.CanvasTexture(sb), false);

  // 2. Horizontal cream painted decorative imposta frieze band
  const fc = makeCanvas(512, 64);
  const fctx = fc.getContext('2d');
  fctx.fillStyle = '#eee9dd';
  fctx.fillRect(0, 0, 512, 64);
  // Subtle top/bottom border lines
  fctx.fillStyle = '#b9b09e';
  fctx.fillRect(0, 0, 512, 5);
  fctx.fillRect(0, 59, 512, 5);
  // Repeating dark muted floral/rosette stenciled motif
  for (let x = 16; x < 512; x += 32) {
    fctx.fillStyle = '#6f645d';
    fctx.beginPath();
    fctx.arc(x, 32, 6.5, 0, Math.PI * 2);
    fctx.fill();
    fctx.fillStyle = '#dfd8ca';
    fctx.beginPath();
    fctx.arc(x, 32, 2.8, 0, Math.PI * 2);
    fctx.fill();
    // Flanking small leaves/diamonds
    fctx.fillStyle = '#7e736b';
    fctx.beginPath();
    fctx.moveTo(x + 16, 22);
    fctx.lineTo(x + 21, 32);
    fctx.lineTo(x + 16, 42);
    fctx.lineTo(x + 11, 32);
    fctx.closePath();
    fctx.fill();
  }
  const c01FriezeTex = configureRepeat(new THREE.CanvasTexture(fc), true);
  c01FriezeTex.repeat.set(9, 1);

  // 3. Under-eave cream dentil frieze (cenefa de dientecillos)
  const dc = makeCanvas(256, 64);
  const dctx = dc.getContext('2d');
  dctx.clearRect(0, 0, 256, 64);
  dctx.fillStyle = '#efeae0';
  dctx.fillRect(0, 0, 256, 36);
  dctx.fillStyle = '#cfc7b7';
  dctx.fillRect(0, 32, 256, 5);
  // Sawtooth/dentil blocks along lower edge
  dctx.fillStyle = '#efeae0';
  for (let x = 0; x < 256; x += 16) {
    dctx.fillRect(x + 2, 36, 9, 19);
  }
  const c01DentilTex = configureRepeat(new THREE.CanvasTexture(dc), true);
  c01DentilTex.repeat.set(16, 1);

  // 4. Vertical wooden-slat double garage gate with iron strap hinges
  const gc = makeCanvas(512, 384);
  const gb = makeCanvas(512, 384);
  const gctx = gc.getContext('2d');
  const gbctx = gb.getContext('2d');
  gctx.fillStyle = '#6f472c';
  gctx.fillRect(0, 0, 512, 384);
  gbctx.fillStyle = '#707070';
  gbctx.fillRect(0, 0, 512, 384);
  const numSlats = 32;
  const slatW = 512 / numSlats;
  for (let i = 0; i < numSlats; i++) {
    const x = i * slatW;
    const tone = 0.88 + rng() * 0.24;
    const r = Math.min(255, Math.round(126 * tone));
    const g = Math.min(255, Math.round(82 * tone));
    const b = Math.min(255, Math.round(52 * tone));
    gctx.fillStyle = `rgb(${r},${g},${b})`;
    gctx.fillRect(x + 1, 0, slatW - 2.5, 384);
    gctx.fillStyle = 'rgba(28, 16, 8, 0.55)';
    gctx.fillRect(x + slatW - 2, 0, 2, 384);

    gbctx.fillStyle = '#c8c8c8';
    gbctx.fillRect(x + 1, 0, slatW - 2.5, 384);
    gbctx.fillStyle = '#242424';
    gbctx.fillRect(x + slatW - 2, 0, 2, 384);
  }
  // Center double-door seam
  gctx.fillStyle = '#26170d';
  gctx.fillRect(253, 0, 6, 384);
  // Subtle lower weathered shadow gradient
  const gVig = gctx.createLinearGradient(0, 310, 0, 384);
  gVig.addColorStop(0, 'rgba(0,0,0,0)');
  gVig.addColorStop(1, 'rgba(20,14,10,0.38)');
  gctx.fillStyle = gVig;
  gctx.fillRect(0, 310, 512, 74);
  // Horizontal grey iron strap hinges
  gctx.fillStyle = '#737679';
  for (const hy of [76, 300]) {
    gctx.fillRect(0, hy, 130, 12);
    gctx.fillRect(382, hy, 130, 12);
    gctx.fillStyle = '#404244';
    gctx.fillRect(0, hy + 10, 130, 3);
    gctx.fillRect(382, hy + 10, 130, 3);
    gctx.fillStyle = '#737679';
  }
  const c01GarageMap = new THREE.CanvasTexture(gc);
  c01GarageMap.colorSpace = THREE.SRGBColorSpace;
  c01GarageMap.anisotropy = 8;
  const c01GarageBump = new THREE.CanvasTexture(gb);

  // 5. Subtle exposed grey-cement plaster patch near lower-left facade
  const pc = makeCanvas(256, 160);
  const pctx = pc.getContext('2d');
  pctx.clearRect(0, 0, 256, 160);
  pctx.fillStyle = '#9b9a94';
  pctx.beginPath();
  pctx.moveTo(18, 160);
  pctx.lineTo(14, 108);
  pctx.quadraticCurveTo(40, 74, 82, 82);
  pctx.quadraticCurveTo(118, 52, 162, 66);
  pctx.quadraticCurveTo(212, 58, 224, 106);
  pctx.quadraticCurveTo(240, 132, 236, 160);
  pctx.closePath();
  pctx.fill();
  for (let i = 0; i < 900; i++) {
    const px = 20 + rng() * 210;
    const py = 65 + rng() * 94;
    pctx.fillStyle = rng() > 0.5 ? 'rgba(215,212,202,0.12)' : 'rgba(65,64,60,0.16)';
    pctx.fillRect(px, py, 2.5, 2.5);
  }
  const c01PatchTex = new THREE.CanvasTexture(pc);
  c01PatchTex.colorSpace = THREE.SRGBColorSpace;

  return {
    c01Stucco: { map: c01StuccoMap, bumpMap: c01StuccoBump },
    c01FriezeMat: new THREE.MeshStandardMaterial({
      map: c01FriezeTex,
      roughness: 0.88,
      metalness: 0.0,
    }),
    c01DentilMat: new THREE.MeshStandardMaterial({
      map: c01DentilTex,
      transparent: true,
      alphaTest: 0.25,
      roughness: 0.85,
      metalness: 0.0,
    }),
    c01CreamPlaster: new THREE.MeshStandardMaterial({
      color: 0xece7dc,
      roughness: 0.85,
      metalness: 0.01,
    }),
    c01WarmWood: new THREE.MeshStandardMaterial({
      color: 0x7b4b2a,
      roughness: 0.72,
      metalness: 0.04,
    }),
    c01BlueTrim: new THREE.MeshStandardMaterial({
      color: 0x263f66,
      roughness: 0.8,
      metalness: 0.05,
    }),
    c01GarageGateMat: new THREE.MeshStandardMaterial({
      map: c01GarageMap,
      bumpMap: c01GarageBump,
      bumpScale: 0.06,
      roughness: 0.78,
      metalness: 0.06,
    }),
    c01WeatheredPatchMat: new THREE.MeshStandardMaterial({
      map: c01PatchTex,
      transparent: true,
      depthWrite: false,
      roughness: 0.96,
      metalness: 0.0,
    }),
    c01PlaqueMat: createHousePlaqueMaterial(),
  };
}

function createHousePlaqueMaterial() {
  const c = makeCanvas(128, 84);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f2ead8';
  ctx.fillRect(0, 0, 128, 84);
  ctx.strokeStyle = '#3d5875';
  ctx.lineWidth = 6;
  ctx.strokeRect(5, 5, 118, 74);
  ctx.fillStyle = '#2d455e';
  ctx.font = 'bold 28px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Nº 22', 64, 52);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55, metalness: 0.05 });
}

/**
 * Generates procedural architectural textures for Casa C-14 (C/ Única, nº 21):
 * Sobrarbe irregular blue-grey limestone & ochre sandstone rubble stone masonry,
 * dark blue-grey ribbed Pyrenean roof, cut pale limestone, warm brown slatted blinds,
 * pale sage-green rolled reed blind, and brushed stainless steel flue pipe.
 */
function createC14Materials() {
  const rng = mulberry32(2101894);

  // 1. Irregular Sobrarbe rubble stone masonry (medium-light so it reads cleanly in morning & dusk)
  const sSize = 512;
  const sc = makeCanvas(sSize, sSize);
  const sb = makeCanvas(sSize, sSize);
  const sctx = sc.getContext('2d');
  const sbctx = sb.getContext('2d');

  // Pale warm grey lime mortar joints
  sctx.fillStyle = '#aba69a';
  sctx.fillRect(0, 0, sSize, sSize);
  sbctx.fillStyle = '#3c3c3c';
  sbctx.fillRect(0, 0, sSize, sSize);

  const stoneColors = [
    [140, 144, 148], // blue-grey limestone
    [154, 152, 144], // cool grey rubble
    [168, 159, 142], // warm buff limestone
    [176, 158, 128], // ochre sandstone accent
    [130, 134, 138], // darker slate-grey stone
    [162, 160, 152], // light ash limestone
  ];

  // Irregular horizontal courses with varied stone heights and widths
  let y = 0;
  while (y < sSize) {
    const rowH = 18 + Math.floor(rng() * 19);
    const gap = 2.6 + rng() * 1.4;
    let x = -rng() * 44;
    while (x < sSize + 44) {
      const w = 22 + rng() * 54;
      const hJitter = (rng() - 0.5) * 4.5;
      const yJitter = (rng() - 0.5) * 2.5;
      const base = stoneColors[Math.floor(rng() * stoneColors.length)];
      const shade = 0.88 + rng() * 0.22;
      const r = Math.min(255, Math.max(0, Math.round(base[0] * shade)));
      const g = Math.min(255, Math.max(0, Math.round(base[1] * shade)));
      const b = Math.min(255, Math.max(0, Math.round(base[2] * shade)));
      const bv = Math.round(148 + rng() * 92);

      const drawStone = (ox) => {
        const sx = x + ox + gap * 0.5;
        const sy = y + yJitter + gap * 0.5;
        const sw = Math.max(10, w - gap);
        const sh = Math.max(10, rowH - gap + hJitter);
        const rad = 2.5 + rng() * 3.5;

        sctx.beginPath();
        sctx.roundRect(sx, sy, sw, sh, rad);
        sctx.fillStyle = `rgb(${r},${g},${b})`;
        sctx.fill();

        // Top highlight & bottom bevel shadow
        const grad = sctx.createLinearGradient(sx, sy, sx, sy + sh);
        grad.addColorStop(0, 'rgba(255,252,242,0.14)');
        grad.addColorStop(0.68, 'rgba(0,0,0,0)');
        grad.addColorStop(1, 'rgba(22,22,20,0.24)');
        sctx.fillStyle = grad;
        sctx.fill();

        sbctx.beginPath();
        sbctx.roundRect(sx, sy, sw, sh, rad);
        sbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
        sbctx.fill();
      };

      drawStone(0);
      if (x < 0) drawStone(sSize);
      if (x + w > sSize) drawStone(-sSize);

      x += w;
    }
    y += rowH;
  }

  // Fine mineral grain across wall
  for (let i = 0; i < 4200; i++) {
    const gx = rng() * sSize;
    const gy = rng() * sSize;
    const a = 0.04 + rng() * 0.07;
    sctx.fillStyle = rng() > 0.5 ? `rgba(255,250,238,${a})` : `rgba(26,26,24,${a})`;
    sctx.fillRect(gx, gy, 1.6, 1.6);
  }

  const c14StoneMap = configureRepeat(new THREE.CanvasTexture(sc), true);
  const c14StoneBump = configureRepeat(new THREE.CanvasTexture(sb), false);

  // 2. Dark blue-grey ribbed/tiled Pyrenean roof
  const rc = makeCanvas(512, 512);
  const rb = makeCanvas(512, 512);
  const rctx = rc.getContext('2d');
  const rbctx = rb.getContext('2d');
  rctx.fillStyle = '#363f47';
  rctx.fillRect(0, 0, 512, 512);
  rbctx.fillStyle = '#404040';
  rbctx.fillRect(0, 0, 512, 512);

  const cols = 20;
  const rows = 14;
  const cw = 512 / cols;
  const rh = 512 / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tx = c * cw;
      const ty = r * rh;
      const tone = 0.88 + rng() * 0.24;
      const cr = Math.round(62 * tone);
      const cg = Math.round(72 * tone);
      const cb = Math.round(80 * tone);

      const g = rctx.createLinearGradient(tx, ty, tx + cw, ty);
      g.addColorStop(0, `rgb(${cr - 14},${cg - 15},${cb - 16})`);
      g.addColorStop(0.5, `rgb(${cr + 12},${cg + 14},${cb + 16})`);
      g.addColorStop(1, `rgb(${cr - 16},${cg - 17},${cb - 18})`);
      rctx.fillStyle = g;
      rctx.fillRect(tx, ty, cw, rh - 1.5);
      rctx.fillStyle = 'rgba(12,16,20,0.48)';
      rctx.fillRect(tx, ty + rh - 3, cw, 3);

      const bg = rbctx.createLinearGradient(tx, ty, tx + cw, ty);
      bg.addColorStop(0, '#363636');
      bg.addColorStop(0.5, '#e8e8e8');
      bg.addColorStop(1, '#363636');
      rbctx.fillStyle = bg;
      rbctx.fillRect(tx, ty, cw, rh - 2);
    }
  }
  const c14RoofMap = configureRepeat(new THREE.CanvasTexture(rc), true);
  const c14RoofBump = configureRepeat(new THREE.CanvasTexture(rb), false);

  // 3. Warm reddish-brown horizontal wooden slatted blind (persiana enrollable)
  const wc = makeCanvas(256, 256);
  const wb = makeCanvas(256, 256);
  const wctx = wc.getContext('2d');
  const wbctx = wb.getContext('2d');
  wctx.fillStyle = '#703d24';
  wctx.fillRect(0, 0, 256, 256);
  wbctx.fillStyle = '#404040';
  wbctx.fillRect(0, 0, 256, 256);
  const slats = 28;
  const sh = 256 / slats;
  for (let i = 0; i < slats; i++) {
    const sy = i * sh;
    const shade = 0.9 + rng() * 0.2;
    wctx.fillStyle = `rgb(${Math.round(145 * shade)},${Math.round(82 * shade)},${Math.round(52 * shade)})`;
    wctx.fillRect(0, sy + 1, 256, sh - 2.2);
    wctx.fillStyle = 'rgba(32,14,8,0.55)';
    wctx.fillRect(0, sy + sh - 1.8, 256, 1.8);
    wbctx.fillStyle = '#d4d4d4';
    wbctx.fillRect(0, sy + 1, 256, sh - 2.2);
  }
  const c14WarmSlatsMap = new THREE.CanvasTexture(wc);
  c14WarmSlatsMap.colorSpace = THREE.SRGBColorSpace;
  const c14WarmSlatsBump = new THREE.CanvasTexture(wb);

  // 4. Pale sage-green rolled reed/wood blind (persiana enrollable verde)
  const gc = makeCanvas(256, 128);
  const gctx = gc.getContext('2d');
  gctx.fillStyle = '#788e71';
  gctx.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 20; i++) {
    const sy = i * (128 / 20);
    const shade = 0.92 + rng() * 0.16;
    gctx.fillStyle = `rgb(${Math.round(142 * shade)},${Math.round(166 * shade)},${Math.round(134 * shade)})`;
    gctx.fillRect(0, sy + 0.8, 256, 4.4);
    gctx.fillStyle = 'rgba(42,56,38,0.45)';
    gctx.fillRect(0, sy + 5.2, 256, 1.2);
  }
  // Vertical cord straps
  gctx.fillStyle = '#5c6b56';
  gctx.fillRect(52, 0, 5, 128);
  gctx.fillRect(199, 0, 5, 128);
  const c14SageMap = new THREE.CanvasTexture(gc);
  c14SageMap.colorSpace = THREE.SRGBColorSpace;

  // 5. Warm varnished honey-orange wood slats (contraventanas & doors on South apartment wing)
  const hc = makeCanvas(256, 256);
  const hctx = hc.getContext('2d');
  hctx.fillStyle = '#c97324';
  hctx.fillRect(0, 0, 256, 256);
  const hPlanks = 12;
  const hpw = 256 / hPlanks;
  for (let i = 0; i < hPlanks; i++) {
    const t = 0.9 + rng() * 0.2;
    hctx.fillStyle = `rgb(${Math.min(255, Math.round(201 * t))},${Math.min(255, Math.round(115 * t))},${Math.min(255, Math.round(36 * t))})`;
    hctx.fillRect(i * hpw + 1, 0, hpw - 2.2, 256);
    hctx.fillStyle = 'rgba(72, 34, 10, 0.42)';
    hctx.fillRect(i * hpw + hpw - 2.2, 0, 2.2, 256);
  }
  const c14HoneyMap = new THREE.CanvasTexture(hc);
  c14HoneyMap.colorSpace = THREE.SRGBColorSpace;
  c14HoneyMap.wrapS = THREE.RepeatWrapping;
  c14HoneyMap.wrapT = THREE.RepeatWrapping;

  // 6. Weathered light-grey cement stucco (projecting caseta & landing parapet)
  const gpc = makeCanvas(512, 512);
  const gpb = makeCanvas(512, 512);
  const gpctx = gpc.getContext('2d');
  const gpbctx = gpb.getContext('2d');
  gpctx.fillStyle = '#9fa19e';
  gpctx.fillRect(0, 0, 512, 512);
  gpbctx.fillStyle = '#808080';
  gpbctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 85; i++) {
    const cx = rng() * 512;
    const cy = rng() * 512;
    const r = 32 + rng() * 88;
    const grad = gpctx.createRadialGradient(cx, cy, 4, cx, cy, r);
    const col = rng() > 0.5 ? 'rgba(195,197,192,0.14)' : rng() > 0.35 ? 'rgba(118,120,115,0.16)' : 'rgba(92,102,80,0.10)';
    grad.addColorStop(0, col);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    gpctx.fillStyle = grad;
    gpctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  for (let i = 0; i < 42; i++) {
    const sx = rng() * 512;
    const sw = 2 + rng() * 9;
    const sh = 90 + rng() * 280;
    const sy = rng() * (512 - sh * 0.3);
    const sg = gpctx.createLinearGradient(sx, sy, sx, sy + sh);
    sg.addColorStop(0, 'rgba(72,74,70,0.16)');
    sg.addColorStop(0.7, 'rgba(72,74,70,0.06)');
    sg.addColorStop(1, 'rgba(0,0,0,0)');
    gpctx.fillStyle = sg;
    gpctx.fillRect(sx, sy, sw, sh);
  }
  for (let i = 0; i < 4600; i++) {
    const gx = rng() * 512;
    const gy = rng() * 512;
    const a = 0.04 + rng() * 0.07;
    gpctx.fillStyle = rng() > 0.5 ? `rgba(232,232,228,${a})` : `rgba(54,55,52,${a})`;
    gpctx.fillRect(gx, gy, 1.8, 1.8);
    const bv = Math.round(108 + rng() * 44);
    gpbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    gpbctx.fillRect(gx, gy, 1.8, 1.8);
  }
  const c14GreyPlasterMap = configureRepeat(new THREE.CanvasTexture(gpc), true);
  const c14GreyPlasterBump = configureRepeat(new THREE.CanvasTexture(gpb), false);

  // 7. Poured rough concrete (walkable ramp slab & balcony edge)
  const crc = makeCanvas(512, 512);
  const crb = makeCanvas(512, 512);
  const crctx = crc.getContext('2d');
  const crbctx = crb.getContext('2d');
  crctx.fillStyle = '#9b9992';
  crctx.fillRect(0, 0, 512, 512);
  crbctx.fillStyle = '#808080';
  crbctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 70; i++) {
    const cx = rng() * 512;
    const cy = rng() * 512;
    const r = 28 + rng() * 76;
    const grad = crctx.createRadialGradient(cx, cy, 4, cx, cy, r);
    grad.addColorStop(0, rng() > 0.5 ? 'rgba(182,178,168,0.16)' : 'rgba(98,96,88,0.15)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    crctx.fillStyle = grad;
    crctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  for (let i = 0; i < 5200; i++) {
    const gx = rng() * 512;
    const gy = rng() * 512;
    const a = 0.04 + rng() * 0.06;
    crctx.fillStyle = rng() > 0.5 ? `rgba(220,218,210,${a})` : `rgba(52,50,46,${a})`;
    crctx.fillRect(gx, gy, 2.0, 2.0);
    const bv = Math.round(104 + rng() * 52);
    crbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    crbctx.fillRect(gx, gy, 2.0, 2.0);
  }
  const c14ConcreteRampMap = configureRepeat(new THREE.CanvasTexture(crc), true);
  const c14ConcreteRampBump = configureRepeat(new THREE.CanvasTexture(crb), false);

  // 8. Warm terracotta-orange square balcony floor tiles
  const ttc = makeCanvas(256, 256);
  const ttctx = ttc.getContext('2d');
  ttctx.fillStyle = '#5e493e';
  ttctx.fillRect(0, 0, 256, 256);
  const tGrid = 4;
  const tSz = 256 / tGrid;
  for (let r = 0; r < tGrid; r++) {
    for (let c = 0; c < tGrid; c++) {
      const shade = 0.91 + rng() * 0.16;
      const tr = Math.min(255, Math.round(200 * shade));
      const tg = Math.min(255, Math.round(122 * shade));
      const tb = Math.min(255, Math.round(82 * shade));
      ttctx.fillStyle = `rgb(${tr},${tg},${tb})`;
      ttctx.fillRect(c * tSz + 3, r * tSz + 3, tSz - 6, tSz - 6);
      ttctx.fillStyle = 'rgba(255,220,190,0.08)';
      ttctx.fillRect(c * tSz + 4, r * tSz + 4, tSz - 8, 8);
    }
  }
  const c14TerracottaMap = configureRepeat(new THREE.CanvasTexture(ttc), true);
  c14TerracottaMap.repeat.set(3.5, 2.2);

  // 9. Weathered beige-grey corrugated ceramic tiles (caseta, part4 & bridge roofs)
  const brc = makeCanvas(512, 512);
  const brb = makeCanvas(512, 512);
  const brctx = brc.getContext('2d');
  const brbctx = brb.getContext('2d');
  brctx.fillStyle = '#564f47';
  brctx.fillRect(0, 0, 512, 512);
  brbctx.fillStyle = '#383838';
  brbctx.fillRect(0, 0, 512, 512);
  const bCols = 16;
  const bRows = 11;
  const bcw = 512 / bCols;
  const brh = 512 / bRows;
  for (let r = 0; r < bRows; r++) {
    for (let c = 0; c < bCols; c++) {
      const tx = c * bcw;
      const ty = r * brh;
      const tone = 0.88 + rng() * 0.24;
      const rr = Math.round(132 * tone);
      const gg = Math.round(122 * tone);
      const bb = Math.round(112 * tone);
      const g = brctx.createLinearGradient(tx, ty, tx + bcw, ty);
      g.addColorStop(0, `rgb(${rr - 24},${gg - 22},${bb - 20})`);
      g.addColorStop(0.48, `rgb(${rr + 16},${gg + 14},${bb + 12})`);
      g.addColorStop(1, `rgb(${rr - 26},${gg - 24},${bb - 22})`);
      brctx.fillStyle = g;
      brctx.fillRect(tx, ty, bcw - 1, brh - 2);
      if (rng() > 0.78) {
        brctx.fillStyle = `rgba(98,108,68,${0.12 + rng() * 0.16})`;
        brctx.fillRect(tx + 3, ty + 2, bcw * 0.55, brh * 0.5);
      }
      brctx.fillStyle = 'rgba(22,18,15,0.52)';
      brctx.fillRect(tx, ty + brh - 3.5, bcw, 3.5);
      const bg = brbctx.createLinearGradient(tx, ty, tx + bcw, ty);
      bg.addColorStop(0, '#444444');
      bg.addColorStop(0.5, '#e8e8e8');
      bg.addColorStop(1, '#444444');
      brbctx.fillStyle = bg;
      brbctx.fillRect(tx, ty, bcw - 1, brh - 2);
    }
  }
  const c14BridgeRoofMap = configureRepeat(new THREE.CanvasTexture(brc), true);
  const c14BridgeRoofBump = configureRepeat(new THREE.CanvasTexture(brb), false);

  // 10. Sliding double window with pleated off-white curtains (caseta East face)
  const cwc = makeCanvas(256, 256);
  const cwctx = cwc.getContext('2d');
  cwctx.fillStyle = '#382a20';
  cwctx.fillRect(0, 0, 256, 256);
  cwctx.fillStyle = '#dcdad2';
  cwctx.fillRect(14, 14, 228, 228);
  for (const paneX of [14, 134]) {
    const pW = 108;
    const pGrad = cwctx.createLinearGradient(paneX, 0, paneX + pW, 0);
    pGrad.addColorStop(0, '#bebcb4');
    pGrad.addColorStop(0.18, '#eceae3');
    pGrad.addColorStop(0.36, '#cbcac2');
    pGrad.addColorStop(0.54, '#f0eee8');
    pGrad.addColorStop(0.72, '#c8c6be');
    pGrad.addColorStop(0.88, '#e8e6de');
    pGrad.addColorStop(1, '#b6b4ac');
    cwctx.fillStyle = pGrad;
    cwctx.fillRect(paneX, 14, pW, 228);
    // Subtle soft sky-tint shadow across top
    const tGrad = cwctx.createLinearGradient(0, 14, 0, 74);
    tGrad.addColorStop(0, 'rgba(60,64,70,0.22)');
    tGrad.addColorStop(1, 'rgba(60,64,70,0)');
    cwctx.fillStyle = tGrad;
    cwctx.fillRect(paneX, 14, pW, 60);
  }
  // Center vertical brown sliding mullion
  cwctx.fillStyle = '#3a2b20';
  cwctx.fillRect(122, 10, 12, 236);
  const c14CurtainTex = new THREE.CanvasTexture(cwc);
  c14CurtainTex.colorSpace = THREE.SRGBColorSpace;

  // 11. Irregular pale grey-beige Pyrenean limestone flagstones (courtyard & under-bridge)
  const flc = makeCanvas(512, 512);
  const flb = makeCanvas(512, 512);
  const flctx = flc.getContext('2d');
  const flbctx = flb.getContext('2d');
  flctx.fillStyle = '#7b7466';
  flctx.fillRect(0, 0, 512, 512);
  flbctx.fillStyle = '#383838';
  flbctx.fillRect(0, 0, 512, 512);
  const flagPalette = [
    [168, 162, 148],
    [182, 174, 158],
    [152, 146, 134],
    [175, 166, 148],
    [142, 138, 126],
  ];
  let fy = 0;
  while (fy < 512) {
    const fRow = 48 + Math.floor(rng() * 34);
    let fx = -rng() * 48;
    while (fx < 560) {
      const fw = 52 + rng() * 68;
      const base = flagPalette[Math.floor(rng() * flagPalette.length)];
      const sh = 0.9 + rng() * 0.18;
      const drawSlab = (ox) => {
        const sx = fx + ox + 3;
        const sy = fy + 3;
        const sw = Math.max(20, fw - 6);
        const shgt = Math.max(20, fRow - 6);
        flctx.beginPath();
        flctx.moveTo(sx + rng() * 6, sy + rng() * 5);
        flctx.lineTo(sx + sw - rng() * 6, sy + rng() * 5);
        flctx.lineTo(sx + sw - rng() * 5, sy + shgt - rng() * 6);
        flctx.lineTo(sx + rng() * 5, sy + shgt - rng() * 6);
        flctx.closePath();
        flctx.fillStyle = `rgb(${Math.round(base[0] * sh)},${Math.round(base[1] * sh)},${Math.round(base[2] * sh)})`;
        flctx.fill();
        flbctx.beginPath();
        flbctx.roundRect(sx, sy, sw, shgt, 6);
        const bv = Math.round(150 + rng() * 70);
        flbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
        flbctx.fill();
      };
      drawSlab(0);
      if (fx < 0) drawSlab(512);
      if (fx + fw > 512) drawSlab(-512);
      fx += fw;
    }
    fy += fRow;
  }
  const c14FlagstoneMap = configureRepeat(new THREE.CanvasTexture(flc), true);
  const c14FlagstoneBump = configureRepeat(new THREE.CanvasTexture(flb), false);

  // 12. Sunlit lush mowed garden lawn grass
  const grc = makeCanvas(512, 512);
  const grctx = grc.getContext('2d');
  grctx.fillStyle = '#5a8e36';
  grctx.fillRect(0, 0, 512, 512);
  // Subtle lawn mowing bands
  for (let i = 0; i < 8; i++) {
    grctx.fillStyle = i % 2 === 0 ? 'rgba(116,166,64,0.16)' : 'rgba(54,96,30,0.14)';
    grctx.fillRect(i * 64, 0, 64, 512);
  }
  for (let i = 0; i < 45; i++) {
    const cx = rng() * 512;
    const cy = rng() * 512;
    const r = 35 + rng() * 75;
    const grad = grctx.createRadialGradient(cx, cy, 4, cx, cy, r);
    grad.addColorStop(0, rng() > 0.5 ? 'rgba(128,176,66,0.14)' : 'rgba(48,88,28,0.14)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    grctx.fillStyle = grad;
    grctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  for (let i = 0; i < 6000; i++) {
    const gx = rng() * 512;
    const gy = rng() * 512;
    grctx.fillStyle = rng() > 0.48 ? 'rgba(148,198,82,0.22)' : 'rgba(38,72,22,0.24)';
    grctx.fillRect(gx, gy, 1.5 + rng() * 2.0, 2.5 + rng() * 4.5);
  }
  const c14GardenGrassMap = configureRepeat(new THREE.CanvasTexture(grc), true);

  // 13. Dense mossy ivy wall core texture (solid terrain-following perimeter core)
  const iwc = makeCanvas(512, 512);
  const iwb = makeCanvas(512, 512);
  const iwctx = iwc.getContext('2d');
  const iwbctx = iwb.getContext('2d');
  iwctx.fillStyle = '#243a1a';
  iwctx.fillRect(0, 0, 512, 512);
  iwbctx.fillStyle = '#404040';
  iwbctx.fillRect(0, 0, 512, 512);
  const ivyCols = ['#1e3d14', '#2d591e', '#3e7326', '#579231', '#6fa83d'];
  for (let i = 0; i < 2400; i++) {
    const lx = rng() * 512;
    const ly = rng() * 512;
    const lr = 7 + rng() * 14;
    const drawLeaf = (ox, oy) => {
      iwctx.save();
      iwctx.translate(lx + ox, ly + oy);
      iwctx.rotate(rng() * Math.PI * 2);
      iwctx.fillStyle = ivyCols[Math.floor(rng() * ivyCols.length)];
      iwctx.beginPath();
      iwctx.moveTo(0, -lr);
      iwctx.bezierCurveTo(lr * 0.9, -lr * 0.35, lr * 0.85, lr * 0.72, 0, lr * 0.95);
      iwctx.bezierCurveTo(-lr * 0.85, lr * 0.72, -lr * 0.9, -lr * 0.35, 0, -lr);
      iwctx.fill();
      iwctx.restore();
      const bv = 130 + Math.floor(rng() * 115);
      iwbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      iwbctx.beginPath();
      iwbctx.arc(lx + ox, ly + oy, lr * 0.65, 0, Math.PI * 2);
      iwbctx.fill();
    };
    drawLeaf(0, 0);
    if (lx < 20) drawLeaf(512, 0);
    if (lx > 492) drawLeaf(-512, 0);
    if (ly < 20) drawLeaf(0, 512);
    if (ly > 492) drawLeaf(0, -512);
  }
  const c14IvyWallMap = configureRepeat(new THREE.CanvasTexture(iwc), true);
  const c14IvyWallBump = configureRepeat(new THREE.CanvasTexture(iwb), false);

  // 14. Alpha-cutout leafy ivy cluster card for lush overhanging perimeter walls
  const icc = makeCanvas(512, 512);
  const icb = makeCanvas(512, 512);
  const icctx = icc.getContext('2d');
  const icbctx = icb.getContext('2d');
  icctx.clearRect(0, 0, 512, 512);
  icbctx.fillStyle = '#404040';
  icbctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1800; i++) {
    const ang = rng() * Math.PI * 2;
    const rad = Math.pow(rng(), 0.68) * 198;
    const lx = 256 + Math.cos(ang) * rad * (1.0 + 0.12 * Math.sin(ang * 3.0));
    const ly = 256 + Math.sin(ang) * rad * (0.94 + 0.1 * Math.cos(ang * 2.0));
    if (lx < 26 || lx > 486 || ly < 26 || ly > 486) continue;
    const lr = 9 + rng() * 16;
    const col = ivyCols[Math.floor(rng() * ivyCols.length)];
    icctx.save();
    icctx.translate(lx, ly);
    icctx.rotate(rng() * Math.PI * 2);
    icctx.fillStyle = col;
    icctx.beginPath();
    icctx.moveTo(0, -lr);
    icctx.lineTo(lr * 0.42, -lr * 0.25);
    icctx.lineTo(lr * 0.95, -lr * 0.05);
    icctx.lineTo(lr * 0.52, lr * 0.45);
    icctx.lineTo(0, lr * 0.92);
    icctx.lineTo(-lr * 0.52, lr * 0.45);
    icctx.lineTo(-lr * 0.95, -lr * 0.05);
    icctx.lineTo(-lr * 0.42, -lr * 0.25);
    icctx.closePath();
    icctx.fill();
    icctx.restore();
    const bv = 135 + Math.floor(rng() * 110);
    icbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    icbctx.beginPath();
    icbctx.arc(lx, ly, lr * 0.6, 0, Math.PI * 2);
    icbctx.fill();
  }
  const c14GardenIvyCardMap = new THREE.CanvasTexture(icc);
  c14GardenIvyCardMap.colorSpace = THREE.SRGBColorSpace;
  c14GardenIvyCardMap.anisotropy = 8;
  const c14GardenIvyCardBump = new THREE.CanvasTexture(icb);

  // 15. Deeply furrowed walnut/ash tree bark (giant tree trunk & limbs)
  const bkc = makeCanvas(512, 512);
  const bkb = makeCanvas(512, 512);
  const bkctx = bkc.getContext('2d');
  const bkbctx = bkb.getContext('2d');
  bkctx.fillStyle = '#574b3f';
  bkctx.fillRect(0, 0, 512, 512);
  bkbctx.fillStyle = '#888888';
  bkbctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 160; i++) {
    const bx = rng() * 512;
    const bw = 3 + rng() * 11;
    const dark = rng() > 0.35;
    bkctx.fillStyle = dark ? `rgba(38,31,24,${0.32 + rng() * 0.36})` : `rgba(116,104,88,${0.18 + rng() * 0.25})`;
    bkbctx.fillStyle = dark ? `rgb(42,42,42)` : `rgb(185,185,185)`;
    let curX = bx;
    for (let y = 0; y < 512; y += 22) {
      curX += (rng() - 0.5) * 6;
      bkctx.fillRect(curX, y, bw, 24);
      bkbctx.fillRect(curX, y, bw, 24);
    }
  }
  const c14TreeBarkMap = configureRepeat(new THREE.CanvasTexture(bkc), true);
  const c14TreeBarkBump = configureRepeat(new THREE.CanvasTexture(bkb), false);

  // 16. Alpha-cutout broadleaf foliage cluster card (giant deciduous tree & companion)
  const tlc = makeCanvas(512, 512);
  const tlb = makeCanvas(512, 512);
  const tlctx = tlc.getContext('2d');
  const tlbctx = tlb.getContext('2d');
  tlctx.clearRect(0, 0, 512, 512);
  tlbctx.fillStyle = '#404040';
  tlbctx.fillRect(0, 0, 512, 512);
  // Subtle dark twig hints behind foliage
  tlctx.strokeStyle = 'rgba(58,44,30,0.65)';
  tlctx.lineWidth = 5;
  for (let t = 0; t < 8; t++) {
    const ta = (t / 8) * Math.PI * 2 + rng() * 0.4;
    tlctx.beginPath();
    tlctx.moveTo(256, 256);
    tlctx.quadraticCurveTo(256 + Math.cos(ta + 0.2) * 90, 256 + Math.sin(ta + 0.2) * 90, 256 + Math.cos(ta) * 180, 256 + Math.sin(ta) * 180);
    tlctx.stroke();
  }
  const treeLeafPalette = ['#2f5a18', '#467b21', '#5f9a2b', '#79b437', '#90c447'];
  for (let i = 0; i < 650; i++) {
    const ang = rng() * Math.PI * 2;
    const rad = Math.pow(rng(), 0.58) * 234;
    const lx = 256 + Math.cos(ang) * rad * (1.0 + 0.14 * Math.cos(ang * 4.0));
    const ly = 256 + Math.sin(ang) * rad * (1.0 + 0.12 * Math.sin(ang * 3.0));
    if (lx < 12 || lx > 500 || ly < 12 || ly > 500) continue;
    const rx = 13 + rng() * 17;
    const ry = 7 + rng() * 10;
    const col = treeLeafPalette[Math.floor(rng() * treeLeafPalette.length)];
    tlctx.save();
    tlctx.translate(lx, ly);
    tlctx.rotate(rng() * Math.PI * 2);
    tlctx.fillStyle = col;
    tlctx.beginPath();
    tlctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    tlctx.fill();
    tlctx.strokeStyle = 'rgba(28,50,14,0.22)';
    tlctx.lineWidth = 1.2;
    tlctx.beginPath();
    tlctx.moveTo(-rx * 0.85, 0);
    tlctx.lineTo(rx * 0.85, 0);
    tlctx.stroke();
    tlctx.restore();
    const bv = 140 + Math.floor(rng() * 105);
    tlbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    tlbctx.beginPath();
    tlbctx.arc(lx, ly, rx * 0.6, 0, Math.PI * 2);
    tlbctx.fill();
  }
  const c14TreeLeafCardMap = new THREE.CanvasTexture(tlc);
  c14TreeLeafCardMap.colorSpace = THREE.SRGBColorSpace;
  c14TreeLeafCardMap.anisotropy = 8;
  const c14TreeLeafCardBump = new THREE.CanvasTexture(tlb);

  // 17. Alpha-cutout purple lilac flower panicles card
  const llc = makeCanvas(256, 256);
  const llctx = llc.getContext('2d');
  llctx.clearRect(0, 0, 256, 256);
  for (let i = 0; i < 180; i++) {
    const ang = rng() * Math.PI * 2;
    const rad = Math.pow(rng(), 0.7) * 108;
    const lx = 128 + Math.cos(ang) * rad;
    const ly = 128 + Math.sin(ang) * rad;
    llctx.fillStyle = ivyCols[Math.floor(rng() * 3)];
    llctx.beginPath();
    llctx.ellipse(lx, ly, 8 + rng() * 6, 6 + rng() * 4, rng() * Math.PI, 0, Math.PI * 2);
    llctx.fill();
  }
  const lilacPalette = ['#8f62a8', '#a97ec2', '#c29ed6'];
  for (let i = 0; i < 240; i++) {
    const ang = rng() * Math.PI * 2;
    const rad = Math.pow(rng(), 0.65) * 98;
    const fx = 128 + Math.cos(ang) * rad;
    const fy = 120 + Math.sin(ang) * rad * 0.92;
    llctx.fillStyle = lilacPalette[Math.floor(rng() * lilacPalette.length)];
    llctx.beginPath();
    llctx.arc(fx, fy, 4 + rng() * 5.5, 0, Math.PI * 2);
    llctx.fill();
  }
  const c14LilacCardMap = new THREE.CanvasTexture(llc);
  c14LilacCardMap.colorSpace = THREE.SRGBColorSpace;
  c14LilacCardMap.anisotropy = 4;

  // 17. Square stone/ceramic house number plaque "3" above C-14 doorway
  const n3c = makeCanvas(128, 128);
  const n3ctx = n3c.getContext('2d');
  n3ctx.fillStyle = '#e4dfd4';
  n3ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 220; i++) {
    const gx = rng() * 128;
    const gy = rng() * 128;
    const a = 0.04 + rng() * 0.08;
    n3ctx.fillStyle = rng() > 0.5 ? `rgba(92,86,74,${a})` : `rgba(255,252,244,${a})`;
    n3ctx.fillRect(gx, gy, 2, 2);
  }
  n3ctx.strokeStyle = '#4e4b45';
  n3ctx.lineWidth = 5;
  n3ctx.strokeRect(10, 10, 108, 108);
  n3ctx.fillStyle = '#242220';
  n3ctx.font = 'bold 80px Georgia, "Times New Roman", serif';
  n3ctx.textAlign = 'center';
  n3ctx.textBaseline = 'middle';
  n3ctx.fillText('3', 64, 68);
  const c14Num3Tex = new THREE.CanvasTexture(n3c);
  c14Num3Tex.colorSpace = THREE.SRGBColorSpace;
  c14Num3Tex.anisotropy = 4;

  return {
    c14Stone: { map: c14StoneMap, bumpMap: c14StoneBump },
    c14DarkRoof: { map: c14RoofMap, bumpMap: c14RoofBump },
    c14GreyPlaster: { map: c14GreyPlasterMap, bumpMap: c14GreyPlasterBump },
    c14BridgeTileRoof: { map: c14BridgeRoofMap, bumpMap: c14BridgeRoofBump },
    c14CutStone: new THREE.MeshStandardMaterial({
      color: 0xaba596,
      roughness: 0.87,
      metalness: 0.02,
    }),
    c14Number3: new THREE.MeshStandardMaterial({
      map: c14Num3Tex,
      roughness: 0.52,
      metalness: 0.02,
    }),
    c14ConcreteRamp: new THREE.MeshStandardMaterial({
      map: c14ConcreteRampMap,
      bumpMap: c14ConcreteRampBump,
      bumpScale: 0.06,
      roughness: 0.92,
      metalness: 0.01,
    }),
    c14TerracottaTile: new THREE.MeshStandardMaterial({
      map: c14TerracottaMap,
      roughness: 0.8,
      metalness: 0.02,
    }),
    c14CurtainWindow: new THREE.MeshStandardMaterial({
      map: c14CurtainTex,
      roughness: 0.48,
      metalness: 0.08,
    }),
    c14Flagstone: new THREE.MeshStandardMaterial({
      map: c14FlagstoneMap,
      bumpMap: c14FlagstoneBump,
      bumpScale: 0.07,
      roughness: 0.94,
      metalness: 0.01,
    }),
    c14GardenGrass: new THREE.MeshStandardMaterial({
      map: c14GardenGrassMap,
      roughness: 0.94,
      metalness: 0.0,
    }),
    c14IvyWallMat: new THREE.MeshStandardMaterial({
      map: c14IvyWallMap,
      bumpMap: c14IvyWallBump,
      bumpScale: 0.1,
      roughness: 0.9,
      metalness: 0.0,
    }),
    c14GardenIvyCard: new THREE.MeshStandardMaterial({
      map: c14GardenIvyCardMap,
      bumpMap: c14GardenIvyCardBump,
      bumpScale: 0.08,
      alphaTest: 0.25,
      transparent: false,
      side: THREE.DoubleSide,
      roughness: 0.86,
      metalness: 0.0,
    }),
    c14TreeBark: new THREE.MeshStandardMaterial({
      map: c14TreeBarkMap,
      bumpMap: c14TreeBarkBump,
      bumpScale: 0.14,
      roughness: 0.95,
      metalness: 0.0,
    }),
    c14TreeLeafCard: new THREE.MeshStandardMaterial({
      map: c14TreeLeafCardMap,
      bumpMap: c14TreeLeafCardBump,
      bumpScale: 0.07,
      alphaTest: 0.3,
      transparent: false,
      side: THREE.DoubleSide,
      roughness: 0.84,
      metalness: 0.0,
    }),
    c14LilacBloomCard: new THREE.MeshStandardMaterial({
      map: c14LilacCardMap,
      alphaTest: 0.25,
      transparent: false,
      side: THREE.DoubleSide,
      roughness: 0.82,
      metalness: 0.0,
    }),
    c14RusticRailWood: new THREE.MeshStandardMaterial({
      color: 0x523927,
      roughness: 0.9,
      metalness: 0.02,
    }),
    c14WarmSlats: new THREE.MeshStandardMaterial({
      map: c14WarmSlatsMap,
      bumpMap: c14WarmSlatsBump,
      bumpScale: 0.05,
      roughness: 0.78,
      metalness: 0.02,
    }),
    c14SageBlind: new THREE.MeshStandardMaterial({
      map: c14SageMap,
      roughness: 0.84,
      metalness: 0.0,
    }),
    c14SteelFlue: new THREE.MeshStandardMaterial({
      color: 0xdce3ea,
      metalness: 0.85,
      roughness: 0.22,
    }),
    c14BlueBeam: new THREE.MeshStandardMaterial({
      color: 0x677cc0,
      roughness: 0.72,
      metalness: 0.04,
    }),
    c14BlueUnderside: new THREE.MeshStandardMaterial({
      color: 0x8999c4,
      roughness: 0.86,
      metalness: 0.01,
    }),
    c14HoneyWood: new THREE.MeshStandardMaterial({
      map: c14HoneyMap,
      roughness: 0.68,
      metalness: 0.04,
    }),
    c14TimberLintel: new THREE.MeshStandardMaterial({
      color: 0x7c5332,
      roughness: 0.86,
      metalness: 0.02,
    }),
    c14SkylightGlass: new THREE.MeshStandardMaterial({
      color: 0x6f859c,
      roughness: 0.16,
      metalness: 0.55,
    }),
    c14CypressGreen: new THREE.MeshStandardMaterial({
      color: 0x355928,
      roughness: 0.88,
      metalness: 0.0,
    }),
    c14FlowerMix: new THREE.MeshStandardMaterial({
      color: 0xcc3832,
      roughness: 0.82,
      metalness: 0.0,
    }),
    c14FlowerViolet: new THREE.MeshStandardMaterial({
      color: 0x8a4b8c,
      roughness: 0.82,
      metalness: 0.0,
    }),
    c14DoghouseBlue: new THREE.MeshStandardMaterial({
      color: 0x2a69b5,
      roughness: 0.7,
      metalness: 0.04,
    }),
  };
}

/**
 * Generates procedural architectural textures for Casa C-12 (C/ Única, nº 11):
 * smooth warm ochre-cream painted stucco, warm honey-ochre rubble stone masonry,
 * terracotta-red & crisp white quoins, blue-grey window/loggia reveals,
 * decorative white imposta & dentil bands, deep vaulted loggia backdrop,
 * and "11A" lintel number plaque.
 */
function createC12Materials() {
  const rng = mulberry32(1101894);

  // 1. Smooth warm ochre-cream / sand-yellow painted stucco
  const pSize = 512;
  const pc = makeCanvas(pSize, pSize);
  const pb = makeCanvas(pSize, pSize);
  const pctx = pc.getContext('2d');
  const pbctx = pb.getContext('2d');
  pctx.fillStyle = '#dec18d';
  pctx.fillRect(0, 0, pSize, pSize);
  pbctx.fillStyle = '#808080';
  pbctx.fillRect(0, 0, pSize, pSize);

  for (let i = 0; i < 60; i++) {
    const cx = rng() * pSize;
    const cy = rng() * pSize;
    const r = 42 + rng() * 78;
    const g = pctx.createRadialGradient(cx, cy, 4, cx, cy, r);
    const lighter = rng() > 0.45;
    g.addColorStop(0, lighter ? 'rgba(232, 208, 162, 0.14)' : 'rgba(196, 162, 110, 0.14)');
    g.addColorStop(1, 'rgba(222, 193, 141, 0)');
    pctx.fillStyle = g;
    pctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }

  for (let i = 0; i < 6000; i++) {
    const x = rng() * pSize;
    const y = rng() * pSize;
    const sz = 1.0 + rng() * 1.8;
    const a = 0.04 + rng() * 0.07;
    pctx.fillStyle = rng() > 0.5 ? `rgba(244, 228, 192, ${a})` : `rgba(176, 144, 96, ${a})`;
    pctx.fillRect(x, y, sz, sz);
    const bv = rng() > 0.5 ? 138 + Math.floor(rng() * 24) : 108 + Math.floor(rng() * 20);
    pbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    pbctx.fillRect(x, y, sz, sz);
  }

  const c12OchreMap = configureRepeat(new THREE.CanvasTexture(pc), true);
  const c12OchreBump = configureRepeat(new THREE.CanvasTexture(pb), false);

  // 2. Warm honey-ochre Pyrenean rubble stone masonry (East gable end, rear & West wing)
  const sSize = 512;
  const sc = makeCanvas(sSize, sSize);
  const sb = makeCanvas(sSize, sSize);
  const sctx = sc.getContext('2d');
  const sbctx = sb.getContext('2d');

  sctx.fillStyle = '#9f8f74';
  sctx.fillRect(0, 0, sSize, sSize);
  sbctx.fillStyle = '#3c3c3c';
  sbctx.fillRect(0, 0, sSize, sSize);

  const warmStoneColors = [
    [176, 151, 112],
    [194, 168, 125],
    [160, 138, 104],
    [184, 158, 116],
    [145, 126, 97],
    [202, 179, 138],
  ];

  let y = 0;
  while (y < sSize) {
    const rowH = 17 + Math.floor(rng() * 19);
    const gap = 2.4 + rng() * 1.4;
    let x = -rng() * 44;
    while (x < sSize + 44) {
      const w = 20 + rng() * 52;
      const hJitter = (rng() - 0.5) * 4.2;
      const yJitter = (rng() - 0.5) * 2.4;
      const base = warmStoneColors[Math.floor(rng() * warmStoneColors.length)];
      const shade = 0.88 + rng() * 0.22;
      const r = Math.min(255, Math.max(0, Math.round(base[0] * shade)));
      const g = Math.min(255, Math.max(0, Math.round(base[1] * shade)));
      const b = Math.min(255, Math.max(0, Math.round(base[2] * shade)));
      const bv = Math.round(145 + rng() * 95);

      const drawStone = (ox) => {
        const sx = x + ox + gap * 0.5;
        const sy = y + yJitter + gap * 0.5;
        const sw = Math.max(10, w - gap);
        const sh = Math.max(10, rowH - gap + hJitter);
        const rad = 2.2 + rng() * 3.2;

        sctx.beginPath();
        sctx.roundRect(sx, sy, sw, sh, rad);
        sctx.fillStyle = `rgb(${r},${g},${b})`;
        sctx.fill();

        const grad = sctx.createLinearGradient(sx, sy, sx, sy + sh);
        grad.addColorStop(0, 'rgba(255,248,228,0.16)');
        grad.addColorStop(0.68, 'rgba(0,0,0,0)');
        grad.addColorStop(1, 'rgba(38,28,16,0.24)');
        sctx.fillStyle = grad;
        sctx.fill();

        sbctx.beginPath();
        sbctx.roundRect(sx, sy, sw, sh, rad);
        sbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
        sbctx.fill();
      };

      drawStone(0);
      if (x < 0) drawStone(sSize);
      if (x + w > sSize) drawStone(-sSize);

      x += w;
    }
    y += rowH;
  }

  for (let i = 0; i < 4200; i++) {
    const gx = rng() * sSize;
    const gy = rng() * sSize;
    const a = 0.04 + rng() * 0.07;
    sctx.fillStyle = rng() > 0.5 ? `rgba(255,248,228,${a})` : `rgba(42,32,18,${a})`;
    sctx.fillRect(gx, gy, 1.6, 1.6);
  }

  const c12WarmStoneMap = configureRepeat(new THREE.CanvasTexture(sc), true);
  const c12WarmStoneBump = configureRepeat(new THREE.CanvasTexture(sb), false);

  // 3. Horizontal white decorative imposta band with subtle relief diamond motif
  const ic = makeCanvas(512, 64);
  const ictx = ic.getContext('2d');
  ictx.fillStyle = '#f1eee6';
  ictx.fillRect(0, 0, 512, 64);
  ictx.fillStyle = '#cbc5b8';
  ictx.fillRect(0, 0, 512, 5);
  ictx.fillRect(0, 59, 512, 5);
  for (let x = 0; x < 512; x += 32) {
    ictx.fillStyle = '#d5cfc2';
    ictx.beginPath();
    ictx.moveTo(x + 16, 14);
    ictx.lineTo(x + 28, 32);
    ictx.lineTo(x + 16, 50);
    ictx.lineTo(x + 4, 32);
    ictx.closePath();
    ictx.fill();
    ictx.fillStyle = '#f1eee6';
    ictx.beginPath();
    ictx.arc(x + 16, 32, 5, 0, Math.PI * 2);
    ictx.fill();
  }
  const c12ImpostaTex = configureRepeat(new THREE.CanvasTexture(ic), true);
  c12ImpostaTex.repeat.set(10, 1);

  // 4. White under-eave dentil frieze (cenefa de dientecillos)
  const dc = makeCanvas(256, 64);
  const dctx = dc.getContext('2d');
  dctx.clearRect(0, 0, 256, 64);
  dctx.fillStyle = '#f1eee6';
  dctx.fillRect(0, 0, 256, 30);
  dctx.fillStyle = '#cbc5b8';
  dctx.fillRect(0, 26, 256, 4);
  for (let x = 0; x < 256; x += 14) {
    dctx.fillStyle = '#f1eee6';
    dctx.fillRect(x + 2, 30, 8, 24);
    dctx.fillStyle = '#b9b2a4';
    dctx.fillRect(x + 2, 52, 8, 4);
  }
  const c12DentilTex = configureRepeat(new THREE.CanvasTexture(dc), true);
  c12DentilTex.repeat.set(20, 1);

  // 5. Deep vaulted loggia backdrop for the signature 2nd-floor arched gallery
  const lc = makeCanvas(512, 384);
  const lctx = lc.getContext('2d');
  // Base recessed blue-grey plaster wall with deep vault shading
  const vGrad = lctx.createLinearGradient(0, 0, 0, 384);
  vGrad.addColorStop(0, '#475662');
  vGrad.addColorStop(0.28, '#627380');
  vGrad.addColorStop(0.65, '#8495a1');
  vGrad.addColorStop(1, '#7a8b96');
  lctx.fillStyle = vGrad;
  lctx.fillRect(0, 0, 512, 384);

  // Perspective side cheeks for depth illusion
  const leftCheek = lctx.createLinearGradient(0, 0, 88, 0);
  leftCheek.addColorStop(0, '#8c9da9');
  leftCheek.addColorStop(1, 'rgba(71, 86, 98, 0)');
  lctx.fillStyle = leftCheek;
  lctx.fillRect(0, 0, 88, 384);

  const rightCheek = lctx.createLinearGradient(512, 0, 424, 0);
  rightCheek.addColorStop(0, '#8c9da9');
  rightCheek.addColorStop(1, 'rgba(71, 86, 98, 0)');
  lctx.fillStyle = rightCheek;
  lctx.fillRect(424, 0, 88, 384);

  // Recessed interior balcony back shadow band
  lctx.fillStyle = 'rgba(22, 30, 36, 0.35)';
  lctx.fillRect(72, 118, 368, 266);

  // Twin dark wooden French balcony doors in rear shadow
  for (const dx of [104, 294]) {
    lctx.fillStyle = '#2a1d15';
    lctx.fillRect(dx, 128, 114, 256);
    // Double glass panes
    lctx.fillStyle = '#172028';
    lctx.fillRect(dx + 12, 146, 41, 148);
    lctx.fillRect(dx + 61, 146, 41, 148);
    // Subtle sky sheen on glass
    const gl = lctx.createLinearGradient(dx + 12, 146, dx + 53, 294);
    gl.addColorStop(0, 'rgba(160,185,205,0.16)');
    gl.addColorStop(0.5, 'rgba(255,255,255,0.03)');
    gl.addColorStop(1, 'rgba(10,16,22,0)');
    lctx.fillStyle = gl;
    lctx.fillRect(dx + 12, 146, 41, 148);
    lctx.fillRect(dx + 61, 146, 41, 148);
    // Horizontal glazing bar
    lctx.fillStyle = '#2a1d15';
    lctx.fillRect(dx + 12, 222, 90, 6);
    // Lower kick panel
    lctx.fillStyle = '#221710';
    lctx.fillRect(dx + 14, 308, 86, 62);
  }
  // Center pier between doors
  lctx.fillStyle = '#53626d';
  lctx.fillRect(218, 118, 76, 266);
  const c12LoggiaTex = new THREE.CanvasTexture(lc);
  c12LoggiaTex.colorSpace = THREE.SRGBColorSpace;
  c12LoggiaTex.anisotropy = 8;

  // 6. Small dark lintel house-number plaque "11A"
  const nc = makeCanvas(128, 64);
  const nctx = nc.getContext('2d');
  nctx.fillStyle = '#e2d7c2';
  nctx.fillRect(0, 0, 128, 64);
  nctx.strokeStyle = '#9c9282';
  nctx.lineWidth = 4;
  nctx.strokeRect(3, 3, 122, 58);
  nctx.fillStyle = '#2c241d';
  nctx.font = 'bold 38px Georgia, serif';
  nctx.textAlign = 'center';
  nctx.textBaseline = 'middle';
  nctx.fillText('11A', 64, 34);
  const c12PlaqueTex = new THREE.CanvasTexture(nc);
  c12PlaqueTex.colorSpace = THREE.SRGBColorSpace;

  return {
    c12OchrePlaster: { map: c12OchreMap, bumpMap: c12OchreBump },
    c12WarmStone: { map: c12WarmStoneMap, bumpMap: c12WarmStoneBump },
    c12WhiteTrim: new THREE.MeshStandardMaterial({
      color: 0xf1eee6,
      roughness: 0.84,
      metalness: 0.01,
    }),
    c12QuoinRed: new THREE.MeshStandardMaterial({
      color: 0xa83b28,
      roughness: 0.86,
      metalness: 0.01,
    }),
    c12RevealBlueGrey: new THREE.MeshStandardMaterial({
      color: 0x8d9eaa,
      roughness: 0.88,
      metalness: 0.01,
    }),
    c12ImpostaMat: new THREE.MeshStandardMaterial({
      map: c12ImpostaTex,
      roughness: 0.84,
      metalness: 0.01,
    }),
    c12DentilMat: new THREE.MeshStandardMaterial({
      map: c12DentilTex,
      transparent: true,
      alphaTest: 0.25,
      roughness: 0.84,
      metalness: 0.0,
    }),
    c12LoggiaVaultMat: new THREE.MeshStandardMaterial({
      map: c12LoggiaTex,
      roughness: 0.78,
      metalness: 0.04,
    }),
    c12Plaque11A: new THREE.MeshStandardMaterial({
      map: c12PlaqueTex,
      roughness: 0.65,
      metalness: 0.02,
    }),
    c12GutterMetal: new THREE.MeshStandardMaterial({
      color: 0xb6bbbe,
      roughness: 0.42,
      metalness: 0.55,
    }),
    c12DarkTimber: new THREE.MeshStandardMaterial({
      color: 0x4b301f,
      roughness: 0.82,
      metalness: 0.03,
    }),
    c12DoorStone: new THREE.MeshStandardMaterial({
      color: 0xaca496,
      roughness: 0.88,
      metalness: 0.02,
    }),
    ...(() => {
      const sz = 512;

      // 7. Sun-washed warm honey-cream Sobrarbe rubble limestone for North walls & barn
      const nsc = makeCanvas(sz, sz);
      const nsb = makeCanvas(sz, sz);
      const nsctx = nsc.getContext('2d');
      const nsbctx = nsb.getContext('2d');
      nsctx.fillStyle = '#d4c9b2';
      nsctx.fillRect(0, 0, sz, sz);
      nsbctx.fillStyle = '#484848';
      nsbctx.fillRect(0, 0, sz, sz);
      const northPal = [
        [224, 211, 184],
        [236, 222, 196],
        [210, 196, 170],
        [230, 215, 188],
        [198, 186, 162],
      ];
      let ny = 0;
      while (ny < sz) {
        const rowH = 16 + Math.floor(rng() * 16);
        const gap = 2.2 + rng() * 1.3;
        let nx = -rng() * 44;
        while (nx < sz + 44) {
          const nw = 18 + rng() * 48;
          const hj = (rng() - 0.5) * 3.8;
          const yj = (rng() - 0.5) * 2.2;
          const base = northPal[Math.floor(rng() * northPal.length)];
          const sh = 0.90 + rng() * 0.16;
          const rr = Math.min(255, Math.round(base[0] * sh));
          const gg = Math.min(255, Math.round(base[1] * sh));
          const bb = Math.min(255, Math.round(base[2] * sh));
          const bv = Math.round(150 + rng() * 88);
          const drawSt = (ox) => {
            const sx = nx + ox + gap * 0.5;
            const sy = ny + yj + gap * 0.5;
            const sw = Math.max(9, nw - gap);
            const shh = Math.max(9, rowH - gap + hj);
            const rad = 2.2 + rng() * 3.4;
            nsctx.beginPath();
            nsctx.roundRect(sx, sy, sw, shh, rad);
            nsctx.fillStyle = `rgb(${rr},${gg},${bb})`;
            nsctx.fill();
            const grad = nsctx.createLinearGradient(sx, sy, sx, sy + shh);
            grad.addColorStop(0, 'rgba(255,252,240,0.20)');
            grad.addColorStop(0.65, 'rgba(0,0,0,0)');
            grad.addColorStop(1, 'rgba(64,52,36,0.18)');
            nsctx.fillStyle = grad;
            nsctx.fill();
            nsbctx.beginPath();
            nsbctx.roundRect(sx, sy, sw, shh, rad);
            nsbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
            nsbctx.fill();
          };
          drawSt(0);
          if (nx < 0) drawSt(sz);
          if (nx + nw > sz) drawSt(-sz);
          nx += nw;
        }
        ny += rowH;
      }
      for (let i = 0; i < 4200; i++) {
        const gx = rng() * sz;
        const gy = rng() * sz;
        const a = 0.03 + rng() * 0.06;
        nsctx.fillStyle = rng() > 0.5 ? `rgba(255,250,236,${a})` : `rgba(58,46,32,${a})`;
        nsctx.fillRect(gx, gy, 1.5, 1.5);
      }
      const c12NorthStoneMap = configureRepeat(new THREE.CanvasTexture(nsc), true);
      const c12NorthStoneBump = configureRepeat(new THREE.CanvasTexture(nsb), false);

      // 8. Warm weathered off-white lime plaster for projecting East annex & upper clerestory
      const awc = makeCanvas(sz, sz);
      const awb = makeCanvas(sz, sz);
      const awctx = awc.getContext('2d');
      const awbctx = awb.getContext('2d');
      awctx.fillStyle = '#edeae2';
      awctx.fillRect(0, 0, sz, sz);
      awbctx.fillStyle = '#808080';
      awbctx.fillRect(0, 0, sz, sz);
      for (let i = 0; i < 55; i++) {
        const cx = rng() * sz;
        const cy = rng() * sz;
        const r = 38 + rng() * 82;
        const g = awctx.createRadialGradient(cx, cy, 4, cx, cy, r);
        g.addColorStop(0, rng() > 0.45 ? 'rgba(248,245,238,0.18)' : 'rgba(210,204,192,0.16)');
        g.addColorStop(1, 'rgba(237,234,226,0)');
        awctx.fillStyle = g;
        awctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      }
      for (let i = 0; i < 4800; i++) {
        const gx = rng() * sz;
        const gy = rng() * sz;
        const a = 0.03 + rng() * 0.05;
        awctx.fillStyle = rng() > 0.5 ? `rgba(255,254,248,${a})` : `rgba(176,170,158,${a})`;
        awctx.fillRect(gx, gy, 1.4, 1.4);
        const bv = rng() > 0.5 ? 136 + Math.floor(rng() * 18) : 112 + Math.floor(rng() * 16);
        awbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
        awbctx.fillRect(gx, gy, 1.4, 1.4);
      }
      const c12AnnexWhiteMap = configureRepeat(new THREE.CanvasTexture(awc), true);
      const c12AnnexWhiteBump = configureRepeat(new THREE.CanvasTexture(awb), false);

      // 9. Procedural sky-reflecting architectural double glazing for giant curtain wall & North windows
      const cgc = makeCanvas(sz, sz);
      const cgctx = cgc.getContext('2d');
      const gGrad = cgctx.createLinearGradient(0, 0, 0, sz);
      gGrad.addColorStop(0.0, '#84a8ca');
      gGrad.addColorStop(0.32, '#6988a6');
      gGrad.addColorStop(0.56, '#506a82');
      gGrad.addColorStop(0.82, '#3c4e5e');
      gGrad.addColorStop(1.0, '#32414e');
      cgctx.fillStyle = gGrad;
      cgctx.fillRect(0, 0, sz, sz);
      // Faint warm-amber interior room depth behind lower half
      const roomGlow = cgctx.createRadialGradient(sz * 0.44, sz * 0.72, 22, sz * 0.44, sz * 0.72, sz * 0.40);
      roomGlow.addColorStop(0, 'rgba(202, 160, 108, 0.30)');
      roomGlow.addColorStop(0.55, 'rgba(146, 118, 82, 0.14)');
      roomGlow.addColorStop(1, 'rgba(50, 65, 78, 0)');
      cgctx.fillStyle = roomGlow;
      cgctx.fillRect(0, 0, sz, sz);
      // Subtle diagonal sky reflection streaks
      for (const [x0, w0, alpha] of [[40, 105, 0.24], [190, 150, 0.18], [375, 86, 0.20]]) {
        const sGrad = cgctx.createLinearGradient(x0, 0, x0 + w0, sz * 0.8);
        sGrad.addColorStop(0, `rgba(218, 234, 248, ${alpha})`);
        sGrad.addColorStop(0.5, `rgba(176, 206, 232, ${alpha * 0.45})`);
        sGrad.addColorStop(1, 'rgba(218, 234, 248, 0)');
        cgctx.fillStyle = sGrad;
        cgctx.beginPath();
        cgctx.moveTo(x0, 0);
        cgctx.lineTo(x0 + w0, 0);
        cgctx.lineTo(x0 + w0 - 110, sz);
        cgctx.lineTo(x0 - 110, sz);
        cgctx.closePath();
        cgctx.fill();
      }
      const c12GlassTex = new THREE.CanvasTexture(cgc);
      c12GlassTex.colorSpace = THREE.SRGBColorSpace;
      c12GlassTex.anisotropy = 8;

      // 10. Warm weathered Pyrenean pale honey-ochre roof tiles
      const rtc = makeCanvas(sz, sz);
      const rtb = makeCanvas(sz, sz);
      const rtctx = rtc.getContext('2d');
      const rtbctx = rtb.getContext('2d');
      rtctx.fillStyle = '#8b7b63';
      rtctx.fillRect(0, 0, sz, sz);
      rtbctx.fillStyle = '#404040';
      rtbctx.fillRect(0, 0, sz, sz);
      const rtPal = [
        [186, 166, 134],
        [200, 180, 146],
        [168, 151, 124],
        [178, 164, 140],
      ];
      const rtRows = 16;
      const rtRowH = sz / rtRows;
      for (let r = 0; r < rtRows; r++) {
        const y0 = r * rtRowH;
        const offset = (r % 2) * 18;
        for (let x = -36; x < sz + 36; ) {
          const tw = 26 + rng() * 14;
          const col = rtPal[Math.floor(rng() * rtPal.length)];
          const sh = 0.88 + rng() * 0.20;
          const cr = Math.min(255, Math.round(col[0] * sh));
          const cg = Math.min(255, Math.round(col[1] * sh));
          const cb = Math.min(255, Math.round(col[2] * sh));
          const tx = x + offset;
          rtctx.fillStyle = `rgb(${cr},${cg},${cb})`;
          rtctx.fillRect(tx + 1, y0 + 1, tw - 2, rtRowH - 3);
          const tg = rtctx.createLinearGradient(tx, y0, tx, y0 + rtRowH);
          tg.addColorStop(0, 'rgba(255,248,230,0.16)');
          tg.addColorStop(0.75, 'rgba(0,0,0,0)');
          tg.addColorStop(1, 'rgba(42,34,24,0.34)');
          rtctx.fillStyle = tg;
          rtctx.fillRect(tx + 1, y0 + 1, tw - 2, rtRowH - 2);
          const bv = Math.round(145 + rng() * 75);
          rtbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
          rtbctx.fillRect(tx + 1, y0 + 1, tw - 2, rtRowH - 3);
          x += tw;
        }
        // Horizontal overlap shadow seam
        rtctx.fillStyle = 'rgba(44,36,24,0.38)';
        rtctx.fillRect(0, y0 + rtRowH - 2, sz, 2.5);
        rtbctx.fillStyle = '#262626';
        rtbctx.fillRect(0, y0 + rtRowH - 2, sz, 2.5);
      }
      const c12RoofTileMap = configureRepeat(new THREE.CanvasTexture(rtc), true);
      const c12RoofTileBump = configureRepeat(new THREE.CanvasTexture(rtb), false);

      // 11. Pale weathered grey-beige louvered HVAC / aerotermia cabinet
      const hvc = makeCanvas(256, 256);
      const hvctx = hvc.getContext('2d');
      hvctx.fillStyle = '#d8d6cf';
      hvctx.fillRect(0, 0, 256, 256);
      hvctx.strokeStyle = '#9c988f';
      hvctx.lineWidth = 4;
      hvctx.strokeRect(4, 4, 248, 248);
      hvctx.beginPath();
      hvctx.moveTo(118, 6);
      hvctx.lineTo(118, 250);
      hvctx.stroke();
      for (let ly = 26; ly <= 228; ly += 11) {
        hvctx.fillStyle = '#5c5f60';
        hvctx.fillRect(134, ly, 102, 5);
        hvctx.fillStyle = '#b4b2aa';
        hvctx.fillRect(134, ly + 5, 102, 2);
      }
      const c12HvacTex = new THREE.CanvasTexture(hvc);
      c12HvacTex.colorSpace = THREE.SRGBColorSpace;

      return {
        c12NorthStone: { map: c12NorthStoneMap, bumpMap: c12NorthStoneBump },
        c12AnnexWhitePlaster: new THREE.MeshStandardMaterial({
          map: c12AnnexWhiteMap,
          bumpMap: c12AnnexWhiteBump,
          bumpScale: 0.04,
          roughness: 0.90,
          metalness: 0.01,
        }),
        c12CurtainFrame: new THREE.MeshStandardMaterial({
          color: 0x2f2d2a,
          roughness: 0.44,
          metalness: 0.35,
        }),
        c12CurtainGlass: new THREE.MeshStandardMaterial({
          map: c12GlassTex,
          emissive: 0x1a2838,
          emissiveIntensity: 0.22,
          roughness: 0.16,
          metalness: 0.16,
          side: THREE.DoubleSide,
        }),
        c12RoofTile: { map: c12RoofTileMap, bumpMap: c12RoofTileBump },
        c12HvacMat: new THREE.MeshStandardMaterial({
          map: c12HvacTex,
          roughness: 0.65,
          metalness: 0.18,
        }),
      };
    })(),
  };
}

/**
 * Generates procedural architectural textures for Casa C-15 (C/ Única, nº 4 — "Casa Tomás"):
 * luminous warm ivory-white stucco, rough salmon-terracotta plinth/balcony stucco,
 * warm cedar-terracotta eave soffit, corbel wood, white Tuscan columns, natural wood frames,
 * rolled horizontal blinds, pale ivory plank front door, "Casa Tomás" & "4" plaques,
 * clay pots, and foliage.
 */
function createC15Materials() {
  const rng = mulberry32(401894);

  // 1. Luminous warm ivory-white smooth stucco
  const iSize = 512;
  const ic = makeCanvas(iSize, iSize);
  const ib = makeCanvas(iSize, iSize);
  const ictx = ic.getContext('2d');
  const ibctx = ib.getContext('2d');
  ictx.fillStyle = '#f1ede1';
  ictx.fillRect(0, 0, iSize, iSize);
  ibctx.fillStyle = '#808080';
  ibctx.fillRect(0, 0, iSize, iSize);

  for (let i = 0; i < 55; i++) {
    const cx = rng() * iSize;
    const cy = rng() * iSize;
    const r = 44 + rng() * 82;
    const g = ictx.createRadialGradient(cx, cy, 4, cx, cy, r);
    const bright = rng() > 0.45;
    g.addColorStop(0, bright ? 'rgba(255, 252, 244, 0.16)' : 'rgba(220, 213, 198, 0.16)');
    g.addColorStop(1, 'rgba(241, 237, 225, 0)');
    ictx.fillStyle = g;
    ictx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  for (let i = 0; i < 4500; i++) {
    const x = rng() * iSize;
    const y = rng() * iSize;
    const sz = 1.0 + rng() * 1.6;
    const a = 0.03 + rng() * 0.05;
    ictx.fillStyle = rng() > 0.5 ? `rgba(255,253,248,${a})` : `rgba(196,188,172,${a})`;
    ictx.fillRect(x, y, sz, sz);
    const bv = rng() > 0.5 ? 136 + Math.floor(rng() * 18) : 112 + Math.floor(rng() * 16);
    ibctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    ibctx.fillRect(x, y, sz, sz);
  }
  const c15IvoryMap = configureRepeat(new THREE.CanvasTexture(ic), true);
  const c15IvoryBump = configureRepeat(new THREE.CanvasTexture(ib), false);

  // 2. Rough salmon-terracotta stucco (zócalo, pedestals, balcony fascia, planters)
  const sc = makeCanvas(iSize, iSize);
  const sb = makeCanvas(iSize, iSize);
  const sctx = sc.getContext('2d');
  const sbctx = sb.getContext('2d');
  sctx.fillStyle = '#b77c69';
  sctx.fillRect(0, 0, iSize, iSize);
  sbctx.fillStyle = '#808080';
  sbctx.fillRect(0, 0, iSize, iSize);

  for (let i = 0; i < 70; i++) {
    const cx = rng() * iSize;
    const cy = rng() * iSize;
    const r = 32 + rng() * 64;
    const g = sctx.createRadialGradient(cx, cy, 4, cx, cy, r);
    const warm = rng() > 0.45;
    g.addColorStop(0, warm ? 'rgba(202, 146, 126, 0.2)' : 'rgba(150, 96, 80, 0.2)');
    g.addColorStop(1, 'rgba(183, 124, 105, 0)');
    sctx.fillStyle = g;
    sctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  for (let i = 0; i < 14000; i++) {
    const x = rng() * iSize;
    const y = rng() * iSize;
    const sz = 1.2 + rng() * 2.8;
    const t = rng();
    if (t > 0.62) {
      sctx.fillStyle = `rgba(216, 166, 146, ${0.18 + rng() * 0.22})`;
      sbctx.fillStyle = `rgb(${195 + Math.floor(rng() * 50)},${195 + Math.floor(rng() * 50)},${195 + Math.floor(rng() * 50)})`;
    } else if (t < 0.35) {
      sctx.fillStyle = `rgba(128, 78, 66, ${0.2 + rng() * 0.22})`;
      sbctx.fillStyle = `rgb(${48 + Math.floor(rng() * 48)},${48 + Math.floor(rng() * 48)},${48 + Math.floor(rng() * 48)})`;
    } else {
      sctx.fillStyle = `rgba(176, 118, 100, ${0.16 + rng() * 0.16})`;
      sbctx.fillStyle = `rgb(${120 + Math.floor(rng() * 35)},${120 + Math.floor(rng() * 35)},${120 + Math.floor(rng() * 35)})`;
    }
    sctx.fillRect(x, y, sz, sz);
    sbctx.fillRect(x, y, sz, sz);
  }
  const c15SalmonMap = configureRepeat(new THREE.CanvasTexture(sc), true);
  const c15SalmonBump = configureRepeat(new THREE.CanvasTexture(sb), false);

  // 3. Horizontal warm brown-beige rolled blind slats (persiana enrollable)
  const rc = makeCanvas(256, 256);
  const rctx = rc.getContext('2d');
  rctx.fillStyle = '#8b684d';
  rctx.fillRect(0, 0, 256, 256);
  const slatCount = 26;
  const slatH = 256 / slatCount;
  for (let i = 0; i < slatCount; i++) {
    const sy = i * slatH;
    const shade = 0.92 + rng() * 0.16;
    rctx.fillStyle = `rgb(${Math.round(150 * shade)},${Math.round(115 * shade)},${Math.round(88 * shade)})`;
    rctx.fillRect(0, sy + 1, 256, slatH - 2.2);
    rctx.fillStyle = 'rgba(42, 26, 16, 0.45)';
    rctx.fillRect(0, sy + slatH - 1.6, 256, 1.6);
  }
  const c15BlindTex = new THREE.CanvasTexture(rc);
  c15BlindTex.colorSpace = THREE.SRGBColorSpace;

  // 4. Pale ivory-grey vertical-plank arched front door
  const dc = makeCanvas(256, 384);
  const dctx = dc.getContext('2d');
  dctx.fillStyle = '#cfc8bc';
  dctx.fillRect(0, 0, 256, 384);
  const planks = 8;
  const pw = 256 / planks;
  for (let i = 0; i < planks; i++) {
    const tone = 0.95 + rng() * 0.1;
    dctx.fillStyle = `rgb(${Math.round(207 * tone)},${Math.round(200 * tone)},${Math.round(188 * tone)})`;
    dctx.fillRect(i * pw + 1, 0, pw - 2, 384);
    dctx.fillStyle = 'rgba(85, 78, 68, 0.35)';
    dctx.fillRect(i * pw + pw - 2, 0, 2, 384);
  }
  dctx.fillStyle = 'rgba(55, 48, 40, 0.55)';
  dctx.fillRect(126, 0, 4, 384);
  // Subtle dark iron handle & lock plate
  dctx.fillStyle = '#33302d';
  dctx.fillRect(108, 188, 10, 32);
  dctx.fillRect(138, 188, 10, 32);
  const c15DoorTex = new THREE.CanvasTexture(dc);
  c15DoorTex.colorSpace = THREE.SRGBColorSpace;

  // 5. Ceramic/wooden name plaque "Casa Tomás"
  const nc = makeCanvas(256, 128);
  const nctx = nc.getContext('2d');
  nctx.fillStyle = '#efe6d4';
  nctx.fillRect(0, 0, 256, 128);
  nctx.strokeStyle = '#8a5f42';
  nctx.lineWidth = 10;
  nctx.strokeRect(5, 5, 246, 118);
  nctx.strokeStyle = '#b98f6d';
  nctx.lineWidth = 3;
  nctx.strokeRect(14, 14, 228, 100);
  nctx.fillStyle = '#5b3a24';
  nctx.font = 'italic bold 36px Georgia, serif';
  nctx.textAlign = 'center';
  nctx.textBaseline = 'middle';
  nctx.fillText('Casa', 128, 46);
  nctx.font = 'italic bold 42px Georgia, serif';
  nctx.fillText('Tomás', 128, 86);
  const c15NameTex = new THREE.CanvasTexture(nc);
  c15NameTex.colorSpace = THREE.SRGBColorSpace;

  // 6. Small dark number plaque "4"
  const numc = makeCanvas(96, 64);
  const numctx = numc.getContext('2d');
  numctx.fillStyle = '#2d2a26';
  numctx.fillRect(0, 0, 96, 64);
  numctx.strokeStyle = '#dfd8ca';
  numctx.lineWidth = 4;
  numctx.strokeRect(4, 4, 88, 56);
  numctx.fillStyle = '#f5f0e6';
  numctx.font = 'bold 40px Georgia, serif';
  numctx.textAlign = 'center';
  numctx.textBaseline = 'middle';
  numctx.fillText('4', 48, 34);
  const c15NumTex = new THREE.CanvasTexture(numc);
  c15NumTex.colorSpace = THREE.SRGBColorSpace;

  // Rear courtyard double wooden garage door with lower matte charcoal-black kickplate
  const wdc = makeCanvas(512, 512);
  const wdctx = wdc.getContext('2d');
  wdctx.fillStyle = '#824f32';
  wdctx.fillRect(0, 0, 512, 512);
  const wdPlanks = 12;
  const wdPW = 512 / wdPlanks;
  const wdColors = ['#915939', '#76452a', '#885234', '#7d4a2e', '#8c5637'];
  for (let p = 0; p < wdPlanks; p++) {
    const px = p * wdPW;
    wdctx.fillStyle = wdColors[Math.floor(rng() * wdColors.length)];
    wdctx.fillRect(px + 2, 0, wdPW - 4, 412);
    // Fine vertical woodgrain streaks
    for (let g = 0; g < 16; g++) {
      wdctx.fillStyle = rng() > 0.5 ? 'rgba(42, 22, 12, 0.16)' : 'rgba(182, 126, 86, 0.16)';
      wdctx.fillRect(px + 3 + rng() * (wdPW - 6), 0, 1 + rng() * 1.6, 412);
    }
    // Dark vertical plank groove
    wdctx.fillStyle = 'rgba(28, 16, 8, 0.72)';
    wdctx.fillRect(px, 0, 2.5, 412);
  }
  // Upper dark frame stiles & central double-leaf split line
  wdctx.fillStyle = '#4e2f1d';
  wdctx.fillRect(0, 0, 512, 22);
  wdctx.fillRect(0, 0, 18, 412);
  wdctx.fillRect(494, 0, 18, 412);
  wdctx.fillStyle = 'rgba(18, 10, 6, 0.90)';
  wdctx.fillRect(253, 0, 6, 512);
  // Subtle wrought-iron hinge straps & latch plates on both leaves
  wdctx.fillStyle = '#232220';
  wdctx.fillRect(18, 92, 54, 14);
  wdctx.fillRect(18, 305, 54, 14);
  wdctx.fillRect(440, 92, 54, 14);
  wdctx.fillRect(440, 305, 54, 14);
  // Small dark lower vents/patches right above kickplate like photo
  wdctx.fillStyle = '#181410';
  wdctx.fillRect(112, 366, 30, 18);
  wdctx.fillRect(160, 366, 30, 18);
  // Matte charcoal-black lower metal kickplate (bottom 20%)
  wdctx.fillStyle = '#181715';
  wdctx.fillRect(0, 410, 512, 102);
  wdctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  wdctx.fillRect(0, 410, 512, 3);
  wdctx.fillStyle = 'rgba(10, 10, 10, 0.95)';
  wdctx.fillRect(254, 410, 4, 102);
  const c15RearWoodDoorTex = new THREE.CanvasTexture(wdc);
  c15RearWoodDoorTex.colorSpace = THREE.SRGBColorSpace;
  c15RearWoodDoorTex.anisotropy = 4;

  // Rough weathered grey cement/lime plaster for part6 upper gable & part3 right pier
  const gpc = makeCanvas(512, 512);
  const gpb = makeCanvas(512, 512);
  const gpctx = gpc.getContext('2d');
  const gpbctx = gpb.getContext('2d');
  gpctx.fillStyle = '#a8a59e';
  gpctx.fillRect(0, 0, 512, 512);
  gpbctx.fillStyle = '#808080';
  gpbctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 140; i++) {
    const cx = rng() * 512;
    const cy = rng() * 512;
    const rad = 24 + rng() * 84;
    const g = gpctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
    if (rng() > 0.48) {
      g.addColorStop(0, `rgba(110, 106, 98, ${0.12 + rng() * 0.14})`);
    } else {
      g.addColorStop(0, `rgba(210, 206, 198, ${0.10 + rng() * 0.12})`);
    }
    g.addColorStop(1, 'rgba(168, 165, 158, 0)');
    gpctx.fillStyle = g;
    gpctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
    const bv = 104 + Math.floor(rng() * 50);
    gpbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    gpbctx.fillRect(cx - rad * 0.25, cy - rad * 0.25, rad * 0.5, rad * 0.5);
  }
  // Soft mottled damp patches near top & bottom (no harsh full-height vertical stripes)
  for (let i = 0; i < 28; i++) {
    const cx = rng() * 512;
    const cy = rng() > 0.5 ? rng() * 140 : 350 + rng() * 162;
    const rad = 28 + rng() * 68;
    const g = gpctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
    g.addColorStop(0, `rgba(82, 79, 72, ${0.08 + rng() * 0.10})`);
    g.addColorStop(1, 'rgba(82, 79, 72, 0)');
    gpctx.fillStyle = g;
    gpctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
  }
  for (let i = 0; i < 1600; i++) {
    gpctx.fillStyle = rng() > 0.5 ? 'rgba(66, 64, 60, 0.08)' : 'rgba(228, 224, 216, 0.08)';
    gpctx.fillRect(rng() * 512, rng() * 512, 2, 2);
  }
  const c15GreyPlasterMap = configureRepeat(new THREE.CanvasTexture(gpc), true);
  const c15GreyPlasterBump = configureRepeat(new THREE.CanvasTexture(gpb), false);

  // Weathered light grey-beige corrugated fiber-cement roof sheets (uralita ondulada)
  const crc = makeCanvas(512, 512);
  const crb = makeCanvas(512, 512);
  const crctx = crc.getContext('2d');
  const crbctx = crb.getContext('2d');
  const crRidges = 18;
  const crW = 512 / crRidges;
  for (let i = 0; i < crRidges; i++) {
    const rx = i * crW;
    const grd = crctx.createLinearGradient(rx, 0, rx + crW, 0);
    grd.addColorStop(0.0, '#4f4c46');
    grd.addColorStop(0.28, '#87837b');
    grd.addColorStop(0.52, '#a39f96');
    grd.addColorStop(0.78, '#7e7a72');
    grd.addColorStop(1.0, '#4a4741');
    crctx.fillStyle = grd;
    crctx.fillRect(rx, 0, crW + 0.5, 512);

    const bgrd = crbctx.createLinearGradient(rx, 0, rx + crW, 0);
    bgrd.addColorStop(0.0, '#282828');
    bgrd.addColorStop(0.5, '#eaeaea');
    bgrd.addColorStop(1.0, '#282828');
    crbctx.fillStyle = bgrd;
    crbctx.fillRect(rx, 0, crW + 0.5, 512);
  }
  // Subtle weathering & horizontal sheet overlap seams
  for (let i = 0; i < 65; i++) {
    crctx.fillStyle = rng() > 0.45 ? 'rgba(92, 86, 72, 0.08)' : 'rgba(182, 178, 168, 0.07)';
    crctx.fillRect(rng() * 512, rng() * 512, 14 + rng() * 34, 24 + rng() * 64);
  }
  for (const ly of [170, 342]) {
    crctx.fillStyle = 'rgba(26, 24, 22, 0.52)';
    crctx.fillRect(0, ly, 512, 4);
    crbctx.fillStyle = '#181818';
    crbctx.fillRect(0, ly, 512, 4);
  }
  const c15CorrugatedMap = configureRepeat(new THREE.CanvasTexture(crc), true);
  const c15CorrugatedBump = configureRepeat(new THREE.CanvasTexture(crb), false);

  // Dark olive-brown/charcoal curved teja árabe clay tiles for canopy over part6 door
  const ttc = makeCanvas(512, 512);
  const ttb = makeCanvas(512, 512);
  const ttctx = ttc.getContext('2d');
  const ttbctx = ttb.getContext('2d');
  ttctx.fillStyle = '#38322c';
  ttctx.fillRect(0, 0, 512, 512);
  ttbctx.fillStyle = '#282828';
  ttbctx.fillRect(0, 0, 512, 512);
  const ttCols = 14;
  const ttRows = 6;
  const ttCW = 512 / ttCols;
  const ttRH = 512 / ttRows;
  const ttPal = ['#4b433a', '#5b5044', '#3f3831', '#51493f', '#474337'];
  for (let r = 0; r < ttRows; r++) {
    const ry = r * ttRH;
    for (let c = 0; c < ttCols; c++) {
      const cx = c * ttCW;
      const base = ttPal[Math.floor(rng() * ttPal.length)];
      const grd = ttctx.createLinearGradient(cx, 0, cx + ttCW, 0);
      grd.addColorStop(0.0, '#2a2520');
      grd.addColorStop(0.32, base);
      grd.addColorStop(0.55, '#6a5e50');
      grd.addColorStop(0.82, base);
      grd.addColorStop(1.0, '#26221d');
      ttctx.fillStyle = grd;
      ttctx.fillRect(cx + 1, ry, ttCW - 2, ttRH - 3);
      // Faint moss accent on occasional tile
      if (rng() > 0.65) {
        ttctx.fillStyle = `rgba(82, 92, 56, ${0.14 + rng() * 0.14})`;
        ttctx.fillRect(cx + 4, ry + ttRH * 0.45, ttCW - 8, ttRH * 0.42);
      }
      ttctx.fillStyle = 'rgba(18, 16, 14, 0.72)';
      ttctx.fillRect(cx, ry + ttRH - 4, ttCW, 4);

      const bgrd = ttbctx.createLinearGradient(cx, 0, cx + ttCW, 0);
      bgrd.addColorStop(0.0, '#202020');
      bgrd.addColorStop(0.5, '#eaeaea');
      bgrd.addColorStop(1.0, '#202020');
      ttbctx.fillStyle = bgrd;
      ttbctx.fillRect(cx + 1, ry, ttCW - 2, ttRH - 4);
    }
  }
  const c15TejadilloMap = configureRepeat(new THREE.CanvasTexture(ttc), true);
  const c15TejadilloBump = configureRepeat(new THREE.CanvasTexture(ttb), false);

  // Warm irregular Pyrenean ochre-grey rubble stone for rear courtyard barns
  const c15RearWarmStone = generateStonePair(
    15291,
    {
      mortar: '#968d7e',
      stones: [
        [148, 136, 118],
        [128, 120, 108],
        [162, 149, 128],
        [110, 106, 100],
        [140, 126, 106],
      ],
    },
    { rows: 22, gap: 2.6, ashlar: false }
  );

  return {
    c15IvoryStucco: { map: c15IvoryMap, bumpMap: c15IvoryBump },
    c15SalmonPlinth: { map: c15SalmonMap, bumpMap: c15SalmonBump },
    c15RearWarmStone,
    c15CorrugatedRoof: { map: c15CorrugatedMap, bumpMap: c15CorrugatedBump },
    c15TejadilloTile: { map: c15TejadilloMap, bumpMap: c15TejadilloBump },
    c15RearWoodDoor: new THREE.MeshStandardMaterial({
      map: c15RearWoodDoorTex,
      roughness: 0.84,
      metalness: 0.04,
    }),
    c15GreyPlaster: new THREE.MeshStandardMaterial({
      map: c15GreyPlasterMap,
      bumpMap: c15GreyPlasterBump,
      bumpScale: 0.06,
      roughness: 0.94,
      metalness: 0.0,
      side: THREE.DoubleSide,
    }),
    c15EaveSoffit: new THREE.MeshStandardMaterial({
      color: 0xb57b58,
      roughness: 0.86,
      metalness: 0.01,
    }),
    c15CorbelWood: new THREE.MeshStandardMaterial({
      color: 0x6a4630,
      roughness: 0.84,
      metalness: 0.02,
    }),
    c15ColumnWhite: new THREE.MeshStandardMaterial({
      color: 0xf4f1e8,
      roughness: 0.68,
      metalness: 0.02,
    }),
    c15PorchConcrete: new THREE.MeshStandardMaterial({
      color: 0xafa99c,
      roughness: 0.92,
      metalness: 0.02,
    }),
    c15LightWood: new THREE.MeshStandardMaterial({
      color: 0x9b744f,
      roughness: 0.78,
      metalness: 0.02,
    }),
    c15RolledBlind: new THREE.MeshStandardMaterial({
      map: c15BlindTex,
      roughness: 0.82,
      metalness: 0.02,
    }),
    c15PaleDoor: new THREE.MeshStandardMaterial({
      map: c15DoorTex,
      roughness: 0.76,
      metalness: 0.02,
    }),
    c15NamePlaque: new THREE.MeshStandardMaterial({
      map: c15NameTex,
      roughness: 0.52,
      metalness: 0.04,
    }),
    c15NumberPlaque: new THREE.MeshStandardMaterial({
      map: c15NumTex,
      roughness: 0.6,
      metalness: 0.08,
    }),
    c15Foliage: new THREE.MeshStandardMaterial({
      color: 0x456936,
      roughness: 0.88,
      metalness: 0.0,
    }),
    c15PotClay: new THREE.MeshStandardMaterial({
      color: 0xb0583c,
      roughness: 0.85,
      metalness: 0.01,
    }),
  };
}

/**
 * Generates procedural architectural & botanical textures for parcel C-02 (C/ Única, nº 7):
 * aged Sobrarbe grey-ochre rubble stone, slate-blue upper gallery plaster, warm honey-ochre
 * East gable stucco, ribbed beige-terracotta clay tile roof, terracotta spandrel plaques,
 * weathered barn door planks, lush climbing ivy foliage sheet (transparent alpha),
 * and dark timber / floral materials.
 */
function createC02Materials() {
  const rng = mulberry32(701894);

  // 1. Aged Sobrarbe grey-ochre rubble stone masonry
  const sSize = 512;
  const sc = makeCanvas(sSize, sSize);
  const sb = makeCanvas(sSize, sSize);
  const sctx = sc.getContext('2d');
  const sbctx = sb.getContext('2d');
  sctx.fillStyle = '#8f887b';
  sctx.fillRect(0, 0, sSize, sSize);
  sbctx.fillStyle = '#3c3c3c';
  sbctx.fillRect(0, 0, sSize, sSize);

  const stoneColors = [
    [148, 144, 132],
    [162, 155, 138],
    [134, 132, 124],
    [170, 158, 136],
    [122, 120, 114],
    [156, 152, 140],
  ];

  let y = 0;
  while (y < sSize) {
    const rowH = 18 + Math.floor(rng() * 18);
    const gap = 2.5 + rng() * 1.4;
    let x = -rng() * 42;
    while (x < sSize + 42) {
      const w = 22 + rng() * 50;
      const hJitter = (rng() - 0.5) * 4.0;
      const yJitter = (rng() - 0.5) * 2.2;
      const base = stoneColors[Math.floor(rng() * stoneColors.length)];
      const shade = 0.88 + rng() * 0.22;
      const r = Math.min(255, Math.max(0, Math.round(base[0] * shade)));
      const g = Math.min(255, Math.max(0, Math.round(base[1] * shade)));
      const b = Math.min(255, Math.max(0, Math.round(base[2] * shade)));
      const bv = Math.round(145 + rng() * 92);

      const drawStone = (ox) => {
        const sx = x + ox + gap * 0.5;
        const sy = y + yJitter + gap * 0.5;
        const sw = Math.max(10, w - gap);
        const sh = Math.max(10, rowH - gap + hJitter);
        const rad = 2.5 + rng() * 3.2;

        sctx.beginPath();
        sctx.roundRect(sx, sy, sw, sh, rad);
        sctx.fillStyle = `rgb(${r},${g},${b})`;
        sctx.fill();

        const grad = sctx.createLinearGradient(sx, sy, sx, sy + sh);
        grad.addColorStop(0, 'rgba(255,252,240,0.14)');
        grad.addColorStop(0.68, 'rgba(0,0,0,0)');
        grad.addColorStop(1, 'rgba(22,22,18,0.24)');
        sctx.fillStyle = grad;
        sctx.fill();

        sbctx.beginPath();
        sbctx.roundRect(sx, sy, sw, sh, rad);
        sbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
        sbctx.fill();
      };
      drawStone(0);
      if (x < 0) drawStone(sSize);
      if (x + w > sSize) drawStone(-sSize);
      x += w;
    }
    y += rowH;
  }
  for (let i = 0; i < 4000; i++) {
    const gx = rng() * sSize;
    const gy = rng() * sSize;
    const a = 0.04 + rng() * 0.07;
    sctx.fillStyle = rng() > 0.5 ? `rgba(255,250,238,${a})` : `rgba(26,24,20,${a})`;
    sctx.fillRect(gx, gy, 1.6, 1.6);
  }
  const c02StoneMap = configureRepeat(new THREE.CanvasTexture(sc), true);
  const c02StoneBump = configureRepeat(new THREE.CanvasTexture(sb), false);

  // 2. Slate-blue upper gallery plaster (front spandrel arches & 5 dormers)
  const slc = makeCanvas(512, 512);
  const slb = makeCanvas(512, 512);
  const slctx = slc.getContext('2d');
  const slbctx = slb.getContext('2d');
  slctx.fillStyle = '#5e6a73';
  slctx.fillRect(0, 0, 512, 512);
  slbctx.fillStyle = '#808080';
  slbctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 60; i++) {
    const cx = rng() * 512;
    const cy = rng() * 512;
    const r = 36 + rng() * 72;
    const g = slctx.createRadialGradient(cx, cy, 4, cx, cy, r);
    g.addColorStop(0, rng() > 0.5 ? 'rgba(116, 130, 140, 0.16)' : 'rgba(66, 76, 84, 0.18)');
    g.addColorStop(1, 'rgba(94, 106, 115, 0)');
    slctx.fillStyle = g;
    slctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  for (let i = 0; i < 8000; i++) {
    const x = rng() * 512;
    const y0 = rng() * 512;
    const sz = 1 + rng() * 2.2;
    slctx.fillStyle = rng() > 0.5 ? 'rgba(155,168,176,0.06)' : 'rgba(42,48,54,0.08)';
    slctx.fillRect(x, y0, sz, sz);
    const bv = rng() > 0.5 ? 145 : 108;
    slbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    slbctx.fillRect(x, y0, sz, sz);
  }
  const c02SlateMap = configureRepeat(new THREE.CanvasTexture(slc), true);
  const c02SlateBump = configureRepeat(new THREE.CanvasTexture(slb), false);

  // 3. Warm golden-ochre / honey-mustard East gable stucco
  const ec = makeCanvas(512, 512);
  const eb = makeCanvas(512, 512);
  const ectx = ec.getContext('2d');
  const ebctx = eb.getContext('2d');
  ectx.fillStyle = '#d79944';
  ectx.fillRect(0, 0, 512, 512);
  ebctx.fillStyle = '#808080';
  ebctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 65; i++) {
    const cx = rng() * 512;
    const cy = rng() * 512;
    const r = 40 + rng() * 80;
    const g = ectx.createRadialGradient(cx, cy, 4, cx, cy, r);
    g.addColorStop(0, rng() > 0.45 ? 'rgba(232, 174, 88, 0.18)' : 'rgba(182, 122, 46, 0.18)');
    g.addColorStop(1, 'rgba(215, 153, 68, 0)');
    ectx.fillStyle = g;
    ectx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  for (let i = 0; i < 6000; i++) {
    const x = rng() * 512;
    const y0 = rng() * 512;
    ectx.fillStyle = rng() > 0.5 ? 'rgba(248, 214, 150, 0.06)' : 'rgba(148, 96, 30, 0.07)';
    ectx.fillRect(x, y0, 1.6, 1.6);
    const bv = rng() > 0.5 ? 140 : 112;
    ebctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    ebctx.fillRect(x, y0, 1.6, 1.6);
  }
  const c02OchreMap = configureRepeat(new THREE.CanvasTexture(ec), true);
  const c02OchreBump = configureRepeat(new THREE.CanvasTexture(eb), false);

  // 3b. Warm creamy apricot-ochre West gable stucco
  const wc = makeCanvas(512, 512);
  const wb = makeCanvas(512, 512);
  const wctx = wc.getContext('2d');
  const wbctx = wb.getContext('2d');
  wctx.fillStyle = '#dfb578';
  wctx.fillRect(0, 0, 512, 512);
  wbctx.fillStyle = '#808080';
  wbctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 65; i++) {
    const cx = rng() * 512;
    const cy = rng() * 512;
    const r = 40 + rng() * 80;
    const g = wctx.createRadialGradient(cx, cy, 4, cx, cy, r);
    g.addColorStop(0, rng() > 0.45 ? 'rgba(242, 206, 152, 0.18)' : 'rgba(196, 152, 92, 0.18)');
    g.addColorStop(1, 'rgba(223, 181, 120, 0)');
    wctx.fillStyle = g;
    wctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  for (let i = 0; i < 6000; i++) {
    const x = rng() * 512;
    const y0 = rng() * 512;
    wctx.fillStyle = rng() > 0.5 ? 'rgba(250, 228, 188, 0.06)' : 'rgba(164, 120, 62, 0.07)';
    wctx.fillRect(x, y0, 1.6, 1.6);
    const bv = rng() > 0.5 ? 140 : 112;
    wbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    wbctx.fillRect(x, y0, 1.6, 1.6);
  }
  const c02WestOchreMap = configureRepeat(new THREE.CanvasTexture(wc), true);
  const c02WestOchreBump = configureRepeat(new THREE.CanvasTexture(wb), false);

  // 4. Ribbed beige-terracotta clay tile roof
  const rc = makeCanvas(512, 512);
  const rb = makeCanvas(512, 512);
  const rctx = rc.getContext('2d');
  const rbctx = rb.getContext('2d');
  rctx.fillStyle = '#9e8874';
  rctx.fillRect(0, 0, 512, 512);
  rbctx.fillStyle = '#404040';
  rbctx.fillRect(0, 0, 512, 512);
  const cols = 22;
  const rows = 12;
  const cw = 512 / cols;
  const rh = 512 / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tx = c * cw;
      const ty = r * rh;
      const tone = 0.88 + rng() * 0.24;
      const cr = Math.min(255, Math.round(158 * tone));
      const cg = Math.min(255, Math.round(136 * tone));
      const cb = Math.min(255, Math.round(116 * tone));
      const g = rctx.createLinearGradient(tx, ty, tx + cw, ty);
      g.addColorStop(0, `rgb(${cr - 28},${cg - 24},${cb - 22})`);
      g.addColorStop(0.5, `rgb(${Math.min(255, cr + 18)},${Math.min(255, cg + 16)},${Math.min(255, cb + 14)})`);
      g.addColorStop(1, `rgb(${cr - 32},${cg - 28},${cb - 25})`);
      rctx.fillStyle = g;
      rctx.fillRect(tx, ty, cw, rh - 1.8);
      rctx.fillStyle = 'rgba(42,32,22,0.52)';
      rctx.fillRect(tx, ty + rh - 3.2, cw, 3.2);

      const bg = rbctx.createLinearGradient(tx, ty, tx + cw, ty);
      bg.addColorStop(0, '#2e2e2e');
      bg.addColorStop(0.5, '#f0f0f0');
      bg.addColorStop(1, '#2e2e2e');
      rbctx.fillStyle = bg;
      rbctx.fillRect(tx, ty, cw, rh - 2.2);
    }
  }
  const c02RoofMap = configureRepeat(new THREE.CanvasTexture(rc), true);
  const c02RoofBump = configureRepeat(new THREE.CanvasTexture(rb), false);

  // 5. Terracotta-mahogany spandrel plaque with dark border (5 decorative arch plaques)
  const spc = makeCanvas(256, 64);
  const spctx = spc.getContext('2d');
  spctx.fillStyle = '#33261e';
  spctx.fillRect(0, 0, 256, 64);
  spctx.fillStyle = '#8d4124';
  spctx.fillRect(8, 8, 240, 48);
  spctx.strokeStyle = '#c97848';
  spctx.lineWidth = 3;
  spctx.strokeRect(14, 14, 228, 36);
  const c02SpandrelTex = new THREE.CanvasTexture(spc);
  c02SpandrelTex.colorSpace = THREE.SRGBColorSpace;

  // 6. Weathered grey-brown plank barn door for left stone borda (part4)
  const bdc = makeCanvas(256, 256);
  const bdctx = bdc.getContext('2d');
  bdctx.fillStyle = '#8b7b69';
  bdctx.fillRect(0, 0, 256, 256);
  const bPlanks = 12;
  const bpw = 256 / bPlanks;
  for (let i = 0; i < bPlanks; i++) {
    const t = 0.85 + rng() * 0.28;
    bdctx.fillStyle = `rgb(${Math.round(138 * t)},${Math.round(122 * t)},${Math.round(104 * t)})`;
    bdctx.fillRect(i * bpw + 1, 0, bpw - 2.2, 256);
    bdctx.fillStyle = 'rgba(38,30,22,0.58)';
    bdctx.fillRect(i * bpw + bpw - 2.2, 0, 2.2, 256);
  }
  bdctx.fillStyle = 'rgba(26,20,16,0.72)';
  bdctx.fillRect(126, 0, 4, 256);
  bdctx.fillStyle = '#6f6152';
  bdctx.fillRect(0, 48, 256, 16);
  bdctx.fillRect(0, 196, 256, 16);
  const c02BarnDoorTex = new THREE.CanvasTexture(bdc);
  c02BarnDoorTex.colorSpace = THREE.SRGBColorSpace;

  // 7. Lush climbing ivy foliage sheet with transparent organic edges
  const ivc = makeCanvas(512, 512);
  const ivb = makeCanvas(512, 512);
  const ivctx = ivc.getContext('2d');
  const ivbctx = ivb.getContext('2d');
  ivctx.clearRect(0, 0, 512, 512);
  ivbctx.fillStyle = '#404040';
  ivbctx.fillRect(0, 0, 512, 512);

  const ivyPalette = ['#1f3d16', '#2d5420', '#3f7029', '#568c32', '#6fa33d'];
  // Organic mass denser in upper-middle/right and cascading softly onto left barn door top
  for (let i = 0; i < 2400; i++) {
    const u = rng();
    const v = rng();
    // Shape envelope: lush curtain covering most of upper 85% and narrowing gently at bottom
    const distX = (u - 0.52) / (0.48 - (1 - v) * 0.14 + Math.sin(v * 9.0) * 0.05);
    const topDrop = v < 0.08 + Math.sin(u * 14.0) * 0.04;
    if (Math.abs(distX) > 1.0 && rng() > 0.15) continue;
    if (topDrop && rng() > 0.25) continue;
    // Allow organic tendrils along edges
    if (u < 0.24 && v < 0.35 && rng() > 0.35) continue;
    const lx = u * 512;
    const ly = v * 512;
    const lr = 7 + rng() * 14;
    const col = ivyPalette[Math.floor(rng() * ivyPalette.length)];
    ivctx.save();
    ivctx.translate(lx, ly);
    ivctx.rotate(rng() * Math.PI * 2);
    ivctx.fillStyle = col;
    ivctx.beginPath();
    ivctx.moveTo(0, -lr);
    ivctx.bezierCurveTo(lr * 0.9, -lr * 0.4, lr * 0.85, lr * 0.7, 0, lr * 0.9);
    ivctx.bezierCurveTo(-lr * 0.85, lr * 0.7, -lr * 0.9, -lr * 0.4, 0, -lr);
    ivctx.fill();
    ivctx.restore();

    const bv = 135 + Math.floor(rng() * 110);
    ivbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    ivbctx.beginPath();
    ivbctx.arc(lx, ly, lr * 0.7, 0, Math.PI * 2);
    ivbctx.fill();
  }
  const c02IvyMap = new THREE.CanvasTexture(ivc);
  c02IvyMap.colorSpace = THREE.SRGBColorSpace;
  c02IvyMap.anisotropy = 8;
  const c02IvyBump = new THREE.CanvasTexture(ivb);

  return {
    c02Stone: { map: c02StoneMap, bumpMap: c02StoneBump },
    c02SlatePlaster: { map: c02SlateMap, bumpMap: c02SlateBump },
    c02EastOchre: { map: c02OchreMap, bumpMap: c02OchreBump },
    c02WestOchre: { map: c02WestOchreMap, bumpMap: c02WestOchreBump },
    c02TileRoof: { map: c02RoofMap, bumpMap: c02RoofBump },
    c02GalleryCream: new THREE.MeshStandardMaterial({
      color: 0xede7da,
      roughness: 0.88,
      metalness: 0.01,
    }),
    c02SpandrelPlaque: new THREE.MeshStandardMaterial({
      map: c02SpandrelTex,
      roughness: 0.72,
      metalness: 0.04,
    }),
    c02BarnDoor: new THREE.MeshStandardMaterial({
      map: c02BarnDoorTex,
      roughness: 0.9,
      metalness: 0.01,
    }),
    c02IvyMat: new THREE.MeshStandardMaterial({
      map: c02IvyMap,
      bumpMap: c02IvyBump,
      bumpScale: 0.08,
      alphaTest: 0.25,
      transparent: false,
      side: THREE.DoubleSide,
      roughness: 0.86,
      metalness: 0.0,
    }),
    c02IvyClusterMat: new THREE.MeshStandardMaterial({
      color: 0x3b6b27,
      roughness: 0.88,
      metalness: 0.0,
    }),
    c02IvyBrightMat: new THREE.MeshStandardMaterial({
      color: 0x538831,
      roughness: 0.86,
      metalness: 0.0,
    }),
    c02TrumpetRedMat: new THREE.MeshStandardMaterial({
      color: 0xd44824,
      roughness: 0.78,
      metalness: 0.0,
    }),
    c02GeraniumRedMat: new THREE.MeshStandardMaterial({
      color: 0xc82b2b,
      roughness: 0.8,
      metalness: 0.0,
    }),
    c02VineWoodMat: new THREE.MeshStandardMaterial({
      color: 0x504032,
      roughness: 0.92,
      metalness: 0.0,
    }),
    c02DarkWood: new THREE.MeshStandardMaterial({
      color: 0x3f291c,
      roughness: 0.78,
      metalness: 0.04,
    }),
    c02HoneyWood: new THREE.MeshStandardMaterial({
      color: 0xb5793e,
      roughness: 0.78,
      metalness: 0.02,
    }),
    c02FenceWood: new THREE.MeshStandardMaterial({
      color: 0x6f553b,
      roughness: 0.9,
      metalness: 0.01,
    }),
    c02WeatheredPlaster: new THREE.MeshStandardMaterial({
      color: 0xbab19f,
      roughness: 0.94,
      metalness: 0.01,
    }),
  };
}

/**
 * Generates procedural architectural textures for Casa C-13 (C/ Única, nº 16):
 * warm finely coursed Sobrarbe limestone rubble, pale cream weathered side plaster,
 * dressed grey-buff ashlar for the double-sided exterior stair parapet, weathered
 * mid-grey barn cement plaster, aged brown-grey roof tiles, rolled brown wood
 * shutters, and solid trim/wood/shutter PBR materials.
 */
function createC13Materials() {
  const rng = mulberry32(130016);

  // 1. Warm bright finely coursed limestone rubble (main NNE facade & exposed stone walls)
  const c13Limestone = generateStonePair(
    1301,
    {
      mortar: '#c8c1b4',
      stones: [
        [224, 216, 202],
        [214, 204, 186],
        [202, 193, 176],
        [232, 226, 212],
        [184, 176, 162],
      ],
    },
    { rows: 20, gap: 2.8, ashlar: false }
  );

  // 2. Smooth pale cream/beige weathered side plaster (West wall)
  const sSize = 512;
  const spCanvas = makeCanvas(sSize, sSize);
  const spBump = makeCanvas(sSize, sSize);
  const spCtx = spCanvas.getContext('2d');
  const spBCtx = spBump.getContext('2d');
  spCtx.fillStyle = '#ded7c8';
  spCtx.fillRect(0, 0, sSize, sSize);
  spBCtx.fillStyle = '#808080';
  spBCtx.fillRect(0, 0, sSize, sSize);
  for (let i = 0; i < 65; i++) {
    const cx = rng() * sSize;
    const cy = rng() * sSize;
    const r = 40 + rng() * 95;
    const light = rng() > 0.45;
    const grad = spCtx.createRadialGradient(cx, cy, 4, cx, cy, r);
    grad.addColorStop(0, light ? 'rgba(244,238,226,0.11)' : 'rgba(150,140,122,0.10)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    spCtx.fillStyle = grad;
    spCtx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  for (let i = 0; i < 2400; i++) {
    const gx = rng() * sSize;
    const gy = rng() * sSize;
    const a = 0.03 + rng() * 0.05;
    spCtx.fillStyle = rng() > 0.5 ? `rgba(255,250,240,${a})` : `rgba(110,102,88,${a})`;
    spCtx.fillRect(gx, gy, 2, 2);
    const bv = Math.round(118 + rng() * 20);
    spBCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
    spBCtx.fillRect(gx, gy, 2, 2);
  }
  const c13SidePlaster = {
    map: configureRepeat(new THREE.CanvasTexture(spCanvas), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(spBump), false),
  };

  // 3. Regular dressed grey-buff ashlar masonry (double exterior staircase parapet)
  const c13AshlarStair = generateStonePair(
    1304,
    {
      mortar: '#6b665d',
      stones: [
        [166, 160, 149],
        [152, 146, 135],
        [180, 173, 161],
        [138, 132, 122],
      ],
    },
    { rows: 10, gap: 3.0, ashlar: true }
  );

  // 4. Weathered mid-grey cement plaster (barn upper wall, plaster band & stair retaining wall)
  const bpCanvas = makeCanvas(sSize, sSize);
  const bpBump = makeCanvas(sSize, sSize);
  const bpCtx = bpCanvas.getContext('2d');
  const bpBCtx = bpBump.getContext('2d');
  bpCtx.fillStyle = '#9c9890';
  bpCtx.fillRect(0, 0, sSize, sSize);
  bpBCtx.fillStyle = '#808080';
  bpBCtx.fillRect(0, 0, sSize, sSize);
  // Subtle damp/moss gradient & patchy tonal clouds
  for (let i = 0; i < 80; i++) {
    const cx = rng() * sSize;
    const cy = rng() * sSize;
    const r = 35 + rng() * 90;
    const grad = bpCtx.createRadialGradient(cx, cy, 4, cx, cy, r);
    const col = rng() > 0.5 ? 'rgba(122,118,108,0.16)' : rng() > 0.4 ? 'rgba(182,178,168,0.13)' : 'rgba(104,108,82,0.11)';
    grad.addColorStop(0, col);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    bpCtx.fillStyle = grad;
    bpCtx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  // Vertical rainwater streaks
  for (let i = 0; i < 48; i++) {
    const sx = rng() * sSize;
    const sw = 2 + rng() * 8;
    const sh = 120 + rng() * 340;
    const sy = rng() * (sSize - sh * 0.4);
    const sg = bpCtx.createLinearGradient(sx, sy, sx, sy + sh);
    sg.addColorStop(0, 'rgba(72,68,62,0.14)');
    sg.addColorStop(0.65, 'rgba(72,68,62,0.06)');
    sg.addColorStop(1, 'rgba(0,0,0,0)');
    bpCtx.fillStyle = sg;
    bpCtx.fillRect(sx, sy, sw, sh);
  }
  for (let i = 0; i < 2800; i++) {
    const gx = rng() * sSize;
    const gy = rng() * sSize;
    const a = 0.04 + rng() * 0.06;
    bpCtx.fillStyle = rng() > 0.5 ? `rgba(220,216,206,${a})` : `rgba(60,58,52,${a})`;
    bpCtx.fillRect(gx, gy, 2, 2);
    const bv = Math.round(110 + rng() * 40);
    bpBCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bpBCtx.fillRect(gx, gy, 2, 2);
  }
  const c13BarnPlaster = {
    map: configureRepeat(new THREE.CanvasTexture(bpCanvas), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(bpBump), false),
  };

  // 5. Aged brownish-grey Pyrenean clay/losa roof tile
  const rCanvas = makeCanvas(sSize, sSize);
  const rBump = makeCanvas(sSize, sSize);
  const rCtx = rCanvas.getContext('2d');
  const rBCtx = rBump.getContext('2d');
  rCtx.fillStyle = '#4f463d';
  rCtx.fillRect(0, 0, sSize, sSize);
  rBCtx.fillStyle = '#3c3c3c';
  rBCtx.fillRect(0, 0, sSize, sSize);
  const tCols = 16;
  const tRows = 12;
  const cw = sSize / tCols;
  const rh = sSize / tRows;
  for (let r = 0; r < tRows; r++) {
    for (let c = 0; c < tCols; c++) {
      const tx = c * cw;
      const ty = r * rh;
      const tone = rng();
      const rr = Math.round(114 + tone * 34);
      const gg = Math.round(92 + tone * 26);
      const bb = Math.round(78 + tone * 22);
      const grad = rCtx.createLinearGradient(tx, ty, tx + cw, ty);
      grad.addColorStop(0, `rgb(${rr - 24},${gg - 20},${bb - 16})`);
      grad.addColorStop(0.45, `rgb(${rr + 10},${gg + 8},${bb + 6})`);
      grad.addColorStop(1, `rgb(${rr - 26},${gg - 22},${bb - 18})`);
      rCtx.fillStyle = grad;
      rCtx.fillRect(tx, ty, cw - 1, rh - 2);
      if (rng() > 0.82) {
        rCtx.fillStyle = `rgba(116, 118, 76, ${0.14 + rng() * 0.16})`;
        rCtx.fillRect(tx + 2, ty + 2, cw * 0.55, rh * 0.55);
      }
      rCtx.fillStyle = 'rgba(20,16,14,0.42)';
      rCtx.fillRect(tx, ty + rh - 3, cw, 3);
      const bGrad = rBCtx.createLinearGradient(tx, ty, tx + cw, ty);
      bGrad.addColorStop(0, '#505050');
      bGrad.addColorStop(0.5, '#d8d8d8');
      bGrad.addColorStop(1, '#484848');
      rBCtx.fillStyle = bGrad;
      rBCtx.fillRect(tx, ty, cw, rh - 2);
    }
  }
  const c13WarmRoof = {
    map: configureRepeat(new THREE.CanvasTexture(rCanvas), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(rBump), false),
  };

  // 6. Rolled walnut-brown wooden persiana slats (warmed for shade readability)
  const shCanvas = makeCanvas(256, 256);
  const shCtx = shCanvas.getContext('2d');
  shCtx.fillStyle = '#9a6f50';
  shCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 8) {
    const shade = 0.92 + rng() * 0.14;
    shCtx.fillStyle = `rgb(${Math.round(154 * shade)},${Math.round(111 * shade)},${Math.round(80 * shade)})`;
    shCtx.fillRect(0, y, 256, 6);
    shCtx.fillStyle = 'rgba(42, 26, 18, 0.52)';
    shCtx.fillRect(0, y + 6, 256, 2);
  }
  const c13ShutterTex = configureRepeat(new THREE.CanvasTexture(shCanvas), true);

  return {
    c13Limestone,
    c13SidePlaster,
    c13AshlarStair,
    c13BarnPlaster,
    c13WarmRoof,
    c13RolledShutter: new THREE.MeshStandardMaterial({
      map: c13ShutterTex,
      roughness: 0.84,
      metalness: 0.02,
    }),
    c13CutStone: new THREE.MeshStandardMaterial({
      color: 0xdad4c6,
      roughness: 0.86,
      metalness: 0.02,
    }),
    c13DormerPlaster: new THREE.MeshStandardMaterial({
      color: 0xc27a62,
      roughness: 0.88,
      metalness: 0.01,
    }),
    c13WoodFrame: new THREE.MeshStandardMaterial({
      color: 0x9c6842,
      roughness: 0.78,
      metalness: 0.02,
    }),
    c13EntranceDoor: new THREE.MeshStandardMaterial({
      color: 0x968e80,
      roughness: 0.84,
      metalness: 0.03,
    }),
    c13GreenShutter: new THREE.MeshStandardMaterial({
      color: 0x86a36e,
      roughness: 0.84,
      metalness: 0.02,
    }),
    c13BarnWood: new THREE.MeshStandardMaterial({
      color: 0x7d6550,
      roughness: 0.9,
      metalness: 0.02,
    }),
    c13PlinthGrey: new THREE.MeshStandardMaterial({
      color: 0xa6a198,
      roughness: 0.9,
      metalness: 0.02,
    }),
    c13MeterBox: new THREE.MeshStandardMaterial({
      color: 0xd8d5ce,
      roughness: 0.75,
      metalness: 0.08,
    }),
  };
}

/**
 * Generates procedural architectural textures for Casa C-06 (C/ Única, nº 9 — Casa Rural):
 * weathered Sobrarbe grey-ochre irregular rubble stone, warm chestnut vertical-plank
 * shutters, weathered cream limestone inscription
 * plaque, dark slate roof tiles, and solid cut-stone/bench/door/kickplate materials.
 */
function createC06Materials() {
  const rng = mulberry32(600009);

  // 1. Weathered Sobrarbe grey-ochre irregular rubble stone masonry
  const c06RubbleStone = generateStonePair(
    601,
    {
      mortar: '#a9a296',
      stones: [
        [172, 167, 156],
        [156, 152, 144],
        [184, 173, 154],
        [140, 141, 138],
        [194, 185, 168],
      ],
    },
    { rows: 17, gap: 3.0, ashlar: false }
  );

  // 2. Warm chestnut-brown vertical-plank double shutter texture
  const shCanvas = makeCanvas(256, 384);
  const shCtx = shCanvas.getContext('2d');
  shCtx.fillStyle = '#7e5336';
  shCtx.fillRect(0, 0, 256, 384);
  const planks = 10;
  const pw = 256 / planks;
  for (let i = 0; i < planks; i++) {
    const shade = 0.90 + rng() * 0.18;
    shCtx.fillStyle = `rgb(${Math.round(126 * shade)},${Math.round(83 * shade)},${Math.round(54 * shade)})`;
    shCtx.fillRect(i * pw + 1, 0, pw - 2, 384);
    // Subtle vertical wood grain streaks
    for (let g = 0; g < 6; g++) {
      const gx = i * pw + 2 + rng() * (pw - 4);
      shCtx.fillStyle = rng() > 0.5 ? 'rgba(255,224,190,0.06)' : 'rgba(30,18,10,0.12)';
      shCtx.fillRect(gx, 0, 1.5, 384);
    }
    shCtx.fillStyle = 'rgba(34, 20, 12, 0.45)';
    shCtx.fillRect(i * pw + pw - 2, 0, 2, 384);
  }
  // Darker central double-leaf seam + subtle horizontal batten shadow lines
  shCtx.fillStyle = 'rgba(24, 14, 8, 0.65)';
  shCtx.fillRect(126, 0, 4, 384);
  shCtx.fillStyle = 'rgba(32, 18, 10, 0.22)';
  shCtx.fillRect(0, 56, 256, 4);
  shCtx.fillRect(0, 322, 256, 4);
  const c06ShutterTex = new THREE.CanvasTexture(shCanvas);
  c06ShutterTex.colorSpace = THREE.SRGBColorSpace;
  c06ShutterTex.anisotropy = 8;

  // 3. Weathered pale cream-limestone horizontal inscription plaque
  const wpCanvas = makeCanvas(384, 180);
  const wpCtx = wpCanvas.getContext('2d');
  wpCtx.fillStyle = '#e5dfd0';
  wpCtx.fillRect(0, 0, 384, 180);
  for (let i = 0; i < 650; i++) {
    const gx = rng() * 384;
    const gy = rng() * 180;
    const a = 0.03 + rng() * 0.06;
    wpCtx.fillStyle = rng() > 0.5 ? `rgba(255,252,244,${a})` : `rgba(128,120,104,${a})`;
    wpCtx.fillRect(gx, gy, 2, 2);
  }
  wpCtx.strokeStyle = 'rgba(138,130,114,0.45)';
  wpCtx.lineWidth = 8;
  wpCtx.strokeRect(6, 6, 372, 168);
  wpCtx.fillStyle = 'rgba(118,110,98,0.34)';
  wpCtx.fillRect(68, 56, 248, 8);
  wpCtx.fillRect(92, 84, 200, 6);
  wpCtx.fillRect(116, 110, 152, 6);
  const c06WallPlaqueTex = new THREE.CanvasTexture(wpCanvas);
  c06WallPlaqueTex.colorSpace = THREE.SRGBColorSpace;

  // 4. Weathered dark slate-grey Pyrenean roof tiles
  const c06RoofSlate = generateRoofPair(609, 'slate');

  return {
    c06RubbleStone,
    c06RoofSlate,
    c06WoodShutter: new THREE.MeshStandardMaterial({
      map: c06ShutterTex,
      roughness: 0.82,
      metalness: 0.02,
    }),
    c06WallPlaque: new THREE.MeshStandardMaterial({
      map: c06WallPlaqueTex,
      roughness: 0.85,
      metalness: 0.02,
    }),
    c06CutStone: new THREE.MeshStandardMaterial({
      color: 0xc9c2b4,
      roughness: 0.86,
      metalness: 0.02,
    }),
    c06BenchTop: new THREE.MeshStandardMaterial({
      color: 0xc2bcb0,
      roughness: 0.88,
      metalness: 0.02,
    }),
    c06DoorWood: new THREE.MeshStandardMaterial({
      color: 0x6e472d,
      roughness: 0.82,
      metalness: 0.02,
    }),
    c06Kickplate: new THREE.MeshStandardMaterial({
      color: 0x25282c,
      roughness: 0.42,
      metalness: 0.55,
    }),
    c06WhiteBox: new THREE.MeshStandardMaterial({
      color: 0xebe7de,
      roughness: 0.72,
      metalness: 0.04,
    }),
    c06RailTop: new THREE.MeshStandardMaterial({
      color: 0xb8a88d,
      roughness: 0.5,
      metalness: 0.45,
    }),
  };
}

/**
 * Generates procedural architectural & signage textures for Borda C-03 (C/ Única, nº 20):
 * bright weathered Sobrarbe rubble limestone/slate stone masonry, aged clay barrel tiles,
 * pale blue-grey ribbed double metal barn gate, weathered dark-wood "LIGÜERRE de ARA" plaque,
 * and official blue-yellow "Camino de Santiago" sign pointing West.
 */
function createC03Materials() {
  const rng = mulberry32(300020);

  // 1. Weathered Sobrarbe irregular limestone/slate rubble masonry (brighter & natural)
  const c03Stone = generateStonePair(
    303,
    {
      mortar: '#b2aa9c',
      stones: [
        [168, 163, 152],
        [150, 147, 140],
        [182, 172, 154],
        [136, 138, 136],
        [192, 184, 169],
        [158, 148, 132],
      ],
    },
    { rows: 16, gap: 3.2, ashlar: false }
  );

  // 2. Aged rustic Pyrenean curved clay tiles (teja árabe vieja)
  const rc = makeCanvas(512, 512);
  const rb = makeCanvas(512, 512);
  const rctx = rc.getContext('2d');
  const rbctx = rb.getContext('2d');
  rctx.fillStyle = '#5a4434';
  rctx.fillRect(0, 0, 512, 512);
  rbctx.fillStyle = '#404040';
  rbctx.fillRect(0, 0, 512, 512);
  const tileCols = 14;
  const tileRows = 16;
  const tw = 512 / tileCols;
  const th = 512 / tileRows;
  for (let r = 0; r < tileRows; r++) {
    const ry = r * th;
    for (let c = 0; c < tileCols; c++) {
      const rx = c * tw + ((r % 2) * tw * 0.14);
      const tone = 0.8 + rng() * 0.36;
      const rr = Math.min(255, Math.round(138 * tone));
      const gg = Math.min(255, Math.round(98 * tone));
      const bb = Math.min(255, Math.round(72 * tone));
      const grad = rctx.createLinearGradient(rx, 0, rx + tw, 0);
      grad.addColorStop(0, `rgb(${Math.round(rr * 0.65)},${Math.round(gg * 0.65)},${Math.round(bb * 0.65)})`);
      grad.addColorStop(0.45, `rgb(${rr},${gg},${bb})`);
      grad.addColorStop(0.85, `rgb(${Math.round(rr * 0.82)},${Math.round(gg * 0.82)},${Math.round(bb * 0.82)})`);
      grad.addColorStop(1, `rgb(${Math.round(rr * 0.55)},${Math.round(gg * 0.55)},${Math.round(bb * 0.55)})`);
      rctx.fillStyle = grad;
      rctx.fillRect(rx, ry, tw - 1.5, th - 2);
      if (rng() > 0.72) {
        rctx.fillStyle = `rgba(98, 108, 72, ${0.14 + rng() * 0.18})`;
        rctx.fillRect(rx + 2, ry + 2, tw * 0.6, th * 0.55);
      }
      if (rng() > 0.78) {
        rctx.fillStyle = `rgba(76, 78, 80, ${0.18 + rng() * 0.22})`;
        rctx.fillRect(rx + tw * 0.25, ry + 1, tw * 0.5, th * 0.75);
      }
      rctx.fillStyle = 'rgba(28, 18, 12, 0.45)';
      rctx.fillRect(rx, ry + th - 2.5, tw, 2.5);

      const bgrad = rbctx.createLinearGradient(rx, 0, rx + tw, 0);
      bgrad.addColorStop(0, '#383838');
      bgrad.addColorStop(0.5, '#d8d8d8');
      bgrad.addColorStop(1, '#303030');
      rbctx.fillStyle = bgrad;
      rbctx.fillRect(rx, ry, tw - 1.5, th - 2);
    }
  }
  const c03RoofMap = configureRepeat(new THREE.CanvasTexture(rc), true);
  const c03RoofBump = configureRepeat(new THREE.CanvasTexture(rb), false);

  // 3. Pale blue-grey painted steel double-leaf barn gate (portón grande metálico)
  const gc = makeCanvas(512, 512);
  const gctx = gc.getContext('2d');
  const gateGrad = gctx.createLinearGradient(0, 0, 0, 512);
  gateGrad.addColorStop(0, '#96a7b0');
  gateGrad.addColorStop(0.6, '#8798a1');
  gateGrad.addColorStop(1, '#75858e');
  gctx.fillStyle = gateGrad;
  gctx.fillRect(0, 0, 512, 512);
  // Subtle vertical ribbed sheet seams
  const ribs = 16;
  const ribW = 512 / ribs;
  for (let i = 0; i < ribs; i++) {
    const rx = i * ribW;
    gctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    gctx.fillRect(rx + 2, 0, 3, 512);
    gctx.fillStyle = 'rgba(32, 42, 48, 0.14)';
    gctx.fillRect(rx + ribW - 3, 0, 3, 512);
  }
  // Subtle horizontal mid-rail panel seam & top/bottom weather scuffs
  gctx.fillStyle = 'rgba(34, 44, 50, 0.28)';
  gctx.fillRect(0, 248, 512, 6);
  gctx.fillStyle = 'rgba(255, 255, 255, 0.09)';
  gctx.fillRect(0, 254, 512, 3);
  for (let i = 0; i < 42; i++) {
    const sx = rng() * 512;
    const sy = 380 + rng() * 132;
    const sr = 6 + rng() * 24;
    gctx.fillStyle = rng() > 0.45 ? `rgba(116, 78, 50, ${0.08 + rng() * 0.16})` : `rgba(54, 62, 66, ${0.08 + rng() * 0.16})`;
    gctx.fillRect(sx, sy, sr, 4 + rng() * 18);
  }
  // Dark center vertical double-leaf division seam
  gctx.fillStyle = 'rgba(24, 30, 34, 0.72)';
  gctx.fillRect(253, 0, 6, 512);
  const c03GateTex = new THREE.CanvasTexture(gc);
  c03GateTex.colorSpace = THREE.SRGBColorSpace;
  c03GateTex.anisotropy = 8;

  // 4. Weathered dark-wood "LIGÜERRE de ARA" village plaque (matching photo)
  const vc = makeCanvas(512, 256);
  const vctx = vc.getContext('2d');
  vctx.fillStyle = '#4d3324';
  vctx.fillRect(0, 0, 512, 256);
  // Subtle horizontal wood plank grain
  for (let i = 0; i < 60; i++) {
    const gy = rng() * 256;
    vctx.fillStyle = rng() > 0.5 ? `rgba(112, 76, 50, ${0.08 + rng() * 0.14})` : `rgba(26, 16, 10, ${0.08 + rng() * 0.18})`;
    vctx.fillRect(0, gy, 512, 1.5 + rng() * 3.5);
  }
  // Darker carved horizontal plank seam & beveled border
  vctx.fillStyle = 'rgba(24, 14, 8, 0.35)';
  vctx.fillRect(0, 126, 512, 3);
  vctx.strokeStyle = '#332015';
  vctx.lineWidth = 14;
  vctx.strokeRect(7, 7, 498, 242);
  vctx.strokeStyle = 'rgba(182, 134, 82, 0.28)';
  vctx.lineWidth = 2;
  vctx.strokeRect(18, 18, 476, 220);

  // Stylized dark village-houses & church tower silhouette in lower-left corner
  vctx.fillStyle = 'rgba(24, 17, 13, 0.72)';
  vctx.beginPath();
  vctx.moveTo(22, 232);
  vctx.lineTo(22, 178);
  vctx.lineTo(42, 160);
  vctx.lineTo(62, 178);
  vctx.lineTo(62, 152);
  vctx.lineTo(74, 128);
  vctx.lineTo(86, 152);
  vctx.lineTo(86, 184);
  vctx.lineTo(106, 170);
  vctx.lineTo(126, 184);
  vctx.lineTo(126, 198);
  vctx.lineTo(154, 198);
  vctx.lineTo(154, 232);
  vctx.closePath();
  vctx.fill();
  // Tiny dark-ochre roof accents
  vctx.fillStyle = 'rgba(140, 96, 58, 0.28)';
  vctx.fillRect(68, 158, 12, 16);
  vctx.fillRect(36, 186, 14, 14);

  // Small carved 8-petal Pyrenean circular rosette in top-right corner
  vctx.save();
  vctx.translate(454, 58);
  vctx.strokeStyle = 'rgba(196, 148, 86, 0.72)';
  vctx.lineWidth = 3;
  vctx.beginPath();
  vctx.arc(0, 0, 26, 0, Math.PI * 2);
  vctx.stroke();
  vctx.fillStyle = 'rgba(30, 18, 12, 0.55)';
  vctx.beginPath();
  vctx.arc(0, 0, 22, 0, Math.PI * 2);
  vctx.fill();
  vctx.fillStyle = 'rgba(202, 154, 88, 0.78)';
  for (let p = 0; p < 8; p++) {
    vctx.save();
    vctx.rotate((p * Math.PI) / 4);
    vctx.beginPath();
    vctx.ellipse(0, -12, 3.6, 8.5, 0, 0, Math.PI * 2);
    vctx.fill();
    vctx.restore();
  }
  vctx.restore();

  // Warm golden-ochre rustic serif text: "LIGÜERRE" / "de ARA"
  vctx.textAlign = 'center';
  vctx.textBaseline = 'middle';
  vctx.fillStyle = 'rgba(20, 12, 8, 0.65)';
  vctx.font = 'bold 58px "Newsreader", Georgia, serif';
  vctx.fillText('LIGÜERRE', 260, 90);
  vctx.font = 'italic bold 54px "Newsreader", Georgia, serif';
  vctx.fillText('de ARA', 268, 158);
  vctx.fillStyle = '#c89b5d';
  vctx.font = 'bold 58px "Newsreader", Georgia, serif';
  vctx.fillText('LIGÜERRE', 258, 88);
  vctx.font = 'italic bold 54px "Newsreader", Georgia, serif';
  vctx.fillText('de ARA', 266, 156);

  // 4 subtle corner fastener dots
  vctx.fillStyle = '#1f1814';
  for (const [fx, fy] of [
    [28, 28],
    [484, 28],
    [28, 228],
    [484, 228],
  ]) {
    vctx.beginPath();
    vctx.arc(fx, fy, 5, 0, Math.PI * 2);
    vctx.fill();
  }
  const c03VillageSignTex = new THREE.CanvasTexture(vc);
  c03VillageSignTex.colorSpace = THREE.SRGBColorSpace;
  c03VillageSignTex.anisotropy = 8;

  // 5. Official Camino de Santiago blue-and-yellow sign (9-ray scallop pointing West/left)
  const cc = makeCanvas(384, 576);
  const cctx = cc.getContext('2d');
  // Top half: deep European blue
  cctx.fillStyle = '#0c4c8e';
  cctx.fillRect(0, 0, 384, 288);
  // Bottom half: bright golden-yellow
  cctx.fillStyle = '#e9c726';
  cctx.fillRect(0, 288, 384, 288);

  // Crisp stylized 9-ray scallop shell converging to the LEFT (pointing West)
  cctx.fillStyle = '#e9c726';
  cctx.strokeStyle = '#e9c726';
  cctx.lineCap = 'round';
  const vx = 58;
  const vy = 144;
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const ang = -0.82 + t * 1.64;
    const rayLen = 205 + Math.cos((t - 0.5) * Math.PI * 0.92) * 62;
    const ex = vx + Math.cos(ang) * rayLen;
    const ey = vy + Math.sin(ang) * rayLen;
    const perpX = -Math.sin(ang);
    const perpY = Math.cos(ang);
    const tipHalf = 8.5;
    const baseHalf = 2.8;
    cctx.beginPath();
    cctx.moveTo(vx + perpX * baseHalf, vy + perpY * baseHalf);
    cctx.lineTo(ex + perpX * tipHalf, ey + perpY * tipHalf);
    cctx.arc(ex, ey, tipHalf, ang - Math.PI * 0.5, ang + Math.PI * 0.5, false);
    cctx.lineTo(vx - perpX * baseHalf, vy - perpY * baseHalf);
    cctx.closePath();
    cctx.fill();
  }
  // Small rounding knot where the 9 rays converge
  cctx.beginPath();
  cctx.arc(vx + 6, vy, 12, 0, Math.PI * 2);
  cctx.fill();

  // Official stacked blue sans-serif lettering on yellow lower half
  cctx.fillStyle = '#0c4c8e';
  cctx.textAlign = 'left';
  cctx.textBaseline = 'middle';
  cctx.font = 'bold 74px "Instrument Sans", Arial, sans-serif';
  cctx.fillText('Camino', 28, 356);
  cctx.font = 'bold 68px "Instrument Sans", Arial, sans-serif';
  cctx.fillText('de', 28, 420);
  cctx.font = 'bold 74px "Instrument Sans", Arial, sans-serif';
  cctx.fillText('Santiago', 28, 488);
  cctx.font = 'bold 21px "Instrument Sans", Arial, sans-serif';
  cctx.fillText('Itinerario Cultural Europeo', 28, 544);

  const c03CaminoSignTex = new THREE.CanvasTexture(cc);
  c03CaminoSignTex.colorSpace = THREE.SRGBColorSpace;
  c03CaminoSignTex.anisotropy = 8;

  // Weathered silvery-brown rustic vertical wooden planks for C-03 South boarded windows
  const wRng = mulberry32(30319);
  const wc = makeCanvas(256, 256);
  const wctx = wc.getContext('2d');
  wctx.fillStyle = '#7c6c5d';
  wctx.fillRect(0, 0, 256, 256);
  const numPlanks = 10;
  const wp = 256 / numPlanks;
  for (let i = 0; i < numPlanks; i++) {
    const t = 0.82 + wRng() * 0.34;
    const px = i * wp;
    wctx.fillStyle = `rgb(${Math.round(118 * t)},${Math.round(104 * t)},${Math.round(92 * t)})`;
    wctx.fillRect(px + 1, 0, wp - 2, 256);
    for (let g = 0; g < 8; g++) {
      wctx.fillStyle = wRng() > 0.4 ? 'rgba(42, 34, 28, 0.22)' : 'rgba(176, 162, 146, 0.14)';
      wctx.fillRect(px + 2 + wRng() * (wp - 4), 0, 1.0 + wRng() * 1.2, 256);
    }
    wctx.fillStyle = 'rgba(28, 22, 18, 0.62)';
    wctx.fillRect(px + wp - 2.0, 0, 2.0, 256);
  }
  const c03WeatheredWoodTex = new THREE.CanvasTexture(wc);
  c03WeatheredWoodTex.colorSpace = THREE.SRGBColorSpace;
  c03WeatheredWoodTex.anisotropy = 4;

  return {
    c03Stone,
    c03ClayRoof: { map: c03RoofMap, bumpMap: c03RoofBump },
    c03CutStone: new THREE.MeshStandardMaterial({
      color: 0xa9a295,
      roughness: 0.88,
      metalness: 0.02,
    }),
    c03WeatheredWood: new THREE.MeshStandardMaterial({
      map: c03WeatheredWoodTex,
      roughness: 0.94,
      metalness: 0.01,
    }),
    c03MetalGate: new THREE.MeshStandardMaterial({
      map: c03GateTex,
      roughness: 0.56,
      metalness: 0.36,
    }),
    c03GateTrim: new THREE.MeshStandardMaterial({
      color: 0x343a3f,
      roughness: 0.55,
      metalness: 0.55,
    }),
    c03VillageSign: new THREE.MeshStandardMaterial({
      map: c03VillageSignTex,
      roughness: 0.82,
      metalness: 0.02,
    }),
    c03CaminoSign: new THREE.MeshStandardMaterial({
      map: c03CaminoSignTex,
      roughness: 0.42,
      metalness: 0.18,
    }),
  };
}


/**
 * Generates procedural architectural textures for Plaza Norte trio:
 * - Casa C-24 (C/ Única, nº 15): rustic Sobrarbe rubble stone, dark slate roof, plank door, 4-pane white-curtained sidelight, stair treads.
 * - Casa C-20 (C/ Única, nº 17): luminous cream-white stucco, weathered grey plinth, honey-wood windows, brown door, plaque "17", meter box, chimney metal, plaza cobblestones.
 * - Borda C-17 (C/ Única, nº 19): dark charcoal horizontally-layered slate dry-stone masonry, aged dark slate roof, rustic barn wood.
 */
function createPlazaNorthMaterials() {
  const rng = mulberry32(151719);
  const sz = 512;

  // --- C-24 MATERIALS ---
  const c24RubbleStone = generateStonePair(
    2401,
    {
      mortar: '#6b655c',
      stones: [
        [131, 124, 114],
        [153, 144, 131],
        [110, 104, 95],
        [171, 161, 145],
        [120, 114, 104],
      ],
    },
    { rows: 18, gap: 2.8, ashlar: false }
  );

  // C-24 / C-20 dark grey-brown Pyrenean slate/losa roof slabs
  const r24c = makeCanvas(sz, sz);
  const r24b = makeCanvas(sz, sz);
  const r24ctx = r24c.getContext('2d');
  const r24bctx = r24b.getContext('2d');
  r24ctx.fillStyle = '#383735';
  r24ctx.fillRect(0, 0, sz, sz);
  r24bctx.fillStyle = '#303030';
  r24bctx.fillRect(0, 0, sz, sz);
  const rRows = 16;
  const rRowH = sz / rRows;
  for (let r = 0; r < rRows; r++) {
    let x = -28 + (r % 2) * 16;
    while (x < sz + 28) {
      const w = 30 + rng() * 24;
      const base = 74 + Math.floor(rng() * 28);
      const warm = Math.floor(rng() * 10);
      r24ctx.fillStyle = `rgb(${base + warm},${base + Math.floor(warm * 0.7)},${base - 2})`;
      r24ctx.fillRect(x, r * rRowH, w - 2, rRowH - 2);
      if (rng() > 0.85) {
        r24ctx.fillStyle = `rgba(110,118,74,${0.14 + rng() * 0.16})`;
        r24ctx.fillRect(x + 3, r * rRowH + 2, w * 0.5, rRowH * 0.5);
      }
      r24ctx.fillStyle = 'rgba(14,14,12,0.5)';
      r24ctx.fillRect(x, (r + 1) * rRowH - 3, w - 2, 3);
      const bv = Math.round(135 + rng() * 90);
      r24bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      r24bctx.fillRect(x, r * rRowH, w - 2, rRowH - 2);
      x += w;
    }
  }
  const c24RoofSlate = {
    map: configureRepeat(new THREE.CanvasTexture(r24c), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(r24b), false),
  };

  // C-24 warm medium-brown vertical plank door
  const dwc = makeCanvas(256, 256);
  const dwctx = dwc.getContext('2d');
  dwctx.fillStyle = '#8a6142';
  dwctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 8; i++) {
    const t = 0.9 + rng() * 0.2;
    dwctx.fillStyle = `rgb(${Math.round(138 * t)},${Math.round(97 * t)},${Math.round(66 * t)})`;
    dwctx.fillRect(i * 32 + 1, 0, 30, 256);
    dwctx.fillStyle = 'rgba(42,26,16,0.45)';
    dwctx.fillRect(i * 32 + 30, 0, 2, 256);
  }
  dwctx.strokeStyle = 'rgba(54,34,20,0.48)';
  dwctx.lineWidth = 8;
  dwctx.strokeRect(18, 22, 220, 212);
  const c24DoorWoodTex = new THREE.CanvasTexture(dwc);
  c24DoorWoodTex.colorSpace = THREE.SRGBColorSpace;

  // C-24 tall 4-pane white-curtained glass sidelight
  const slc = makeCanvas(128, 256);
  const slctx = slc.getContext('2d');
  slctx.fillStyle = '#6f4a2e';
  slctx.fillRect(0, 0, 128, 256);
  const paneH = 54;
  for (let p = 0; p < 4; p++) {
    const py = 10 + p * 60;
    const pg = slctx.createLinearGradient(12, 0, 116, 0);
    pg.addColorStop(0, '#c8c6be');
    pg.addColorStop(0.25, '#f0eee8');
    pg.addColorStop(0.5, '#d8d5cc');
    pg.addColorStop(0.75, '#f2f0ea');
    pg.addColorStop(1, '#c2c0b8');
    slctx.fillStyle = pg;
    slctx.fillRect(12, py, 104, paneH);
    slctx.fillStyle = 'rgba(40,44,48,0.12)';
    slctx.fillRect(12, py, 104, 10);
  }
  const c24SidelightTex = new THREE.CanvasTexture(slc);
  c24SidelightTex.colorSpace = THREE.SRGBColorSpace;

  // C-24 dressed stone stair treads
  const stc = makeCanvas(256, 256);
  const stctx = stc.getContext('2d');
  stctx.fillStyle = '#8e8a82';
  stctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 3000; i++) {
    const a = 0.04 + rng() * 0.07;
    stctx.fillStyle = rng() > 0.5 ? `rgba(220,215,205,${a})` : `rgba(48,46,42,${a})`;
    stctx.fillRect(rng() * 256, rng() * 256, 2.2, 2.2);
  }
  const c24StairStoneTex = configureRepeat(new THREE.CanvasTexture(stc), true);

  // --- C-20 MATERIALS ---
  // Luminous cream-white smooth stucco
  const c20c = makeCanvas(sz, sz);
  const c20b = makeCanvas(sz, sz);
  const c20ctx = c20c.getContext('2d');
  const c20bctx = c20b.getContext('2d');
  c20ctx.fillStyle = '#ece6d8';
  c20ctx.fillRect(0, 0, sz, sz);
  c20bctx.fillStyle = '#808080';
  c20bctx.fillRect(0, 0, sz, sz);
  for (let i = 0; i < 24; i++) {
    const cx = rng() * sz;
    const cy = rng() * sz;
    const r = 75 + rng() * 75;
    const g = c20ctx.createRadialGradient(cx, cy, 8, cx, cy, r);
    g.addColorStop(0, rng() > 0.45 ? 'rgba(250,247,239,0.05)' : 'rgba(196,186,168,0.035)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    c20ctx.fillStyle = g;
    c20ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  for (let i = 0; i < 2600; i++) {
    const gx = rng() * sz;
    const gy = rng() * sz;
    const a = 0.018 + rng() * 0.014;
    c20ctx.fillStyle = rng() > 0.5 ? `rgba(255,252,246,${a})` : `rgba(148,136,118,${a})`;
    c20ctx.fillRect(gx, gy, 1.8, 1.8);
    const bv = Math.round(120 + rng() * 16);
    c20bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    c20bctx.fillRect(gx, gy, 1.8, 1.8);
  }
  const c20CreamStucco = {
    map: configureRepeat(new THREE.CanvasTexture(c20c), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(c20b), false),
  };

  // Weathered grey-beige cement mortar plinth
  const plc = makeCanvas(sz, sz);
  const plb = makeCanvas(sz, sz);
  const plctx = plc.getContext('2d');
  const plbctx = plb.getContext('2d');
  plctx.fillStyle = '#9b9589';
  plctx.fillRect(0, 0, sz, sz);
  plbctx.fillStyle = '#808080';
  plbctx.fillRect(0, 0, sz, sz);
  for (let i = 0; i < 65; i++) {
    const cx = rng() * sz;
    const cy = rng() * sz;
    const r = 30 + rng() * 78;
    const g = plctx.createRadialGradient(cx, cy, 4, cx, cy, r);
    g.addColorStop(0, rng() > 0.48 ? 'rgba(182,176,164,0.16)' : 'rgba(92,88,78,0.18)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    plctx.fillStyle = g;
    plctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  for (let i = 0; i < 4500; i++) {
    const gx = rng() * sz;
    const gy = rng() * sz;
    plctx.fillStyle = rng() > 0.5 ? 'rgba(218,214,204,0.08)' : 'rgba(54,50,44,0.09)';
    plctx.fillRect(gx, gy, 2.0, 2.0);
    const bv = Math.round(104 + rng() * 52);
    plbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    plbctx.fillRect(gx, gy, 2.0, 2.0);
  }
  const c20GreyPlinth = {
    map: configureRepeat(new THREE.CanvasTexture(plc), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(plb), false),
  };

  // Warm reddish-brown entrance door
  const d20c = makeCanvas(256, 256);
  const d20ctx = d20c.getContext('2d');
  d20ctx.fillStyle = '#7e4429';
  d20ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 10; i++) {
    const t = 0.88 + rng() * 0.24;
    d20ctx.fillStyle = `rgb(${Math.round(126 * t)},${Math.round(68 * t)},${Math.round(41 * t)})`;
    d20ctx.fillRect(i * 25.6 + 1, 0, 23.6, 256);
    d20ctx.fillStyle = 'rgba(36,18,10,0.48)';
    d20ctx.fillRect(i * 25.6 + 24.6, 0, 1.4, 256);
  }
  const c20DoorTex = new THREE.CanvasTexture(d20c);
  c20DoorTex.colorSpace = THREE.SRGBColorSpace;

  // Small terracotta/cream house-number plaque "17"
  const p17c = makeCanvas(128, 128);
  const p17ctx = p17c.getContext('2d');
  p17ctx.fillStyle = '#e7dcc8';
  p17ctx.fillRect(0, 0, 128, 128);
  p17ctx.strokeStyle = '#9c4e32';
  p17ctx.lineWidth = 10;
  p17ctx.strokeRect(7, 7, 114, 114);
  p17ctx.fillStyle = '#5c2d1c';
  p17ctx.font = 'bold 62px Georgia, serif';
  p17ctx.textAlign = 'center';
  p17ctx.textBaseline = 'middle';
  p17ctx.fillText('17', 64, 68);
  const c20Plaque17Tex = new THREE.CanvasTexture(p17c);
  c20Plaque17Tex.colorSpace = THREE.SRGBColorSpace;

  // Pale grey-beige Pyrenean cobblestone / stone plaza pavement
  const pzc = makeCanvas(sz, sz);
  const pzb = makeCanvas(sz, sz);
  const pzctx = pzc.getContext('2d');
  const pzbctx = pzb.getContext('2d');
  pzctx.fillStyle = '#736f65';
  pzctx.fillRect(0, 0, sz, sz);
  pzbctx.fillStyle = '#363636';
  pzbctx.fillRect(0, 0, sz, sz);
  const cobblePal = [
    [154, 150, 139],
    [176, 170, 156],
    [132, 127, 117],
    [164, 158, 146],
  ];
  const cbRows = 14;
  const cbRH = sz / cbRows;
  for (let r = 0; r < cbRows; r++) {
    let x = -rng() * 34;
    while (x < sz + 34) {
      const w = 28 + rng() * 36;
      const base = cobblePal[Math.floor(rng() * cobblePal.length)];
      const sh = 0.9 + rng() * 0.2;
      const drawCob = (ox) => {
        pzctx.beginPath();
        pzctx.roundRect(x + ox + 2, r * cbRH + 2, Math.max(10, w - 4), cbRH - 4, 5);
        pzctx.fillStyle = `rgb(${Math.round(base[0] * sh)},${Math.round(base[1] * sh)},${Math.round(base[2] * sh)})`;
        pzctx.fill();
        pzbctx.beginPath();
        pzbctx.roundRect(x + ox + 2, r * cbRH + 2, Math.max(10, w - 4), cbRH - 4, 5);
        const bv = Math.round(145 + rng() * 75);
        pzbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
        pzbctx.fill();
      };
      drawCob(0);
      if (x < 0) drawCob(sz);
      if (x + w > sz) drawCob(-sz);
      x += w;
    }
  }
  const c20PlazaCobbleMap = configureRepeat(new THREE.CanvasTexture(pzc), true);
  const c20PlazaCobbleBump = configureRepeat(new THREE.CanvasTexture(pzb), false);

  // --- C-17 MATERIALS ---
  // Distinctive dark charcoal horizontally-layered flat-slab Pyrenean slate dry-stone
  const c17sc = makeCanvas(sz, sz);
  const c17sb = makeCanvas(sz, sz);
  const c17sctx = c17sc.getContext('2d');
  const c17sbctx = c17sb.getContext('2d');
  c17sctx.fillStyle = '#242628';
  c17sctx.fillRect(0, 0, sz, sz);
  c17sbctx.fillStyle = '#202020';
  c17sbctx.fillRect(0, 0, sz, sz);
  const slabPal = [
    [61, 64, 66],
    [78, 81, 82],
    [95, 92, 84],
    [51, 54, 56],
    [110, 92, 72], // occasional subtle rust-ochre slab
  ];
  const sRows = 28;
  const sRH = sz / sRows;
  for (let r = 0; r < sRows; r++) {
    let x = -rng() * 48;
    while (x < sz + 48) {
      const w = 26 + rng() * 54;
      const pick = rng() > 0.88 ? 4 : Math.floor(rng() * 4);
      const base = slabPal[pick];
      const sh = 0.86 + rng() * 0.28;
      const hJ = (rng() - 0.5) * 3.0;
      const drawSlab = (ox) => {
        const sx = x + ox + 1.8;
        const sy = r * sRH + 1.8;
        const sw = Math.max(12, w - 3.6);
        const shgt = Math.max(6, sRH - 3.4 + hJ);
        c17sctx.fillStyle = `rgb(${Math.round(base[0] * sh)},${Math.round(base[1] * sh)},${Math.round(base[2] * sh)})`;
        c17sctx.fillRect(sx, sy, sw, shgt);
        if (rng() > 0.82) {
          c17sctx.fillStyle = `rgba(148,154,132,${0.12 + rng() * 0.14})`;
          c17sctx.fillRect(sx + rng() * sw * 0.4, sy + 1, sw * 0.35, shgt * 0.65);
        }
        c17sctx.fillStyle = 'rgba(0,0,0,0.34)';
        c17sctx.fillRect(sx, sy + shgt - 2.2, sw, 2.2);
        const bv = Math.round(135 + rng() * 105);
        c17sbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
        c17sbctx.fillRect(sx, sy, sw, shgt);
      };
      drawSlab(0);
      if (x < 0) drawSlab(sz);
      if (x + w > sz) drawSlab(-sz);
      x += w;
    }
  }
  const c17DarkSlateStone = {
    map: configureRepeat(new THREE.CanvasTexture(c17sc), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(c17sb), false),
  };

  // Dark aged charcoal losa/slate roof for C-17
  const r17c = makeCanvas(sz, sz);
  const r17b = makeCanvas(sz, sz);
  const r17ctx = r17c.getContext('2d');
  const r17bctx = r17b.getContext('2d');
  r17ctx.fillStyle = '#282a2c';
  r17ctx.fillRect(0, 0, sz, sz);
  r17bctx.fillStyle = '#303030';
  r17bctx.fillRect(0, 0, sz, sz);
  for (let r = 0; r < 18; r++) {
    const rh = sz / 18;
    let x = -24 + (r % 2) * 14;
    while (x < sz + 24) {
      const w = 28 + rng() * 26;
      const base = 54 + Math.floor(rng() * 24);
      r17ctx.fillStyle = `rgb(${base},${base + 2},${base + 4})`;
      r17ctx.fillRect(x, r * rh, w - 2, rh - 2);
      if (rng() > 0.86) {
        r17ctx.fillStyle = `rgba(128,136,102,${0.14 + rng() * 0.14})`;
        r17ctx.fillRect(x + 2, r * rh + 2, w * 0.45, rh * 0.5);
      }
      r17ctx.fillStyle = 'rgba(10,10,12,0.52)';
      r17ctx.fillRect(x, (r + 1) * rh - 3, w - 2, 3);
      const bv = Math.round(130 + rng() * 95);
      r17bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      r17bctx.fillRect(x, r * rh, w - 2, rh - 2);
      x += w;
    }
  }
  const c17DarkRoofSlate = {
    map: configureRepeat(new THREE.CanvasTexture(r17c), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(r17b), false),
  };

  // --- C-17 NEW REMODELED MATERIALS ---
  // Weathered dark grey-brown / warm ochre irregular Pyrenean rubble stone with visible mortar & lichen
  const c17RubbleStone = generateStonePair(
    1701,
    {
      mortar: '#989184',
      stones: [
        [128, 122, 110],
        [114, 108, 98],
        [146, 136, 116],
        [160, 144, 118],
        [102, 99, 93],
        [138, 132, 119],
      ],
    },
    { rows: 19, gap: 3.0, ashlar: false }
  );
  // Subtle olive moss/lichen flecks on weathered rubble stone
  {
    const rc = c17RubbleStone.map.image;
    const rctx = rc.getContext('2d');
    for (let i = 0; i < 160; i++) {
      const lx = rng() * sz;
      const ly = rng() * sz;
      const lr = 3 + rng() * 10;
      rctx.fillStyle =
        rng() > 0.42
          ? `rgba(126,132,96,${0.12 + rng() * 0.14})`
          : `rgba(154,142,110,${0.08 + rng() * 0.1})`;
      rctx.beginPath();
      rctx.arc(lx, ly, lr, 0, Math.PI * 2);
      rctx.fill();
    }
    c17RubbleStone.map.needsUpdate = true;
  }

  // Lighter weathered grey-tan coursed limestone rubble for C-17 lower plinth & street retaining wall
  const c17LowerStone = generateStonePair(
    1702,
    {
      mortar: '#9a9284',
      stones: [
        [152, 145, 132],
        [138, 132, 120],
        [164, 154, 136],
        [126, 120, 110],
        [148, 136, 116],
      ],
    },
    { rows: 12, gap: 3.2, ashlar: true }
  );

  // Unplastered pale warm-grey hollow concrete blocks (8 rows x 4 cols running bond, ~40x20 cm at 1.6m tile)
  const cbc = makeCanvas(sz, sz);
  const cbb = makeCanvas(sz, sz);
  const cbctx = cbc.getContext('2d');
  const cbbctx = cbb.getContext('2d');
  cbctx.fillStyle = '#74716a';
  cbctx.fillRect(0, 0, sz, sz);
  cbbctx.fillStyle = '#363636';
  cbbctx.fillRect(0, 0, sz, sz);
  const blkRows = 8;
  const blkCols = 4;
  const blkRH = sz / blkRows;
  const blkCW = sz / blkCols;
  const blkGap = 5;
  for (let r = 0; r < blkRows; r++) {
    const off = (r % 2) * (blkCW * 0.5);
    for (let c = -1; c <= blkCols; c++) {
      const bx = c * blkCW + off + blkGap * 0.5;
      const by = r * blkRH + blkGap * 0.5;
      const bw = blkCW - blkGap;
      const bh = blkRH - blkGap;
      const base = 166 + Math.floor(rng() * 20);
      const warm = Math.floor(rng() * 8);
      cbctx.fillStyle = `rgb(${base + warm},${base + warm - 3},${base - 6})`;
      cbctx.fillRect(bx, by, bw, bh);
      // Slight bevel shade
      const g = cbctx.createLinearGradient(bx, by, bx, by + bh);
      g.addColorStop(0, 'rgba(255,252,245,0.14)');
      g.addColorStop(0.85, 'rgba(0,0,0,0)');
      g.addColorStop(1, 'rgba(40,38,34,0.2)');
      cbctx.fillStyle = g;
      cbctx.fillRect(bx, by, bw, bh);
      // Porous cement grain
      for (let k = 0; k < 28; k++) {
        const px = bx + rng() * bw;
        const py = by + rng() * bh;
        cbctx.fillStyle = rng() > 0.5 ? 'rgba(235,232,224,0.16)' : 'rgba(65,62,56,0.18)';
        cbctx.fillRect(px, py, 2, 2);
      }
      const bv = Math.round(170 + rng() * 40);
      cbbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      cbbctx.fillRect(bx, by, bw, bh);
    }
  }
  const c17ConcreteBlock = {
    map: configureRepeat(new THREE.CanvasTexture(cbc), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(cbb), false),
  };

  // Bleached silver-grey / warm-tan rough-hewn horizontal timber beam
  const wbc = makeCanvas(512, 128);
  const wbb = makeCanvas(512, 128);
  const wbctx = wbc.getContext('2d');
  const wbbctx = wbb.getContext('2d');
  wbctx.fillStyle = '#b4a48d';
  wbctx.fillRect(0, 0, 512, 128);
  wbbctx.fillStyle = '#808080';
  wbbctx.fillRect(0, 0, 512, 128);
  for (let i = 0; i < 48; i++) {
    const gy = rng() * 128;
    const gh = 1 + rng() * 3.5;
    const tone = rng();
    wbctx.fillStyle =
      tone > 0.5
        ? `rgba(196,188,174,${0.16 + rng() * 0.22})`
        : `rgba(74,66,56,${0.18 + rng() * 0.24})`;
    wbctx.fillRect(0, gy, 512, gh);
    const bv = tone > 0.5 ? 168 : 88;
    wbbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    wbbctx.fillRect(0, gy, 512, gh);
  }
  for (let i = 0; i < 12; i++) {
    const cy = 10 + rng() * 108;
    const cx = rng() * 340;
    const cl = 40 + rng() * 140;
    wbctx.fillStyle = 'rgba(42,36,30,0.42)';
    wbctx.fillRect(cx, cy, cl, 1.5);
    wbbctx.fillStyle = '#2a2a2a';
    wbbctx.fillRect(cx, cy, cl, 1.5);
  }
  const c17WeatheredBeamMap = configureRepeat(new THREE.CanvasTexture(wbc), true);
  const c17WeatheredBeamBump = configureRepeat(new THREE.CanvasTexture(wbb), false);

  // Weathered grey-brown corrugated fibrocemento / metal roof sheet (~18 sinusoidal ribs)
  const crc = makeCanvas(sz, sz);
  const crb = makeCanvas(sz, sz);
  const crctx = crc.getContext('2d');
  const crbctx = crb.getContext('2d');
  const imgD = crctx.createImageData(sz, sz);
  const imgB = crbctx.createImageData(sz, sz);
  const numWaves = 18;
  for (let y = 0; y < sz; y++) {
    for (let x = 0; x < sz; x++) {
      const wave = 0.5 + 0.5 * Math.sin((x / sz) * Math.PI * 2 * numWaves);
      const grime = 0.88 + 0.12 * Math.sin(y * 0.045 + x * 0.02);
      const baseR = (84 + wave * 34) * grime;
      const baseG = (79 + wave * 30) * grime;
      const baseB = (72 + wave * 26) * grime;
      const idx = (y * sz + x) * 4;
      imgD.data[idx] = Math.min(255, Math.round(baseR));
      imgD.data[idx + 1] = Math.min(255, Math.round(baseG));
      imgD.data[idx + 2] = Math.min(255, Math.round(baseB));
      imgD.data[idx + 3] = 255;
      const bv = Math.round(40 + wave * 195);
      imgB.data[idx] = bv;
      imgB.data[idx + 1] = bv;
      imgB.data[idx + 2] = bv;
      imgB.data[idx + 3] = 255;
    }
  }
  crctx.putImageData(imgD, 0, 0);
  crbctx.putImageData(imgB, 0, 0);
  // Subtle rust, lichen, and horizontal overlap seams
  for (const sy of [170, 340]) {
    crctx.fillStyle = 'rgba(28,24,20,0.45)';
    crctx.fillRect(0, sy, sz, 4);
  }
  for (let i = 0; i < 65; i++) {
    const rx = rng() * sz;
    const ry = rng() * sz;
    const rr = 12 + rng() * 34;
    const g = crctx.createRadialGradient(rx, ry, 2, rx, ry, rr);
    g.addColorStop(
      0,
      rng() > 0.45 ? 'rgba(116,80,52,0.18)' : 'rgba(104,114,76,0.16)'
    );
    g.addColorStop(1, 'rgba(0,0,0,0)');
    crctx.fillStyle = g;
    crctx.fillRect(rx - rr, ry - rr, rr * 2, rr * 2);
  }
  const c17CorrugatedRoof = {
    map: configureRepeat(new THREE.CanvasTexture(crc), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(crb), false),
  };

  // Warm earthy brownish-terracotta rough masonry / clay-block cheek wall for carport East side
  const csw = generateStonePair(
    1703,
    {
      mortar: '#846b56',
      stones: [
        [138, 102, 78],
        [124, 92, 70],
        [152, 112, 84],
        [114, 86, 68],
      ],
    },
    { rows: 14, gap: 3.0, ashlar: false }
  );

  // Spring Pyrenean meadow grass with tiny yellow dandelion flecks
  const mgc = makeCanvas(sz, sz);
  const mgctx = mgc.getContext('2d');
  mgctx.fillStyle = '#537b2c';
  mgctx.fillRect(0, 0, sz, sz);
  for (let i = 0; i < 55; i++) {
    const gx = rng() * sz;
    const gy = rng() * sz;
    const gr = 28 + rng() * 72;
    const g = mgctx.createRadialGradient(gx, gy, 4, gx, gy, gr);
    g.addColorStop(
      0,
      rng() > 0.48 ? 'rgba(108,148,50,0.28)' : 'rgba(52,82,24,0.24)'
    );
    g.addColorStop(1, 'rgba(0,0,0,0)');
    mgctx.fillStyle = g;
    mgctx.fillRect(gx - gr, gy - gr, gr * 2, gr * 2);
  }
  for (let i = 0; i < 4200; i++) {
    const bx = rng() * sz;
    const by = rng() * sz;
    const t = rng();
    mgctx.fillStyle =
      t > 0.55
        ? 'rgba(134,174,60,0.42)'
        : t > 0.15
        ? 'rgba(66,104,34,0.42)'
        : 'rgba(162,148,74,0.3)';
    mgctx.fillRect(bx, by, 1.8, 5 + rng() * 6);
  }
  for (let i = 0; i < 48; i++) {
    mgctx.fillStyle = rng() > 0.2 ? '#e6c940' : '#f2ede0';
    mgctx.beginPath();
    mgctx.arc(rng() * sz, rng() * sz, 1.8 + rng() * 1.4, 0, Math.PI * 2);
    mgctx.fill();
  }
  const c17MeadowGrassMap = configureRepeat(new THREE.CanvasTexture(mgc), true);

  // Alpha-cutout volumetric spring grass tuft card with occasional tiny yellow flower tips
  const gtc = makeCanvas(256, 256);
  const gtctx = gtc.getContext('2d');
  gtctx.clearRect(0, 0, 256, 256);
  for (let i = 0; i < 68; i++) {
    const bx = 22 + rng() * 212;
    const h = 85 + rng() * 155;
    const lean = (rng() - 0.5) * 68;
    const w = 6 + rng() * 9;
    const r = Math.round(74 + rng() * 48);
    const g = Math.round(118 + rng() * 60);
    const b = Math.round(32 + rng() * 24);
    gtctx.fillStyle = `rgb(${r},${g},${b})`;
    gtctx.beginPath();
    gtctx.moveTo(bx - w * 0.5, 256);
    gtctx.quadraticCurveTo(bx + lean * 0.45, 256 - h * 0.55, bx + lean, 256 - h);
    gtctx.quadraticCurveTo(bx + lean * 0.45 + w * 0.4, 256 - h * 0.55, bx + w * 0.5, 256);
    gtctx.closePath();
    gtctx.fill();
    if (rng() > 0.92 && h > 135) {
      gtctx.fillStyle = rng() > 0.25 ? '#ecd03e' : '#f4f0e4';
      gtctx.beginPath();
      gtctx.arc(bx + lean, 256 - h, 5 + rng() * 3, 0, Math.PI * 2);
      gtctx.fill();
    }
  }
  const c17GrassTuftMap = new THREE.CanvasTexture(gtc);
  c17GrassTuftMap.colorSpace = THREE.SRGBColorSpace;
  c17GrassTuftMap.anisotropy = 4;

  // --- C-20 NEW REMODELED MATERIALS ---
  // Warm sandy-beige / cream-ochre weathered cement plaster for C-20 part1 terrace base
  const tbc = makeCanvas(sz, sz);
  const tbb = makeCanvas(sz, sz);
  const tbctx = tbc.getContext('2d');
  const tbbctx = tbb.getContext('2d');
  tbctx.fillStyle = '#d4c5ae';
  tbctx.fillRect(0, 0, sz, sz);
  tbbctx.fillStyle = '#808080';
  tbbctx.fillRect(0, 0, sz, sz);
  for (let i = 0; i < 45; i++) {
    const cx = rng() * sz;
    const cy = rng() * sz;
    const r = 40 + rng() * 82;
    const g = tbctx.createRadialGradient(cx, cy, 6, cx, cy, r);
    g.addColorStop(
      0,
      rng() > 0.45 ? 'rgba(226,214,192,0.14)' : 'rgba(154,138,112,0.15)'
    );
    g.addColorStop(1, 'rgba(0,0,0,0)');
    tbctx.fillStyle = g;
    tbctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  for (let i = 0; i < 3600; i++) {
    const gx = rng() * sz;
    const gy = rng() * sz;
    tbctx.fillStyle =
      rng() > 0.5 ? 'rgba(244,236,220,0.06)' : 'rgba(98,86,68,0.07)';
    tbctx.fillRect(gx, gy, 2, 2);
    const bv = Math.round(108 + rng() * 42);
    tbbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    tbbctx.fillRect(gx, gy, 2, 2);
  }
  const c20TerraceBase = {
    map: configureRepeat(new THREE.CanvasTexture(tbc), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(tbb), false),
  };

  // Pale beige-ochre horizontal-slat roller shutter blind for C-20 West gable wRight
  const bbc = makeCanvas(256, 256);
  const bbctx = bbc.getContext('2d');
  bbctx.fillStyle = '#cbb585';
  bbctx.fillRect(0, 0, 256, 256);
  const bSlats = 24;
  const bSH = 256 / bSlats;
  for (let i = 0; i < bSlats; i++) {
    const y = i * bSH;
    const sh = 0.94 + rng() * 0.12;
    bbctx.fillStyle = `rgb(${Math.round(203 * sh)},${Math.round(181 * sh)},${Math.round(133 * sh)})`;
    bbctx.fillRect(0, y + 0.8, 256, bSH - 2.0);
    bbctx.fillStyle = 'rgba(116,96,62,0.42)';
    bbctx.fillRect(0, y + bSH - 1.6, 256, 1.6);
  }
  const c20BeigeBlindTex = new THREE.CanvasTexture(bbc);
  c20BeigeBlindTex.colorSpace = THREE.SRGBColorSpace;

  return {
    c24RubbleStone,
    c24RoofSlate,
    c24DoorWood: new THREE.MeshStandardMaterial({
      map: c24DoorWoodTex,
      roughness: 0.78,
      metalness: 0.02,
    }),
    c24SidelightCurtain: new THREE.MeshStandardMaterial({
      map: c24SidelightTex,
      roughness: 0.45,
      metalness: 0.06,
    }),
    c24StairStone: new THREE.MeshStandardMaterial({
      map: c24StairStoneTex,
      roughness: 0.9,
      metalness: 0.02,
    }),
    c20CreamStucco,
    c20GreyPlinth,
    c20TerraceBase,
    c20BeigeBlind: new THREE.MeshStandardMaterial({
      map: c20BeigeBlindTex,
      roughness: 0.72,
      metalness: 0.02,
    }),
    c20HoneyWood: new THREE.MeshStandardMaterial({
      color: 0xb8763a,
      roughness: 0.72,
      metalness: 0.02,
    }),
    c20DoorBrown: new THREE.MeshStandardMaterial({
      map: c20DoorTex,
      roughness: 0.76,
      metalness: 0.02,
    }),
    c20Plaque17: new THREE.MeshStandardMaterial({
      map: c20Plaque17Tex,
      roughness: 0.68,
      metalness: 0.02,
    }),
    c20MeterBox: new THREE.MeshStandardMaterial({
      color: 0xd9d7d0,
      roughness: 0.74,
      metalness: 0.08,
    }),
    c20ChimneyMetal: new THREE.MeshStandardMaterial({
      color: 0x35393e,
      roughness: 0.48,
      metalness: 0.65,
    }),
    c20PlazaCobble: new THREE.MeshStandardMaterial({
      map: c20PlazaCobbleMap,
      bumpMap: c20PlazaCobbleBump,
      bumpScale: 0.07,
      roughness: 0.94,
      metalness: 0.01,
    }),
    c17DarkSlateStone,
    c17DarkRoofSlate,
    c17RubbleStone,
    c17LowerStone,
    c17ConcreteBlock,
    c17WeatheredBeam: new THREE.MeshStandardMaterial({
      map: c17WeatheredBeamMap,
      bumpMap: c17WeatheredBeamBump,
      bumpScale: 0.08,
      roughness: 0.92,
      metalness: 0.01,
    }),
    c17CorrugatedRoof,
    c17CarportSideWall: new THREE.MeshStandardMaterial({
      map: csw.map,
      bumpMap: csw.bumpMap,
      bumpScale: 0.12,
      roughness: 0.94,
      metalness: 0.02,
      side: THREE.DoubleSide,
    }),
    c17MeadowGrass: new THREE.MeshStandardMaterial({
      map: c17MeadowGrassMap,
      roughness: 0.95,
      metalness: 0.0,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
      side: THREE.DoubleSide,
    }),
    c17GrassTuftCard: new THREE.MeshStandardMaterial({
      map: c17GrassTuftMap,
      transparent: false,
      alphaTest: 0.35,
      roughness: 0.92,
      metalness: 0.0,
      side: THREE.DoubleSide,
    }),
    c17BarnWood: new THREE.MeshStandardMaterial({
      color: 0x5c4a3a,
      roughness: 0.9,
      metalness: 0.02,
    }),
  };
}

/**
 * Generates procedural architectural textures for Casa C-26 ("La Concellata") and the
 * continuous Pyrenean dry-stone street wall leading toward Iglesia de la Asunción (C-27):
 * - Cool blue-grey coursed Sobrarbe flat-stone masonry
 * - Weathered grey-brown interlocking ribbed tile roof (teja mixta gris-parda)
 * - Rustic dry-stone wall rubble & vertical "lajas de canto" coping slabs
 * - Corrugated gate canopy roof, carved honey-wood plaques, shed wood, apron & drain grate
 * - Soft luminous white-pink spring blossom foliage
 */
function createC26Materials() {
  const rng = mulberry32(2602002);
  const sz = 512;

  // 1. Cool blue-grey / slate-grey coursed Sobrarbe flat-stone masonry
  const c26BlueGreyStone = generateStonePair(
    26021,
    {
      mortar: '#94989c',
      stones: [
        [78, 86, 94],
        [96, 104, 112],
        [64, 71, 78],
        [114, 116, 112],
        [134, 122, 102], // occasional warm ochre-buff stone accent
      ],
    },
    { rows: 22, gap: 2.2, ashlar: false }
  );

  // 2. Weathered grey-brown interlocking ribbed roof tiles (teja mixta gris-parda)
  const trc = makeCanvas(sz, sz);
  const trb = makeCanvas(sz, sz);
  const trctx = trc.getContext('2d');
  const trbctx = trb.getContext('2d');
  trctx.fillStyle = '#5a554e';
  trctx.fillRect(0, 0, sz, sz);
  trbctx.fillStyle = '#404040';
  trbctx.fillRect(0, 0, sz, sz);
  const tileCols = 18;
  const tileRows = 14;
  const tw = sz / tileCols;
  const th = sz / tileRows;
  const tilePal = [
    [110, 104, 96],  // #6e6860
    [125, 118, 107], // #7d766b
    [90, 85, 78],    // #5a554e
    [118, 111, 101],
    [102, 97, 89],
  ];
  for (let r = 0; r < tileRows; r++) {
    for (let c = 0; c < tileCols; c++) {
      const tx = c * tw;
      const ty = r * th;
      const base = tilePal[Math.floor(rng() * tilePal.length)];
      const sh = 0.9 + rng() * 0.2;
      const R = Math.round(base[0] * sh);
      const G = Math.round(base[1] * sh);
      const B = Math.round(base[2] * sh);
      // Ribbed profile across tile width
      const grad = trctx.createLinearGradient(tx, 0, tx + tw, 0);
      grad.addColorStop(0.0, `rgb(${Math.max(0, R - 26)},${Math.max(0, G - 24)},${Math.max(0, B - 22)})`);
      grad.addColorStop(0.28, `rgb(${Math.min(255, R + 16)},${Math.min(255, G + 14)},${Math.min(255, B + 12)})`);
      grad.addColorStop(0.55, `rgb(${Math.min(255, R + 6)},${Math.min(255, G + 5)},${Math.min(255, B + 4)})`);
      grad.addColorStop(0.82, `rgb(${Math.max(0, R - 18)},${Math.max(0, G - 17)},${Math.max(0, B - 16)})`);
      grad.addColorStop(1.0, `rgb(${Math.max(0, R - 32)},${Math.max(0, G - 30)},${Math.max(0, B - 28)})`);
      trctx.fillStyle = grad;
      trctx.fillRect(tx, ty, tw + 0.5, th - 2);
      // Bottom overlap lip shadow
      trctx.fillStyle = 'rgba(20,18,16,0.58)';
      trctx.fillRect(tx, ty + th - 3.5, tw + 0.5, 3.5);
      // Subtle lichen specks
      if (rng() > 0.78) {
        trctx.fillStyle = `rgba(148,150,118,${0.12 + rng() * 0.14})`;
        trctx.fillRect(tx + 3 + rng() * (tw - 9), ty + 4 + rng() * (th - 12), 4 + rng() * 6, 3 + rng() * 5);
      }
      const bgrad = trbctx.createLinearGradient(tx, 0, tx + tw, 0);
      bgrad.addColorStop(0.0, '#282828');
      bgrad.addColorStop(0.32, '#e2e2e2');
      bgrad.addColorStop(0.75, '#7c7c7c');
      bgrad.addColorStop(1.0, '#222222');
      trbctx.fillStyle = bgrad;
      trbctx.fillRect(tx, ty, tw, th - 2.5);
      trbctx.fillStyle = '#181818';
      trbctx.fillRect(tx, ty + th - 2.5, tw, 2.5);
    }
  }
  const c26TileRoof = {
    map: configureRepeat(new THREE.CanvasTexture(trc), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(trb), false),
  };

  // 3. Rustic dry-stone street wall rubble
  const c26WallStone = generateStonePair(
    26023,
    {
      mortar: '#2c2e2c',
      stones: [
        [104, 106, 102],
        [128, 128, 120],
        [82, 85, 82],
        [142, 140, 129],
        [96, 98, 92],
      ],
    },
    { rows: 14, gap: 3.4, ashlar: false }
  );
  // Add pale silver-green lichen spots onto the dry-stone wall canvas
  const wsImg = c26WallStone.map.image;
  const wsCtx = wsImg.getContext('2d');
  for (let i = 0; i < 95; i++) {
    const lx = rng() * sz;
    const ly = rng() * sz;
    const lr = 3 + rng() * 11;
    wsCtx.fillStyle = `rgba(176,184,158,${0.12 + rng() * 0.22})`;
    wsCtx.beginPath();
    wsCtx.ellipse(lx, ly, lr, lr * (0.55 + rng() * 0.45), rng() * Math.PI, 0, Math.PI * 2);
    wsCtx.fill();
  }
  c26WallStone.map.needsUpdate = true;

  // 4. Vertical/tilted stone coping slabs ("lajas de piedra de canto")
  const cpc = makeCanvas(512, 256);
  const cpb = makeCanvas(512, 256);
  const cpctx = cpc.getContext('2d');
  const cpbctx = cpb.getContext('2d');
  cpctx.fillStyle = '#262826';
  cpctx.fillRect(0, 0, 512, 256);
  cpbctx.fillStyle = '#181818';
  cpbctx.fillRect(0, 0, 512, 256);
  let sx = -10;
  while (sx < 520) {
    const sw = 12 + rng() * 9;
    const tilt = 4 + rng() * 8;
    const tone = 102 + Math.floor(rng() * 54);
    const warm = Math.floor(rng() * 12 - 4);
    const drawSlab = (ox) => {
      cpctx.beginPath();
      cpctx.moveTo(sx + ox + 1.6, 256);
      cpctx.lineTo(sx + ox + 1.6 + tilt, 0);
      cpctx.lineTo(sx + ox + sw - 1.6 + tilt, 0);
      cpctx.lineTo(sx + ox + sw - 1.6, 256);
      cpctx.closePath();
      cpctx.fillStyle = `rgb(${tone + warm},${tone + Math.floor(warm * 0.6)},${tone - 4})`;
      cpctx.fill();
      // Pale lichen highlight band along ridge/edges
      cpctx.fillStyle = `rgba(196,202,182,${0.26 + rng() * 0.25})`;
      cpctx.fillRect(sx + ox + tilt + 1.8, 0, Math.max(2, sw - 5), 42 + rng() * 55);
      // Darker base shadow
      cpctx.fillStyle = 'rgba(20,22,18,0.34)';
      cpctx.fillRect(sx + ox + 1.5, 210, sw - 3, 46);
      cpbctx.beginPath();
      cpbctx.moveTo(sx + ox + 2, 256);
      cpbctx.lineTo(sx + ox + 2 + tilt, 0);
      cpbctx.lineTo(sx + ox + sw - 2 + tilt, 0);
      cpbctx.lineTo(sx + ox + sw - 2, 256);
      cpbctx.closePath();
      const bv = Math.round(148 + rng() * 92);
      cpbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      cpbctx.fill();
    };
    drawSlab(0);
    if (sx < 0) drawSlab(512);
    if (sx + sw + tilt > 512) drawSlab(-512);
    sx += sw;
  }
  const c26WallCoping = {
    map: configureRepeat(new THREE.CanvasTexture(cpc), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(cpb), false),
  };

  // 5. Corrugated/ribbed grey slate-cement roof for the covered wooden gate (porchete)
  const grc = makeCanvas(256, 256);
  const grctx = grc.getContext('2d');
  grctx.fillStyle = '#5c5b57';
  grctx.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 24) {
    const g = grctx.createLinearGradient(x, 0, x + 24, 0);
    g.addColorStop(0.0, '#3e3d3a');
    g.addColorStop(0.32, '#8b8880');
    g.addColorStop(0.65, '#66645e');
    g.addColorStop(1.0, '#373632');
    grctx.fillStyle = g;
    grctx.fillRect(x, 0, 24, 256);
  }
  for (let i = 0; i < 60; i++) {
    grctx.fillStyle = `rgba(148,152,118,${0.08 + rng() * 0.14})`;
    grctx.fillRect(rng() * 256, rng() * 256, 8 + rng() * 14, 6 + rng() * 12);
  }
  const c26GateRoofTex = configureRepeat(new THREE.CanvasTexture(grc), true);

  // 6. Carved honey-wood plaque "La Concellata" (512x512, stepped notched slab with owl, diagonal lettering & rosette)
  const p1c = makeCanvas(512, 512);
  const p1ctx = p1c.getContext('2d');
  p1ctx.fillStyle = '#cca567';
  p1ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 5) {
    p1ctx.fillStyle = rng() > 0.5 ? 'rgba(128,84,36,0.13)' : 'rgba(240,206,144,0.13)';
    p1ctx.fillRect(0, y, 512, 3.2);
  }
  for (let i = 0; i < 42; i++) {
    p1ctx.strokeStyle = rng() > 0.5 ? 'rgba(104,68,28,0.10)' : 'rgba(242,212,158,0.10)';
    p1ctx.lineWidth = 1 + rng() * 1.5;
    const gy = rng() * 512;
    p1ctx.beginPath();
    p1ctx.moveTo(0, gy);
    p1ctx.bezierCurveTo(170, gy + (rng() - 0.5) * 20, 340, gy + (rng() - 0.5) * 20, 512, gy + (rng() - 0.5) * 14);
    p1ctx.stroke();
  }

  // Stepped recessed gouged inner basin matching notched 3D slab silhouette
  const drawConcellataBasin = (ctx) => {
    ctx.beginPath();
    ctx.moveTo(106, 56);
    ctx.quadraticCurveTo(256, 30, 398, 56);
    ctx.quadraticCurveTo(420, 62, 418, 96);
    ctx.lineTo(418, 178);
    ctx.quadraticCurveTo(418, 206, 444, 206);
    ctx.lineTo(458, 206);
    ctx.quadraticCurveTo(482, 208, 482, 236);
    ctx.lineTo(482, 294);
    ctx.quadraticCurveTo(482, 326, 452, 336);
    ctx.quadraticCurveTo(444, 342, 444, 368);
    ctx.lineTo(444, 434);
    ctx.quadraticCurveTo(444, 464, 410, 464);
    ctx.lineTo(108, 464);
    ctx.quadraticCurveTo(76, 464, 76, 432);
    ctx.lineTo(76, 344);
    ctx.quadraticCurveTo(76, 312, 50, 306);
    ctx.quadraticCurveTo(28, 300, 28, 270);
    ctx.lineTo(28, 226);
    ctx.quadraticCurveTo(28, 196, 58, 192);
    ctx.quadraticCurveTo(102, 188, 102, 152);
    ctx.lineTo(102, 84);
    ctx.quadraticCurveTo(102, 62, 106, 56);
    ctx.closePath();
  };
  p1ctx.save();
  drawConcellataBasin(p1ctx);
  p1ctx.fillStyle = '#b98f51';
  p1ctx.fill();
  p1ctx.clip();
  // Subtle gouged chisel stipple inside recessed basin
  for (let i = 0; i < 650; i++) {
    const gx = rng() * 512;
    const gy = rng() * 512;
    p1ctx.fillStyle = rng() > 0.48 ? 'rgba(92,58,22,0.16)' : 'rgba(232,196,134,0.14)';
    p1ctx.fillRect(gx, gy, 2 + rng() * 8, 1.5 + rng() * 2.5);
  }
  p1ctx.strokeStyle = 'rgba(240,208,148,0.45)';
  p1ctx.lineWidth = 8;
  p1ctx.translate(-3, -3);
  drawConcellataBasin(p1ctx);
  p1ctx.stroke();
  p1ctx.translate(6, 6);
  p1ctx.strokeStyle = 'rgba(62,36,14,0.52)';
  p1ctx.lineWidth = 10;
  drawConcellataBasin(p1ctx);
  p1ctx.stroke();
  p1ctx.restore();

  // Subtle carved perched owl near top-center (246, 134)
  p1ctx.save();
  p1ctx.translate(246, 134);
  // Perched twig
  p1ctx.strokeStyle = '#3b2412';
  p1ctx.lineWidth = 7;
  p1ctx.lineCap = 'round';
  p1ctx.beginPath();
  p1ctx.moveTo(-54, 40);
  p1ctx.quadraticCurveTo(0, 50, 56, 36);
  p1ctx.stroke();
  // Small twig leaves
  p1ctx.fillStyle = '#4c2f17';
  p1ctx.beginPath();
  p1ctx.ellipse(44, 28, 10, 4.5, -0.5, 0, Math.PI * 2);
  p1ctx.ellipse(-42, 33, 9, 4, 0.45, 0, Math.PI * 2);
  p1ctx.fill();
  // Owl body & folded wings
  p1ctx.fillStyle = '#3d2513';
  p1ctx.beginPath();
  p1ctx.ellipse(0, 10, 34, 40, 0, 0, Math.PI * 2);
  p1ctx.fill();
  // Ear tufts / flat crown
  p1ctx.beginPath();
  p1ctx.moveTo(-28, -16);
  p1ctx.lineTo(-34, -40);
  p1ctx.lineTo(-10, -34);
  p1ctx.lineTo(10, -34);
  p1ctx.lineTo(34, -40);
  p1ctx.lineTo(28, -16);
  p1ctx.closePath();
  p1ctx.fill();
  // Inner warm-brown breast & scalloped feathers
  p1ctx.fillStyle = '#8b5e30';
  p1ctx.beginPath();
  p1ctx.ellipse(0, 14, 20, 27, 0, 0, Math.PI * 2);
  p1ctx.fill();
  p1ctx.strokeStyle = '#331e0e';
  p1ctx.lineWidth = 2.6;
  for (let row = 0; row < 4; row++) {
    const ry = 2 + row * 9;
    for (let col = -1; col <= 1; col++) {
      if (row === 3 && Math.abs(col) === 1) continue;
      p1ctx.beginPath();
      p1ctx.arc(col * 9, ry, 5, 0.15, Math.PI - 0.15);
      p1ctx.stroke();
    }
  }
  // Eye discs, pupils & beak
  for (const ex of [-13, 13]) {
    p1ctx.fillStyle = '#cfa76b';
    p1ctx.beginPath();
    p1ctx.arc(ex, -14, 11, 0, Math.PI * 2);
    p1ctx.fill();
    p1ctx.strokeStyle = '#2d1a0c';
    p1ctx.lineWidth = 2.5;
    p1ctx.stroke();
    p1ctx.fillStyle = '#231308';
    p1ctx.beginPath();
    p1ctx.arc(ex, -14, 5, 0, Math.PI * 2);
    p1ctx.fill();
  }
  p1ctx.fillStyle = '#231308';
  p1ctx.beginPath();
  p1ctx.moveTo(0, -13);
  p1ctx.lineTo(-6, -1);
  p1ctx.lineTo(6, -1);
  p1ctx.closePath();
  p1ctx.fill();
  p1ctx.restore();

  // Diagonal upward-right carved lettering: "La" above "Concellata" (~-32 deg)
  p1ctx.save();
  p1ctx.translate(256, 294);
  p1ctx.rotate(-0.56);
  p1ctx.textAlign = 'center';
  p1ctx.textBaseline = 'middle';
  p1ctx.lineJoin = 'round';

  p1ctx.font = 'bold 78px Georgia, serif';
  p1ctx.fillStyle = 'rgba(240,206,144,0.38)';
  p1ctx.fillText('La', -92, -62);
  p1ctx.fillStyle = '#2b180a';
  p1ctx.strokeStyle = '#1f1006';
  p1ctx.lineWidth = 2.4;
  p1ctx.fillText('La', -95, -65);
  p1ctx.strokeText('La', -95, -65);

  p1ctx.font = 'bold 68px Georgia, serif';
  p1ctx.fillStyle = 'rgba(240,206,144,0.38)';
  p1ctx.fillText('Concellata', 4, 21, 412);
  p1ctx.fillStyle = '#2b180a';
  p1ctx.strokeStyle = '#1f1006';
  p1ctx.lineWidth = 2.2;
  p1ctx.fillText('Concellata', 0, 18, 412);
  p1ctx.strokeText('Concellata', 0, 18, 412);
  p1ctx.restore();

  // Carved Pyrenean rosette medallion at bottom-right (366, 396)
  p1ctx.save();
  p1ctx.translate(366, 396);
  p1ctx.fillStyle = '#3c2411';
  p1ctx.beginPath();
  p1ctx.arc(0, 0, 36, 0, Math.PI * 2);
  p1ctx.fill();
  p1ctx.fillStyle = '#b98e52';
  p1ctx.beginPath();
  p1ctx.arc(0, 0, 29, 0, Math.PI * 2);
  p1ctx.fill();
  p1ctx.fillStyle = '#3c2411';
  for (let i = 0; i < 10; i++) {
    p1ctx.save();
    p1ctx.rotate((i / 10) * Math.PI * 2);
    p1ctx.beginPath();
    p1ctx.ellipse(0, -16, 4.5, 11, 0, 0, Math.PI * 2);
    p1ctx.fill();
    p1ctx.restore();
  }
  p1ctx.fillStyle = '#cfa76b';
  p1ctx.beginPath();
  p1ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
  p1ctx.fill();
  p1ctx.strokeStyle = '#2c190b';
  p1ctx.lineWidth = 2;
  p1ctx.stroke();
  p1ctx.restore();

  const c26PlaqueCabaneraTex = new THREE.CanvasTexture(p1c);
  c26PlaqueCabaneraTex.colorSpace = THREE.SRGBColorSpace;
  c26PlaqueCabaneraTex.anisotropy = 8;

  // 7. Wide horizontal carved wooden plaque (right side of upper wall)
  const p2c = makeCanvas(512, 256);
  const p2ctx = p2c.getContext('2d');
  p2ctx.fillStyle = '#bf8e52';
  p2ctx.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 6; i++) {
    const py = i * 42.6;
    const t = 0.9 + rng() * 0.2;
    p2ctx.fillStyle = `rgb(${Math.round(191 * t)},${Math.round(142 * t)},${Math.round(82 * t)})`;
    p2ctx.fillRect(0, py, 512, 41);
    p2ctx.fillStyle = 'rgba(72,42,18,0.34)';
    p2ctx.fillRect(0, py + 41, 512, 1.6);
  }
  p2ctx.strokeStyle = '#5c381c';
  p2ctx.lineWidth = 10;
  p2ctx.strokeRect(14, 14, 484, 228);
  // Subtle carved rustic line motifs suggesting carved text
  p2ctx.fillStyle = 'rgba(66,38,16,0.65)';
  for (const [ry, rw] of [[72, 310], [116, 370], [158, 280], [192, 180]]) {
    p2ctx.fillRect((512 - rw) * 0.5, ry, rw, 9);
  }
  const c26PlaqueWideTex = new THREE.CanvasTexture(p2c);
  c26PlaqueWideTex.colorSpace = THREE.SRGBColorSpace;

  // 8. Carved honey-wood eagle & sun plaque (512x384, lower-left below small flower window)
  const p3c = makeCanvas(512, 384);
  const p3ctx = p3c.getContext('2d');
  p3ctx.fillStyle = '#c8a062';
  p3ctx.fillRect(0, 0, 512, 384);
  for (let y = 0; y < 384; y += 5) {
    p3ctx.fillStyle = rng() > 0.5 ? 'rgba(124,80,34,0.13)' : 'rgba(238,204,142,0.13)';
    p3ctx.fillRect(0, y, 512, 3.2);
  }

  // Organic wavy carved recessed basin framing wingtips and upper-right sun
  const drawEagleBasin = (ctx) => {
    ctx.beginPath();
    ctx.moveTo(42, 68);
    ctx.bezierCurveTo(108, 12, 186, 42, 232, 86);
    ctx.bezierCurveTo(278, 126, 326, 40, 396, 42);
    ctx.quadraticCurveTo(446, 44, 444, 108);
    ctx.quadraticCurveTo(442, 152, 466, 166);
    ctx.quadraticCurveTo(494, 184, 488, 236);
    ctx.quadraticCurveTo(484, 294, 446, 320);
    ctx.bezierCurveTo(382, 360, 146, 364, 62, 342);
    ctx.quadraticCurveTo(32, 334, 34, 294);
    ctx.quadraticCurveTo(36, 266, 56, 250);
    ctx.quadraticCurveTo(72, 230, 58, 186);
    ctx.quadraticCurveTo(16, 126, 42, 68);
    ctx.closePath();
  };
  p3ctx.save();
  drawEagleBasin(p3ctx);
  p3ctx.fillStyle = '#b48a4e';
  p3ctx.fill();
  p3ctx.clip();
  // Chisel gouge texture inside basin
  for (let i = 0; i < 620; i++) {
    const gx = rng() * 512;
    const gy = rng() * 384;
    p3ctx.fillStyle = rng() > 0.5 ? 'rgba(88,54,20,0.16)' : 'rgba(232,196,134,0.14)';
    p3ctx.fillRect(gx, gy, 2 + rng() * 8, 1.5 + rng() * 2.5);
  }
  // Incised background foothills & meadow grass blades along bottom
  p3ctx.strokeStyle = 'rgba(72,44,18,0.38)';
  p3ctx.lineWidth = 3;
  p3ctx.beginPath();
  p3ctx.moveTo(20, 296);
  p3ctx.bezierCurveTo(140, 250, 280, 304, 478, 262);
  p3ctx.stroke();
  p3ctx.strokeStyle = 'rgba(82,52,22,0.42)';
  p3ctx.lineWidth = 2.2;
  for (let gx = 68; gx <= 430; gx += 12) {
    const gh = 26 + rng() * 34;
    const lean = (rng() - 0.5) * 14;
    p3ctx.beginPath();
    p3ctx.moveTo(gx, 354);
    p3ctx.quadraticCurveTo(gx + lean * 0.5, 354 - gh * 0.55, gx + lean, 354 - gh);
    p3ctx.stroke();
  }
  // Inner recessed bevel highlight & shadow
  p3ctx.strokeStyle = 'rgba(240,208,148,0.42)';
  p3ctx.lineWidth = 7;
  p3ctx.translate(-3, -3);
  drawEagleBasin(p3ctx);
  p3ctx.stroke();
  p3ctx.translate(6, 6);
  p3ctx.strokeStyle = 'rgba(58,34,14,0.52)';
  p3ctx.lineWidth = 10;
  drawEagleBasin(p3ctx);
  p3ctx.stroke();
  p3ctx.restore();

  // Matte stained carved amber-orange sun disc in upper-right (374, 96)
  p3ctx.save();
  p3ctx.fillStyle = 'rgba(58,30,10,0.36)';
  p3ctx.beginPath();
  p3ctx.arc(377, 100, 31, 0, Math.PI * 2);
  p3ctx.fill();
  const sunGrad = p3ctx.createRadialGradient(368, 89, 5, 374, 96, 31);
  sunGrad.addColorStop(0, '#e3a64a');
  sunGrad.addColorStop(0.62, '#c16a24');
  sunGrad.addColorStop(1, '#7a3c12');
  p3ctx.fillStyle = sunGrad;
  p3ctx.beginPath();
  p3ctx.arc(374, 96, 29, 0, Math.PI * 2);
  p3ctx.fill();
  p3ctx.strokeStyle = 'rgba(78,38,12,0.72)';
  p3ctx.lineWidth = 2.4;
  p3ctx.stroke();
  p3ctx.restore();

  // Soaring eagle / bird of prey with outstretched wings gliding toward upper-right sun (matching image_3.png)
  const drawEagleSilhouette = (ctx) => {
    ctx.beginPath();
    // Tail base -> dark fanned tail sweeping back-left
    ctx.moveTo(208, 240);
    ctx.lineTo(150, 302);
    ctx.quadraticCurveTo(178, 314, 218, 294);
    ctx.lineTo(246, 248);
    // Lower torso into right wing trailing edge
    ctx.bezierCurveTo(286, 252, 326, 266, 366, 284);
    // Right wing trailing edge & rounded splayed primary fingers
    ctx.quadraticCurveTo(392, 296, 418, 292);
    ctx.quadraticCurveTo(408, 281, 392, 274);
    ctx.quadraticCurveTo(426, 282, 444, 274);
    ctx.quadraticCurveTo(422, 262, 404, 258);
    ctx.quadraticCurveTo(440, 262, 456, 254);
    ctx.quadraticCurveTo(432, 242, 410, 240);
    ctx.quadraticCurveTo(440, 238, 452, 226);
    // Sweeping upper leading edge of right wing back toward strong eagle neck
    ctx.bezierCurveTo(400, 198, 342, 180, 294, 200);
    // Strong proud eagle head & hooked beak facing upper-right toward the sun
    ctx.quadraticCurveTo(304, 186, 312, 178);
    ctx.quadraticCurveTo(324, 173, 336, 184);
    ctx.quadraticCurveTo(320, 185, 314, 182);
    ctx.quadraticCurveTo(302, 168, 286, 169);
    ctx.quadraticCurveTo(274, 170, 266, 182);
    // Upper-left soaring wing leading edge
    ctx.bezierCurveTo(244, 130, 198, 86, 136, 66);
    // Left wing rounded splayed primary fingers
    ctx.quadraticCurveTo(106, 56, 86, 60);
    ctx.quadraticCurveTo(102, 72, 120, 78);
    ctx.quadraticCurveTo(84, 72, 66, 80);
    ctx.quadraticCurveTo(88, 92, 110, 96);
    ctx.quadraticCurveTo(78, 96, 64, 108);
    ctx.quadraticCurveTo(88, 118, 108, 118);
    ctx.quadraticCurveTo(82, 124, 76, 138);
    ctx.quadraticCurveTo(96, 146, 114, 144);
    // Smooth trailing edge back into upper-left chest/tail base
    ctx.bezierCurveTo(140, 184, 174, 216, 208, 240);
    ctx.closePath();
  };

  p3ctx.save();
  p3ctx.save();
  p3ctx.translate(4, 5);
  drawEagleSilhouette(p3ctx);
  p3ctx.fillStyle = 'rgba(42,24,10,0.34)';
  p3ctx.fill();
  p3ctx.restore();

  // Rich matte dark-brown carved base plumage
  drawEagleSilhouette(p3ctx);
  p3ctx.fillStyle = '#50341c';
  p3ctx.fill();
  p3ctx.clip();

  // Dark espresso-umber primaries & tail feathers
  p3ctx.fillStyle = '#2d1b0d';
  p3ctx.beginPath();
  p3ctx.moveTo(46, 46);
  p3ctx.lineTo(160, 62);
  p3ctx.lineTo(132, 172);
  p3ctx.lineTo(48, 158);
  p3ctx.closePath();
  p3ctx.fill();
  p3ctx.beginPath();
  p3ctx.moveTo(372, 196);
  p3ctx.lineTo(472, 216);
  p3ctx.lineTo(466, 308);
  p3ctx.lineTo(352, 294);
  p3ctx.closePath();
  p3ctx.fill();
  p3ctx.beginPath();
  p3ctx.moveTo(138, 320);
  p3ctx.lineTo(246, 238);
  p3ctx.lineTo(234, 320);
  p3ctx.closePath();
  p3ctx.fill();

  // Soft feathered cream-ochre inner wing patches
  p3ctx.fillStyle = '#cbb07f';
  for (let i = 0; i < 8; i++) {
    const t = i / 7;
    const cx = 136 + t * 62;
    const cy = 122 + t * 72;
    p3ctx.save();
    p3ctx.translate(cx, cy);
    p3ctx.rotate(0.58 - t * 0.25);
    p3ctx.beginPath();
    p3ctx.ellipse(0, 0, 26 + Math.sin(t * Math.PI) * 14, 11, 0, 0, Math.PI * 2);
    p3ctx.fill();
    p3ctx.restore();
  }
  for (let i = 0; i < 8; i++) {
    const t = i / 7;
    const cx = 282 + t * 88;
    const cy = 228 + t * 18;
    p3ctx.save();
    p3ctx.translate(cx, cy);
    p3ctx.rotate(0.18 + t * 0.14);
    p3ctx.beginPath();
    p3ctx.ellipse(0, 0, 14, 22 + Math.sin(t * Math.PI) * 6, 0, 0, Math.PI * 2);
    p3ctx.fill();
    p3ctx.restore();
  }

  // Softly blended warm-ochre mid-body breast shading
  const bodyGrad = p3ctx.createRadialGradient(238, 218, 6, 238, 220, 48);
  bodyGrad.addColorStop(0.0, 'rgba(206,170,116,0.92)');
  bodyGrad.addColorStop(0.58, 'rgba(154,114,66,0.68)');
  bodyGrad.addColorStop(1.0, 'rgba(80,52,28,0)');
  p3ctx.fillStyle = bodyGrad;
  p3ctx.beginPath();
  p3ctx.ellipse(242, 220, 50, 24, -0.30, 0, Math.PI * 2);
  p3ctx.fill();

  // Golden-brown feathered head & strong neck
  const headGrad = p3ctx.createLinearGradient(268, 184, 332, 182);
  headGrad.addColorStop(0, '#5a3a1e');
  headGrad.addColorStop(0.55, '#9e723d');
  headGrad.addColorStop(1, '#2b180b');
  p3ctx.fillStyle = headGrad;
  p3ctx.beginPath();
  p3ctx.moveTo(256, 182);
  p3ctx.quadraticCurveTo(286, 162, 314, 174);
  p3ctx.lineTo(338, 186);
  p3ctx.quadraticCurveTo(308, 198, 278, 206);
  p3ctx.closePath();
  p3ctx.fill();
  p3ctx.fillStyle = '#241408';
  p3ctx.beginPath();
  p3ctx.moveTo(312, 174);
  p3ctx.lineTo(338, 186);
  p3ctx.lineTo(314, 184);
  p3ctx.closePath();
  p3ctx.fill();
  p3ctx.fillStyle = '#180c04';
  p3ctx.beginPath();
  p3ctx.arc(301, 177, 2.4, 0, Math.PI * 2);
  p3ctx.fill();

  // Soft dark brown shoulder/leading edge covert bands
  p3ctx.strokeStyle = 'rgba(48,29,13,0.88)';
  p3ctx.lineWidth = 10;
  p3ctx.lineCap = 'round';
  p3ctx.beginPath();
  p3ctx.moveTo(262, 188);
  p3ctx.bezierCurveTo(234, 134, 188, 90, 132, 68);
  p3ctx.moveTo(286, 202);
  p3ctx.bezierCurveTo(338, 182, 392, 200, 434, 226);
  p3ctx.stroke();

  // Subtle warm-umber feather notch accents along outer left trailing edge
  p3ctx.strokeStyle = 'rgba(54,32,14,0.34)';
  p3ctx.lineWidth = 2.0;
  for (let i = 0; i < 8; i++) {
    const t = i / 7;
    p3ctx.beginPath();
    p3ctx.moveTo(156 - t * 44, 170 - t * 52);
    p3ctx.lineTo(140 - t * 48, 188 - t * 62);
    p3ctx.stroke();
  }

  // Tail feather striations inside fanned tail
  p3ctx.strokeStyle = 'rgba(20,11,5,0.58)';
  p3ctx.lineWidth = 2.0;
  for (let i = 0; i < 6; i++) {
    const tx = 158 + i * 11.5;
    p3ctx.beginPath();
    p3ctx.moveTo(214, 250);
    p3ctx.lineTo(tx, 300);
    p3ctx.stroke();
  }
  p3ctx.restore();

  // Crisp dark outer carved contour
  p3ctx.save();
  drawEagleSilhouette(p3ctx);
  p3ctx.strokeStyle = 'rgba(42,24,10,0.65)';
  p3ctx.lineWidth = 2.2;
  p3ctx.stroke();
  p3ctx.restore();

  const c26PlaqueSmallTex = new THREE.CanvasTexture(p3c);
  c26PlaqueSmallTex.colorSpace = THREE.SRGBColorSpace;
  c26PlaqueSmallTex.anisotropy = 8;

  // 9. Warm medium-dark brown horizontal plank cabin wood (East shed)
  const swc = makeCanvas(256, 256);
  const swctx = swc.getContext('2d');
  swctx.fillStyle = '#6c4d35';
  swctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 12; i++) {
    const py = i * (256 / 12);
    const t = 0.88 + rng() * 0.24;
    swctx.fillStyle = `rgb(${Math.round(108 * t)},${Math.round(77 * t)},${Math.round(53 * t)})`;
    swctx.fillRect(0, py + 1, 256, 256 / 12 - 2.5);
    swctx.fillStyle = 'rgba(32,20,12,0.5)';
    swctx.fillRect(0, py + 256 / 12 - 1.5, 256, 1.5);
  }
  const c26ShedWoodTex = configureRepeat(new THREE.CanvasTexture(swc), true);

  // 10. Pale weathered concrete/gravel road apron in front of C-26
  const rac = makeCanvas(sz, sz);
  const ractx = rac.getContext('2d');
  ractx.fillStyle = '#a6a39a';
  ractx.fillRect(0, 0, sz, sz);
  for (let i = 0; i < 36; i++) {
    const cx = rng() * sz;
    const cy = rng() * sz;
    const r = 45 + rng() * 90;
    const g = ractx.createRadialGradient(cx, cy, 4, cx, cy, r);
    g.addColorStop(0, rng() > 0.5 ? 'rgba(188,184,174,0.14)' : 'rgba(116,114,106,0.14)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ractx.fillStyle = g;
    ractx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  for (let i = 0; i < 5000; i++) {
    const gx = rng() * sz;
    const gy = rng() * sz;
    const a = 0.04 + rng() * 0.08;
    ractx.fillStyle = rng() > 0.5 ? `rgba(225,222,212,${a})` : `rgba(68,66,60,${a})`;
    ractx.fillRect(gx, gy, 2.2, 2.2);
  }
  const c26RoadApronTex = configureRepeat(new THREE.CanvasTexture(rac), true);

  // 11. Slotted dark iron drainage trench grate
  const dgc = makeCanvas(256, 64);
  const dgctx = dgc.getContext('2d');
  dgctx.fillStyle = '#383b3e';
  dgctx.fillRect(0, 0, 256, 64);
  dgctx.fillStyle = '#141618';
  for (let x = 8; x < 248; x += 14) {
    dgctx.fillRect(x, 8, 7, 48);
  }
  dgctx.strokeStyle = '#5c6064';
  dgctx.lineWidth = 4;
  dgctx.strokeRect(2, 2, 252, 60);
  const c26DrainGrateTex = configureRepeat(new THREE.CanvasTexture(dgc), true);

  // 12. Soft white-pink spring blossom foliage texture
  const bfc = makeCanvas(256, 256);
  const bfctx = bfc.getContext('2d');
  bfctx.fillStyle = '#dfd9cf';
  bfctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 240; i++) {
    const bx = rng() * 256;
    const by = rng() * 256;
    const br = 4 + rng() * 11;
    const roll = rng();
    bfctx.fillStyle =
      roll > 0.72
        ? 'rgba(138,158,108,0.45)'
        : roll > 0.35
          ? 'rgba(248,244,238,0.75)'
          : 'rgba(240,214,218,0.65)';
    bfctx.beginPath();
    bfctx.arc(bx, by, br, 0, Math.PI * 2);
    bfctx.fill();
  }
  const c26BlossomTex = configureRepeat(new THREE.CanvasTexture(bfc), true);

  return {
    c26BlueGreyStone,
    c26TileRoof,
    c26WallStone,
    c26WallCoping,
    c26GateRoof: new THREE.MeshStandardMaterial({
      map: c26GateRoofTex,
      roughness: 0.9,
      metalness: 0.06,
      side: THREE.DoubleSide,
    }),
    c26PlaqueCabanera: new THREE.MeshStandardMaterial({
      map: c26PlaqueCabaneraTex,
      roughness: 0.74,
      metalness: 0.02,
    }),
    c26PlaqueWide: new THREE.MeshStandardMaterial({
      map: c26PlaqueWideTex,
      roughness: 0.76,
      metalness: 0.02,
    }),
    c26PlaqueSmall: new THREE.MeshStandardMaterial({
      map: c26PlaqueSmallTex,
      roughness: 0.76,
      metalness: 0.02,
    }),
    c26PlaqueSide: new THREE.MeshStandardMaterial({
      color: 0xa67d47,
      roughness: 0.84,
      metalness: 0.02,
    }),
    c26ShedWood: new THREE.MeshStandardMaterial({
      map: c26ShedWoodTex,
      roughness: 0.88,
      metalness: 0.02,
    }),
    c26TimberLintel: new THREE.MeshStandardMaterial({
      color: 0x4d3626,
      roughness: 0.88,
      metalness: 0.02,
    }),
    c26RoadApron: new THREE.MeshStandardMaterial({
      map: c26RoadApronTex,
      roughness: 0.95,
      metalness: 0.01,
    }),
    c26DrainGrate: new THREE.MeshStandardMaterial({
      map: c26DrainGrateTex,
      roughness: 0.65,
      metalness: 0.55,
    }),
    c26BlossomFoliage: new THREE.MeshStandardMaterial({
      map: c26BlossomTex,
      color: 0xede9e1,
      roughness: 0.92,
      metalness: 0.0,
    }),
  };
}

/**
 * Generates procedural materials for Iglesia de la Asunción (C-27):
 * pale weathered Sobrarbe limestone/rubble masonry, semi-coursed tower ashlar/rubble,
 * rough-hewn grey stone slab roofs (losa de piedra), matte dark charcoal standing-seam
 * zinc/slate roof, whitewashed porch plaster, cream annex render, aged wood, bronze bell,
 * and climbing ivy/foliage materials.
 */
function createC27Materials() {
  const rng = mulberry32(271920);

  // 1. Irregular Pyrenean mampostería rubble limestone (nave, porch exterior, buttresses, walls)
  const sc = makeCanvas(512, 512);
  const sb = makeCanvas(512, 512);
  const sctx = sc.getContext('2d');
  const sbctx = sb.getContext('2d');
  sctx.fillStyle = '#b8b1a3';
  sctx.fillRect(0, 0, 512, 512);
  sbctx.fillStyle = '#505050';
  sbctx.fillRect(0, 0, 512, 512);
  const rubblePalette = [
    [199, 191, 176], // #c7bfb0
    [180, 172, 157], // #b4ac9d
    [163, 157, 146], // #a39d92
    [207, 198, 182], // #cfc6b6
    [150, 145, 136], // #969188
  ];
  const drawRubbleStone = (x, y, w, h, rgb, shade, j1, j2, j3, j4) => {
    const r = Math.max(0, Math.min(255, Math.round(rgb[0] * shade)));
    const g = Math.max(0, Math.min(255, Math.round(rgb[1] * shade)));
    const b = Math.max(0, Math.min(255, Math.round(rgb[2] * shade)));
    const trace = (ctx) => {
      ctx.beginPath();
      ctx.moveTo(x + j1, y + j2);
      ctx.lineTo(x + w - j3, y + j4 * 0.6);
      ctx.lineTo(x + w + j2 * 0.4, y + h - j1 * 0.5);
      ctx.lineTo(x + j4 * 0.5, y + h + j3 * 0.4);
      ctx.closePath();
    };
    trace(sctx);
    sctx.fillStyle = `rgb(${r},${g},${b})`;
    sctx.fill();
    // Subtle top sunlit bevel + lower shadow edge
    sctx.strokeStyle = 'rgba(240, 234, 220, 0.16)';
    sctx.lineWidth = 1.0;
    sctx.stroke();
    // Slight mineral grain inside stone
    sctx.fillStyle = 'rgba(92, 86, 76, 0.10)';
    sctx.fillRect(x + w * 0.18, y + h * 0.62, w * 0.58, Math.max(1.5, h * 0.24));

    const bv = Math.max(125, Math.min(235, Math.round(165 + (shade - 1) * 140)));
    trace(sbctx);
    sbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    sbctx.fill();
  };
  let curY = 0;
  let courseIdx = 0;
  while (curY < 512) {
    const rem = 512 - curY;
    const cH = rem < 28 ? rem : 15 + rng() * 11; // ~24-26 irregular courses
    let cx = -18 + (courseIdx % 2) * 13 + (rng() - 0.5) * 8;
    while (cx < 512) {
      const gap = 2.0 + rng() * 2.2;
      const isSmall = rng() < 0.28;
      const sw = isSmall ? 14 + rng() * 16 : 26 + rng() * 34;
      const rgb = rubblePalette[Math.floor(rng() * rubblePalette.length)];
      const shade = 0.90 + rng() * 0.18;
      const sh = Math.max(9, cH - gap);
      const oy = (rng() - 0.5) * 2.2;
      const j1 = (rng() - 0.5) * 2.4;
      const j2 = (rng() - 0.5) * 2.2;
      const j3 = (rng() - 0.5) * 2.4;
      const j4 = (rng() - 0.5) * 2.2;
      drawRubbleStone(cx, curY + oy, Math.max(8, sw - gap), sh, rgb, shade, j1, j2, j3, j4);
      if (cx < 0) drawRubbleStone(cx + 512, curY + oy, Math.max(8, sw - gap), sh, rgb, shade, j1, j2, j3, j4);
      if (cx + sw > 512) drawRubbleStone(cx - 512, curY + oy, Math.max(8, sw - gap), sh, rgb, shade, j1, j2, j3, j4);
      cx += sw;
    }
    curY += cH;
    courseIdx++;
  }
  // Faint lime mortar smears and vertical rain-weathering wash
  for (let i = 0; i < 48; i++) {
    const mx = rng() * 512;
    const my = rng() * 512;
    const mw = 18 + rng() * 46;
    const mh = 8 + rng() * 28;
    sctx.fillStyle = `rgba(196, 189, 174, ${0.06 + rng() * 0.11})`;
    sctx.fillRect(mx, my, mw, mh);
  }
  for (let i = 0; i < 28; i++) {
    const wx = rng() * 512;
    const ww = 6 + rng() * 22;
    const grad = sctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, `rgba(98, 94, 86, ${0.05 + rng() * 0.08})`);
    grad.addColorStop(0.55, 'rgba(98, 94, 86, 0.01)');
    grad.addColorStop(1, `rgba(88, 84, 72, ${0.05 + rng() * 0.07})`);
    sctx.fillStyle = grad;
    sctx.fillRect(wx, 0, ww, 512);
  }
  const c27ChurchStone = {
    map: configureRepeat(new THREE.CanvasTexture(sc), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(sb), false),
  };

  // 2. Semi-coursed weathered buff-grey Sobrarbe tower masonry (tighter 26 courses)
  const c27TowerStone = generateStonePair(
    272,
    {
      mortar: '#a69f92',
      stones: [
        [168, 160, 146],
        [152, 147, 138],
        [178, 170, 155],
        [138, 135, 129],
      ],
    },
    { rows: 26, gap: 2.2, ashlar: true }
  );

  // 3. Heavy rough-hewn overlapping grey Pyrenean stone slabs (losa de piedra)
  const lc = makeCanvas(512, 512);
  const lb = makeCanvas(512, 512);
  const lctx = lc.getContext('2d');
  const lbctx = lb.getContext('2d');
  lctx.fillStyle = '#484947';
  lctx.fillRect(0, 0, 512, 512);
  lbctx.fillStyle = '#303030';
  lbctx.fillRect(0, 0, 512, 512);
  const losaRows = 13;
  const lRowH = 512 / losaRows;
  for (let r = 0; r < losaRows; r++) {
    const ry = r * lRowH;
    let x = -28 + (r % 2) * 24;
    while (x < 540) {
      const lw = 38 + rng() * 38;
      const base = 104 + Math.floor(rng() * 44);
      const warm = Math.floor(rng() * 14);
      const cool = Math.floor(rng() * 10);
      lctx.fillStyle = `rgb(${base + warm},${base + Math.floor(warm * 0.7)},${base + cool})`;
      lctx.fillRect(x, ry, lw - 2.5, lRowH - 2.5);
      lctx.fillStyle = 'rgba(240, 236, 224, 0.14)';
      lctx.fillRect(x + 2, ry + 1, lw - 6, 3);
      lctx.fillStyle = 'rgba(20, 22, 22, 0.55)';
      lctx.fillRect(x, ry + lRowH - 4, lw - 1, 4);
      if (rng() > 0.76) {
        lctx.fillStyle = `rgba(116, 122, 74, ${0.18 + rng() * 0.2})`;
        lctx.fillRect(x + 4 + rng() * 10, ry + 4 + rng() * 8, lw * 0.45, lRowH * 0.45);
      }
      lbctx.fillStyle = `rgb(${155 + Math.floor(rng() * 55)},${155 + Math.floor(rng() * 55)},${155 + Math.floor(rng() * 55)})`;
      lbctx.fillRect(x, ry, lw - 3, lRowH - 4);
      lbctx.fillStyle = '#181818';
      lbctx.fillRect(x, ry + lRowH - 4, lw, 4);
      x += lw;
    }
  }
  const c27LosaMap = configureRepeat(new THREE.CanvasTexture(lc), true);
  const c27LosaBump = configureRepeat(new THREE.CanvasTexture(lb), false);

  // 4. Crisp matte dark charcoal standing-seam zinc/slate roof (restored South nave & annex)
  const zc = makeCanvas(512, 512);
  const zb = makeCanvas(512, 512);
  const zctx = zc.getContext('2d');
  const zbctx = zb.getContext('2d');
  zctx.fillStyle = '#313942';
  zctx.fillRect(0, 0, 512, 512);
  zbctx.fillStyle = '#808080';
  zbctx.fillRect(0, 0, 512, 512);
  const seams = 14;
  const sw = 512 / seams;
  for (let i = 0; i < seams; i++) {
    const sx = i * sw;
    const tone = 0.92 + rng() * 0.16;
    zctx.fillStyle = `rgb(${Math.round(49 * tone)},${Math.round(57 * tone)},${Math.round(66 * tone)})`;
    zctx.fillRect(sx + 2, 0, sw - 4, 512);
    zctx.fillStyle = 'rgba(130, 148, 166, 0.22)';
    zctx.fillRect(sx, 0, 2.5, 512);
    zctx.fillStyle = 'rgba(12, 16, 22, 0.58)';
    zctx.fillRect(sx + sw - 2.5, 0, 2.5, 512);
    zbctx.fillStyle = '#dcdcdc';
    zbctx.fillRect(sx, 0, 3, 512);
    zbctx.fillStyle = '#404040';
    zbctx.fillRect(sx + sw - 3, 0, 3, 512);
  }
  for (let y = 128; y < 512; y += 128) {
    zctx.fillStyle = 'rgba(14, 18, 22, 0.35)';
    zctx.fillRect(0, y, 512, 2);
  }
  const c27ZincMap = configureRepeat(new THREE.CanvasTexture(zc), true);
  const c27ZincBump = configureRepeat(new THREE.CanvasTexture(zb), false);

  // 5. Weathered lime-render plaster for SW sacristy annex
  const apc = makeCanvas(512, 512);
  const apb = makeCanvas(512, 512);
  const apctx = apc.getContext('2d');
  const apbctx = apb.getContext('2d');
  apctx.fillStyle = '#d7ceb9';
  apctx.fillRect(0, 0, 512, 512);
  apbctx.fillStyle = '#808080';
  apbctx.fillRect(0, 0, 512, 512);
  // Subtle underlying rubble ghost bumps
  for (let i = 0; i < 160; i++) {
    const px = rng() * 512;
    const py = rng() * 512;
    const pw = 18 + rng() * 44;
    const ph = 12 + rng() * 24;
    apctx.fillStyle = rng() > 0.5 ? `rgba(182, 171, 150, ${0.04 + rng() * 0.06})` : `rgba(232, 225, 210, ${0.04 + rng() * 0.06})`;
    apctx.fillRect(px, py, pw, ph);
    const bv = 112 + Math.floor(rng() * 34);
    apbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    apbctx.fillRect(px, py, pw, ph);
  }
  // Organic warm/cool plaster mottling
  for (let i = 0; i < 90; i++) {
    const cx = rng() * 512;
    const cy = rng() * 512;
    const rad = 24 + rng() * 72;
    const g = apctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
    if (rng() > 0.45) {
      g.addColorStop(0, `rgba(176, 162, 138, ${0.08 + rng() * 0.08})`);
    } else {
      g.addColorStop(0, `rgba(148, 146, 138, ${0.06 + rng() * 0.08})`);
    }
    g.addColorStop(1, 'rgba(215, 206, 185, 0)');
    apctx.fillStyle = g;
    apctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
  }
  // Subtle lower dampness wash
  const dampGrad = apctx.createLinearGradient(0, 340, 0, 512);
  dampGrad.addColorStop(0, 'rgba(116, 110, 94, 0)');
  dampGrad.addColorStop(1, 'rgba(108, 102, 86, 0.24)');
  apctx.fillStyle = dampGrad;
  apctx.fillRect(0, 340, 512, 172);
  // Fine plaster speckles
  for (let i = 0; i < 1400; i++) {
    apctx.fillStyle = rng() > 0.5 ? 'rgba(98,90,78,0.08)' : 'rgba(244,238,224,0.08)';
    apctx.fillRect(rng() * 512, rng() * 512, 1.8, 1.8);
  }
  const c27AnnexPlasterMap = configureRepeat(new THREE.CanvasTexture(apc), true);
  const c27AnnexPlasterBump = configureRepeat(new THREE.CanvasTexture(apb), false);

  // 6. Finely speckled weathered cut limestone (stringcourses, arch rings, buttress caps, crucero)
  const cc = makeCanvas(256, 256);
  const cctx = cc.getContext('2d');
  cctx.fillStyle = '#c0b8a8';
  cctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 42; i++) {
    cctx.fillStyle = rng() > 0.5 ? 'rgba(155, 146, 130, 0.14)' : 'rgba(222, 214, 198, 0.14)';
    cctx.fillRect(0, rng() * 256, 256, 1 + rng() * 2.5);
  }
  for (let i = 0; i < 1100; i++) {
    const t = rng();
    cctx.fillStyle =
      t < 0.45 ? 'rgba(98, 92, 82, 0.18)' : t < 0.8 ? 'rgba(232, 224, 210, 0.16)' : 'rgba(136, 128, 112, 0.16)';
    const sz = 1 + rng() * 2.4;
    cctx.fillRect(rng() * 256, rng() * 256, sz, sz * (0.7 + rng() * 0.6));
  }
  const c27CutStoneMap = configureRepeat(new THREE.CanvasTexture(cc), true);

  // 7. Weathered antique oak vertical planks (arched West & porch doors)
  const wc = makeCanvas(256, 256);
  const wctx = wc.getContext('2d');
  wctx.fillStyle = '#65574a';
  wctx.fillRect(0, 0, 256, 256);
  const plankCount = 8;
  const plankW = 256 / plankCount;
  for (let p = 0; p < plankCount; p++) {
    const px = p * plankW;
    const shade = 0.88 + rng() * 0.22;
    wctx.fillStyle = `rgb(${Math.round(101 * shade)},${Math.round(87 * shade)},${Math.round(74 * shade)})`;
    wctx.fillRect(px + 1.5, 0, plankW - 3, 256);
    // Fine vertical wood grain streaks
    for (let s = 0; s < 14; s++) {
      wctx.fillStyle = rng() > 0.5 ? 'rgba(42, 34, 28, 0.18)' : 'rgba(155, 138, 118, 0.14)';
      wctx.fillRect(px + 2 + rng() * (plankW - 5), 0, 1 + rng() * 1.4, 256);
    }
    // Dark vertical plank joint
    wctx.fillStyle = 'rgba(28, 22, 18, 0.72)';
    wctx.fillRect(px, 0, 2, 256);
  }
  // Subtle bottom weathering
  const wg = wctx.createLinearGradient(0, 175, 0, 256);
  wg.addColorStop(0, 'rgba(34, 30, 24, 0)');
  wg.addColorStop(1, 'rgba(34, 30, 24, 0.28)');
  wctx.fillStyle = wg;
  wctx.fillRect(0, 175, 256, 81);
  const c27OldWoodMap = configureRepeat(new THREE.CanvasTexture(wc), true);

  // 8. Alpha-cutout climbing vine / autumn ivy card (organic tapering tendrils, clear margins)
  const ic = makeCanvas(256, 256);
  const ictx = ic.getContext('2d');
  ictx.clearRect(0, 0, 256, 256);
  // Stems originate near center-bottom and taper unevenly upward with natural sway
  const stemSpecs = [
    { x0: 118, topY: 16, sway: -18 },
    { x0: 136, topY: 42, sway: 22 },
    { x0: 96, topY: 66, sway: -24 },
    { x0: 160, topY: 88, sway: 20 },
    { x0: 76, topY: 128, sway: -14 },
    { x0: 180, topY: 138, sway: 12 },
  ];
  const vinePaths = [];
  for (let v = 0; v < stemSpecs.length; v++) {
    const spec = stemSpecs[v];
    let vx = spec.x0 + (rng() - 0.5) * 10;
    let vy = 252;
    ictx.strokeStyle = v % 2 === 0 ? '#4e4434' : '#3e372b';
    ictx.lineWidth = 1.8 + rng() * 1.4;
    ictx.beginPath();
    ictx.moveTo(vx, vy);
    const pts = [];
    let steps = 0;
    while (vy > spec.topY && steps < 18) {
      const prog = 1 - (vy - spec.topY) / Math.max(252 - spec.topY, 1);
      vx += (rng() - 0.5) * 20 + (spec.sway * 0.08 * Math.sin(prog * Math.PI * 1.6));
      vx = Math.max(28, Math.min(228, vx));
      vy -= 14 + rng() * 9;
      ictx.lineTo(vx, Math.max(spec.topY, vy));
      pts.push([vx, Math.max(spec.topY, vy), prog]);
      steps++;
    }
    ictx.stroke();
    vinePaths.push(pts);
  }
  const leafColors = ['#435531', '#4d5d36', '#5a683b', '#6d5336', '#7b5b39', '#5a4a33'];
  for (const pts of vinePaths) {
    for (const [bx, by, prog] of pts) {
      // Fewer, smaller leaves near top tip for a soft feathered natural silhouette
      const spread = (1 - prog * 0.55) * 26 + 8;
      const cluster = Math.max(2, Math.round((1 - prog * 0.45) * (4 + rng() * 5)));
      for (let l = 0; l < cluster; l++) {
        const lx = bx + (rng() - 0.5) * spread * 1.3;
        const ly = by + (rng() - 0.5) * spread * 0.85;
        if (lx < 16 || lx > 240 || ly < 12) continue;
        const rx = (3.8 + rng() * 4.4) * (1 - prog * 0.25);
        const ry = (2.6 + rng() * 3.2) * (1 - prog * 0.25);
        ictx.save();
        ictx.translate(lx, ly);
        ictx.rotate(rng() * Math.PI * 2);
        ictx.fillStyle = leafColors[Math.floor(rng() * leafColors.length)];
        ictx.beginPath();
        ictx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ictx.fill();
        ictx.restore();
      }
    }
  }
  const c27IvyCardMap = new THREE.CanvasTexture(ic);
  c27IvyCardMap.colorSpace = THREE.SRGBColorSpace;
  c27IvyCardMap.anisotropy = 4;

  // 9. Lush wild Pyrenean cemetery meadow grass (512x512 repeating, subtle yellow/cream specks)
  const gc = makeCanvas(512, 512);
  const gctx = gc.getContext('2d');
  gctx.fillStyle = '#4a6c2c';
  gctx.fillRect(0, 0, 512, 512);
  const grassPatchCols = ['rgba(59, 89, 34, 0.34)', 'rgba(93, 129, 55, 0.30)', 'rgba(102, 133, 60, 0.26)'];
  for (let i = 0; i < 120; i++) {
    const px = rng() * 512;
    const py = rng() * 512;
    const pr = 18 + rng() * 48;
    const col = grassPatchCols[Math.floor(rng() * grassPatchCols.length)];
    for (const ox of [-512, 0, 512]) {
      for (const oy of [-512, 0, 512]) {
        if (px + ox < -pr || px + ox > 512 + pr || py + oy < -pr || py + oy > 512 + pr) continue;
        const grad = gctx.createRadialGradient(px + ox, py + oy, 2, px + ox, py + oy, pr);
        grad.addColorStop(0, col);
        grad.addColorStop(1, 'rgba(74, 108, 44, 0)');
        gctx.fillStyle = grad;
        gctx.beginPath();
        gctx.arc(px + ox, py + oy, pr, 0, Math.PI * 2);
        gctx.fill();
      }
    }
  }
  const bladeColors = ['#3b5922', '#476928', '#567a32', '#64893a', '#709242', '#334e1d'];
  gctx.lineCap = 'round';
  for (let i = 0; i < 3000; i++) {
    const bx = rng() * 512;
    const by = rng() * 512;
    const ang = -Math.PI * 0.5 + (rng() - 0.5) * 1.4;
    const len = 4 + rng() * 9;
    gctx.strokeStyle = bladeColors[Math.floor(rng() * bladeColors.length)];
    gctx.lineWidth = 0.8 + rng() * 0.9;
    gctx.beginPath();
    gctx.moveTo(bx, by);
    gctx.lineTo(bx + Math.cos(ang) * len, by + Math.sin(ang) * len);
    gctx.stroke();
  }
  for (let i = 0; i < 55; i++) {
    const fx = rng() * 512;
    const fy = rng() * 512;
    gctx.fillStyle = rng() > 0.42 ? '#d9c84a' : '#ece7cc';
    gctx.beginPath();
    gctx.arc(fx, fy, 1.3 + rng() * 1.3, 0, Math.PI * 2);
    gctx.fill();
  }
  const c27CemeteryGrassMap = configureRepeat(new THREE.CanvasTexture(gc), true);

  // 10. Weathered pale grey-beige cement render for tombs & family mausoleums (256x256)
  const tpc = makeCanvas(256, 256);
  const tpb = makeCanvas(256, 256);
  const tpctx = tpc.getContext('2d');
  const tpbctx = tpb.getContext('2d');
  tpctx.fillStyle = '#c2c0b8';
  tpctx.fillRect(0, 0, 256, 256);
  tpbctx.fillStyle = '#808080';
  tpbctx.fillRect(0, 0, 256, 256);
  // Subtle dampness & mottled weathering patches
  for (let i = 0; i < 56; i++) {
    const cx = rng() * 256;
    const cy = rng() * 256;
    const r = 14 + rng() * 38;
    const pg = tpctx.createRadialGradient(cx, cy, 2, cx, cy, r);
    const tone = rng();
    if (tone < 0.45) pg.addColorStop(0, 'rgba(138, 138, 128, 0.24)');
    else if (tone < 0.78) pg.addColorStop(0, 'rgba(208, 206, 198, 0.22)');
    else pg.addColorStop(0, 'rgba(116, 122, 102, 0.16)');
    pg.addColorStop(1, 'rgba(194, 192, 184, 0)');
    tpctx.fillStyle = pg;
    tpctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  // Soft rising greenish-grey moss/damp staining near bottom edge
  const mossGrad = tpctx.createLinearGradient(0, 178, 0, 256);
  mossGrad.addColorStop(0, 'rgba(96, 102, 84, 0)');
  mossGrad.addColorStop(1, 'rgba(84, 90, 72, 0.34)');
  tpctx.fillStyle = mossGrad;
  tpctx.fillRect(0, 178, 256, 78);
  // Fine sand-plaster grain + matching bump
  for (let i = 0; i < 2400; i++) {
    const gx = rng() * 256;
    const gy = rng() * 256;
    const a = 0.05 + rng() * 0.09;
    tpctx.fillStyle = rng() > 0.5 ? `rgba(232, 230, 222, ${a})` : `rgba(88, 86, 78, ${a})`;
    tpctx.fillRect(gx, gy, 1.5, 1.5);
    const bv = rng() > 0.5 ? 136 + Math.floor(rng() * 44) : 84 + Math.floor(rng() * 38);
    tpbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    tpbctx.fillRect(gx, gy, 1.5, 1.5);
  }
  const c27TombPlasterMap = configureRepeat(new THREE.CanvasTexture(tpc), true);
  const c27TombPlasterBump = configureRepeat(new THREE.CanvasTexture(tpb), false);

  // 11. Weathered pale grey-tan corrugated/barrel roof tiles for niches & low crypts (256x256)
  const trc = makeCanvas(256, 256);
  const trb = makeCanvas(256, 256);
  const trctx = trc.getContext('2d');
  const trbctx = trb.getContext('2d');
  trctx.fillStyle = '#52524c';
  trctx.fillRect(0, 0, 256, 256);
  trbctx.fillStyle = '#303030';
  trbctx.fillRect(0, 0, 256, 256);
  const tileRibW = 256 / 12;
  for (let col = 0; col < 12; col++) {
    const x0 = col * tileRibW;
    const gCol = trctx.createLinearGradient(x0, 0, x0 + tileRibW, 0);
    const vOff = Math.floor((rng() - 0.5) * 14);
    gCol.addColorStop(0.0, '#52524c');
    gCol.addColorStop(0.24, `rgb(${141 + vOff},${140 + vOff},${132 + vOff})`);
    gCol.addColorStop(0.50, `rgb(${167 + vOff},${164 + vOff},${154 + vOff})`);
    gCol.addColorStop(0.76, `rgb(${132 + vOff},${130 + vOff},${122 + vOff})`);
    gCol.addColorStop(1.0, '#50504a');
    trctx.fillStyle = gCol;
    trctx.fillRect(x0, 0, tileRibW + 0.5, 256);

    const gBump = trbctx.createLinearGradient(x0, 0, x0 + tileRibW, 0);
    gBump.addColorStop(0.0, '#2c2c2c');
    gBump.addColorStop(0.50, '#dcdcdc');
    gBump.addColorStop(1.0, '#2c2c2c');
    trbctx.fillStyle = gBump;
    trbctx.fillRect(x0, 0, tileRibW + 0.5, 256);
  }
  for (let y = 42; y < 256; y += 42) {
    trctx.fillStyle = 'rgba(42, 42, 38, 0.55)';
    trctx.fillRect(0, y, 256, 4);
    trctx.fillStyle = 'rgba(205, 200, 188, 0.24)';
    trctx.fillRect(0, y - 2, 256, 2);
    trbctx.fillStyle = '#181818';
    trbctx.fillRect(0, y, 256, 3);
  }
  for (let i = 0; i < 65; i++) {
    trctx.fillStyle = rng() > 0.4 ? `rgba(116, 122, 92, ${0.08 + rng() * 0.14})` : `rgba(82, 80, 74, ${0.10 + rng() * 0.12})`;
    trctx.beginPath();
    trctx.ellipse(rng() * 256, rng() * 256, 4 + rng() * 11, 3 + rng() * 7, rng() * Math.PI, 0, Math.PI * 2);
    trctx.fill();
  }
  const c27TombTileRoofMap = configureRepeat(new THREE.CanvasTexture(trc), true);
  const c27TombTileRoofBump = configureRepeat(new THREE.CanvasTexture(trb), false);

  // 12. Non-repeating weathered pale marble inscription plaque (256x320)
  const mpc = makeCanvas(256, 320);
  const mpctx = mpc.getContext('2d');
  mpctx.fillStyle = '#d8d7d2';
  mpctx.fillRect(0, 0, 256, 320);
  // Subtle grey marble veins
  mpctx.lineCap = 'round';
  for (let i = 0; i < 16; i++) {
    let vx = rng() * 256;
    let vy = rng() * 320;
    mpctx.strokeStyle = `rgba(166, 168, 165, ${0.22 + rng() * 0.25})`;
    mpctx.lineWidth = 0.9 + rng() * 2.1;
    mpctx.beginPath();
    mpctx.moveTo(vx, vy);
    for (let s = 0; s < 6; s++) {
      vx += (rng() - 0.35) * 44;
      vy += (rng() - 0.18) * 38;
      mpctx.lineTo(vx, vy);
    }
    mpctx.stroke();
  }
  // Soft weathered vignette
  const mVig = mpctx.createRadialGradient(128, 160, 60, 128, 160, 195);
  mVig.addColorStop(0, 'rgba(216,215,210,0)');
  mVig.addColorStop(1, 'rgba(110,112,108,0.22)');
  mpctx.fillStyle = mVig;
  mpctx.fillRect(0, 0, 256, 320);
  // Thin recessed dark-grey border molding
  mpctx.strokeStyle = '#737570';
  mpctx.lineWidth = 7;
  mpctx.strokeRect(18, 20, 220, 280);
  mpctx.strokeStyle = '#b4b5af';
  mpctx.lineWidth = 2;
  mpctx.strokeRect(24, 26, 208, 268);
  // Classic carved Latin cross emblem near upper center
  mpctx.fillStyle = '#626460';
  mpctx.fillRect(123, 56, 10, 64);
  mpctx.fillRect(104, 74, 48, 10);
  // Four subtle faded weathered horizontal engraved lines (no legible names)
  const lineWidths = [118, 146, 98, 72];
  for (let i = 0; i < lineWidths.length; i++) {
    const lw = lineWidths[i];
    const ly = 160 + i * 26;
    mpctx.fillStyle = i % 2 === 0 ? 'rgba(92, 94, 90, 0.44)' : 'rgba(104, 106, 102, 0.34)';
    mpctx.fillRect(128 - lw * 0.5, ly, lw, 4.5);
  }
  const c27TombMarblePlaqueMap = new THREE.CanvasTexture(mpc);
  c27TombMarblePlaqueMap.colorSpace = THREE.SRGBColorSpace;
  c27TombMarblePlaqueMap.anisotropy = 4;

  return {
    c27ChurchStone,
    c27TowerStone,
    c27LosaRoof: { map: c27LosaMap, bumpMap: c27LosaBump },
    c27DarkZincRoof: { map: c27ZincMap, bumpMap: c27ZincBump },
    c27CutStone: new THREE.MeshStandardMaterial({
      map: c27CutStoneMap,
      color: 0xffffff,
      roughness: 0.86,
      metalness: 0.02,
    }),
    c27WhitePlaster: new THREE.MeshStandardMaterial({
      color: 0xedeae1,
      roughness: 0.90,
      metalness: 0.0,
      side: THREE.DoubleSide,
    }),
    c27AnnexPlaster: new THREE.MeshStandardMaterial({
      map: c27AnnexPlasterMap,
      bumpMap: c27AnnexPlasterBump,
      bumpScale: 0.035,
      color: 0xffffff,
      roughness: 0.92,
      metalness: 0.0,
      side: THREE.DoubleSide,
    }),
    c27OldWood: new THREE.MeshStandardMaterial({
      map: c27OldWoodMap,
      color: 0xffffff,
      roughness: 0.90,
      metalness: 0.02,
    }),
    c27BronzeBell: new THREE.MeshStandardMaterial({
      color: 0xa2987e,
      roughness: 0.36,
      metalness: 0.60,
    }),
    c27IvyCard: new THREE.MeshStandardMaterial({
      map: c27IvyCardMap,
      alphaTest: 0.32,
      side: THREE.DoubleSide,
      roughness: 0.90,
      metalness: 0.0,
    }),
    c27IvyGreen: new THREE.MeshStandardMaterial({
      color: 0x455832,
      roughness: 0.92,
      metalness: 0.0,
    }),
    c27IvyRust: new THREE.MeshStandardMaterial({
      color: 0x6d5235,
      roughness: 0.92,
      metalness: 0.0,
    }),
    c27CemeteryGrass: new THREE.MeshStandardMaterial({
      map: c27CemeteryGrassMap,
      roughness: 0.96,
      metalness: 0.0,
      side: THREE.DoubleSide,
    }),
    c27TombPlaster: new THREE.MeshStandardMaterial({
      map: c27TombPlasterMap,
      bumpMap: c27TombPlasterBump,
      bumpScale: 0.04,
      roughness: 0.93,
      metalness: 0.01,
      side: THREE.DoubleSide,
    }),
    c27TombTileRoof: new THREE.MeshStandardMaterial({
      map: c27TombTileRoofMap,
      bumpMap: c27TombTileRoofBump,
      bumpScale: 0.11,
      roughness: 0.90,
      metalness: 0.02,
      side: THREE.DoubleSide,
    }),
    c27TombMarblePlaque: new THREE.MeshStandardMaterial({
      map: c27TombMarblePlaqueMap,
      roughness: 0.55,
      metalness: 0.04,
    }),
    c27TombWhiteStone: new THREE.MeshStandardMaterial({
      color: 0xdcdad2,
      roughness: 0.85,
      metalness: 0.01,
    }),
    c27TombGreyStone: new THREE.MeshStandardMaterial({
      color: 0x8a8c88,
      roughness: 0.89,
      metalness: 0.02,
    }),
    c27RustIron: new THREE.MeshStandardMaterial({
      color: 0x452d22,
      roughness: 0.78,
      metalness: 0.42,
    }),
  };
}

/**
 * Generates procedural architectural textures for Casa C-10 (C/ Única, nº 6, 1894):
 * warm golden limestone, limewashed North gable masonry, weathered grey-ochre stone,
 * blue-grey/ochre cobble annex masonry, aged terracotta barrel tiles, dark corrugated
 * annex roofing, ribbed pale-grey metal garage gate, rolled shutter, wooden doors,
 * bright-green ornamental terrace grass cards, brushed stainless flue, and loggia plaster.
 */
function createC10Materials() {
  const rng = mulberry32(101894);
  const sz = 512;

  // 1. Warm golden-buff / pale limestone coursed Sobrarbe rubble (East & South facades)
  const c10WarmLimestone = generateStonePair(
    10181,
    {
      mortar: '#b8ae9c',
      stones: [
        [178, 166, 144],
        [160, 148, 128],
        [194, 182, 158],
        [142, 132, 114],
      ],
    },
    { rows: 22, gap: 2.3, ashlar: false }
  );

  // 2. Patchy pale cream-white limewash over exposed stone rubble (North gable of tall house)
  const c10LimewashStone = generateStonePair(
    10182,
    {
      mortar: '#c8c1b4',
      stones: [
        [168, 162, 148],
        [186, 180, 166],
        [148, 144, 134],
        [202, 196, 184],
      ],
    },
    { rows: 22, gap: 2.4, ashlar: false }
  );
  const lwCtx = c10LimewashStone.map.image.getContext('2d');
  for (let i = 0; i < 28; i++) {
    const cx = rng() * sz;
    const cy = rng() * sz;
    const rx = 38 + rng() * 96;
    const ry = 28 + rng() * 78;
    const g = lwCtx.createRadialGradient(cx, cy, 8, cx, cy, Math.max(rx, ry));
    g.addColorStop(0.0, `rgba(217,211,198,${0.48 + rng() * 0.34})`);
    g.addColorStop(0.65, `rgba(217,211,198,${0.22 + rng() * 0.2})`);
    g.addColorStop(1.0, 'rgba(217,211,198,0)');
    lwCtx.fillStyle = g;
    lwCtx.fillRect(cx - rx, cy - ry, rx * 2, ry * 2);
  }
  c10LimewashStone.map.needsUpdate = true;

  // 3. Aged grey-ochre Sobrarbe rubble stone (part2 terrace & part3 North wall)
  const c10WeatheredStone = generateStonePair(
    10183,
    {
      mortar: '#746e63',
      stones: [
        [126, 118, 104],
        [148, 136, 116],
        [102, 98, 90],
        [162, 148, 122],
      ],
    },
    { rows: 20, gap: 2.6, ashlar: false }
  );

  // 4. Rugged blue-grey & ochre river-cobble/slate stone masonry (part1 garage annex)
  const c10AnnexStone = generateStonePair(
    10184,
    {
      mortar: '#888984',
      stones: [
        [96, 104, 110],
        [132, 126, 112],
        [76, 82, 88],
        [156, 142, 118],
      ],
    },
    { rows: 16, gap: 3.0, ashlar: false }
  );

  // 5. Warm aged terracotta/tan Pyrenean barrel tiles (teja árabe)
  const crc = makeCanvas(sz, sz);
  const crb = makeCanvas(sz, sz);
  const crctx = crc.getContext('2d');
  const crbctx = crb.getContext('2d');
  crctx.fillStyle = '#7c5338';
  crctx.fillRect(0, 0, sz, sz);
  crbctx.fillStyle = '#383838';
  crbctx.fillRect(0, 0, sz, sz);
  const tCols = 16;
  const tRows = 12;
  const tw = sz / tCols;
  const th = sz / tRows;
  const tPal = [
    [164, 110, 75], // #a46e4b
    [182, 132, 94], // #b6845e
    [138, 91, 62],  // #8a5b3e
    [172, 122, 86],
    [148, 104, 72],
  ];
  for (let r = 0; r < tRows; r++) {
    for (let c = 0; c < tCols; c++) {
      const tx = c * tw;
      const ty = r * th;
      const b = tPal[Math.floor(rng() * tPal.length)];
      const sh = 0.88 + rng() * 0.22;
      const R = Math.round(b[0] * sh);
      const G = Math.round(b[1] * sh);
      const B = Math.round(b[2] * sh);
      const g = crctx.createLinearGradient(tx, 0, tx + tw, 0);
      g.addColorStop(0.0, `rgb(${Math.max(0, R - 28)},${Math.max(0, G - 24)},${Math.max(0, B - 20)})`);
      g.addColorStop(0.35, `rgb(${Math.min(255, R + 20)},${Math.min(255, G + 16)},${Math.min(255, B + 12)})`);
      g.addColorStop(0.7, `rgb(${R},${G},${B})`);
      g.addColorStop(1.0, `rgb(${Math.max(0, R - 34)},${Math.max(0, G - 28)},${Math.max(0, B - 22)})`);
      crctx.fillStyle = g;
      crctx.fillRect(tx, ty, tw + 0.5, th - 2.5);
      crctx.fillStyle = 'rgba(26,16,10,0.52)';
      crctx.fillRect(tx, ty + th - 3.5, tw + 0.5, 3.5);
      if (rng() > 0.8) {
        crctx.fillStyle = `rgba(136,138,104,${0.12 + rng() * 0.14})`;
        crctx.fillRect(tx + 4, ty + 4, tw * 0.45, th * 0.45);
      }
      const bg = crbctx.createLinearGradient(tx, 0, tx + tw, 0);
      bg.addColorStop(0.0, '#222222');
      bg.addColorStop(0.4, '#e6e6e6');
      bg.addColorStop(1.0, '#222222');
      crbctx.fillStyle = bg;
      crbctx.fillRect(tx, ty, tw, th - 2);
      crbctx.fillStyle = '#181818';
      crbctx.fillRect(tx, ty + th - 2.5, tw, 2.5);
    }
  }
  const c10ClayRoof = {
    map: configureRepeat(new THREE.CanvasTexture(crc), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(crb), false),
  };

  // 6. Dark weathered charcoal corrugated/slate roofing (part1 garage annex)
  const arc = makeCanvas(sz, sz);
  const arb = makeCanvas(sz, sz);
  const arctx = arc.getContext('2d');
  const arbctx = arb.getContext('2d');
  arctx.fillStyle = '#3f4144';
  arctx.fillRect(0, 0, sz, sz);
  arbctx.fillStyle = '#303030';
  arbctx.fillRect(0, 0, sz, sz);
  for (let x = 0; x < sz; x += 24) {
    const g = arctx.createLinearGradient(x, 0, x + 24, 0);
    g.addColorStop(0.0, '#282a2c');
    g.addColorStop(0.32, '#5a5d60');
    g.addColorStop(0.66, '#434648');
    g.addColorStop(1.0, '#252729');
    arctx.fillStyle = g;
    arctx.fillRect(x, 0, 24, sz);
    const bg = arbctx.createLinearGradient(x, 0, x + 24, 0);
    bg.addColorStop(0.0, '#202020');
    bg.addColorStop(0.4, '#d8d8d8');
    bg.addColorStop(1.0, '#202020');
    arbctx.fillStyle = bg;
    arbctx.fillRect(x, 0, 24, sz);
  }
  for (let i = 0; i < 85; i++) {
    arctx.fillStyle = `rgba(116,124,94,${0.08 + rng() * 0.14})`;
    arctx.fillRect(rng() * sz, rng() * sz, 10 + rng() * 18, 6 + rng() * 14);
  }
  const c10DarkAnnexRoof = {
    map: configureRepeat(new THREE.CanvasTexture(arc), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(arb), false),
  };

  // 7. Pale cool-grey vertically ribbed metal garage gate (part1)
  const mgc = makeCanvas(256, 256);
  const mgctx = mgc.getContext('2d');
  mgctx.fillStyle = '#b8bcc0';
  mgctx.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 14) {
    const g = mgctx.createLinearGradient(x, 0, x + 14, 0);
    g.addColorStop(0.0, '#8d9196');
    g.addColorStop(0.3, '#cfd3d7');
    g.addColorStop(0.75, '#b2b6ba');
    g.addColorStop(1.0, '#7c8085');
    mgctx.fillStyle = g;
    mgctx.fillRect(x, 0, 14, 256);
  }
  mgctx.strokeStyle = 'rgba(54,58,62,0.45)';
  mgctx.lineWidth = 5;
  mgctx.strokeRect(2, 2, 252, 252);
  const c10MetalGateTex = new THREE.CanvasTexture(mgc);
  c10MetalGateTex.colorSpace = THREE.SRGBColorSpace;

  // 8. Warm medium-brown horizontal-slat rolled shutter
  const rsc = makeCanvas(128, 256);
  const rsctx = rsc.getContext('2d');
  rsctx.fillStyle = '#7d5034';
  rsctx.fillRect(0, 0, 128, 256);
  for (let y = 0; y < 256; y += 12) {
    rsctx.fillStyle = '#8b5c3e';
    rsctx.fillRect(0, y + 1, 128, 8.5);
    rsctx.fillStyle = 'rgba(42,24,12,0.52)';
    rsctx.fillRect(0, y + 10, 128, 2);
  }
  const c10RolledShutterTex = configureRepeat(new THREE.CanvasTexture(rsc), true);

  // 9. Warm chestnut-brown main wooden entrance door with decorative upper X/diamond glass pane
  const mdc = makeCanvas(256, 384);
  const mdctx = mdc.getContext('2d');
  mdctx.fillStyle = '#7a4b2d';
  mdctx.fillRect(0, 0, 256, 384);
  for (let i = 0; i < 8; i++) {
    const t = 0.9 + rng() * 0.2;
    mdctx.fillStyle = `rgb(${Math.round(122 * t)},${Math.round(75 * t)},${Math.round(45 * t)})`;
    mdctx.fillRect(i * 32 + 1, 0, 30, 384);
    mdctx.fillStyle = 'rgba(34,18,8,0.48)';
    mdctx.fillRect(i * 32 + 30.5, 0, 1.5, 384);
  }
  // Recessed outer border
  mdctx.strokeStyle = 'rgba(48,26,12,0.58)';
  mdctx.lineWidth = 10;
  mdctx.strokeRect(18, 20, 220, 344);
  // Decorative diamond/X glass pane in upper center
  mdctx.fillStyle = '#262d34';
  mdctx.fillRect(68, 48, 120, 118);
  mdctx.strokeStyle = '#6c3f24';
  mdctx.lineWidth = 10;
  mdctx.strokeRect(68, 48, 120, 118);
  mdctx.beginPath();
  mdctx.moveTo(68, 48);
  mdctx.lineTo(188, 166);
  mdctx.moveTo(188, 48);
  mdctx.lineTo(68, 166);
  mdctx.moveTo(128, 48);
  mdctx.lineTo(188, 107);
  mdctx.lineTo(128, 166);
  mdctx.lineTo(68, 107);
  mdctx.closePath();
  mdctx.stroke();
  const c10MainDoorTex = new THREE.CanvasTexture(mdc);
  c10MainDoorTex.colorSpace = THREE.SRGBColorSpace;

  // 10. Rustic brown vertical-plank barn/garage door (part3 North wall)
  const bdc = makeCanvas(256, 256);
  const bdctx = bdc.getContext('2d');
  bdctx.fillStyle = '#7a4c2e';
  bdctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 9; i++) {
    const t = 0.88 + rng() * 0.24;
    bdctx.fillStyle = `rgb(${Math.round(122 * t)},${Math.round(76 * t)},${Math.round(46 * t)})`;
    bdctx.fillRect(i * (256 / 9) + 1, 0, 256 / 9 - 2.2, 256);
    bdctx.fillStyle = 'rgba(32,18,10,0.48)';
    bdctx.fillRect((i + 1) * (256 / 9) - 1.4, 0, 1.4, 256);
  }
  const c10BarnDoorTex = new THREE.CanvasTexture(bdc);
  c10BarnDoorTex.colorSpace = THREE.SRGBColorSpace;

  // 11. Bright lush spring-green upright spiky ornamental grass/iris alpha-cutout card
  const tgc = makeCanvas(256, 256);
  const tgctx = tgc.getContext('2d');
  tgctx.clearRect(0, 0, 256, 256);
  const gColors = ['#72b82e', '#8cd13b', '#4d8c1e', '#64a828', '#96da46'];
  for (let i = 0; i < 62; i++) {
    const bx = 6 + rng() * 244;
    const bw = 5 + rng() * 7;
    const tipX = bx + (rng() - 0.5) * 46;
    const tipY = 10 + rng() * 95;
    tgctx.fillStyle = gColors[Math.floor(rng() * gColors.length)];
    tgctx.beginPath();
    tgctx.moveTo(bx - bw * 0.5, 256);
    tgctx.quadraticCurveTo(bx + (tipX - bx) * 0.45, (256 + tipY) * 0.5, tipX, tipY);
    tgctx.quadraticCurveTo(bx + (tipX - bx) * 0.55 + bw * 0.4, (256 + tipY) * 0.5, bx + bw * 0.5, 256);
    tgctx.closePath();
    tgctx.fill();
  }
  const c10TerraceGrassTex = new THREE.CanvasTexture(tgc);
  c10TerraceGrassTex.colorSpace = THREE.SRGBColorSpace;

  // 12. Weathered rough-hewn aged timber beam for North street bench (horizontal grain + cracks + mossy patina)
  const btc = makeCanvas(512, 128);
  const btctx = btc.getContext('2d');
  const btbc = makeCanvas(512, 128);
  const btbctx = btbc.getContext('2d');
  btctx.fillStyle = '#7a634b';
  btctx.fillRect(0, 0, 512, 128);
  btbctx.fillStyle = '#808080';
  btbctx.fillRect(0, 0, 512, 128);

  // Broad weathered silvery-brown / warm-tan fiber streaks
  const woodTones = ['#96826b', '#84694a', '#6d563f', '#8e7861', '#634c36'];
  for (let i = 0; i < 48; i++) {
    const y = rng() * 128;
    const h = 2 + rng() * 7;
    btctx.fillStyle = woodTones[Math.floor(rng() * woodTones.length)];
    btctx.globalAlpha = 0.25 + rng() * 0.32;
    btctx.fillRect(0, y, 512, h);
    const bv = Math.round(105 + rng() * 65);
    btbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    btbctx.globalAlpha = 0.28;
    btbctx.fillRect(0, y, 512, h);
  }
  btctx.globalAlpha = 1.0;
  btbctx.globalAlpha = 1.0;

  // Dense horizontal wood-grain lines
  for (let i = 0; i < 160; i++) {
    const y0 = rng() * 128;
    const amp = 1.2 + rng() * 2.4;
    const freq = 0.012 + rng() * 0.022;
    const ph = rng() * Math.PI * 2;
    const dark = rng() < 0.55;
    btctx.strokeStyle = dark ? 'rgba(56,39,24,0.42)' : 'rgba(176,158,136,0.28)';
    btctx.lineWidth = 0.6 + rng() * 1.1;
    btbctx.strokeStyle = dark ? 'rgba(55,55,55,0.5)' : 'rgba(205,205,205,0.35)';
    btbctx.lineWidth = btctx.lineWidth;
    btctx.beginPath();
    btbctx.beginPath();
    for (let x = 0; x <= 512; x += 16) {
      const yy = y0 + Math.sin(x * freq + ph) * amp;
      if (x === 0) {
        btctx.moveTo(x, yy);
        btbctx.moveTo(x, yy);
      } else {
        btctx.lineTo(x, yy);
        btbctx.lineTo(x, yy);
      }
    }
    btctx.stroke();
    btbctx.stroke();
  }

  // Lengthwise dark drying cracks/splits
  for (let i = 0; i < 14; i++) {
    const sx = rng() * 440;
    const sw = 40 + rng() * 190;
    const sy = 8 + rng() * 112;
    btctx.strokeStyle = '#352619';
    btctx.lineWidth = 1.0 + rng() * 1.6;
    btbctx.strokeStyle = '#181818';
    btbctx.lineWidth = btctx.lineWidth + 0.6;
    btctx.beginPath();
    btbctx.beginPath();
    btctx.moveTo(sx, sy);
    btbctx.moveTo(sx, sy);
    let cy = sy;
    for (let x = sx + 16; x <= Math.min(512, sx + sw); x += 16) {
      cy += (rng() - 0.5) * 2.2;
      btctx.lineTo(x, cy);
      btbctx.lineTo(x, cy);
    }
    btctx.stroke();
    btbctx.stroke();
  }

  // Organic timber knots
  for (let i = 0; i < 4; i++) {
    const kx = 48 + rng() * 416;
    const ky = 20 + rng() * 88;
    const rx = 8 + rng() * 10;
    const ry = 4 + rng() * 5;
    btctx.fillStyle = 'rgba(54,37,23,0.68)';
    btctx.beginPath();
    btctx.ellipse(kx, ky, rx, ry, (rng() - 0.5) * 0.25, 0, Math.PI * 2);
    btctx.fill();
    btbctx.fillStyle = '#303030';
    btbctx.beginPath();
    btbctx.ellipse(kx, ky, rx, ry, 0, 0, Math.PI * 2);
    btbctx.fill();
  }

  // Subtle olive-moss patina patches matching real Street View beam
  for (let i = 0; i < 20; i++) {
    const mx = rng() * 512;
    const my = rng() * 128;
    const mr = 10 + rng() * 26;
    const grad = btctx.createRadialGradient(mx, my, 2, mx, my, mr);
    grad.addColorStop(0, 'rgba(82, 95, 48, 0.36)');
    grad.addColorStop(1, 'rgba(82, 95, 48, 0)');
    btctx.fillStyle = grad;
    btctx.beginPath();
    btctx.ellipse(mx, my, mr * 1.4, mr * 0.65, 0, 0, Math.PI * 2);
    btctx.fill();
  }

  const c10BenchTimberTex = new THREE.CanvasTexture(btc);
  c10BenchTimberTex.wrapS = THREE.RepeatWrapping;
  c10BenchTimberTex.wrapT = THREE.RepeatWrapping;
  c10BenchTimberTex.colorSpace = THREE.SRGBColorSpace;
  c10BenchTimberTex.anisotropy = 4;

  const c10BenchTimberBump = new THREE.CanvasTexture(btbc);
  c10BenchTimberBump.wrapS = THREE.RepeatWrapping;
  c10BenchTimberBump.wrapT = THREE.RepeatWrapping;
  c10BenchTimberBump.anisotropy = 4;

  return {
    c10WarmLimestone,
    c10LimewashStone,
    c10WeatheredStone,
    c10AnnexStone,
    c10ClayRoof,
    c10DarkAnnexRoof,
    c10MetalGate: new THREE.MeshStandardMaterial({
      map: c10MetalGateTex,
      roughness: 0.52,
      metalness: 0.38,
    }),
    c10RolledShutter: new THREE.MeshStandardMaterial({
      map: c10RolledShutterTex,
      roughness: 0.78,
      metalness: 0.04,
    }),
    c10MainDoor: new THREE.MeshStandardMaterial({
      map: c10MainDoorTex,
      roughness: 0.74,
      metalness: 0.03,
    }),
    c10BarnDoor: new THREE.MeshStandardMaterial({
      map: c10BarnDoorTex,
      roughness: 0.84,
      metalness: 0.02,
    }),
    c10TerraceGrass: new THREE.MeshStandardMaterial({
      map: c10TerraceGrassTex,
      alphaTest: 0.35,
      side: THREE.DoubleSide,
      roughness: 0.86,
      metalness: 0.0,
    }),
    c10StainlessFlue: new THREE.MeshStandardMaterial({
      color: 0xd0d4d8,
      roughness: 0.24,
      metalness: 0.84,
    }),
    c10LoggiaPlaster: new THREE.MeshStandardMaterial({
      color: 0xd9cdb8,
      roughness: 0.9,
      metalness: 0.01,
    }),
    c10BenchTimber: new THREE.MeshStandardMaterial({
      map: c10BenchTimberTex,
      bumpMap: c10BenchTimberBump,
      bumpScale: 0.12,
      roughness: 0.94,
      metalness: 0.01,
    }),
    c10BenchTimberEnd: new THREE.MeshStandardMaterial({
      color: 0x4b3826,
      roughness: 0.95,
      metalness: 0.01,
    }),
  };
}

/**
 * Generates village-wide ground & entrance-plot materials:
 * - villageStonePlaza: seamless irregular polygonal pale warm-grey limestone flagstones in lime mortar
 * - villageStoneStreet: matching limestone flagstones with signature central double-row cobble rigola & dusty edges
 * - entranceShortGrass: fresh mowed short Pyrenean spring pasture grass
 * - entranceDryStone: mossy rustic Sobrarbe dry-stone wall masonry
 * - fenceIronMat: dark oxidized charcoal-bronze wrought iron
 */
function createVillageGroundMaterials() {
  const rng = mulberry32(42073);
  const sz = 512;

  const flagPal = [
    [188, 184, 174],
    [202, 197, 186],
    [176, 173, 164],
    [195, 188, 175],
    [168, 167, 161],
  ];

  // Seamless toroidal jittered-Voronoi polygonal flagstone generator
  const gridN = 10;
  const cellW = sz / gridN;
  const pts = [];
  for (let gy = 0; gy < gridN; gy++) {
    for (let gx = 0; gx < gridN; gx++) {
      const col = flagPal[Math.floor(rng() * flagPal.length)];
      const sh = 0.94 + rng() * 0.11;
      pts.push({
        x: (gx + 0.18 + rng() * 0.64) * cellW,
        y: (gy + 0.18 + rng() * 0.64) * cellW,
        r: Math.min(255, Math.round(col[0] * sh)),
        g: Math.min(255, Math.round(col[1] * sh)),
        b: Math.min(255, Math.round(col[2] * sh)),
        bump: Math.round(168 + rng() * 54),
      });
    }
  }

  const plc = makeCanvas(sz, sz);
  const plb = makeCanvas(sz, sz);
  const plctx = plc.getContext('2d');
  const plbctx = plb.getContext('2d');
  const imgD = plctx.createImageData(sz, sz);
  const imgB = plbctx.createImageData(sz, sz);
  const mortarR = 200;
  const mortarG = 194;
  const mortarB = 182;

  for (let y = 0; y < sz; y++) {
    const gy0 = Math.floor(y / cellW);
    for (let x = 0; x < sz; x++) {
      const gx0 = Math.floor(x / cellW);
      let d1 = 1e9;
      let d2 = 1e9;
      let best = pts[0];
      for (let oy = -1; oy <= 1; oy++) {
        const ny = (gy0 + oy + gridN) % gridN;
        for (let ox = -1; ox <= 1; ox++) {
          const nx = (gx0 + ox + gridN) % gridN;
          const p = pts[ny * gridN + nx];
          let dx = x - p.x;
          let dy = y - p.y;
          if (dx > sz * 0.5) dx -= sz;
          else if (dx < -sz * 0.5) dx += sz;
          if (dy > sz * 0.5) dy -= sz;
          else if (dy < -sz * 0.5) dy += sz;
          const d = Math.hypot(dx, dy);
          if (d < d1) {
            d2 = d1;
            d1 = d;
            best = p;
          } else if (d < d2) {
            d2 = d;
          }
        }
      }
      const edge = d2 - d1;
      const grain = (((x * 374761393 + y * 668265263) ^ (x * y)) & 255) / 255 - 0.5;
      let r, g, b, bv;
      if (edge < 2.9) {
        const mg = grain * 14;
        r = mortarR + mg;
        g = mortarG + mg;
        b = mortarB + mg;
        bv = 68 + grain * 18;
      } else {
        const bev = edge < 7.5 ? 0.9 + ((edge - 2.9) / 4.6) * 0.1 : 1.0;
        const sg = grain * 16;
        r = best.r * bev + sg;
        g = best.g * bev + sg;
        b = best.b * bev + sg;
        bv = best.bump * bev + grain * 20;
      }
      const idx = (y * sz + x) * 4;
      imgD.data[idx] = Math.min(255, Math.max(0, Math.round(r)));
      imgD.data[idx + 1] = Math.min(255, Math.max(0, Math.round(g)));
      imgD.data[idx + 2] = Math.min(255, Math.max(0, Math.round(b)));
      imgD.data[idx + 3] = 255;
      const bi = Math.min(255, Math.max(0, Math.round(bv)));
      imgB.data[idx] = bi;
      imgB.data[idx + 1] = bi;
      imgB.data[idx + 2] = bi;
      imgB.data[idx + 3] = 255;
    }
  }
  plctx.putImageData(imgD, 0, 0);
  plbctx.putImageData(imgB, 0, 0);

  // Occasional subtle pale dust / faint moss specks in mortar joints
  for (let i = 0; i < 45; i++) {
    const cx = rng() * sz;
    const cy = rng() * sz;
    const cr = 18 + rng() * 44;
    const grad = plctx.createRadialGradient(cx, cy, 4, cx, cy, cr);
    grad.addColorStop(
      0,
      rng() > 0.4 ? 'rgba(202,196,184,0.12)' : 'rgba(116,120,96,0.08)'
    );
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    plctx.fillStyle = grad;
    plctx.fillRect(cx - cr, cy - cr, cr * 2, cr * 2);
  }

  const plazaMap = configureRepeat(new THREE.CanvasTexture(plc), true);
  const plazaBump = configureRepeat(new THREE.CanvasTexture(plb), false);

  // 2. Street texture: clone plaza flagstones + central double-row cobble drainage channel (rigola)
  const stc = makeCanvas(sz, sz);
  const stb = makeCanvas(sz, sz);
  const stctx = stc.getContext('2d');
  const stbctx = stb.getContext('2d');
  stctx.drawImage(plc, 0, 0);
  stbctx.drawImage(plb, 0, 0);

  // Central recessed mortar channel bed across u in [0.44, 0.56]
  const chX0 = Math.round(sz * 0.44);
  const chW = Math.round(sz * 0.12);
  stctx.fillStyle = '#aba496';
  stctx.fillRect(chX0, 0, chW, sz);
  stbctx.fillStyle = '#585858';
  stbctx.fillRect(chX0, 0, chW, sz);

  // Double-row rectangular limestone sett cobbles flanking center crease u = 0.50
  const settRows = 16;
  const settH = sz / settRows;
  const colW = (chW - 10) * 0.5;
  for (let row = 0; row < settRows; row++) {
    const sy = row * settH + 2;
    for (let side = 0; side < 2; side++) {
      const sx = chX0 + 3 + side * (colW + 4) + (rng() - 0.5) * 2.4;
      const col = flagPal[Math.floor(rng() * flagPal.length)];
      const sh = 0.92 + rng() * 0.14;
      const rr = Math.round(col[0] * sh);
      const gg = Math.round(col[1] * sh);
      const bb = Math.round(col[2] * sh);
      stctx.fillStyle = `rgb(${rr},${gg},${bb})`;
      stctx.beginPath();
      stctx.roundRect(sx, sy, colW, settH - 4, 4);
      stctx.fill();
      const bv = Math.round(160 + rng() * 45);
      stbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      stbctx.beginPath();
      stbctx.roundRect(sx, sy, colW, settH - 4, 4);
      stbctx.fill();
    }
  }
  // Subtle recessed center gutter crease & outer edge kerb shadow
  stctx.fillStyle = 'rgba(92,86,76,0.28)';
  stctx.fillRect(Math.round(sz * 0.5) - 1, 0, 3, sz);
  stctx.fillStyle = 'rgba(96,90,80,0.18)';
  stctx.fillRect(chX0 - 1, 0, 2, sz);
  stctx.fillRect(chX0 + chW - 1, 0, 2, sz);

  // Subtle dusty edge feather shading at u < 0.05 & u > 0.95
  const edgeL = stctx.createLinearGradient(0, 0, sz * 0.065, 0);
  edgeL.addColorStop(0, 'rgba(132,126,112,0.42)');
  edgeL.addColorStop(1, 'rgba(132,126,112,0)');
  stctx.fillStyle = edgeL;
  stctx.fillRect(0, 0, sz * 0.065, sz);
  const edgeR = stctx.createLinearGradient(sz, 0, sz * 0.935, 0);
  edgeR.addColorStop(0, 'rgba(132,126,112,0.42)');
  edgeR.addColorStop(1, 'rgba(132,126,112,0)');
  stctx.fillStyle = edgeR;
  stctx.fillRect(sz * 0.935, 0, sz * 0.065, sz);

  const streetMap = configureRepeat(new THREE.CanvasTexture(stc), true);
  streetMap.wrapS = THREE.ClampToEdgeWrapping;
  streetMap.wrapT = THREE.RepeatWrapping;
  const streetBump = configureRepeat(new THREE.CanvasTexture(stb), false);
  streetBump.wrapS = THREE.ClampToEdgeWrapping;
  streetBump.wrapT = THREE.RepeatWrapping;

  // 3. Fresh mowed short Pyrenean spring pasture grass for entrance meadow
  const sgc = makeCanvas(sz, sz);
  const sgb = makeCanvas(sz, sz);
  const sgctx = sgc.getContext('2d');
  const sgbctx = sgb.getContext('2d');
  sgctx.fillStyle = '#5e8e30';
  sgctx.fillRect(0, 0, sz, sz);
  sgbctx.fillStyle = '#808080';
  sgbctx.fillRect(0, 0, sz, sz);
  for (let i = 0; i < 65; i++) {
    const cx = rng() * sz;
    const cy = rng() * sz;
    const cr = 32 + rng() * 88;
    const g = sgctx.createRadialGradient(cx, cy, 4, cx, cy, cr);
    g.addColorStop(
      0,
      rng() > 0.45 ? 'rgba(116,162,56,0.22)' : 'rgba(72,112,34,0.20)'
    );
    g.addColorStop(1, 'rgba(0,0,0,0)');
    sgctx.fillStyle = g;
    sgctx.fillRect(cx - cr, cy - cr, cr * 2, cr * 2);
  }
  for (let i = 0; i < 9000; i++) {
    const gx = rng() * sz;
    const gy = rng() * sz;
    const t = rng();
    sgctx.fillStyle =
      t > 0.56
        ? 'rgba(136,178,66,0.34)'
        : t > 0.16
        ? 'rgba(74,116,36,0.34)'
        : 'rgba(154,166,80,0.22)';
    sgctx.fillRect(gx, gy, 1.4, 2.2 + rng() * 2.4);
    const bv = Math.round(108 + rng() * 44);
    sgbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    sgbctx.fillRect(gx, gy, 1.5, 2.5);
  }
  for (let i = 0; i < 36; i++) {
    sgctx.fillStyle = rng() > 0.25 ? 'rgba(238,214,82,0.75)' : 'rgba(244,242,232,0.7)';
    sgctx.beginPath();
    sgctx.arc(rng() * sz, rng() * sz, 1.4 + rng() * 1.1, 0, Math.PI * 2);
    sgctx.fill();
  }
  const shortGrassMap = configureRepeat(new THREE.CanvasTexture(sgc), true);
  const shortGrassBump = configureRepeat(new THREE.CanvasTexture(sgb), false);

  // 4. Rustic mossy Sobrarbe dry-stone rubble for West entrance meadow boundary wall
  const entranceDryStone = generateStonePair(
    42099,
    {
      mortar: '#6e685c',
      stones: [
        [162, 156, 144],
        [148, 143, 132],
        [174, 166, 150],
        [136, 132, 122],
        [156, 148, 134],
      ],
    },
    { rows: 11, gap: 2.8, ashlar: false }
  );
  {
    const ec = entranceDryStone.map.image;
    const ectx = ec.getContext('2d');
    for (let i = 0; i < 170; i++) {
      ectx.fillStyle =
        rng() > 0.35 ? 'rgba(104,132,62,0.26)' : 'rgba(154,148,118,0.16)';
      ectx.beginPath();
      ectx.arc(rng() * sz, rng() * sz, 3 + rng() * 9, 0, Math.PI * 2);
      ectx.fill();
    }
    entranceDryStone.map.needsUpdate = true;
  }

  return {
    villageStoneStreet: new THREE.MeshStandardMaterial({
      map: streetMap,
      bumpMap: streetBump,
      bumpScale: 0.055,
      roughness: 0.92,
      metalness: 0.01,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
      side: THREE.DoubleSide,
    }),
    villageStonePlaza: new THREE.MeshStandardMaterial({
      map: plazaMap,
      bumpMap: plazaBump,
      bumpScale: 0.05,
      roughness: 0.93,
      metalness: 0.01,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      side: THREE.DoubleSide,
    }),
    entranceShortGrass: new THREE.MeshStandardMaterial({
      map: shortGrassMap,
      bumpMap: shortGrassBump,
      bumpScale: 0.04,
      roughness: 0.96,
      metalness: 0.0,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
      side: THREE.DoubleSide,
    }),
    entranceDryStone,
    fenceIronMat: new THREE.MeshStandardMaterial({
      color: 0x56524b,
      roughness: 0.62,
      metalness: 0.25,
    }),
    ...(() => {
      // 1. Camino San Vicente rustic stone + dirt road with overgrown grassy wall edges
      const svRng = mulberry32(262401);
      const svSz = 512;
      const svC = makeCanvas(svSz, svSz);
      const svB = makeCanvas(svSz, svSz);
      const svCtx = svC.getContext('2d');
      const svBCtx = svB.getContext('2d');

      // Damp earth & gravel base
      svCtx.fillStyle = '#6f614d';
      svCtx.fillRect(0, 0, svSz, svSz);
      svBCtx.fillStyle = '#4a4a4a';
      svBCtx.fillRect(0, 0, svSz, svSz);

      const earthCols = ['#6f614d', '#7d6e58', '#5e5140', '#84745c'];
      for (let i = 0; i < 420; i++) {
        const ex = svRng() * svSz;
        const ey = svRng() * svSz;
        const er = 8 + svRng() * 26;
        svCtx.fillStyle = earthCols[Math.floor(svRng() * earthCols.length)];
        svCtx.globalAlpha = 0.34;
        for (const oy of [0, -svSz, svSz]) {
          svCtx.beginPath();
          svCtx.arc(ex, ey + oy, er, 0, Math.PI * 2);
          svCtx.fill();
        }
      }
      svCtx.globalAlpha = 1.0;

      // Irregular rustic Pyrenean stones embedded in the center earth (u = 0.14..0.86)
      const stoneCols = ['#a9a295', '#979083', '#b7b0a2', '#878175', '#9e9585'];
      for (let i = 0; i < 230; i++) {
        const u = 0.14 + svRng() * 0.72;
        const cx = u * svSz;
        const cy = svRng() * svSz;
        const rx = 12 + svRng() * 24;
        const ry = 10 + svRng() * 20;
        const rot = (svRng() - 0.5) * Math.PI;
        const sides = 5 + Math.floor(svRng() * 3);
        const col = stoneCols[Math.floor(svRng() * stoneCols.length)];
        const bv = 165 + Math.floor(svRng() * 75);
        const verts = [];
        for (let k = 0; k < sides; k++) {
          const ang = (k / sides) * Math.PI * 2 + rot;
          const jitter = 0.78 + svRng() * 0.38;
          verts.push([Math.cos(ang) * rx * jitter, Math.sin(ang) * ry * jitter]);
        }
        // Fade stone density softly near the grass border
        if ((u < 0.24 || u > 0.76) && svRng() < 0.45) continue;
        for (const oy of [0, -svSz, svSz]) {
          svCtx.beginPath();
          svBCtx.beginPath();
          verts.forEach(([vx, vy], idx) => {
            if (idx === 0) {
              svCtx.moveTo(cx + vx, cy + oy + vy);
              svBCtx.moveTo(cx + vx, cy + oy + vy);
            } else {
              svCtx.lineTo(cx + vx, cy + oy + vy);
              svBCtx.lineTo(cx + vx, cy + oy + vy);
            }
          });
          svCtx.closePath();
          svCtx.fillStyle = col;
          svCtx.fill();
          svCtx.strokeStyle = 'rgba(58, 48, 36, 0.42)';
          svCtx.lineWidth = 2.0;
          svCtx.stroke();

          svBCtx.closePath();
          svBCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
          svBCtx.fill();
        }
      }

      // Moss/grass wisps peeking between center stones
      const grassCols = ['#3b6124', '#4c762e', '#5f8a38', '#2f501c', '#6c9242'];
      for (let i = 0; i < 650; i++) {
        const u = 0.16 + svRng() * 0.68;
        const gx = u * svSz;
        const gy = svRng() * svSz;
        const r = 2.0 + svRng() * 5.0;
        svCtx.fillStyle = grassCols[Math.floor(svRng() * grassCols.length)];
        svCtx.globalAlpha = 0.45;
        for (const oy of [0, -svSz, svSz]) {
          svCtx.beginPath();
          svCtx.arc(gx, gy + oy, r, 0, Math.PI * 2);
          svCtx.fill();
        }
      }
      svCtx.globalAlpha = 1.0;

      // Lush grassy wild fringes along both wall edges (u = 0..0.24 & 0.76..1.0)
      for (let i = 0; i < 1600; i++) {
        const leftSide = i % 2 === 0;
        const tEdge = Math.pow(svRng(), 1.35);
        const wave = 0.04 * Math.sin((i / 1600) * Math.PI * 10);
        const u = leftSide ? tEdge * 0.24 + wave : 1.0 - tEdge * 0.24 - wave;
        const gx = Math.max(0, Math.min(svSz, u * svSz));
        const gy = svRng() * svSz;
        const r = 4.0 + svRng() * 11.0;
        const col = grassCols[Math.floor(svRng() * grassCols.length)];
        const bv = 82 + Math.floor(svRng() * 46);
        for (const oy of [0, -svSz, svSz]) {
          svCtx.fillStyle = col;
          svCtx.beginPath();
          svCtx.arc(gx, gy + oy, r, 0, Math.PI * 2);
          svCtx.fill();
          svBCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
          svBCtx.beginPath();
          svBCtx.arc(gx, gy + oy, r * 0.85, 0, Math.PI * 2);
          svBCtx.fill();
        }
      }

      // Fine grit & mineral speckle
      for (let i = 0; i < 2800; i++) {
        const sx = svRng() * svSz;
        const sy = svRng() * svSz;
        svCtx.fillStyle = svRng() > 0.5 ? 'rgba(240,232,216,0.06)' : 'rgba(28,22,14,0.09)';
        svCtx.fillRect(sx, sy, 1.8, 1.8);
      }

      const svRoadMap = configureRepeat(new THREE.CanvasTexture(svC), true);
      const svRoadBump = configureRepeat(new THREE.CanvasTexture(svB), false);

      // 2. Alpha-cutout wild grass tuft card for wall bases
      const gtc = makeCanvas(256, 256);
      const gtctx = gtc.getContext('2d');
      gtctx.clearRect(0, 0, 256, 256);
      const bladeCols = ['#2f541d', '#446f29', '#5a8734', '#6d9941', '#8e8648'];
      for (let i = 0; i < 86; i++) {
        const bx = 24 + svRng() * 208;
        const by = 252;
        const bh = 85 + svRng() * 145;
        const lean = (svRng() - 0.5) * 95;
        const bw = 4.5 + svRng() * 6.5;
        gtctx.fillStyle = bladeCols[svRng() > 0.9 ? 4 : Math.floor(svRng() * 4)];
        gtctx.beginPath();
        gtctx.moveTo(bx - bw * 0.5, by);
        gtctx.quadraticCurveTo(bx + lean * 0.45, by - bh * 0.55, bx + lean, by - bh);
        gtctx.quadraticCurveTo(bx + lean * 0.52 + bw * 0.35, by - bh * 0.5, bx + bw * 0.5, by);
        gtctx.closePath();
        gtctx.fill();
      }
      const svTuftMap = new THREE.CanvasTexture(gtc);
      svTuftMap.colorSpace = THREE.SRGBColorSpace;
      svTuftMap.anisotropy = 4;

      // 3. Wooden directional signpost textures ("Camino San Vicente")
      const makeSignTex = (arrowDir) => {
        const sc = makeCanvas(512, 160);
        const sctx = sc.getContext('2d');
        sctx.fillStyle = '#3e2c1d';
        sctx.fillRect(0, 0, 512, 160);
        // Subtle horizontal wood grain streaks
        for (let i = 0; i < 42; i++) {
          const gy = svRng() * 160;
          sctx.fillStyle = svRng() > 0.5 ? 'rgba(92, 66, 44, 0.24)' : 'rgba(28, 18, 10, 0.28)';
          sctx.fillRect(0, gy, 512, 1.5 + svRng() * 2.5);
        }
        // Inner cream-oak border frame
        sctx.strokeStyle = '#cdb183';
        sctx.lineWidth = 6;
        sctx.strokeRect(10, 10, 492, 140);
        // Main crisp ivory serif label
        sctx.fillStyle = '#f6ecd6';
        sctx.font = 'bold 44px Georgia, serif';
        sctx.textAlign = 'center';
        sctx.textBaseline = 'middle';
        sctx.fillText('Camino San Vicente', 256, 68);
        // Directional ochre arrow beneath text pointing downhill East
        sctx.strokeStyle = '#d9b578';
        sctx.fillStyle = '#d9b578';
        sctx.lineWidth = 5;
        sctx.lineCap = 'round';
        sctx.lineJoin = 'round';
        const ay = 118;
        sctx.beginPath();
        sctx.moveTo(192, ay);
        sctx.lineTo(320, ay);
        sctx.stroke();
        sctx.beginPath();
        if (arrowDir === 'right') {
          sctx.moveTo(304, ay - 11);
          sctx.lineTo(326, ay);
          sctx.lineTo(304, ay + 11);
        } else {
          sctx.moveTo(208, ay - 11);
          sctx.lineTo(186, ay);
          sctx.lineTo(208, ay + 11);
        }
        sctx.closePath();
        sctx.fill();

        const tex = new THREE.CanvasTexture(sc);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        return tex;
      };

      return {
        sanVicenteRoad: new THREE.MeshStandardMaterial({
          map: svRoadMap,
          bumpMap: svRoadBump,
          bumpScale: 0.13,
          roughness: 0.94,
          metalness: 0.01,
          polygonOffset: true,
          polygonOffsetFactor: -3,
          polygonOffsetUnits: -3,
          side: THREE.DoubleSide,
        }),
        sanVicenteGrassTuft: new THREE.MeshStandardMaterial({
          map: svTuftMap,
          alphaTest: 0.28,
          transparent: false,
          side: THREE.DoubleSide,
          roughness: 0.90,
          metalness: 0.0,
        }),
        sanVicenteSignFront: new THREE.MeshStandardMaterial({
          map: makeSignTex('right'),
          roughness: 0.76,
          metalness: 0.02,
        }),
        sanVicenteSignBack: new THREE.MeshStandardMaterial({
          map: makeSignTex('left'),
          roughness: 0.76,
          metalness: 0.02,
        }),
        ...(() => {
          // 4. Compacted Pyrenean stony courtyard dirt (c14YardDirt) — seamless in X & Y
          const ydRng = mulberry32(141701);
          const ydSz = 512;
          const ydC = makeCanvas(ydSz, ydSz);
          const ydB = makeCanvas(ydSz, ydSz);
          const ydCtx = ydC.getContext('2d');
          const ydBCtx = ydB.getContext('2d');

          ydCtx.fillStyle = '#8b7f6e';
          ydCtx.fillRect(0, 0, ydSz, ydSz);
          ydBCtx.fillStyle = '#6e6e6e';
          ydBCtx.fillRect(0, 0, ydSz, ydSz);

          const soilCols = ['#7b6f5e', '#9a8e7a', '#6f6454', '#a69b88'];
          for (let i = 0; i < 360; i++) {
            const ex = ydRng() * ydSz;
            const ey = ydRng() * ydSz;
            const er = 12 + ydRng() * 36;
            ydCtx.fillStyle = soilCols[Math.floor(ydRng() * soilCols.length)];
            ydCtx.globalAlpha = 0.26 + ydRng() * 0.12;
            for (const ox of [0, -ydSz, ydSz]) {
              for (const oy of [0, -ydSz, ydSz]) {
                if (ex + ox + er < 0 || ex + ox - er > ydSz || ey + oy + er < 0 || ey + oy - er > ydSz) continue;
                ydCtx.beginPath();
                ydCtx.arc(ex + ox, ey + oy, er, 0, Math.PI * 2);
                ydCtx.fill();
              }
            }
          }
          ydCtx.globalAlpha = 1.0;

          // ~520 embedded irregular pale-grey & buff Pyrenean limestone pebbles/cobble fragments
          const pebCols = ['#b6afa2', '#9f9789', '#c4bdb0', '#877f72'];
          for (let i = 0; i < 520; i++) {
            const cx = ydRng() * ydSz;
            const cy = ydRng() * ydSz;
            const rx = 3 + ydRng() * 11;
            const ry = rx * (0.55 + ydRng() * 0.45);
            const rot = ydRng() * Math.PI;
            const sides = 5 + Math.floor(ydRng() * 3);
            const col = pebCols[Math.floor(ydRng() * pebCols.length)];
            const bv = 155 + Math.floor(ydRng() * 71);
            const verts = [];
            for (let k = 0; k < sides; k++) {
              const ang = (k / sides) * Math.PI * 2 + rot;
              const j = 0.78 + ydRng() * 0.36;
              verts.push([Math.cos(ang) * rx * j, Math.sin(ang) * ry * j]);
            }
            for (const ox of [0, -ydSz, ydSz]) {
              for (const oy of [0, -ydSz, ydSz]) {
                if (cx + ox + rx * 1.4 < 0 || cx + ox - rx * 1.4 > ydSz || cy + oy + rx * 1.4 < 0 || cy + oy - rx * 1.4 > ydSz) continue;
                ydCtx.beginPath();
                ydBCtx.beginPath();
                verts.forEach(([vx, vy], idx) => {
                  if (idx === 0) {
                    ydCtx.moveTo(cx + ox + vx, cy + oy + vy);
                    ydBCtx.moveTo(cx + ox + vx, cy + oy + vy);
                  } else {
                    ydCtx.lineTo(cx + ox + vx, cy + oy + vy);
                    ydBCtx.lineTo(cx + ox + vx, cy + oy + vy);
                  }
                });
                ydCtx.closePath();
                ydCtx.fillStyle = col;
                ydCtx.fill();
                ydCtx.strokeStyle = 'rgba(56,48,38,0.35)';
                ydCtx.lineWidth = 1.2;
                ydCtx.stroke();

                ydBCtx.closePath();
                ydBCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
                ydBCtx.fill();
              }
            }
          }

          // Sparse subtle tiny moss/grass flecks
          ydCtx.fillStyle = 'rgba(78,108,42,0.28)';
          for (let i = 0; i < 65; i++) {
            const mx = ydRng() * ydSz;
            const my = ydRng() * ydSz;
            const mr = 2.5 + ydRng() * 5.5;
            for (const ox of [0, -ydSz, ydSz]) {
              for (const oy of [0, -ydSz, ydSz]) {
                if (mx + ox + mr < 0 || mx + ox - mr > ydSz || my + oy + mr < 0 || my + oy - mr > ydSz) continue;
                ydCtx.beginPath();
                ydCtx.arc(mx + ox, my + oy, mr, 0, Math.PI * 2);
                ydCtx.fill();
              }
            }
          }

          // Fine mineral grit & gravel speckles
          for (let i = 0; i < 3200; i++) {
            const sx = ydRng() * ydSz;
            const sy = ydRng() * ydSz;
            const szP = 1.5 + ydRng();
            ydCtx.fillStyle = ydRng() > 0.5 ? 'rgba(236,228,214,0.09)' : 'rgba(42,35,26,0.12)';
            ydCtx.fillRect(sx, sy, szP, szP);
          }

          const ydMap = configureRepeat(new THREE.CanvasTexture(ydC), true);
          const ydBump = configureRepeat(new THREE.CanvasTexture(ydB), false);

          // 5. Rural 2-track stony dirt lane with outer grass verges & worn center strip (c14YardTrack)
          const trRng = mulberry32(141702);
          const trSz = 512;
          const trC = makeCanvas(trSz, trSz);
          const trB = makeCanvas(trSz, trSz);
          const trCtx = trC.getContext('2d');
          const trBCtx = trB.getContext('2d');

          trCtx.fillStyle = '#8a7e6d';
          trCtx.fillRect(0, 0, trSz, trSz);
          trBCtx.fillStyle = '#6c6c6c';
          trBCtx.fillRect(0, 0, trSz, trSz);

          // Earthy wheel-rut shading & lengthwise streaks (u=0.16..0.42 & 0.58..0.84)
          for (let i = 0; i < 280; i++) {
            const rutCenter = trRng() > 0.5 ? 0.29 : 0.71;
            const u = rutCenter + (trRng() - 0.5) * 0.24;
            const x = u * trSz;
            const y = trRng() * trSz;
            const rw = 8 + trRng() * 18;
            const rh = 34 + trRng() * 72;
            trCtx.fillStyle = soilCols[Math.floor(trRng() * soilCols.length)];
            trCtx.globalAlpha = 0.24;
            for (const oy of [0, -trSz, trSz]) {
              trCtx.beginPath();
              trCtx.ellipse(x, y + oy, rw, rh, 0, 0, Math.PI * 2);
              trCtx.fill();
            }
          }
          trCtx.globalAlpha = 1.0;

          // Embedded pebbles concentrated in wheel ruts
          for (let i = 0; i < 360; i++) {
            const rutCenter = trRng() > 0.5 ? 0.29 : 0.71;
            const u = Math.max(0.08, Math.min(0.92, rutCenter + (trRng() - 0.5) * 0.26));
            const cx = u * trSz;
            const cy = trRng() * trSz;
            const rx = 2.8 + trRng() * 9.5;
            const ry = rx * (0.6 + trRng() * 0.45);
            const rot = trRng() * Math.PI;
            const sides = 5 + Math.floor(trRng() * 3);
            const col = pebCols[Math.floor(trRng() * pebCols.length)];
            const bv = 158 + Math.floor(trRng() * 68);
            const verts = [];
            for (let k = 0; k < sides; k++) {
              const ang = (k / sides) * Math.PI * 2 + rot;
              const j = 0.8 + trRng() * 0.34;
              verts.push([Math.cos(ang) * rx * j, Math.sin(ang) * ry * j]);
            }
            for (const oy of [0, -trSz, trSz]) {
              trCtx.beginPath();
              trBCtx.beginPath();
              verts.forEach(([vx, vy], idx) => {
                if (idx === 0) {
                  trCtx.moveTo(cx + vx, cy + oy + vy);
                  trBCtx.moveTo(cx + vx, cy + oy + vy);
                } else {
                  trCtx.lineTo(cx + vx, cy + oy + vy);
                  trBCtx.lineTo(cx + vx, cy + oy + vy);
                }
              });
              trCtx.closePath();
              trCtx.fillStyle = col;
              trCtx.fill();
              trCtx.strokeStyle = 'rgba(56,48,38,0.34)';
              trCtx.lineWidth = 1.1;
              trCtx.stroke();
              trBCtx.closePath();
              trBCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
              trBCtx.fill();
            }
          }

          // Lush Pyrenean spring grass outer verges (u=0..0.18, 0.82..1.0) & center strip (0.43..0.57)
          const trGrassCols = ['#436d28', '#568333', '#365b20', '#68923d'];
          for (let i = 0; i < 1100; i++) {
            const pick = trRng();
            let u;
            let r;
            if (pick < 0.37) {
              u = Math.pow(trRng(), 1.35) * 0.19;
              r = 4.5 + trRng() * 12;
            } else if (pick < 0.74) {
              u = 1.0 - Math.pow(trRng(), 1.35) * 0.19;
              r = 4.5 + trRng() * 12;
            } else {
              u = 0.50 + (trRng() - 0.5) * 0.15;
              r = 4.0 + trRng() * 9.5;
            }
            const gx = u * trSz;
            const gy = trRng() * trSz;
            const col = trGrassCols[Math.floor(trRng() * trGrassCols.length)];
            const bv = 92 + Math.floor(trRng() * 44);
            trCtx.globalAlpha = pick >= 0.74 ? 0.68 : 0.86;
            for (const oy of [0, -trSz, trSz]) {
              trCtx.fillStyle = col;
              trCtx.beginPath();
              trCtx.arc(gx, gy + oy, r, 0, Math.PI * 2);
              trCtx.fill();
              trBCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
              trBCtx.beginPath();
              trBCtx.arc(gx, gy + oy, r * 0.85, 0, Math.PI * 2);
              trBCtx.fill();
            }
          }
          trCtx.globalAlpha = 1.0;

          for (let i = 0; i < 2400; i++) {
            const sx = trRng() * trSz;
            const sy = trRng() * trSz;
            trCtx.fillStyle = trRng() > 0.5 ? 'rgba(236,228,214,0.08)' : 'rgba(38,32,22,0.10)';
            trCtx.fillRect(sx, sy, 1.8, 1.8);
          }

          const trMap = configureRepeat(new THREE.CanvasTexture(trC), true);
          const trBump = configureRepeat(new THREE.CanvasTexture(trB), false);

          // 5b. Light dusty beige-grey compacted gravel & dirt farm track (nwDirtTrack — matches real Street View Photo 2)
          const nwRng = mulberry32(312250);
          const nwSz = 512;
          const nwC = makeCanvas(nwSz, nwSz);
          const nwB = makeCanvas(nwSz, nwSz);
          const nwCtx = nwC.getContext('2d');
          const nwBCtx = nwB.getContext('2d');

          // Warm pale sun-baked gravel/dirt base
          nwCtx.fillStyle = '#bfb39c';
          nwCtx.fillRect(0, 0, nwSz, nwSz);
          nwBCtx.fillStyle = '#787878';
          nwBCtx.fillRect(0, 0, nwSz, nwSz);

          const nwSoilCols = ['#c8bda7', '#b2a48c', '#cfc5b2', '#9e9079', '#bab09a'];
          // Broad lengthwise dusty earth mottling
          for (let i = 0; i < 420; i++) {
            const sx = nwRng() * nwSz;
            const sy = nwRng() * nwSz;
            const rw = 10 + nwRng() * 28;
            const rh = 30 + nwRng() * 84;
            nwCtx.fillStyle = nwSoilCols[Math.floor(nwRng() * nwSoilCols.length)];
            nwCtx.globalAlpha = 0.22;
            for (const oy of [0, -nwSz, nwSz]) {
              nwCtx.beginPath();
              nwCtx.ellipse(sx, sy + oy, rw, rh, 0, 0, Math.PI * 2);
              nwCtx.fill();
            }
          }
          // Subtle compacted twin wheel-wear ruts (around u=0.29 & u=0.71 — lighter/smoother than center gravel)
          for (let i = 0; i < 240; i++) {
            const rutCenter = nwRng() > 0.5 ? 0.29 : 0.71;
            const u = rutCenter + (nwRng() - 0.5) * 0.20;
            const x = u * nwSz;
            const y = nwRng() * nwSz;
            const rw = 8 + nwRng() * 14;
            const rh = 44 + nwRng() * 90;
            nwCtx.fillStyle = nwRng() > 0.35 ? '#a5967e' : '#d0c6b3';
            nwCtx.globalAlpha = 0.20;
            for (const oy of [0, -nwSz, nwSz]) {
              nwCtx.beginPath();
              nwCtx.ellipse(x, y + oy, rw, rh, 0, 0, Math.PI * 2);
              nwCtx.fill();
              nwBCtx.fillStyle = '#5a5a5a';
              nwBCtx.globalAlpha = 0.14;
              nwBCtx.beginPath();
              nwBCtx.ellipse(x, y + oy, rw * 0.9, rh, 0, 0, Math.PI * 2);
              nwBCtx.fill();
            }
          }
          nwCtx.globalAlpha = 1.0;
          nwBCtx.globalAlpha = 1.0;

          // Scattered pale limestone pebbles & coarse gravel (concentrated along edges & crown)
          const nwPebCols = ['#d8d1c2', '#cbc2b1', '#9c9383', '#b3aa9a', '#e2dcd0', '#877f70'];
          for (let i = 0; i < 950; i++) {
            const u = 0.06 + nwRng() * 0.88;
            const cx = u * nwSz;
            const cy = nwRng() * nwSz;
            const rx = 1.6 + nwRng() * 5.8;
            const ry = rx * (0.62 + nwRng() * 0.45);
            const rot = nwRng() * Math.PI;
            const col = nwPebCols[Math.floor(nwRng() * nwPebCols.length)];
            const bv = 152 + Math.floor(nwRng() * 78);
            for (const oy of [0, -nwSz, nwSz]) {
              nwCtx.fillStyle = col;
              nwCtx.beginPath();
              nwCtx.ellipse(cx, cy + oy, rx, ry, rot, 0, Math.PI * 2);
              nwCtx.fill();
              nwCtx.strokeStyle = 'rgba(72,62,48,0.20)';
              nwCtx.lineWidth = 0.8;
              nwCtx.stroke();
              nwBCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
              nwBCtx.beginPath();
              nwBCtx.ellipse(cx, cy + oy, rx * 0.9, ry * 0.9, rot, 0, Math.PI * 2);
              nwBCtx.fill();
            }
          }

          // Soft feathered grassy-earth shoulders along outer edges (u=0..0.11 & 0.89..1.0)
          const nwGrassCols = ['#4d762f', '#5f8b39', '#3f6324', '#6f9642'];
          for (let i = 0; i < 520; i++) {
            const left = nwRng() > 0.5;
            const u = left ? Math.pow(nwRng(), 1.6) * 0.12 : 1.0 - Math.pow(nwRng(), 1.6) * 0.12;
            const gx = u * nwSz;
            const gy = nwRng() * nwSz;
            const r = 3.5 + nwRng() * 10.5;
            const col = nwGrassCols[Math.floor(nwRng() * nwGrassCols.length)];
            const bv = 92 + Math.floor(nwRng() * 44);
            nwCtx.globalAlpha = 0.62;
            for (const oy of [0, -nwSz, nwSz]) {
              nwCtx.fillStyle = col;
              nwCtx.beginPath();
              nwCtx.arc(gx, gy + oy, r, 0, Math.PI * 2);
              nwCtx.fill();
              nwBCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
              nwBCtx.beginPath();
              nwBCtx.arc(gx, gy + oy, r * 0.8, 0, Math.PI * 2);
              nwBCtx.fill();
            }
          }
          nwCtx.globalAlpha = 1.0;

          // Fine mineral dust speckles
          for (let i = 0; i < 3200; i++) {
            const sx = nwRng() * nwSz;
            const sy = nwRng() * nwSz;
            nwCtx.fillStyle = nwRng() > 0.45 ? 'rgba(248,242,230,0.14)' : 'rgba(68,58,44,0.11)';
            nwCtx.fillRect(sx, sy, 1.7, 1.7);
          }

          const nwMap = configureRepeat(new THREE.CanvasTexture(nwC), true);
          const nwBump = configureRepeat(new THREE.CanvasTexture(nwB), false);

          return {
            c14YardDirt: new THREE.MeshStandardMaterial({
              map: ydMap,
              bumpMap: ydBump,
              bumpScale: 0.11,
              roughness: 0.96,
              metalness: 0.01,
              polygonOffset: true,
              polygonOffsetFactor: -2,
              polygonOffsetUnits: -2,
              side: THREE.DoubleSide,
            }),
            c14YardTrack: new THREE.MeshStandardMaterial({
              map: trMap,
              bumpMap: trBump,
              bumpScale: 0.10,
              roughness: 0.95,
              metalness: 0.01,
              polygonOffset: true,
              polygonOffsetFactor: -2,
              polygonOffsetUnits: -2,
              side: THREE.DoubleSide,
            }),
            nwDirtTrack: new THREE.MeshStandardMaterial({
              map: nwMap,
              bumpMap: nwBump,
              bumpScale: 0.11,
              roughness: 0.96,
              metalness: 0.01,
              polygonOffset: true,
              polygonOffsetFactor: -2,
              polygonOffsetUnits: -2,
              side: THREE.DoubleSide,
            }),
            ...(() => {
              // 5b. Wide well-graded car-width Pyrenean compacted dirt road (southWestCarTrack)
              const swRng = mulberry32(253301);
              const swSz = 512;
              const swC = makeCanvas(swSz, swSz);
              const swB = makeCanvas(swSz, swSz);
              const swCtx = swC.getContext('2d');
              const swBCtx = swB.getContext('2d');

              swCtx.fillStyle = '#9a8a72';
              swCtx.fillRect(0, 0, swSz, swSz);
              swBCtx.fillStyle = '#787878';
              swBCtx.fillRect(0, 0, swSz, swSz);

              // Mottled warm ochre-tan soil patches (seamless in V)
              const swSoilCols = ['#8c7d66', '#a89a82', '#7f715d', '#9e8f77'];
              for (let i = 0; i < 420; i++) {
                const ex = swRng() * swSz;
                const ey = swRng() * swSz;
                const rx = 12 + swRng() * 34;
                const ry = 18 + swRng() * 44;
                swCtx.fillStyle = swSoilCols[Math.floor(swRng() * swSoilCols.length)];
                swCtx.globalAlpha = 0.20 + swRng() * 0.12;
                for (const oy of [0, -swSz, swSz]) {
                  if (ey + oy + ry < 0 || ey + oy - ry > swSz) continue;
                  swCtx.beginPath();
                  swCtx.ellipse(ex, ey + oy, rx, ry, 0, 0, Math.PI * 2);
                  swCtx.fill();
                }
              }

              // Two smooth compacted car wheel tracks (u = 0.28 & 0.72, width ~0.16 each)
              for (const rc of [0.28, 0.72]) {
                const grad = swCtx.createLinearGradient((rc - 0.13) * swSz, 0, (rc + 0.13) * swSz, 0);
                grad.addColorStop(0.0, 'rgba(171,160,140,0)');
                grad.addColorStop(0.28, 'rgba(171,160,140,0.42)');
                grad.addColorStop(0.5, 'rgba(178,167,147,0.56)');
                grad.addColorStop(0.72, 'rgba(171,160,140,0.42)');
                grad.addColorStop(1.0, 'rgba(171,160,140,0)');
                swCtx.globalAlpha = 1.0;
                swCtx.fillStyle = grad;
                swCtx.fillRect((rc - 0.13) * swSz, 0, 0.26 * swSz, swSz);

                const bGrad = swBCtx.createLinearGradient((rc - 0.11) * swSz, 0, (rc + 0.11) * swSz, 0);
                bGrad.addColorStop(0.0, 'rgba(92,92,92,0)');
                bGrad.addColorStop(0.5, 'rgba(84,84,84,0.45)');
                bGrad.addColorStop(1.0, 'rgba(92,92,92,0)');
                swBCtx.fillStyle = bGrad;
                swBCtx.fillRect((rc - 0.11) * swSz, 0, 0.22 * swSz, swSz);
              }

              // Subtle lengthwise drag streaks along compacted tracks
              for (let i = 0; i < 240; i++) {
                const rc = swRng() > 0.5 ? 0.28 : 0.72;
                const u = rc + (swRng() - 0.5) * 0.17;
                const x = u * swSz;
                const y = swRng() * swSz;
                const rw = 2.5 + swRng() * 7.5;
                const rh = 38 + swRng() * 90;
                swCtx.fillStyle = swRng() > 0.45 ? '#b3a790' : '#857761';
                swCtx.globalAlpha = 0.20;
                for (const oy of [0, -swSz, swSz]) {
                  swCtx.beginPath();
                  swCtx.ellipse(x, y + oy, rw, rh, 0, 0, Math.PI * 2);
                  swCtx.fill();
                }
              }
              swCtx.globalAlpha = 1.0;

              // Gently raised fine crushed-limestone crown (u = 0.42..0.58) + subtle scattered grit
              const swPebCols = ['#b9ae9a', '#a89d88', '#958b7a', '#c4b9a6', '#857a69'];
              for (let i = 0; i < 880; i++) {
                const inCrown = swRng() < 0.54;
                const u = inCrown
                  ? 0.50 + (swRng() - 0.5) * 0.20
                  : 0.09 + swRng() * 0.82;
                const cx = u * swSz;
                const cy = swRng() * swSz;
                const rx = inCrown ? 1.4 + swRng() * 3.1 : 1.0 + swRng() * 2.5;
                const ry = rx * (0.58 + swRng() * 0.44);
                const rot = swRng() * Math.PI;
                const col = swPebCols[Math.floor(swRng() * swPebCols.length)];
                const bv = 148 + Math.floor(swRng() * 58);
                swCtx.globalAlpha = 0.62 + swRng() * 0.26;
                for (const oy of [0, -swSz, swSz]) {
                  swCtx.fillStyle = col;
                  swCtx.beginPath();
                  swCtx.ellipse(cx, cy + oy, rx, ry, rot, 0, Math.PI * 2);
                  swCtx.fill();
                  swBCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
                  swBCtx.beginPath();
                  swBCtx.ellipse(cx, cy + oy, rx, ry, rot, 0, Math.PI * 2);
                  swBCtx.fill();
                }
              }
              swCtx.globalAlpha = 1.0;

              // Very sparse short olive-green grass flecks strictly in the center crown (well-maintained road)
              const swSparseGrass = ['#5a6f35', '#68793e', '#4c622b'];
              for (let i = 0; i < 95; i++) {
                const u = 0.50 + (swRng() - 0.5) * 0.12;
                const gx = u * swSz;
                const gy = swRng() * swSz;
                const r = 2.0 + swRng() * 4.8;
                swCtx.globalAlpha = 0.34;
                swCtx.fillStyle = swSparseGrass[Math.floor(swRng() * swSparseGrass.length)];
                for (const oy of [0, -swSz, swSz]) {
                  swCtx.beginPath();
                  swCtx.arc(gx, gy + oy, r, 0, Math.PI * 2);
                  swCtx.fill();
                }
              }
              swCtx.globalAlpha = 1.0;

              // Soft earthy-olive verge gradient + fine organic grass dabs (u = 0..0.10 & 0.90..1.0)
              for (const [x0, x1] of [[0, 0.10 * swSz], [swSz, 0.90 * swSz]]) {
                const vGrad = swCtx.createLinearGradient(x0, 0, x1, 0);
                vGrad.addColorStop(0.0, 'rgba(82, 102, 48, 0.50)');
                vGrad.addColorStop(0.55, 'rgba(82, 102, 48, 0.24)');
                vGrad.addColorStop(1.0, 'rgba(82, 102, 48, 0)');
                swCtx.fillStyle = vGrad;
                swCtx.fillRect(Math.min(x0, x1), 0, Math.abs(x1 - x0), swSz);
              }
              const swVergeCols = ['#526c31', '#627939', '#465e28', '#7b744d'];
              for (let i = 0; i < 1100; i++) {
                const leftSide = i % 2 === 0;
                const tEdge = Math.pow(swRng(), 1.38);
                const wave = 0.015 * Math.sin((i / 1100) * Math.PI * 14);
                const u = leftSide ? tEdge * 0.10 + wave : 1.0 - tEdge * 0.10 - wave;
                const gx = Math.max(0, Math.min(swSz, u * swSz));
                const gy = swRng() * swSz;
                const r = 1.6 + swRng() * 4.2;
                const col = swVergeCols[Math.floor(swRng() * swVergeCols.length)];
                const bv = 98 + Math.floor(swRng() * 34);
                swCtx.globalAlpha = 0.28 + (1.0 - tEdge) * 0.24;
                for (const oy of [0, -swSz, swSz]) {
                  swCtx.fillStyle = col;
                  swCtx.beginPath();
                  swCtx.arc(gx, gy + oy, r, 0, Math.PI * 2);
                  swCtx.fill();
                  swBCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
                  swBCtx.beginPath();
                  swBCtx.arc(gx, gy + oy, r * 0.85, 0, Math.PI * 2);
                  swBCtx.fill();
                }
              }
              swCtx.globalAlpha = 1.0;

              for (let i = 0; i < 2400; i++) {
                swCtx.fillStyle = swRng() > 0.5 ? 'rgba(242,234,218,0.08)' : 'rgba(42,34,24,0.09)';
                swCtx.fillRect(swRng() * swSz, swRng() * swSz, 1.8, 1.8);
              }

              const swMap = configureRepeat(new THREE.CanvasTexture(swC), true);
              swMap.wrapS = THREE.ClampToEdgeWrapping;
              const swBump = configureRepeat(new THREE.CanvasTexture(swB), false);
              swBump.wrapS = THREE.ClampToEdgeWrapping;

              // 5c. Narrow pedestrian-only single-track mountain dirt footpath (southFootpathDirt)
              const fpRng = mulberry32(253302);
              const fpSz = 512;
              const fpC = makeCanvas(fpSz, fpSz);
              const fpB = makeCanvas(fpSz, fpSz);
              const fpCtx = fpC.getContext('2d');
              const fpBCtx = fpB.getContext('2d');

              fpCtx.fillStyle = '#88765d';
              fpCtx.fillRect(0, 0, fpSz, fpSz);
              fpBCtx.fillStyle = '#6f6f6f';
              fpBCtx.fillRect(0, 0, fpSz, fpSz);

              const fpSoilCols = ['#786750', '#99886f', '#6d5d48', '#8e7c63'];
              for (let i = 0; i < 360; i++) {
                const ex = fpRng() * fpSz;
                const ey = fpRng() * fpSz;
                const er = 10 + fpRng() * 28;
                fpCtx.fillStyle = fpSoilCols[Math.floor(fpRng() * fpSoilCols.length)];
                fpCtx.globalAlpha = 0.24 + fpRng() * 0.14;
                for (const oy of [0, -fpSz, fpSz]) {
                  if (ey + oy + er < 0 || ey + oy - er > fpSz) continue;
                  fpCtx.beginPath();
                  fpCtx.arc(ex, ey + oy, er, 0, Math.PI * 2);
                  fpCtx.fill();
                }
              }

              // Single worn central walking tread (u = 0.22..0.78) — no double car ruts
              const fpTread = fpCtx.createLinearGradient(0.18 * fpSz, 0, 0.82 * fpSz, 0);
              fpTread.addColorStop(0.0, 'rgba(154,136,110,0)');
              fpTread.addColorStop(0.28, 'rgba(154,136,110,0.28)');
              fpTread.addColorStop(0.50, 'rgba(166,149,122,0.44)');
              fpTread.addColorStop(0.72, 'rgba(154,136,110,0.28)');
              fpTread.addColorStop(1.0, 'rgba(154,136,110,0)');
              fpCtx.globalAlpha = 1.0;
              fpCtx.fillStyle = fpTread;
              fpCtx.fillRect(0.18 * fpSz, 0, 0.64 * fpSz, fpSz);

              // Embedded fine organic Pyrenean pebbles concentrated along single tread
              const fpPebCols = ['#b8ad99', '#a39783', '#8a7e6d', '#c5baa7', '#726655'];
              for (let i = 0; i < 620; i++) {
                const u = 0.20 + fpRng() * 0.60;
                const cx = u * fpSz;
                const cy = fpRng() * fpSz;
                const rx = 1.3 + fpRng() * 3.4;
                const ry = rx * (0.58 + fpRng() * 0.44);
                const rot = fpRng() * Math.PI;
                const col = fpPebCols[Math.floor(fpRng() * fpPebCols.length)];
                const bv = 150 + Math.floor(fpRng() * 58);
                fpCtx.globalAlpha = 0.55 + fpRng() * 0.27;
                for (const oy of [0, -fpSz, fpSz]) {
                  fpCtx.fillStyle = col;
                  fpCtx.beginPath();
                  fpCtx.ellipse(cx, cy + oy, rx, ry, rot, 0, Math.PI * 2);
                  fpCtx.fill();
                  fpCtx.strokeStyle = 'rgba(46,38,28,0.22)';
                  fpCtx.lineWidth = 0.8;
                  fpCtx.stroke();
                  fpBCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
                  fpBCtx.beginPath();
                  fpBCtx.ellipse(cx, cy + oy, rx, ry, rot, 0, Math.PI * 2);
                  fpBCtx.fill();
                }
              }
              fpCtx.globalAlpha = 1.0;

              // Natural earthy-olive flank gradient + fine wild mountain grass dabs (u = 0..0.22 & 0.78..1.0)
              for (const [x0, x1] of [[0, 0.22 * fpSz], [fpSz, 0.78 * fpSz]]) {
                const fGrad = fpCtx.createLinearGradient(x0, 0, x1, 0);
                fGrad.addColorStop(0.0, 'rgba(66, 94, 38, 0.58)');
                fGrad.addColorStop(0.55, 'rgba(72, 96, 42, 0.30)');
                fGrad.addColorStop(1.0, 'rgba(72, 96, 42, 0)');
                fpCtx.fillStyle = fGrad;
                fpCtx.fillRect(Math.min(x0, x1), 0, Math.abs(x1 - x0), fpSz);
              }
              const fpGrassCols = ['#3f6127', '#517331', '#345220', '#6a743a'];
              for (let i = 0; i < 1600; i++) {
                const leftSide = i % 2 === 0;
                const tEdge = Math.pow(fpRng(), 1.32);
                const wave = 0.025 * Math.sin((i / 1600) * Math.PI * 12);
                const u = leftSide ? tEdge * 0.22 + wave : 1.0 - tEdge * 0.22 - wave;
                const gx = Math.max(0, Math.min(fpSz, u * fpSz));
                const gy = fpRng() * fpSz;
                const r = 1.8 + fpRng() * 4.8;
                const col = fpGrassCols[Math.floor(fpRng() * fpGrassCols.length)];
                const bv = 88 + Math.floor(fpRng() * 40);
                fpCtx.globalAlpha = 0.32 + (1.0 - tEdge) * 0.26;
                for (const oy of [0, -fpSz, fpSz]) {
                  fpCtx.fillStyle = col;
                  fpCtx.beginPath();
                  fpCtx.arc(gx, gy + oy, r, 0, Math.PI * 2);
                  fpCtx.fill();
                  fpBCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
                  fpBCtx.beginPath();
                  fpBCtx.arc(gx, gy + oy, r * 0.85, 0, Math.PI * 2);
                  fpBCtx.fill();
                }
              }
              fpCtx.globalAlpha = 1.0;

              for (let i = 0; i < 2400; i++) {
                fpCtx.fillStyle = fpRng() > 0.5 ? 'rgba(232,222,205,0.07)' : 'rgba(34,28,18,0.10)';
                fpCtx.fillRect(fpRng() * fpSz, fpRng() * fpSz, 1.8, 1.8);
              }

              const fpMap = configureRepeat(new THREE.CanvasTexture(fpC), true);
              fpMap.wrapS = THREE.ClampToEdgeWrapping;
              const fpBump = configureRepeat(new THREE.CanvasTexture(fpB), false);
              fpBump.wrapS = THREE.ClampToEdgeWrapping;

              return {
                southWestCarTrack: new THREE.MeshStandardMaterial({
                  map: swMap,
                  bumpMap: swBump,
                  bumpScale: 0.11,
                  roughness: 0.95,
                  metalness: 0.01,
                  polygonOffset: true,
                  polygonOffsetFactor: -2,
                  polygonOffsetUnits: -2,
                  side: THREE.DoubleSide,
                }),
                southFootpathDirt: new THREE.MeshStandardMaterial({
                  map: fpMap,
                  bumpMap: fpBump,
                  bumpScale: 0.11,
                  roughness: 0.96,
                  metalness: 0.01,
                  polygonOffset: true,
                  polygonOffsetFactor: -2,
                  polygonOffsetUnits: -2,
                  side: THREE.DoubleSide,
                }),
              };
            })(),
            ...(() => {
              // 6. Weathered rural Pyrenean asphalt access road (villageAsphaltRoad)
              // u in [0..1] across width, v repeats lengthwise (wrapped seamlessly in Y)
              const asRng = mulberry32(190421);
              const asSz = 512;
              const asC = makeCanvas(asSz, asSz);
              const asB = makeCanvas(asSz, asSz);
              const asCtx = asC.getContext('2d');
              const asBCtx = asB.getContext('2d');

              // Aged charcoal-slate tarmac base
              asCtx.fillStyle = '#53565a';
              asCtx.fillRect(0, 0, asSz, asSz);
              asBCtx.fillStyle = '#808080';
              asBCtx.fillRect(0, 0, asSz, asSz);

              // ~320 broad subtle weathered tonal clouds
              const asClouds = ['#4a4d52', '#5e6166', '#45484c', '#66696d'];
              for (let i = 0; i < 320; i++) {
                const cx = asRng() * asSz;
                const cy = asRng() * asSz;
                const r = 16 + asRng() * 44;
                asCtx.fillStyle = asClouds[Math.floor(asRng() * asClouds.length)];
                asCtx.globalAlpha = 0.22 + asRng() * 0.10;
                for (const oy of [0, -asSz, asSz]) {
                  if (cy + oy + r < 0 || cy + oy - r > asSz) continue;
                  asCtx.beginPath();
                  asCtx.arc(cx, cy + oy, r, 0, Math.PI * 2);
                  asCtx.fill();
                }
              }
              asCtx.globalAlpha = 1.0;

              // Two subtle darker/smoother tire-wear tracks (rodadas) around u=0.30 & u=0.70
              for (const uCenter of [0.30, 0.70]) {
                const grad = asCtx.createLinearGradient((uCenter - 0.11) * asSz, 0, (uCenter + 0.11) * asSz, 0);
                grad.addColorStop(0.0, 'rgba(38,40,44,0)');
                grad.addColorStop(0.5, 'rgba(38,40,44,0.22)');
                grad.addColorStop(1.0, 'rgba(38,40,44,0)');
                asCtx.fillStyle = grad;
                asCtx.fillRect((uCenter - 0.11) * asSz, 0, 0.22 * asSz, asSz);

                const bGrad = asBCtx.createLinearGradient((uCenter - 0.10) * asSz, 0, (uCenter + 0.10) * asSz, 0);
                bGrad.addColorStop(0.0, 'rgba(110,110,110,0)');
                bGrad.addColorStop(0.5, 'rgba(92,92,92,0.35)');
                bGrad.addColorStop(1.0, 'rgba(110,110,110,0)');
                asBCtx.fillStyle = bGrad;
                asBCtx.fillRect((uCenter - 0.10) * asSz, 0, 0.20 * asSz, asSz);
              }

              // ~12 fine weathered hairline tar-crack streaks
              asCtx.strokeStyle = 'rgba(28,30,33,0.45)';
              asCtx.lineWidth = 1.2;
              for (let i = 0; i < 12; i++) {
                let x = (0.14 + asRng() * 0.72) * asSz;
                let y = asRng() * asSz;
                const segs = 5 + Math.floor(asRng() * 6);
                const pts = [[x, y]];
                for (let k = 0; k < segs; k++) {
                  x += (asRng() - 0.5) * 26;
                  y += (asRng() - 0.25) * 34;
                  pts.push([x, y]);
                }
                for (const oy of [0, -asSz, asSz]) {
                  asCtx.beginPath();
                  pts.forEach(([px, py], idx) => {
                    if (idx === 0) asCtx.moveTo(px, py + oy);
                    else asCtx.lineTo(px, py + oy);
                  });
                  asCtx.stroke();
                }
              }

              // ~6500 fine mineral aggregate chips (pale grey & dark basalt) + granular bump
              for (let i = 0; i < 6500; i++) {
                const sx = (0.06 + asRng() * 0.88) * asSz;
                const sy = asRng() * asSz;
                const chip = asRng() > 0.45;
                asCtx.fillStyle = chip ? 'rgba(159,162,166,0.28)' : 'rgba(43,45,48,0.34)';
                const cw = 1.1 + asRng() * 1.4;
                asCtx.fillRect(sx, sy, cw, cw);
                const bv = chip ? 148 + Math.floor(asRng() * 48) : 82 + Math.floor(asRng() * 42);
                asBCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
                asBCtx.fillRect(sx, sy, cw, cw);
              }

              // Feathered dusty gravel/earth shoulders (u in [0..0.09] and [0.91..1.0], organic transition 0.07..0.12 / 0.88..0.93)
              for (const isLeft of [true, false]) {
                const x0 = isLeft ? 0 : asSz * 0.88;
                const x1 = isLeft ? asSz * 0.12 : asSz;
                const sGrad = asCtx.createLinearGradient(x0, 0, x1, 0);
                if (isLeft) {
                  sGrad.addColorStop(0.0, 'rgba(143,135,120,0.98)');
                  sGrad.addColorStop(0.55, 'rgba(125,118,105,0.88)');
                  sGrad.addColorStop(0.82, 'rgba(136,128,114,0.32)');
                  sGrad.addColorStop(1.0, 'rgba(136,128,114,0.0)');
                } else {
                  sGrad.addColorStop(0.0, 'rgba(136,128,114,0.0)');
                  sGrad.addColorStop(0.18, 'rgba(136,128,114,0.32)');
                  sGrad.addColorStop(0.45, 'rgba(125,118,105,0.88)');
                  sGrad.addColorStop(1.0, 'rgba(143,135,120,0.98)');
                }
                asCtx.fillStyle = sGrad;
                asCtx.fillRect(x0, 0, x1 - x0, asSz);
              }

              const shCols = ['#8f8778', '#7d7669', '#a09788'];
              for (let i = 0; i < 620; i++) {
                const leftSide = i % 2 === 0;
                const t = Math.pow(asRng(), 1.35) * 0.115;
                const wave = 0.012 * Math.sin((i / 620) * Math.PI * 12);
                const u = Math.max(0, Math.min(1, leftSide ? t + wave : 1.0 - t - wave));
                const gx = u * asSz;
                const gy = asRng() * asSz;
                const gr = 2.0 + asRng() * 5.2;
                asCtx.fillStyle = shCols[Math.floor(asRng() * shCols.length)];
                asCtx.globalAlpha = 0.72;
                const bv = 132 + Math.floor(asRng() * 68);
                for (const oy of [0, -asSz, asSz]) {
                  if (gy + oy + gr < 0 || gy + oy - gr > asSz) continue;
                  asCtx.beginPath();
                  asCtx.arc(gx, gy + oy, gr, 0, Math.PI * 2);
                  asCtx.fill();
                  asBCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
                  asBCtx.beginPath();
                  asBCtx.arc(gx, gy + oy, gr * 0.85, 0, Math.PI * 2);
                  asBCtx.fill();
                }
              }
              asCtx.globalAlpha = 1.0;

              const asphaltMap = configureRepeat(new THREE.CanvasTexture(asC), true);
              const asphaltBump = configureRepeat(new THREE.CanvasTexture(asB), false);

              return {
                villageAsphaltRoad: new THREE.MeshStandardMaterial({
                  map: asphaltMap,
                  bumpMap: asphaltBump,
                  bumpScale: 0.06,
                  roughness: 0.88,
                  metalness: 0.02,
                  polygonOffset: true,
                  polygonOffsetFactor: -2,
                  polygonOffsetUnits: -2,
                  side: THREE.DoubleSide,
                }),
              };
            })(),
          };
        })(),
      };
    })(),
  };
}

/**
 * Generates procedural architectural textures for Casa C-08 (C/ Única, nº 23, año 1894):
 * rough pebbled grey-ochre tirolesa stucco, two ornate sgraffito horizontal frieze bands,
 * alternating terracotta-red & cream corner quoins, silver-grey arched portal door,
 * dusty-blue French balcony doors, ceramic plaque "23", yellow-ochre annex lime plaster,
 * weathered antique barn door, unplastered grey rubble stone, and clay tile roof.
 */
function createC08Materials() {
  const rng = mulberry32(801894);

  // 1. Weathered rough pebbled tirolesa grey-ochre lime stucco
  const sc = makeCanvas(512, 512);
  const sb = makeCanvas(512, 512);
  const sctx = sc.getContext('2d');
  const sbctx = sb.getContext('2d');
  sctx.fillStyle = '#bab19d';
  sctx.fillRect(0, 0, 512, 512);
  sbctx.fillStyle = '#808080';
  sbctx.fillRect(0, 0, 512, 512);
  // Subtle organic sandy-ochre & darker grey weathering blotches
  for (let i = 0; i < 120; i++) {
    const cx = rng() * 512;
    const cy = rng() * 512;
    const rad = 26 + rng() * 82;
    const g = sctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
    const tone = rng();
    if (tone < 0.45) g.addColorStop(0, `rgba(136, 130, 116, ${0.09 + rng() * 0.12})`);
    else if (tone < 0.8) g.addColorStop(0, `rgba(204, 192, 166, ${0.10 + rng() * 0.12})`);
    else g.addColorStop(0, `rgba(108, 105, 96, ${0.07 + rng() * 0.10})`);
    g.addColorStop(1, 'rgba(186, 177, 157, 0)');
    sctx.fillStyle = g;
    sctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
  }
  // Dense coarse granular tirolesa pebble speckles
  for (let i = 0; i < 8500; i++) {
    const px = rng() * 512;
    const py = rng() * 512;
    const sz = 1.4 + rng() * 2.8;
    const v = rng();
    if (v < 0.36) {
      sctx.fillStyle = `rgba(96, 88, 74, ${0.28 + rng() * 0.25})`;
      sbctx.fillStyle = '#484848';
    } else if (v < 0.72) {
      sctx.fillStyle = `rgba(214, 206, 186, ${0.26 + rng() * 0.22})`;
      sbctx.fillStyle = '#d4d4d4';
    } else {
      sctx.fillStyle = `rgba(148, 138, 116, ${0.24 + rng() * 0.22})`;
      sbctx.fillStyle = '#9a9a9a';
    }
    sctx.fillRect(px, py, sz, sz * (0.7 + rng() * 0.5));
    sbctx.fillRect(px, py, sz, sz);
  }
  const c08RoughStucco = {
    map: configureRepeat(new THREE.CanvasTexture(sc), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(sb), false),
  };

  // 2. First-floor sgraffito frieze: vertical arched/scalloped folk-art relief motifs
  const f1c = makeCanvas(512, 128);
  const f1ctx = f1c.getContext('2d');
  f1ctx.fillStyle = '#cbbda2';
  f1ctx.fillRect(0, 0, 512, 128);
  // Subtle top/bottom molded shadow lines
  f1ctx.fillStyle = 'rgba(72, 64, 52, 0.55)';
  f1ctx.fillRect(0, 0, 512, 8);
  f1ctx.fillRect(0, 120, 512, 8);
  f1ctx.fillStyle = 'rgba(242, 234, 218, 0.45)';
  f1ctx.fillRect(0, 8, 512, 6);
  const arches = 10;
  const aw = 512 / arches;
  for (let i = 0; i < arches; i++) {
    const cx = i * aw + aw * 0.5;
    // Outer scalloped relief outline
    f1ctx.strokeStyle = 'rgba(92, 82, 66, 0.70)';
    f1ctx.lineWidth = 4.2;
    f1ctx.beginPath();
    f1ctx.moveTo(i * aw + 6, 108);
    f1ctx.lineTo(i * aw + 6, 52);
    f1ctx.arc(cx, 52, aw * 0.5 - 6, Math.PI, 0, false);
    f1ctx.lineTo((i + 1) * aw - 6, 108);
    f1ctx.stroke();
    // Inner teardrop/petal highlight
    f1ctx.strokeStyle = 'rgba(242, 236, 222, 0.58)';
    f1ctx.lineWidth = 2.6;
    f1ctx.beginPath();
    f1ctx.moveTo(cx, 28);
    f1ctx.lineTo(cx, 102);
    f1ctx.stroke();
    f1ctx.fillStyle = 'rgba(110, 98, 80, 0.36)';
    f1ctx.beginPath();
    f1ctx.arc(cx, 62, 7.5, 0, Math.PI * 2);
    f1ctx.fill();
  }
  const c08Frieze1Map = configureRepeat(new THREE.CanvasTexture(f1c), true);

  // 3. Second-floor sgraffito frieze: flowing S-scroll / wave vine arabesques (volutas)
  const f2c = makeCanvas(512, 128);
  const f2ctx = f2c.getContext('2d');
  f2ctx.fillStyle = '#cfc2a8';
  f2ctx.fillRect(0, 0, 512, 128);
  f2ctx.fillStyle = 'rgba(72, 64, 52, 0.55)';
  f2ctx.fillRect(0, 0, 512, 8);
  f2ctx.fillRect(0, 120, 512, 8);
  f2ctx.fillStyle = 'rgba(242, 234, 218, 0.45)';
  f2ctx.fillRect(0, 8, 512, 6);
  const scrolls = 6;
  const sw = 512 / scrolls;
  for (let i = 0; i < scrolls; i++) {
    const x0 = i * sw;
    const xm = x0 + sw * 0.5;
    const x1 = x0 + sw;
    f2ctx.strokeStyle = 'rgba(88, 78, 62, 0.72)';
    f2ctx.lineWidth = 4.6;
    f2ctx.beginPath();
    f2ctx.moveTo(x0, 90);
    f2ctx.bezierCurveTo(x0 + sw * 0.25, 16, xm + sw * 0.1, 16, xm, 64);
    f2ctx.bezierCurveTo(xm - sw * 0.1, 112, x1 - sw * 0.25, 112, x1, 90);
    f2ctx.stroke();
    // Inner curled volute dots
    f2ctx.strokeStyle = 'rgba(244, 238, 224, 0.55)';
    f2ctx.lineWidth = 2.4;
    f2ctx.beginPath();
    f2ctx.arc(x0 + sw * 0.28, 48, 12, 0.2, Math.PI * 1.75);
    f2ctx.stroke();
    f2ctx.beginPath();
    f2ctx.arc(x0 + sw * 0.74, 80, 12, Math.PI + 0.2, Math.PI * 2.75);
    f2ctx.stroke();
  }
  const c08Frieze2Map = configureRepeat(new THREE.CanvasTexture(f2c), true);

  // 4. Textured terracotta-red & warm cream-ochre corner quoins
  const makeSpeckledStone = (baseHex, darkRgba, lightRgba, seedOff) => {
    const r = mulberry32(seedOff);
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 42; i++) {
      ctx.fillStyle = r() > 0.5 ? darkRgba : lightRgba;
      ctx.fillRect(r() * 256, r() * 256, 18 + r() * 44, 12 + r() * 28);
    }
    for (let i = 0; i < 1200; i++) {
      ctx.fillStyle = r() > 0.5 ? darkRgba : lightRgba;
      const sz = 1.2 + r() * 2.4;
      ctx.fillRect(r() * 256, r() * 256, sz, sz);
    }
    return configureRepeat(new THREE.CanvasTexture(c), true);
  };
  const c08QuoinRedMap = makeSpeckledStone('#b37464', 'rgba(84, 38, 30, 0.14)', 'rgba(224, 186, 168, 0.15)', 8021);
  const c08QuoinCreamMap = makeSpeckledStone('#d4c5ab', 'rgba(116, 102, 82, 0.13)', 'rgba(246, 238, 224, 0.16)', 8022);
  // Textured coursed limestone plinth with subtle mortar joints & base weathering
  const plc = makeCanvas(512, 256);
  const plctx = plc.getContext('2d');
  const plr = mulberry32(8023);
  plctx.fillStyle = '#8b8372';
  plctx.fillRect(0, 0, 512, 256);
  const plRows = 3;
  const plRH = 256 / plRows;
  for (let r = 0; r < plRows; r++) {
    let x = r % 2 === 0 ? 0 : -44;
    while (x < 512) {
      const bw = 96 + plr() * 58;
      const shade = 0.88 + plr() * 0.22;
      plctx.fillStyle = `rgb(${Math.round(186 * shade)},${Math.round(175 * shade)},${Math.round(154 * shade)})`;
      plctx.fillRect(x + 3, r * plRH + 3, bw - 6, plRH - 6);
      for (let sp = 0; sp < 40; sp++) {
        plctx.fillStyle = plr() > 0.5 ? 'rgba(92, 82, 66, 0.16)' : 'rgba(232, 222, 200, 0.14)';
        plctx.fillRect(x + 4 + plr() * (bw - 8), r * plRH + 4 + plr() * (plRH - 8), 3 + plr() * 6, 2 + plr() * 4);
      }
      x += bw;
    }
  }
  const plGrad = plctx.createLinearGradient(0, 140, 0, 256);
  plGrad.addColorStop(0, 'rgba(66, 62, 48, 0)');
  plGrad.addColorStop(1, 'rgba(66, 62, 48, 0.28)');
  plctx.fillStyle = plGrad;
  plctx.fillRect(0, 140, 512, 116);
  const c08PlinthMap = configureRepeat(new THREE.CanvasTexture(plc), true);

  const c08PortalStoneMap = makeSpeckledStone('#d7ceba', 'rgba(118, 108, 92, 0.14)', 'rgba(248, 242, 230, 0.16)', 8029);

  // 5. Weathered silver-grey antique vertical-plank arched portal door
  const pdc = makeCanvas(256, 512);
  const pdctx = pdc.getContext('2d');
  pdctx.fillStyle = '#9c9487';
  pdctx.fillRect(0, 0, 256, 512);
  const pdPlanks = 7;
  const pdW = 256 / pdPlanks;
  for (let i = 0; i < pdPlanks; i++) {
    const px = i * pdW;
    const tone = i % 2 === 0 ? '#a1998c' : '#8f877b';
    pdctx.fillStyle = tone;
    pdctx.fillRect(px + 2, 0, pdW - 4, 512);
    for (let g = 0; g < 16; g++) {
      pdctx.fillStyle = rng() > 0.5 ? 'rgba(54, 48, 42, 0.16)' : 'rgba(202, 194, 180, 0.18)';
      pdctx.fillRect(px + 3 + rng() * (pdW - 6), 0, 1 + rng() * 1.6, 512);
    }
    pdctx.fillStyle = 'rgba(32, 28, 24, 0.65)';
    pdctx.fillRect(px, 0, 2.5, 512);
    // Small iron stud dots across horizontal cross-rail lines
    pdctx.fillStyle = '#242220';
    for (const sy of [130, 260, 390]) {
      pdctx.beginPath();
      pdctx.arc(px + pdW * 0.5, sy, 2.8, 0, Math.PI * 2);
      pdctx.fill();
    }
  }
  const pg = pdctx.createLinearGradient(0, 380, 0, 512);
  pg.addColorStop(0, 'rgba(38, 35, 30, 0)');
  pg.addColorStop(1, 'rgba(38, 35, 30, 0.28)');
  pdctx.fillStyle = pg;
  pdctx.fillRect(0, 380, 256, 132);
  const c08PortalWoodTex = new THREE.CanvasTexture(pdc);
  c08PortalWoodTex.colorSpace = THREE.SRGBColorSpace;
  c08PortalWoodTex.anisotropy = 4;

  // 6. White ceramic house number plaque "6"
  const nc = makeCanvas(128, 96);
  const nctx = nc.getContext('2d');
  nctx.fillStyle = '#f2efe8';
  nctx.fillRect(0, 0, 128, 96);
  nctx.strokeStyle = '#2c2b29';
  nctx.lineWidth = 6;
  nctx.strokeRect(6, 6, 116, 84);
  nctx.fillStyle = '#1f2022';
  nctx.font = 'bold 60px Georgia, serif';
  nctx.textAlign = 'center';
  nctx.textBaseline = 'middle';
  nctx.fillText('6', 64, 52);
  const c08Num23Tex = new THREE.CanvasTexture(nc);
  c08Num23Tex.colorSpace = THREE.SRGBColorSpace;

  // 7. Warm golden yellow-ochre weathered lime plaster (annex part1A)
  const ypc = makeCanvas(512, 512);
  const ypb = makeCanvas(512, 512);
  const ypctx = ypc.getContext('2d');
  const ypbctx = ypb.getContext('2d');
  ypctx.fillStyle = '#dbb776';
  ypctx.fillRect(0, 0, 512, 512);
  ypbctx.fillStyle = '#808080';
  ypbctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 130; i++) {
    const cx = rng() * 512;
    const cy = rng() * 512;
    const rad = 24 + rng() * 88;
    const g = ypctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
    const t = rng();
    if (t < 0.45) g.addColorStop(0, `rgba(164, 122, 66, ${0.12 + rng() * 0.14})`);
    else if (t < 0.8) g.addColorStop(0, `rgba(236, 208, 148, ${0.13 + rng() * 0.13})`);
    else g.addColorStop(0, `rgba(124, 106, 76, ${0.09 + rng() * 0.11})`);
    g.addColorStop(1, 'rgba(219, 183, 118, 0)');
    ypctx.fillStyle = g;
    ypctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
    const bv = 108 + Math.floor(rng() * 44);
    ypbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    ypbctx.fillRect(cx - rad * 0.2, cy - rad * 0.2, rad * 0.4, rad * 0.4);
  }
  // Subtle weathering cracks
  ypctx.strokeStyle = 'rgba(92, 70, 42, 0.20)';
  ypctx.lineWidth = 1.4;
  for (let i = 0; i < 6; i++) {
    let cx = rng() * 512;
    let cy = rng() * 512;
    ypctx.beginPath();
    ypctx.moveTo(cx, cy);
    for (let s = 0; s < 5; s++) {
      cx += (rng() - 0.5) * 32;
      cy += 18 + rng() * 26;
      ypctx.lineTo(cx, cy);
    }
    ypctx.stroke();
  }
  const c08YellowPlasterMap = configureRepeat(new THREE.CanvasTexture(ypc), true);
  const c08YellowPlasterBump = configureRepeat(new THREE.CanvasTexture(ypb), false);

  // 8. Antique weathered grey-brown rustic barn door (top 65% vertical, bottom 35% horizontal repair)
  const abc = makeCanvas(512, 512);
  const abctx = abc.getContext('2d');
  abctx.fillStyle = '#847360';
  abctx.fillRect(0, 0, 512, 512);
  const topH = Math.round(512 * 0.65);
  const vPlanks = 10;
  const vPW = 512 / vPlanks;
  for (let p = 0; p < vPlanks; p++) {
    const px = p * vPW;
    const tone = 0.88 + rng() * 0.22;
    abctx.fillStyle = `rgb(${Math.round(134 * tone)},${Math.round(116 * tone)},${Math.round(98 * tone)})`;
    abctx.fillRect(px + 2, 0, vPW - 4, topH);
    for (let g = 0; g < 12; g++) {
      abctx.fillStyle = rng() > 0.5 ? 'rgba(42, 34, 26, 0.18)' : 'rgba(176, 158, 134, 0.18)';
      abctx.fillRect(px + 3 + rng() * (vPW - 6), 0, 1 + rng() * 1.4, topH);
    }
    abctx.fillStyle = 'rgba(28, 22, 16, 0.72)';
    abctx.fillRect(px, 0, 3, topH);
  }
  // Bottom 35% rough horizontal repair planks with dark gaps
  const hRows = 5;
  const hRH = (512 - topH) / hRows;
  for (let r = 0; r < hRows; r++) {
    const ry = topH + r * hRH;
    const tone = 0.86 + rng() * 0.24;
    abctx.fillStyle = `rgb(${Math.round(126 * tone)},${Math.round(108 * tone)},${Math.round(90 * tone)})`;
    abctx.fillRect(0, ry + 2, 512, hRH - 4);
    for (let g = 0; g < 14; g++) {
      abctx.fillStyle = rng() > 0.5 ? 'rgba(38, 30, 22, 0.20)' : 'rgba(172, 154, 130, 0.18)';
      abctx.fillRect(0, ry + 4 + rng() * (hRH - 8), 512, 1 + rng() * 1.5);
    }
    abctx.fillStyle = 'rgba(24, 18, 14, 0.80)';
    abctx.fillRect(0, ry, 512, 3.5);
  }
  const c08AnnexBarnDoorTex = new THREE.CanvasTexture(abc);
  c08AnnexBarnDoorTex.colorSpace = THREE.SRGBColorSpace;
  c08AnnexBarnDoorTex.anisotropy = 4;

  // 9. Unplastered rough grey Pyrenean rubble-stone masonry (part1B & part2)
  const c08DarkRubbleStone = generateStonePair(
    8044,
    {
      mortar: '#838079',
      stones: [
        [142, 140, 134],
        [118, 118, 114],
        [160, 155, 146],
        [102, 104, 102],
        [170, 162, 150],
      ],
    },
    { rows: 18, gap: 2.6, ashlar: false }
  );

  // 10. Weathered reddish-brown curved clay tiles (teja árabe) for part3 & yellow annex
  const ctc = makeCanvas(512, 512);
  const ctb = makeCanvas(512, 512);
  const ctctx = ctc.getContext('2d');
  const ctbctx = ctb.getContext('2d');
  ctctx.fillStyle = '#4a2e24';
  ctctx.fillRect(0, 0, 512, 512);
  ctbctx.fillStyle = '#262626';
  ctbctx.fillRect(0, 0, 512, 512);
  const ctCols = 16;
  const ctRows = 8;
  const ctCW = 512 / ctCols;
  const ctRH = 512 / ctRows;
  const ctPal = ['#7a4c3b', '#643f32', '#8a5844', '#724637', '#6c493a'];
  for (let r = 0; r < ctRows; r++) {
    const ry = r * ctRH;
    for (let c = 0; c < ctCols; c++) {
      const cx = c * ctCW;
      const col = ctPal[Math.floor(rng() * ctPal.length)];
      const grd = ctctx.createLinearGradient(cx, 0, cx + ctCW, 0);
      grd.addColorStop(0.0, '#3a2219');
      grd.addColorStop(0.32, col);
      grd.addColorStop(0.55, '#9d6852');
      grd.addColorStop(0.82, col);
      grd.addColorStop(1.0, '#321e16');
      ctctx.fillStyle = grd;
      ctctx.fillRect(cx + 1, ry, ctCW - 2, ctRH - 2.5);
      ctctx.fillStyle = 'rgba(28, 16, 12, 0.58)';
      ctctx.fillRect(cx, ry + ctRH - 3, ctCW, 3);
      if (rng() > 0.78) {
        ctctx.fillStyle = `rgba(92, 92, 62, ${0.14 + rng() * 0.14})`;
        ctctx.fillRect(cx + 4, ry + ctRH * 0.4, ctCW - 8, ctRH * 0.45);
      }
      const bgrd = ctbctx.createLinearGradient(cx, 0, cx + ctCW, 0);
      bgrd.addColorStop(0.0, '#222222');
      bgrd.addColorStop(0.5, '#eaeaea');
      bgrd.addColorStop(1.0, '#222222');
      ctbctx.fillStyle = bgrd;
      ctbctx.fillRect(cx + 1, ry, ctCW - 2, ctRH - 3);
    }
  }
  const c08ClayRoof = {
    map: configureRepeat(new THREE.CanvasTexture(ctc), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(ctb), false),
  };

  // 11. Organic alpha-feathered weathered lime mortar wash patch for C-08 West plaza gable (e5)
  const mwc = makeCanvas(512, 512);
  const mwctx = mwc.getContext('2d');
  mwctx.clearRect(0, 0, 512, 512);
  const mwRng = mulberry32(8055);
  for (let i = 0; i < 65; i++) {
    const cx = 140 + mwRng() * 232;
    const cy = 120 + mwRng() * 272;
    const rad = 42 + mwRng() * 92;
    const g = mwctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
    const tone = mwRng();
    if (tone < 0.5) {
      g.addColorStop(0, `rgba(174, 167, 150, ${0.16 + mwRng() * 0.16})`);
      g.addColorStop(0.55, `rgba(164, 158, 142, ${0.09 + mwRng() * 0.09})`);
    } else {
      g.addColorStop(0, `rgba(153, 147, 132, ${0.15 + mwRng() * 0.15})`);
      g.addColorStop(0.55, `rgba(146, 140, 126, ${0.08 + mwRng() * 0.08})`);
    }
    g.addColorStop(1, 'rgba(164, 158, 142, 0)');
    mwctx.fillStyle = g;
    mwctx.beginPath();
    mwctx.arc(cx, cy, rad, 0, Math.PI * 2);
    mwctx.fill();
  }
  // Subtle mineral speckles strictly within soft interior ellipse
  for (let i = 0; i < 900; i++) {
    const ang = mwRng() * Math.PI * 2;
    const dist = Math.sqrt(mwRng()) * 175;
    const px = 256 + Math.cos(ang) * dist;
    const py = 256 + Math.sin(ang) * dist * 1.08;
    const alpha = Math.max(0, (1 - dist / 185) * 0.22);
    mwctx.fillStyle = mwRng() > 0.5 ? `rgba(120, 114, 102, ${alpha})` : `rgba(210, 202, 184, ${alpha})`;
    const sz = 1.5 + mwRng() * 3.0;
    mwctx.fillRect(px, py, sz, sz);
  }
  // Enforce smooth elliptical fade to alpha=0 well inside canvas edges
  mwctx.globalCompositeOperation = 'destination-in';
  const fade = mwctx.createRadialGradient(256, 256, 60, 256, 256, 232);
  fade.addColorStop(0, 'rgba(255,255,255,1)');
  fade.addColorStop(0.65, 'rgba(255,255,255,0.75)');
  fade.addColorStop(1, 'rgba(255,255,255,0)');
  mwctx.fillStyle = fade;
  mwctx.fillRect(0, 0, 512, 512);
  mwctx.globalCompositeOperation = 'source-over';
  const c08PlazaMortarWashTex = new THREE.CanvasTexture(mwc);
  c08PlazaMortarWashTex.colorSpace = THREE.SRGBColorSpace;
  c08PlazaMortarWashTex.anisotropy = 4;

  return {
    c08RoughStucco,
    c08DarkRubbleStone,
    c08ClayRoof,
    c08Frieze1: new THREE.MeshStandardMaterial({
      map: c08Frieze1Map,
      roughness: 0.88,
      metalness: 0.0,
    }),
    c08Frieze2: new THREE.MeshStandardMaterial({
      map: c08Frieze2Map,
      roughness: 0.88,
      metalness: 0.0,
    }),
    c08QuoinRed: new THREE.MeshStandardMaterial({
      map: c08QuoinRedMap,
      roughness: 0.88,
      metalness: 0.01,
    }),
    c08QuoinCream: new THREE.MeshStandardMaterial({
      map: c08QuoinCreamMap,
      roughness: 0.86,
      metalness: 0.01,
    }),
    c08PlinthStone: new THREE.MeshStandardMaterial({
      map: c08PlinthMap,
      roughness: 0.88,
      metalness: 0.01,
    }),
    c08PortalStone: new THREE.MeshStandardMaterial({
      map: c08PortalStoneMap,
      roughness: 0.86,
      metalness: 0.01,
    }),
    c08PortalWood: new THREE.MeshStandardMaterial({
      map: c08PortalWoodTex,
      roughness: 0.88,
      metalness: 0.02,
    }),
    c08BlueWood: new THREE.MeshStandardMaterial({
      color: 0x687e7e,
      roughness: 0.72,
      metalness: 0.02,
    }),
    c08Number23: new THREE.MeshStandardMaterial({
      map: c08Num23Tex,
      roughness: 0.45,
      metalness: 0.04,
    }),
    c08YellowPlaster: new THREE.MeshStandardMaterial({
      map: c08YellowPlasterMap,
      bumpMap: c08YellowPlasterBump,
      bumpScale: 0.055,
      roughness: 0.93,
      metalness: 0.0,
      side: THREE.DoubleSide,
    }),
    c08AnnexBarnDoor: new THREE.MeshStandardMaterial({
      map: c08AnnexBarnDoorTex,
      roughness: 0.90,
      metalness: 0.02,
    }),
    c08CorbelStone: new THREE.MeshStandardMaterial({
      color: 0x82807a,
      roughness: 0.90,
      metalness: 0.02,
    }),
    c08TrimOchre: new THREE.MeshStandardMaterial({
      color: 0xc7b698,
      roughness: 0.86,
      metalness: 0.01,
    }),
    c08TrimWhite: new THREE.MeshStandardMaterial({
      color: 0xeee8da,
      roughness: 0.84,
      metalness: 0.01,
    }),
    c08GutterRed: new THREE.MeshStandardMaterial({
      color: 0x7d4432,
      roughness: 0.65,
      metalness: 0.30,
    }),
    c08DownspoutGrey: new THREE.MeshStandardMaterial({
      color: 0x7d7f7e,
      roughness: 0.55,
      metalness: 0.40,
    }),
    c08PlazaMortarWash: new THREE.MeshStandardMaterial({
      map: c08PlazaMortarWashTex,
      transparent: true,
      depthWrite: false,
      roughness: 0.96,
      metalness: 0.0,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    }),
    c08CastIron: new THREE.MeshStandardMaterial({
      color: 0x6b7e8c,
      roughness: 0.48,
      metalness: 0.30,
    }),
    c08BrassSpout: new THREE.MeshStandardMaterial({
      color: 0x8f7a4a,
      roughness: 0.38,
      metalness: 0.72,
    }),
  };
}

/**
 * Generates procedural architectural textures for Casa C-23 (C/ Única, nº 10 — "Borda Diego"):
 * warm golden Sobrarbe rubble stone, mixed blue-grey & ochre garage stone masonry,
 * aged beige-grey curved clay tiles (teja), chocolate-brown sectional garage door,
 * carved hanging wooden "BORDA DIEGO" scroll sign with horseshoes, green wire garden mesh,
 * and smooth cream stair plaster / white lime surrounds.
 */
function createC23Materials() {
  const rng = mulberry32(230109);

  // 1. Warm golden-ochre Sobrarbe rubble stone (part2 upper body & part3)
  const c23GoldStone = generateStonePair(
    23101,
    {
      mortar: '#574a38',
      stones: [
        [168, 134, 86],
        [150, 118, 76],
        [184, 149, 98],
        [132, 106, 72],
        [160, 128, 88],
        [118, 98, 72],
        [190, 158, 108],
      ],
    },
    { rows: 22, gap: 2.2, ashlar: false }
  );

  // 2. Mixed cool blue-grey slate & golden-ochre stone masonry (garage front, piers & garden wall)
  const c23GarageStone = generateStonePair(
    23102,
    {
      mortar: '#b7b3a8',
      stones: [
        [92, 101, 108],
        [114, 120, 124],
        [74, 84, 92],
        [176, 150, 96],
        [158, 136, 88],
        [134, 138, 136],
        [102, 108, 112],
        [188, 162, 106],
      ],
    },
    { rows: 15, gap: 3.4, ashlar: true }
  );

  // 3. Weathered grey-sand/beige-terracotta curved clay roof tiles (teja)
  const trc = makeCanvas(512, 512);
  const trb = makeCanvas(512, 512);
  const trctx = trc.getContext('2d');
  const trbctx = trb.getContext('2d');
  trctx.fillStyle = '#6f6458';
  trctx.fillRect(0, 0, 512, 512);
  trbctx.fillStyle = '#2a2a2a';
  trbctx.fillRect(0, 0, 512, 512);
  const trCols = 18;
  const trRows = 10;
  const trCW = 512 / trCols;
  const trRH = 512 / trRows;
  const trPal = ['#9d9082', '#8f8274', '#ab9e8e', '#a58d78', '#83776b', '#b3a594'];
  for (let r = 0; r < trRows; r++) {
    const ry = r * trRH;
    for (let c = 0; c < trCols; c++) {
      const cx = c * trCW;
      const col = trPal[Math.floor(rng() * trPal.length)];
      const grd = trctx.createLinearGradient(cx, 0, cx + trCW, 0);
      grd.addColorStop(0.0, '#5a5046');
      grd.addColorStop(0.28, col);
      grd.addColorStop(0.52, '#c4b6a4');
      grd.addColorStop(0.80, col);
      grd.addColorStop(1.0, '#4f463d');
      trctx.fillStyle = grd;
      trctx.fillRect(cx + 0.8, ry, trCW - 1.6, trRH - 3);
      // Horizontal overlap shadow line
      trctx.fillStyle = 'rgba(38, 30, 24, 0.56)';
      trctx.fillRect(cx, ry + trRH - 3.2, trCW, 3.2);
      // Subtle top rim highlight under overlap
      trctx.fillStyle = 'rgba(218, 206, 188, 0.16)';
      trctx.fillRect(cx + 2, ry + 1, trCW - 4, 2);
      if (rng() > 0.72) {
        trctx.fillStyle = `rgba(92, 86, 68, ${0.12 + rng() * 0.12})`;
        trctx.fillRect(cx + 3, ry + trRH * 0.35, trCW - 6, trRH * 0.45);
      }
      const bgrd = trbctx.createLinearGradient(cx, 0, cx + trCW, 0);
      bgrd.addColorStop(0.0, '#222222');
      bgrd.addColorStop(0.5, '#ededed');
      bgrd.addColorStop(1.0, '#222222');
      trbctx.fillStyle = bgrd;
      trbctx.fillRect(cx + 1, ry, trCW - 2, trRH - 3);
    }
  }
  const c23TileRoof = {
    map: configureRepeat(new THREE.CanvasTexture(trc), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(trb), false),
  };

  // 4. Chocolate-brown horizontal-paneled sectional garage door
  const gdc = makeCanvas(512, 512);
  const gdctx = gdc.getContext('2d');
  gdctx.fillStyle = '#4f3d32';
  gdctx.fillRect(0, 0, 512, 512);
  const gdPanels = 5;
  const gdPH = 512 / gdPanels;
  for (let p = 0; p < gdPanels; p++) {
    const py = p * gdPH;
    const pGrad = gdctx.createLinearGradient(0, py, 0, py + gdPH);
    pGrad.addColorStop(0.0, '#5a463a');
    pGrad.addColorStop(0.14, '#524034');
    pGrad.addColorStop(0.84, '#48382d');
    pGrad.addColorStop(1.0, '#342720');
    gdctx.fillStyle = pGrad;
    gdctx.fillRect(0, py + 2, 512, gdPH - 4);
    // Horizontal bevel highlight & groove
    gdctx.fillStyle = 'rgba(130, 102, 84, 0.22)';
    gdctx.fillRect(0, py + 2, 512, 3);
    gdctx.fillStyle = '#261c16';
    gdctx.fillRect(0, py + gdPH - 4, 512, 4);
  }
  // Subtle vertical side shadow edges
  const leftSh = gdctx.createLinearGradient(0, 0, 26, 0);
  leftSh.addColorStop(0, 'rgba(20, 14, 10, 0.35)');
  leftSh.addColorStop(1, 'rgba(20, 14, 10, 0)');
  gdctx.fillStyle = leftSh;
  gdctx.fillRect(0, 0, 26, 512);
  const rightSh = gdctx.createLinearGradient(486, 0, 512, 0);
  rightSh.addColorStop(0, 'rgba(20, 14, 10, 0)');
  rightSh.addColorStop(1, 'rgba(20, 14, 10, 0.35)');
  gdctx.fillStyle = rightSh;
  gdctx.fillRect(486, 0, 26, 512);
  // Subtle micro grain
  for (let i = 0; i < 1800; i++) {
    gdctx.fillStyle = rng() > 0.5 ? 'rgba(255,240,225,0.025)' : 'rgba(18,12,8,0.04)';
    gdctx.fillRect(rng() * 512, rng() * 512, 4 + rng() * 14, 1.5);
  }
  // Centered dark handle recessed in bottom panel
  gdctx.fillStyle = '#1d1612';
  gdctx.beginPath();
  gdctx.roundRect(234, 446, 44, 16, 4);
  gdctx.fill();
  gdctx.strokeStyle = '#6f5848';
  gdctx.lineWidth = 2;
  gdctx.stroke();
  const c23GarageDoorTex = new THREE.CanvasTexture(gdc);
  c23GarageDoorTex.colorSpace = THREE.SRGBColorSpace;
  c23GarageDoorTex.anisotropy = 8;

  // 5. Carved rustic wooden hanging scroll/yoke sign "BORDA DIEGO" with flanking horseshoes
  const sgc = makeCanvas(512, 192);
  const sgctx = sgc.getContext('2d');
  sgctx.clearRect(0, 0, 512, 192);

  // Curved scroll/yoke board silhouette (dips softly in the middle, rounded ends)
  const drawBoardPath = (ctx, inset = 0) => {
    ctx.beginPath();
    ctx.moveTo(46 + inset, 42 + inset);
    ctx.quadraticCurveTo(100, 34 + inset, 146, 52 + inset);
    ctx.quadraticCurveTo(256, 102 + inset * 0.6, 366, 52 + inset);
    ctx.quadraticCurveTo(412, 34 + inset, 466 - inset, 42 + inset);
    ctx.quadraticCurveTo(498 - inset, 78, 468 - inset, 118 - inset);
    ctx.quadraticCurveTo(418, 128 - inset, 372, 108 - inset);
    ctx.quadraticCurveTo(256, 164 - inset * 0.6, 140, 108 - inset);
    ctx.quadraticCurveTo(94, 128 - inset, 44 + inset, 118 - inset);
    ctx.quadraticCurveTo(14 + inset, 78, 46 + inset, 42 + inset);
    ctx.closePath();
  };

  drawBoardPath(sgctx, 0);
  const boardGrad = sgctx.createLinearGradient(0, 38, 0, 156);
  boardGrad.addColorStop(0, '#c09052');
  boardGrad.addColorStop(0.45, '#a8783e');
  boardGrad.addColorStop(1, '#7a5228');
  sgctx.fillStyle = boardGrad;
  sgctx.fill();

  sgctx.save();
  drawBoardPath(sgctx, 0);
  sgctx.clip();
  for (let i = 0; i < 48; i++) {
    const gy = 30 + rng() * 140;
    sgctx.strokeStyle = rng() > 0.45 ? 'rgba(84, 52, 22, 0.20)' : 'rgba(218, 178, 118, 0.14)';
    sgctx.lineWidth = 1.5 + rng() * 2;
    sgctx.beginPath();
    sgctx.moveTo(0, gy);
    sgctx.quadraticCurveTo(256, gy + 24 + (rng() - 0.5) * 10, 512, gy + (rng() - 0.5) * 8);
    sgctx.stroke();
  }
  sgctx.restore();

  // Dark carved rim
  drawBoardPath(sgctx, 0);
  sgctx.strokeStyle = '#3d2412';
  sgctx.lineWidth = 6;
  sgctx.stroke();

  // Two dark forged iron horseshoes (U-shape) flanking the ends
  const drawHorseshoe = (hx, hy) => {
    sgctx.save();
    sgctx.translate(hx, hy);
    sgctx.strokeStyle = '#26201c';
    sgctx.lineWidth = 12;
    sgctx.lineCap = 'round';
    sgctx.beginPath();
    sgctx.arc(0, 0, 21, 0.18 * Math.PI, 0.82 * Math.PI, false);
    sgctx.stroke();
    sgctx.strokeStyle = '#4f463e';
    sgctx.lineWidth = 2.5;
    sgctx.beginPath();
    sgctx.arc(0, 0, 21, 0.22 * Math.PI, 0.78 * Math.PI, false);
    sgctx.stroke();
    sgctx.restore();
  };
  drawHorseshoe(64, 76);
  drawHorseshoe(448, 76);

  // Carved dark "BORDA DIEGO" lettering following the gentle downward arch
  const label = 'BORDA DIEGO';
  sgctx.font = 'bold 31px Georgia, serif';
  sgctx.textAlign = 'center';
  sgctx.textBaseline = 'middle';
  for (let i = 0; i < label.length; i++) {
    const t = i / (label.length - 1); // 0..1
    const u = (t - 0.5) * 2; // -1..1
    const cx = 148 + t * 216;
    const cy = 114 - u * u * 26;
    const ang = -Math.atan2(2 * u * 26, 108);
    sgctx.save();
    sgctx.translate(cx, cy);
    sgctx.rotate(ang);
    sgctx.fillStyle = '#e0b77a';
    sgctx.fillText(label[i], 1, 1.5);
    sgctx.fillStyle = '#24150a';
    sgctx.fillText(label[i], 0, 0);
    sgctx.restore();
  }

  const c23SignTex = new THREE.CanvasTexture(sgc);
  c23SignTex.colorSpace = THREE.SRGBColorSpace;
  c23SignTex.anisotropy = 8;

  // 6. Dark-green diamond wire garden fence mesh (alpha cutout)
  const fmc = makeCanvas(256, 256);
  const fmctx = fmc.getContext('2d');
  fmctx.clearRect(0, 0, 256, 256);
  fmctx.lineWidth = 3.6;
  const step = 24;
  for (let k = -256; k < 512; k += step) {
    fmctx.strokeStyle = '#246b48';
    fmctx.beginPath();
    fmctx.moveTo(k, 0);
    fmctx.lineTo(k + 256, 256);
    fmctx.stroke();

    fmctx.strokeStyle = '#2e8258';
    fmctx.beginPath();
    fmctx.moveTo(k, 256);
    fmctx.lineTo(k + 256, 0);
    fmctx.stroke();
  }
  fmctx.strokeStyle = '#1b5338';
  fmctx.lineWidth = 4.5;
  for (const hy of [18, 128, 238]) {
    fmctx.beginPath();
    fmctx.moveTo(0, hy);
    fmctx.lineTo(256, hy);
    fmctx.stroke();
  }
  const c23GreenMeshMap = configureRepeat(new THREE.CanvasTexture(fmc), true);

  return {
    c23GoldStone,
    c23GarageStone,
    c23TileRoof,
    c23GarageDoorMat: new THREE.MeshStandardMaterial({
      map: c23GarageDoorTex,
      roughness: 0.72,
      metalness: 0.14,
    }),
    c23SignMat: new THREE.MeshStandardMaterial({
      map: c23SignTex,
      transparent: false,
      alphaTest: 0.25,
      side: THREE.DoubleSide,
      roughness: 0.78,
      metalness: 0.04,
    }),
    c23GreenMesh: new THREE.MeshStandardMaterial({
      map: c23GreenMeshMap,
      transparent: false,
      alphaTest: 0.2,
      side: THREE.DoubleSide,
      roughness: 0.65,
      metalness: 0.22,
    }),
    c23StairPlaster: new THREE.MeshStandardMaterial({
      color: 0xe2d7c5,
      roughness: 0.90,
      metalness: 0.0,
      side: THREE.DoubleSide,
    }),
    c23StairStone: new THREE.MeshStandardMaterial({
      color: 0x767a7e,
      roughness: 0.88,
      metalness: 0.02,
    }),
    c23LimeTrim: new THREE.MeshStandardMaterial({
      color: 0xeae4d8,
      roughness: 0.92,
      metalness: 0.0,
    }),
    c23WoodTrim: new THREE.MeshStandardMaterial({
      color: 0x5c3822,
      roughness: 0.84,
      metalness: 0.02,
    }),
    c23DoorMahogany: new THREE.MeshStandardMaterial({
      color: 0x46261a,
      roughness: 0.82,
      metalness: 0.03,
    }),
    c23HoneyWood: new THREE.MeshStandardMaterial({
      color: 0xa66935,
      roughness: 0.78,
      metalness: 0.02,
    }),
    c23PorchGlass: new THREE.MeshStandardMaterial({
      color: 0x3e627e,
      roughness: 0.16,
      metalness: 0.48,
    }),
    c23ConcreteYard: new THREE.MeshStandardMaterial({
      color: 0xbab5aa,
      roughness: 0.94,
      metalness: 0.0,
    }),
    c23ChimneyPlaster: new THREE.MeshStandardMaterial({
      color: 0x595b5c,
      roughness: 0.92,
      metalness: 0.02,
    }),
    c23TerracottaFinial: new THREE.MeshStandardMaterial({
      color: 0xb96843,
      roughness: 0.80,
      metalness: 0.02,
    }),
  };
}

/**
 * Generates procedural materials for Casa C-16 (C/ Única, nº 14) and the Southern lane:
 * warm weathered sandy-ochre plaster, unplastered exposed hollow red-terracotta brick
 * balcony parapet, pale concrete, rust-brown iron, slatted roll-up blind, weathered
 * peeled-pine round-post garden fence (C-25), and transparent green wire mesh.
 */
function createC16Materials() {
  const rng = mulberry32(141894);
  const sz = 512;

  // 1. Warm weathered sandy-ochre rough-troweled plaster
  const sc = makeCanvas(sz, sz);
  const sb = makeCanvas(sz, sz);
  const sctx = sc.getContext('2d');
  const sbctx = sb.getContext('2d');
  sctx.fillStyle = '#c7aa7c';
  sctx.fillRect(0, 0, sz, sz);
  sbctx.fillStyle = '#808080';
  sbctx.fillRect(0, 0, sz, sz);
  for (let i = 0; i < 75; i++) {
    const cx = rng() * sz;
    const cy = rng() * sz;
    const r = 34 + rng() * 88;
    const g = sctx.createRadialGradient(cx, cy, 4, cx, cy, r);
    const tone = rng();
    g.addColorStop(
      0,
      tone > 0.55
        ? 'rgba(218, 194, 152, 0.16)'
        : tone > 0.2
        ? 'rgba(176, 146, 102, 0.15)'
        : 'rgba(138, 118, 86, 0.12)'
    );
    g.addColorStop(1, 'rgba(199, 170, 124, 0)');
    sctx.fillStyle = g;
    sctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  // Organic soft troweled plaster mottling (soft radial gradients, no stripes or hard spots)
  for (let i = 0; i < 65; i++) {
    const cx = rng() * sz;
    const cy = rng() * sz;
    const r = 28 + rng() * 68;
    const g = sctx.createRadialGradient(cx, cy, 4, cx, cy, r);
    if (rng() > 0.5) {
      g.addColorStop(0, `rgba(218, 196, 158, ${0.06 + rng() * 0.04})`);
      g.addColorStop(1, 'rgba(218, 196, 158, 0)');
    } else {
      g.addColorStop(0, `rgba(148, 122, 86, ${0.06 + rng() * 0.04})`);
      g.addColorStop(1, 'rgba(148, 122, 86, 0)');
    }
    sctx.fillStyle = g;
    sctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  for (let i = 0; i < 7000; i++) {
    const gx = rng() * sz;
    const gy = rng() * sz;
    const gs = 1.0 + rng() * 1.9;
    const a = 0.05 + rng() * 0.08;
    sctx.fillStyle = rng() > 0.5 ? `rgba(232,212,174,${a})` : `rgba(128,104,70,${a})`;
    sctx.fillRect(gx, gy, gs, gs);
    const bv = rng() > 0.5 ? 140 + Math.floor(rng() * 32) : 96 + Math.floor(rng() * 28);
    sbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    sbctx.fillRect(gx, gy, gs, gs);
  }
  const c16SandyMap = configureRepeat(new THREE.CanvasTexture(sc), true);
  const c16SandyBump = configureRepeat(new THREE.CanvasTexture(sb), false);

  // 2. Unplastered weathered exposed hollow red-terracotta brick (balcony parapet)
  const bc = makeCanvas(sz, sz);
  const bb = makeCanvas(sz, sz);
  const bctx = bc.getContext('2d');
  const bbctx = bb.getContext('2d');
  bctx.fillStyle = '#9e988e';
  bctx.fillRect(0, 0, sz, sz);
  bbctx.fillStyle = '#484848';
  bbctx.fillRect(0, 0, sz, sz);
  const brickPal = [
    [156, 74, 56],
    [138, 62, 48],
    [168, 86, 64],
    [122, 56, 44],
  ];
  const brRows = 12;
  const brCols = 4;
  const brRH = sz / brRows;
  const brCW = sz / brCols;
  for (let r = 0; r < brRows; r++) {
    const off = (r % 2) * (brCW * 0.5);
    for (let c = -1; c <= brCols; c++) {
      const col = brickPal[Math.floor(rng() * brickPal.length)];
      const sh = 0.88 + rng() * 0.22;
      const rr = Math.min(255, Math.round(col[0] * sh));
      const gg = Math.min(255, Math.round(col[1] * sh));
      const bbv = Math.min(255, Math.round(col[2] * sh));
      const bx = c * brCW + off + 4;
      const by = r * brRH + 4;
      const bw = brCW - 8;
      const bh = brRH - 8;
      bctx.fillStyle = `rgb(${rr},${gg},${bbv})`;
      bctx.fillRect(bx, by, bw, bh);
      // Hollow-brick horizontal scoring & occasional chipped mortar smudge
      bctx.fillStyle = 'rgba(48, 22, 16, 0.28)';
      bctx.fillRect(bx + 2, by + bh * 0.34, bw - 4, 2);
      bctx.fillRect(bx + 2, by + bh * 0.68, bw - 4, 2);
      if (rng() > 0.68) {
        bctx.fillStyle = `rgba(176, 168, 152, ${0.28 + rng() * 0.26})`;
        bctx.fillRect(bx + rng() * (bw * 0.5), by + rng() * (bh * 0.5), 16 + rng() * 28, 10 + rng() * 14);
      }
      const bv = Math.round(158 + rng() * 58);
      bbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bbctx.fillRect(bx, by, bw, bh);
    }
  }
  const c16BrickMap = configureRepeat(new THREE.CanvasTexture(bc), true);
  const c16BrickBump = configureRepeat(new THREE.CanvasTexture(bb), false);

  // 3. Horizontal slatted tan-wood persiana enrollable (balcony doorway)
  const shc = makeCanvas(256, 256);
  const shctx = shc.getContext('2d');
  shctx.fillStyle = '#8b6f4a';
  shctx.fillRect(0, 0, 256, 256);
  for (let sy = 0; sy < 256; sy += 10) {
    shctx.fillStyle = sy % 20 === 0 ? '#a98960' : '#9c7d56';
    shctx.fillRect(0, sy, 256, 7);
    shctx.fillStyle = '#4c3a25';
    shctx.fillRect(0, sy + 7, 256, 3);
  }
  const c16ShutterTex = new THREE.CanvasTexture(shc);
  c16ShutterTex.colorSpace = THREE.SRGBColorSpace;

  // 4. Weathered grey-brown peeled-pine rustic wood fence grain (C-25 garden)
  const wc = makeCanvas(sz, sz);
  const wb = makeCanvas(sz, sz);
  const wctx = wc.getContext('2d');
  const wbctx = wb.getContext('2d');
  wctx.fillStyle = '#73624f';
  wctx.fillRect(0, 0, sz, sz);
  wbctx.fillStyle = '#808080';
  wbctx.fillRect(0, 0, sz, sz);
  for (let x = 0; x < sz; x += 2) {
    const shade = (rng() - 0.5) * 32;
    const r = Math.min(255, Math.max(0, Math.round(115 + shade)));
    const g = Math.min(255, Math.max(0, Math.round(98 + shade * 0.92)));
    const b = Math.min(255, Math.max(0, Math.round(79 + shade * 0.85)));
    wctx.fillStyle = `rgb(${r},${g},${b})`;
    wctx.fillRect(x, 0, 2, sz);
    const bv = Math.min(255, Math.max(0, Math.round(128 + shade * 1.4)));
    wbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    wbctx.fillRect(x, 0, 2, sz);
  }
  for (let i = 0; i < 45; i++) {
    const kx = rng() * sz;
    const ky = rng() * sz;
    wctx.fillStyle = rng() > 0.45 ? 'rgba(54,44,34,0.36)' : 'rgba(156,144,126,0.20)';
    wctx.beginPath();
    wctx.ellipse(kx, ky, 4 + rng() * 6, 12 + rng() * 24, 0, 0, Math.PI * 2);
    wctx.fill();
  }
  const c16WoodMap = configureRepeat(new THREE.CanvasTexture(wc), true);
  const c16WoodBump = configureRepeat(new THREE.CanvasTexture(wb), false);

  // 5. Transparent diamond/grid dark-green garden wire mesh (image_3.png left border)
  const gmc = makeCanvas(128, 128);
  const gmctx = gmc.getContext('2d');
  gmctx.clearRect(0, 0, 128, 128);
  gmctx.strokeStyle = '#2d5e34';
  gmctx.lineWidth = 4;
  for (let i = -128; i <= 256; i += 24) {
    gmctx.beginPath();
    gmctx.moveTo(i, 0);
    gmctx.lineTo(i + 128, 128);
    gmctx.stroke();
    gmctx.beginPath();
    gmctx.moveTo(i + 128, 0);
    gmctx.lineTo(i, 128);
    gmctx.stroke();
  }
  const c16GreenMeshTex = configureRepeat(new THREE.CanvasTexture(gmc), true);
  c16GreenMeshTex.repeat.set(3, 1.5);

  // 6. Weathered concrete texture & bump map for C-16 SW dwarf wall, coping & curb
  const ccSz = 256;
  const cc = makeCanvas(ccSz, ccSz);
  const cb = makeCanvas(ccSz, ccSz);
  const cctx = cc.getContext('2d');
  const cbctx = cb.getContext('2d');
  cctx.fillStyle = '#9f9a90';
  cctx.fillRect(0, 0, ccSz, ccSz);
  cbctx.fillStyle = '#808080';
  cbctx.fillRect(0, 0, ccSz, ccSz);
  for (let i = 0; i < 40; i++) {
    const cx = rng() * ccSz;
    const cy = rng() * ccSz;
    const r = 18 + rng() * 44;
    const g = cctx.createRadialGradient(cx, cy, 2, cx, cy, r);
    const dark = rng() > 0.45;
    g.addColorStop(0, dark ? 'rgba(98, 94, 84, 0.16)' : 'rgba(182, 177, 166, 0.14)');
    g.addColorStop(1, 'rgba(159, 154, 144, 0)');
    cctx.fillStyle = g;
    cctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  for (let i = 0; i < 3200; i++) {
    const gx = rng() * ccSz;
    const gy = rng() * ccSz;
    const gs = 1 + rng() * 1.6;
    const a = 0.05 + rng() * 0.08;
    cctx.fillStyle = rng() > 0.5 ? `rgba(210,206,196,${a})` : `rgba(82,78,70,${a})`;
    cctx.fillRect(gx, gy, gs, gs);
    const bv = rng() > 0.5 ? 142 + Math.floor(rng() * 34) : 92 + Math.floor(rng() * 32);
    cbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    cbctx.fillRect(gx, gy, gs, gs);
  }
  const c16ConcreteMap = configureRepeat(new THREE.CanvasTexture(cc), true);
  const c16ConcreteBump = configureRepeat(new THREE.CanvasTexture(cb), false);

  return {
    c16SandyPlaster: { map: c16SandyMap, bumpMap: c16SandyBump },
    c16ExposedBrick: { map: c16BrickMap, bumpMap: c16BrickBump },
    c16ConcreteMat: new THREE.MeshStandardMaterial({
      map: c16ConcreteMap,
      bumpMap: c16ConcreteBump,
      bumpScale: 0.04,
      roughness: 0.92,
      metalness: 0.02,
    }),
    c16RustIronMat: new THREE.MeshStandardMaterial({
      color: 0x6b412e,
      roughness: 0.68,
      metalness: 0.28,
    }),
    c16ShutterBlindMat: new THREE.MeshStandardMaterial({
      map: c16ShutterTex,
      roughness: 0.80,
      metalness: 0.02,
    }),
    c16WoodFenceMat: { map: c16WoodMap, bumpMap: c16WoodBump },
    c16GreenMeshMat: new THREE.MeshStandardMaterial({
      map: c16GreenMeshTex,
      alphaTest: 0.25,
      transparent: true,
      roughness: 0.6,
      metalness: 0.25,
      side: THREE.DoubleSide,
    }),
  };
}

/**
 * Generates procedural architectural textures for Borda / Casa C-32 (C/ Única, nº 4A):
 * weathered pale grey-beige Sobrarbe limestone rubble, aged grey-ochre curved clay tiles,
 * dark chocolate-brown horizontal-slat shutters, rough-hewn dark timber lintels, cut stone,
 * lime-plastered espantabrujas chimney, zinc downspout, and verge cap tiles.
 */
function createC32Materials() {
  const rng = mulberry32(320400);

  // 1. Bright weathered pale grey-beige Sobrarbe limestone rubble masonry
  const c32Stone = generateStonePair(
    3204,
    {
      mortar: '#cec8ba',
      stones: [
        [198, 195, 186],
        [214, 208, 194],
        [228, 222, 208],
        [176, 177, 171],
        [190, 182, 166],
        [162, 160, 152],
      ],
    },
    { rows: 22, gap: 2.8, ashlar: false }
  );

  // 2. Aged grey-tan / muted ochre Pyrenean curved clay tiles (teja árabe envejecida)
  const rc = makeCanvas(512, 512);
  const rb = makeCanvas(512, 512);
  const rctx = rc.getContext('2d');
  const rbctx = rb.getContext('2d');
  rctx.fillStyle = '#574e44';
  rctx.fillRect(0, 0, 512, 512);
  rbctx.fillStyle = '#404040';
  rbctx.fillRect(0, 0, 512, 512);
  const tileCols = 14;
  const tileRows = 16;
  const tw = 512 / tileCols;
  const th = 512 / tileRows;
  const palette = [
    [124, 109, 92],  // #7c6d5c
    [156, 135, 108], // #9c876c
    [100, 89, 76],   // #64594c
    [140, 120, 97],
  ];
  for (let r = 0; r < tileRows; r++) {
    const ry = r * th;
    for (let c = 0; c < tileCols; c++) {
      const rx = c * tw + ((r % 2) * tw * 0.14);
      const base = palette[Math.floor(rng() * palette.length)];
      const tone = 0.86 + rng() * 0.28;
      const rr = Math.min(255, Math.round(base[0] * tone));
      const gg = Math.min(255, Math.round(base[1] * tone));
      const bb = Math.min(255, Math.round(base[2] * tone));
      const grad = rctx.createLinearGradient(rx, 0, rx + tw, 0);
      grad.addColorStop(0, `rgb(${Math.round(rr * 0.62)},${Math.round(gg * 0.62)},${Math.round(bb * 0.62)})`);
      grad.addColorStop(0.45, `rgb(${rr},${gg},${bb})`);
      grad.addColorStop(0.85, `rgb(${Math.round(rr * 0.84)},${Math.round(gg * 0.84)},${Math.round(bb * 0.84)})`);
      grad.addColorStop(1, `rgb(${Math.round(rr * 0.54)},${Math.round(gg * 0.54)},${Math.round(bb * 0.54)})`);
      rctx.fillStyle = grad;
      rctx.fillRect(rx, ry, tw - 1.5, th - 2);
      if (rng() > 0.72) {
        rctx.fillStyle = `rgba(104, 112, 82, ${0.14 + rng() * 0.18})`;
        rctx.fillRect(rx + 2, ry + 2, tw * 0.58, th * 0.52);
      }
      if (rng() > 0.76) {
        rctx.fillStyle = `rgba(68, 66, 62, ${0.20 + rng() * 0.22})`;
        rctx.fillRect(rx + tw * 0.24, ry + 1, tw * 0.48, th * 0.72);
      }
      rctx.fillStyle = 'rgba(26, 20, 14, 0.48)';
      rctx.fillRect(rx, ry + th - 2.6, tw, 2.6);

      const bgrad = rbctx.createLinearGradient(rx, 0, rx + tw, 0);
      bgrad.addColorStop(0, '#383838');
      bgrad.addColorStop(0.5, '#d6d6d6');
      bgrad.addColorStop(1, '#303030');
      rbctx.fillStyle = bgrad;
      rbctx.fillRect(rx, ry, tw - 1.5, th - 2);
    }
  }
  const c32RoofMap = configureRepeat(new THREE.CanvasTexture(rc), true);
  const c32RoofBump = configureRepeat(new THREE.CanvasTexture(rb), false);

  // 3. Chocolate-brown horizontal-slat wooden roller blind / shutter (256x256)
  const shc = makeCanvas(256, 256);
  const shctx = shc.getContext('2d');
  shctx.fillStyle = '#684333';
  shctx.fillRect(0, 0, 256, 256);
  for (let sy = 0; sy < 256; sy += 8) {
    shctx.fillStyle = sy % 16 === 0 ? '#7a503d' : '#684333';
    shctx.fillRect(0, sy, 256, 5.5);
    shctx.fillStyle = '#331e15';
    shctx.fillRect(0, sy + 5.5, 256, 2.5);
    shctx.fillStyle = 'rgba(182, 134, 102, 0.18)';
    shctx.fillRect(0, sy, 256, 1.2);
  }
  const c32ShutterTex = new THREE.CanvasTexture(shc);
  c32ShutterTex.colorSpace = THREE.SRGBColorSpace;
  c32ShutterTex.anisotropy = 4;

  return {
    c32Stone,
    c32ClayRoof: { map: c32RoofMap, bumpMap: c32RoofBump },
    c32ShutterBrown: new THREE.MeshStandardMaterial({
      map: c32ShutterTex,
      roughness: 0.84,
      metalness: 0.02,
    }),
    c32TimberLintel: new THREE.MeshStandardMaterial({
      color: 0x3f352b,
      roughness: 0.92,
      metalness: 0.02,
    }),
    c32CutStone: new THREE.MeshStandardMaterial({
      color: 0xbdb7aa,
      roughness: 0.88,
      metalness: 0.02,
    }),
    c32ChimneyPlaster: new THREE.MeshStandardMaterial({
      color: 0xc9c5bb,
      roughness: 0.90,
      metalness: 0.02,
    }),
    c32Downspout: new THREE.MeshStandardMaterial({
      color: 0x8e969b,
      roughness: 0.50,
      metalness: 0.45,
    }),
    c32VergeTile: new THREE.MeshStandardMaterial({
      color: 0x91775f,
      roughness: 0.84,
      metalness: 0.02,
    }),
  };
}

/**
 * Generates procedural materials for Casa C-25 (C/ Única, nº 10B):
 * warm chalky whitewashed stone gable, Sobrarbe rubble masonry heavily smeared with
 * weathered ochre-olive lime mortar, cool grey-brown ribbed wave roof tiles,
 * weathered cut limestone (balcony slab, corbels, sills, finial), and dark door wood.
 */
function createC25Materials() {
  const rng = mulberry32(251894);
  const sz = 512;

  // 1. Crisp warm whitewash painted over rough horizontal Pyrenean stone courses
  const wc = makeCanvas(sz, sz);
  const wb = makeCanvas(sz, sz);
  const wctx = wc.getContext('2d');
  const wbctx = wb.getContext('2d');
  wctx.fillStyle = '#eae5da';
  wctx.fillRect(0, 0, sz, sz);
  wbctx.fillStyle = '#787878';
  wbctx.fillRect(0, 0, sz, sz);
  const wRows = 14;
  for (let r = 0; r < wRows; r++) {
    const ry = (r / wRows) * sz;
    const rh = sz / wRows;
    let rx = -rng() * 48;
    while (rx < sz + 40) {
      const rw = 44 + rng() * 88;
      const sh = 0.94 + rng() * 0.10;
      const cr = Math.min(255, Math.round(234 * sh));
      const cg = Math.min(255, Math.round(229 * sh));
      const cb = Math.min(255, Math.round(218 * sh));
      // Subtle recessed mortar shadow around stone course
      wctx.fillStyle = 'rgba(176, 170, 158, 0.34)';
      wctx.fillRect(rx, ry, rw, rh);
      wctx.fillStyle = `rgb(${cr},${cg},${cb})`;
      wctx.fillRect(rx + 2, ry + 2 + rng() * 1.5, rw - 5, rh - 5 - rng() * 1.5);
      const bv = Math.round(138 + rng() * 48);
      wbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      wbctx.fillRect(rx + 2, ry + 2, rw - 5, rh - 5);
      rx += rw;
    }
  }
  for (let i = 0; i < 45; i++) {
    const cx = rng() * sz;
    const cy = rng() * sz;
    const rad = 24 + rng() * 64;
    const g = wctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
    g.addColorStop(0, rng() > 0.5 ? 'rgba(246, 242, 234, 0.16)' : 'rgba(172, 164, 148, 0.13)');
    g.addColorStop(1, 'rgba(234, 229, 218, 0)');
    wctx.fillStyle = g;
    wctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
  }
  for (let i = 0; i < 4500; i++) {
    const gx = rng() * sz;
    const gy = rng() * sz;
    const gs = 1 + rng() * 1.7;
    const a = 0.04 + rng() * 0.06;
    wctx.fillStyle = rng() > 0.5 ? `rgba(250,247,240,${a})` : `rgba(130,122,110,${a})`;
    wctx.fillRect(gx, gy, gs, gs);
  }
  const c25WhiteMap = configureRepeat(new THREE.CanvasTexture(wc), true);
  const c25WhiteBump = configureRepeat(new THREE.CanvasTexture(wb), false);

  // 2. Aged Sobrarbe irregular rubble heavily smeared with weathered sandy-ochre/olive lime mortar
  const rc = makeCanvas(sz, sz);
  const rb = makeCanvas(sz, sz);
  const rctx = rc.getContext('2d');
  const rbctx = rb.getContext('2d');
  rctx.fillStyle = '#928868';
  rctx.fillRect(0, 0, sz, sz);
  rbctx.fillStyle = '#626262';
  rbctx.fillRect(0, 0, sz, sz);
  const rubPal = [
    [110, 109, 104], // #6e6d68
    [132, 123, 105], // #847b69
    [92, 94, 92],    // #5c5e5c
    [122, 114, 96],
  ];
  const rRows = 16;
  for (let r = 0; r < rRows; r++) {
    const ry = (r / rRows) * sz;
    const rh = sz / rRows;
    let rx = -rng() * 52;
    while (rx < sz + 52) {
      const rw = 26 + rng() * 68;
      const sh = 0.85 + rng() * 0.28;
      const col = rubPal[Math.floor(rng() * rubPal.length)];
      const cr = Math.min(255, Math.round(col[0] * sh));
      const cg = Math.min(255, Math.round(col[1] * sh));
      const cb = Math.min(255, Math.round(col[2] * sh));
      const inset = 3 + rng() * 4;
      rctx.fillStyle = `rgb(${cr},${cg},${cb})`;
      rctx.beginPath();
      rctx.roundRect(rx + inset, ry + inset * 0.8, rw - inset * 2, rh - inset * 1.6, 5);
      rctx.fill();
      const bv = Math.round(145 + rng() * 62);
      rbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      rbctx.beginPath();
      rbctx.roundRect(rx + inset, ry + inset * 0.8, rw - inset * 2, rh - inset * 1.6, 5);
      rbctx.fill();
      rx += rw;
    }
  }
  // Broad smeared ochre/olive-beige lime mortar patches matching image_3.png
  for (let i = 0; i < 68; i++) {
    const cx = rng() * sz;
    const cy = rng() * sz;
    const rad = 28 + rng() * 82;
    const g = rctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
    const tone = rng();
    if (tone > 0.45) {
      g.addColorStop(0, `rgba(156, 145, 109, ${0.42 + rng() * 0.24})`); // #9c916d
      g.addColorStop(1, 'rgba(156, 145, 109, 0)');
    } else if (tone > 0.16) {
      g.addColorStop(0, `rgba(141, 133, 99, ${0.38 + rng() * 0.24})`); // #8d8563
      g.addColorStop(1, 'rgba(141, 133, 99, 0)');
    } else {
      g.addColorStop(0, `rgba(92, 90, 74, ${0.28 + rng() * 0.20})`);
      g.addColorStop(1, 'rgba(92, 90, 74, 0)');
    }
    rctx.fillStyle = g;
    rctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
  }
  for (let i = 0; i < 7500; i++) {
    const gx = rng() * sz;
    const gy = rng() * sz;
    const gs = 1 + rng() * 2.0;
    const a = 0.05 + rng() * 0.09;
    rctx.fillStyle = rng() > 0.5 ? `rgba(210,198,166,${a})` : `rgba(58,56,48,${a})`;
    rctx.fillRect(gx, gy, gs, gs);
    const bv = rng() > 0.5 ? 148 + Math.floor(rng() * 36) : 84 + Math.floor(rng() * 32);
    rbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    rbctx.fillRect(gx, gy, gs, gs);
  }
  const c25RubbleMap = configureRepeat(new THREE.CanvasTexture(rc), true);
  const c25RubbleBump = configureRepeat(new THREE.CanvasTexture(rb), false);

  // 3. Weathered cool grey-brown ribbed concrete/ceramic wave roof tiles
  const tc = makeCanvas(sz, sz);
  const tb = makeCanvas(sz, sz);
  const tctx = tc.getContext('2d');
  const tbctx = tb.getContext('2d');
  tctx.fillStyle = '#767068';
  tctx.fillRect(0, 0, sz, sz);
  tbctx.fillStyle = '#808080';
  tbctx.fillRect(0, 0, sz, sz);
  const tileCols = 16;
  const tileRows = 10;
  const cw = sz / tileCols;
  const rh = sz / tileRows;
  for (let c = 0; c < tileCols; c++) {
    const x0 = c * cw;
    const vg = tctx.createLinearGradient(x0, 0, x0 + cw, 0);
    vg.addColorStop(0.0, '#5a554e');
    vg.addColorStop(0.28, '#847b70');
    vg.addColorStop(0.55, '#767068');
    vg.addColorStop(0.82, '#656058');
    vg.addColorStop(1.0, '#4f4a44');
    tctx.fillStyle = vg;
    tctx.fillRect(x0, 0, cw + 0.5, sz);
    const bg = tbctx.createLinearGradient(x0, 0, x0 + cw, 0);
    bg.addColorStop(0.0, '#383838');
    bg.addColorStop(0.32, '#d8d8d8');
    bg.addColorStop(0.75, '#707070');
    bg.addColorStop(1.0, '#2e2e2e');
    tbctx.fillStyle = bg;
    tbctx.fillRect(x0, 0, cw + 0.5, sz);
  }
  for (let r = 0; r < tileRows; r++) {
    const y0 = r * rh;
    tctx.fillStyle = 'rgba(34, 30, 26, 0.36)';
    tctx.fillRect(0, y0, sz, 4);
    tctx.fillStyle = 'rgba(186, 178, 166, 0.14)';
    tctx.fillRect(0, y0 + 4, sz, 3);
    tbctx.fillStyle = 'rgba(30, 30, 30, 0.65)';
    tbctx.fillRect(0, y0, sz, 4);
  }
  for (let i = 0; i < 4200; i++) {
    const gx = rng() * sz;
    const gy = rng() * sz;
    const gs = 1 + rng() * 2.2;
    tctx.fillStyle = rng() > 0.5 ? 'rgba(200,192,178,0.08)' : 'rgba(42,38,34,0.10)';
    tctx.fillRect(gx, gy, gs, gs);
  }
  const c25RoofMap = configureRepeat(new THREE.CanvasTexture(tc), true);
  const c25RoofBump = configureRepeat(new THREE.CanvasTexture(tb), false);

  // 4. Weathered cut limestone for balcony slab, corbels, sills, lintels & finial
  const lc = makeCanvas(256, 256);
  const lb = makeCanvas(256, 256);
  const lctx = lc.getContext('2d');
  const lbctx = lb.getContext('2d');
  lctx.fillStyle = '#b8b2a4';
  lctx.fillRect(0, 0, 256, 256);
  lbctx.fillStyle = '#808080';
  lbctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 36; i++) {
    const cx = rng() * 256;
    const cy = rng() * 256;
    const rad = 16 + rng() * 42;
    const g = lctx.createRadialGradient(cx, cy, 2, cx, cy, rad);
    g.addColorStop(0, rng() > 0.5 ? 'rgba(208, 202, 190, 0.16)' : 'rgba(116, 110, 98, 0.16)');
    g.addColorStop(1, 'rgba(184, 178, 164, 0)');
    lctx.fillStyle = g;
    lctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
  }
  for (let i = 0; i < 2400; i++) {
    const gx = rng() * 256;
    const gy = rng() * 256;
    const gs = 1 + rng() * 1.6;
    lctx.fillStyle = rng() > 0.5 ? 'rgba(224,218,206,0.08)' : 'rgba(84,78,70,0.09)';
    lctx.fillRect(gx, gy, gs, gs);
    const bv = rng() > 0.5 ? 142 + Math.floor(rng() * 32) : 92 + Math.floor(rng() * 32);
    lbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    lbctx.fillRect(gx, gy, gs, gs);
  }
  const c25CutMap = configureRepeat(new THREE.CanvasTexture(lc), true);
  const c25CutBump = configureRepeat(new THREE.CanvasTexture(lb), false);

  return {
    c25WhitewashStone: { map: c25WhiteMap, bumpMap: c25WhiteBump },
    c25RubbleMortar: { map: c25RubbleMap, bumpMap: c25RubbleBump },
    c25RoofTile: { map: c25RoofMap, bumpMap: c25RoofBump },
    c25CutStone: new THREE.MeshStandardMaterial({
      map: c25CutMap,
      bumpMap: c25CutBump,
      bumpScale: 0.04,
      roughness: 0.90,
      metalness: 0.02,
    }),
    c25DoorWood: new THREE.MeshStandardMaterial({
      color: 0x4b3828,
      roughness: 0.85,
      metalness: 0.02,
    }),
  };
}

/**
 * Procedural PBR materials for Casa C-33 (Borda / Afueras, nº 1):
 * warm honey-grey Pyrenean limestone, signature pale cream-sand barrel-tile roof,
 * crushed grey gravel forecourt, pale limestone patio flagstones, mowed lawn,
 * reddish-brown entry door, frosted glass sidelight, barrel planters, wicker, and walnut tree.
 */
function createC33Materials() {
  const rng = mulberry32(33041);

  // 1. Warm honey-grey / beige-taupe coursed limestone with visible pale cream mortar
  const c33Limestone = generateStonePair(
    33011,
    {
      mortar: '#cfc6b6',
      stones: [
        [154, 144, 128], // #9a9080
        [130, 120, 106], // #82786a
        [178, 166, 146], // #b2a692
        [110, 102, 92],  // #6e665c
      ],
    },
    { rows: 15, gap: 3.6 }
  );

  // 2. Signature bright pale cream-sand / light terracotta-beige barrel-tile roof
  const rc = makeCanvas(512, 512);
  const rb = makeCanvas(512, 512);
  const rctx = rc.getContext('2d');
  const rbctx = rb.getContext('2d');
  rctx.fillStyle = '#cbb18d';
  rctx.fillRect(0, 0, 512, 512);
  rbctx.fillStyle = '#808080';
  rbctx.fillRect(0, 0, 512, 512);
  const tileCols = 16;
  const tileRows = 11;
  const cw = 512 / tileCols;
  const rh = 512 / tileRows;
  const tilePalette = ['#d8c2a0', '#cbb18d', '#bfa078', '#e0cca9', '#c7aa82'];
  for (let row = 0; row < tileRows; row++) {
    const y0 = row * rh;
    for (let col = 0; col < tileCols; col++) {
      const x0 = col * cw;
      const base = tilePalette[Math.floor(rng() * tilePalette.length)];
      const grad = rctx.createLinearGradient(x0, 0, x0 + cw, 0);
      grad.addColorStop(0.0, 'rgba(92,70,48,0.45)');
      grad.addColorStop(0.28, base);
      grad.addColorStop(0.68, base);
      grad.addColorStop(1.0, 'rgba(84,64,42,0.52)');
      rctx.fillStyle = grad;
      rctx.fillRect(x0, y0, cw, rh - 1);
      // Tile course overlap shadow
      rctx.fillStyle = 'rgba(72,54,36,0.42)';
      rctx.fillRect(x0, y0 + rh - 4.5, cw, 4.5);
      // Subtle highlight ridge
      const bgrad = rbctx.createLinearGradient(x0, 0, x0 + cw, 0);
      bgrad.addColorStop(0, '#383838');
      bgrad.addColorStop(0.5, '#eaeaea');
      bgrad.addColorStop(1, '#383838');
      rbctx.fillStyle = bgrad;
      rbctx.fillRect(x0, y0, cw, rh - 2);
      rbctx.fillStyle = '#252525';
      rbctx.fillRect(x0, y0 + rh - 3, cw, 3);
    }
  }
  const c33PaleTileRoof = {
    map: configureRepeat(new THREE.CanvasTexture(rc), true),
    bumpMap: configureRepeat(new THREE.CanvasTexture(rb), false),
  };

  // 3. Speckled pale cool-grey crushed limestone gravel forecourt
  const gc = makeCanvas(256, 256);
  const gb = makeCanvas(256, 256);
  const gctx = gc.getContext('2d');
  const gbctx = gb.getContext('2d');
  gctx.fillStyle = '#a8adb3';
  gctx.fillRect(0, 0, 256, 256);
  gbctx.fillStyle = '#787878';
  gbctx.fillRect(0, 0, 256, 256);
  const gravelPalette = ['#b5b9be', '#9a9fa6', '#ced1d5', '#7d8289', '#c2c5ca'];
  for (let i = 0; i < 4800; i++) {
    const gx = rng() * 256;
    const gy = rng() * 256;
    const gr = 1.0 + rng() * 2.6;
    gctx.fillStyle = gravelPalette[Math.floor(rng() * gravelPalette.length)];
    gctx.fillRect(gx, gy, gr, gr * (0.7 + rng() * 0.6));
    const bv = Math.round(70 + rng() * 165);
    gbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    gbctx.fillRect(gx, gy, gr, gr);
  }
  const c33GravelMap = configureRepeat(new THREE.CanvasTexture(gc), true);
  const c33GravelBump = configureRepeat(new THREE.CanvasTexture(gb), false);

  // 4. Warm pale cream-beige irregular limestone patio paving flagstones
  const fc = makeCanvas(512, 512);
  const fb = makeCanvas(512, 512);
  const fctx = fc.getContext('2d');
  const fbctx = fb.getContext('2d');
  fctx.fillStyle = '#b0a694';
  fctx.fillRect(0, 0, 512, 512);
  fbctx.fillStyle = '#383838';
  fbctx.fillRect(0, 0, 512, 512);
  const flagPalette = ['#ded6c5', '#cec5b2', '#ebe4d6', '#b8ae99', '#e3dbcb'];
  const fRows = 7;
  const fRowH = 512 / fRows;
  for (let r = 0; r < fRows; r++) {
    let x = -rng() * 30;
    const y0 = r * fRowH;
    while (x < 540) {
      const fw = 54 + rng() * 68;
      fctx.fillStyle = flagPalette[Math.floor(rng() * flagPalette.length)];
      fctx.fillRect(x + 3, y0 + 3, fw - 6, fRowH - 6);
      fbctx.fillStyle = '#c8c8c8';
      fbctx.fillRect(x + 3, y0 + 3, fw - 6, fRowH - 6);
      // Subtle mineral speckle
      for (let k = 0; k < 14; k++) {
        fctx.fillStyle = rng() > 0.5 ? 'rgba(255,250,240,0.22)' : 'rgba(120,108,90,0.16)';
        fctx.fillRect(x + 5 + rng() * Math.max(4, fw - 12), y0 + 5 + rng() * (fRowH - 12), 4 + rng() * 10, 3 + rng() * 7);
      }
      x += fw;
    }
  }
  const c33FlagMap = configureRepeat(new THREE.CanvasTexture(fc), true);
  const c33FlagBump = configureRepeat(new THREE.CanvasTexture(fb), false);

  // 5. Lush mowed green mountain lawn texture
  const lc = makeCanvas(256, 256);
  const lctx = lc.getContext('2d');
  lctx.fillStyle = '#538732';
  lctx.fillRect(0, 0, 256, 256);
  const lawnTones = ['#62993c', '#467629', '#5a8f35', '#6aa343'];
  for (let i = 0; i < 650; i++) {
    lctx.fillStyle = lawnTones[Math.floor(rng() * lawnTones.length)];
    lctx.globalAlpha = 0.25 + rng() * 0.25;
    lctx.beginPath();
    lctx.ellipse(rng() * 256, rng() * 256, 4 + rng() * 14, 3 + rng() * 10, rng() * Math.PI, 0, Math.PI * 2);
    lctx.fill();
  }
  lctx.globalAlpha = 1.0;
  const c33LawnMap = configureRepeat(new THREE.CanvasTexture(lc), true);

  // 6. Warm medium reddish-brown vertical wooden entry door
  const dc = makeCanvas(256, 256);
  const dctx = dc.getContext('2d');
  dctx.fillStyle = '#77462b';
  dctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 7; i++) {
    const t = 0.9 + rng() * 0.2;
    dctx.fillStyle = `rgb(${Math.round(119 * t)},${Math.round(70 * t)},${Math.round(43 * t)})`;
    dctx.fillRect(i * (256 / 7) + 1, 0, 256 / 7 - 2, 256);
    dctx.fillStyle = 'rgba(34,18,10,0.45)';
    dctx.fillRect((i + 1) * (256 / 7) - 1.2, 0, 1.2, 256);
  }
  const c33EntryDoorTex = new THREE.CanvasTexture(dc);
  c33EntryDoorTex.colorSpace = THREE.SRGBColorSpace;

  // 7. Dark weathered wooden half-barrel staves with 2 charcoal-iron hoops
  const bc = makeCanvas(256, 128);
  const bctx = bc.getContext('2d');
  bctx.fillStyle = '#543b28';
  bctx.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 16; i++) {
    const t = 0.85 + rng() * 0.3;
    bctx.fillStyle = `rgb(${Math.round(84 * t)},${Math.round(59 * t)},${Math.round(40 * t)})`;
    bctx.fillRect(i * 16 + 1, 0, 14, 128);
    bctx.fillStyle = 'rgba(24,14,8,0.6)';
    bctx.fillRect(i * 16, 0, 1.5, 128);
  }
  bctx.fillStyle = '#2b2d30';
  bctx.fillRect(0, 20, 256, 11);
  bctx.fillRect(0, 88, 256, 11);
  const c33BarrelTex = new THREE.CanvasTexture(bc);
  c33BarrelTex.colorSpace = THREE.SRGBColorSpace;
  c33BarrelTex.wrapS = THREE.RepeatWrapping;

  return {
    c33Limestone,
    c33PaleTileRoof,
    c33Gravel: new THREE.MeshStandardMaterial({
      map: c33GravelMap,
      bumpMap: c33GravelBump,
      bumpScale: 0.08,
      roughness: 0.96,
      metalness: 0.01,
    }),
    c33Flagstone: new THREE.MeshStandardMaterial({
      map: c33FlagMap,
      bumpMap: c33FlagBump,
      bumpScale: 0.09,
      roughness: 0.88,
      metalness: 0.02,
    }),
    c33Lawn: new THREE.MeshStandardMaterial({
      map: c33LawnMap,
      roughness: 0.95,
      metalness: 0.0,
    }),
    c33EntryDoor: new THREE.MeshStandardMaterial({
      map: c33EntryDoorTex,
      roughness: 0.78,
      metalness: 0.02,
    }),
    c33FrostedGlass: new THREE.MeshStandardMaterial({
      color: 0xc8d8de,
      roughness: 0.32,
      metalness: 0.08,
    }),
    c33BarrelWood: new THREE.MeshStandardMaterial({
      map: c33BarrelTex,
      roughness: 0.9,
      metalness: 0.06,
    }),
    c33Wicker: new THREE.MeshStandardMaterial({
      color: 0xb68b57,
      roughness: 0.88,
      metalness: 0.02,
    }),
    c33Bark: new THREE.MeshStandardMaterial({
      color: 0x4f3d2d,
      roughness: 0.96,
    }),
    c33WalnutLeaf: new THREE.MeshStandardMaterial({
      color: 0x3b6c26,
      roughness: 0.9,
    }),
  };
}

/**
 * Generates procedural architectural textures for Casa C-31 (22152B00500184) and
 * adjacent Borda C-34 (22152B00500396), using softened real-world colors sampled from photos:
 * - C-31: weathered grey-taupe limestone with muted ochre accents, sun-bleached salmon-terracotta
 *   barrel tiles, desaturated pale honey-beige pine shutters, blonde-oak lintels, dusty terracotta
 *   patio tiles, bright limestone retaining wall, spring-green mowed lawn, and pale limestone flags.
 * - C-34: pale weathered grey-buff rubble stone and sun-bleached silver-grey Pyrenean slate roof.
 */
function createC31C34Materials() {
  const rng = mulberry32(313402);

  // 1. C-31 softened weathered grey-taupe Pyrenean limestone with muted warm ochre stones
  const c31Stone = generateStonePair(
    3102,
    {
      mortar: '#aca598',
      stones: [
        [126, 128, 130],
        [142, 141, 136],
        [158, 154, 144],
        [174, 156, 124],
        [112, 115, 118],
        [164, 152, 132],
        [134, 136, 138],
        [182, 168, 138],
      ],
    },
    { rows: 22, gap: 2.6, ashlar: false }
  );

  // 2. C-31 softer sun-bleached salmon-terracotta barrel-tile roof (teja árabe)
  const rc = makeCanvas(512, 512);
  const rb = makeCanvas(512, 512);
  const rctx = rc.getContext('2d');
  const rbctx = rb.getContext('2d');
  rctx.fillStyle = '#765848';
  rctx.fillRect(0, 0, 512, 512);
  rbctx.fillStyle = '#383838';
  rbctx.fillRect(0, 0, 512, 512);
  const tCols = 14;
  const tRows = 16;
  const tw = 512 / tCols;
  const th = 512 / tRows;
  const tPal = [
    [206, 154, 120],
    [194, 142, 108],
    [216, 168, 134],
    [182, 130, 98],
    [202, 150, 118],
  ];
  for (let r = 0; r < tRows; r++) {
    const ry = r * th;
    for (let c = 0; c < tCols; c++) {
      const rx = c * tw + ((r % 2) * tw * 0.12);
      const base = tPal[Math.floor(rng() * tPal.length)];
      const tone = 0.90 + rng() * 0.20;
      const rr = Math.min(255, Math.round(base[0] * tone));
      const gg = Math.min(255, Math.round(base[1] * tone));
      const bb = Math.min(255, Math.round(base[2] * tone));
      const g = rctx.createLinearGradient(rx, 0, rx + tw, 0);
      g.addColorStop(0, `rgb(${Math.round(rr * 0.66)},${Math.round(gg * 0.64)},${Math.round(bb * 0.62)})`);
      g.addColorStop(0.44, `rgb(${rr},${gg},${bb})`);
      g.addColorStop(0.84, `rgb(${Math.round(rr * 0.86)},${Math.round(gg * 0.84)},${Math.round(bb * 0.82)})`);
      g.addColorStop(1, `rgb(${Math.round(rr * 0.56)},${Math.round(gg * 0.54)},${Math.round(bb * 0.52)})`);
      rctx.fillStyle = g;
      rctx.fillRect(rx, ry, tw - 1.2, th - 1.6);
      rctx.fillStyle = 'rgba(58, 38, 28, 0.42)';
      rctx.fillRect(rx, ry + th - 2.4, tw, 2.4);

      const bg = rbctx.createLinearGradient(rx, 0, rx + tw, 0);
      bg.addColorStop(0, '#363636');
      bg.addColorStop(0.48, '#dcdcdc');
      bg.addColorStop(1, '#303030');
      rbctx.fillStyle = bg;
      rbctx.fillRect(rx, ry, tw - 1.2, th - 1.6);
    }
  }
  const c31RoofMap = configureRepeat(new THREE.CanvasTexture(rc), true);
  const c31RoofBump = configureRepeat(new THREE.CanvasTexture(rb), false);

  // 3. C-31 desaturated pale honey-beige vertical-plank pine shutters
  const hc = makeCanvas(256, 256);
  const hctx = hc.getContext('2d');
  hctx.fillStyle = '#d5c29c';
  hctx.fillRect(0, 0, 256, 256);
  const plankCount = 12;
  const pw = 256 / plankCount;
  for (let i = 0; i < plankCount; i++) {
    const px = i * pw;
    const s = 0.94 + rng() * 0.12;
    hctx.fillStyle = `rgb(${Math.round(212 * s)},${Math.round(192 * s)},${Math.round(154 * s)})`;
    hctx.fillRect(px + 1, 0, pw - 2, 256);
    hctx.fillStyle = 'rgba(118, 96, 66, 0.28)';
    hctx.fillRect(px, 0, 1.3, 256);
    for (let g = 0; g < 5; g++) {
      hctx.fillStyle = 'rgba(138, 114, 78, 0.10)';
      hctx.fillRect(px + 2 + rng() * (pw - 4), 0, 1.0, 256);
    }
  }
  const c31HoneyTex = new THREE.CanvasTexture(hc);
  c31HoneyTex.colorSpace = THREE.SRGBColorSpace;
  c31HoneyTex.anisotropy = 4;

  // 4. C-31 dusty salmon-terracotta patio floor tiles
  const fc = makeCanvas(256, 256);
  const fctx = fc.getContext('2d');
  fctx.fillStyle = '#a89888';
  fctx.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 6; c++) {
      const sh = 0.90 + rng() * 0.18;
      fctx.fillStyle = `rgb(${Math.round(196 * sh)},${Math.round(142 * sh)},${Math.round(112 * sh)})`;
      fctx.fillRect(c * 42.6 + 2, r * 42.6 + 2, 38.6, 38.6);
    }
  }
  const c31TerracottaMap = configureRepeat(new THREE.CanvasTexture(fc), true);

  // 5. C-31 soft bright pale grey-buff limestone retaining wall rubble
  const c31RetainingStone = generateStonePair(
    3105,
    {
      mortar: '#cdc6b6',
      stones: [
        [178, 174, 162],
        [194, 186, 168],
        [164, 160, 150],
        [204, 196, 176],
        [154, 152, 144],
      ],
    },
    { rows: 16, gap: 2.5, ashlar: false }
  );

  // 6. C-31 short mowed spring-green Pyrenean lawn grass (512x512 seamless)
  const lc = makeCanvas(512, 512);
  const lctx = lc.getContext('2d');
  lctx.fillStyle = '#748840';
  lctx.fillRect(0, 0, 512, 512);
  const lawnCols = ['#748840', '#647a38', '#84964c', '#5a6e32'];
  for (let i = 0; i < 420; i++) {
    const cx = rng() * 512;
    const cy = rng() * 512;
    const rad = 18 + rng() * 52;
    lctx.fillStyle = lawnCols[Math.floor(rng() * lawnCols.length)];
    lctx.globalAlpha = 0.22 + rng() * 0.16;
    for (const ox of [0, -512, 512]) {
      for (const oy of [0, -512, 512]) {
        if (cx + ox + rad < 0 || cx + ox - rad > 512 || cy + oy + rad < 0 || cy + oy - rad > 512) continue;
        lctx.beginPath();
        lctx.arc(cx + ox, cy + oy, rad, 0, Math.PI * 2);
        lctx.fill();
      }
    }
  }
  lctx.globalAlpha = 1.0;
  for (let i = 0; i < 9000; i++) {
    const gx = rng() * 512;
    const gy = rng() * 512;
    lctx.fillStyle = rng() > 0.45 ? 'rgba(148, 168, 86, 0.24)' : 'rgba(66, 84, 34, 0.24)';
    lctx.fillRect(gx, gy, 1.5, 3.0 + rng() * 3.0);
  }
  const c31LawnMap = configureRepeat(new THREE.CanvasTexture(lc), true);

  // 7. C-31 speckled pale limestone stepping stone material (256x256)
  const stc = makeCanvas(256, 256);
  const stctx = stc.getContext('2d');
  stctx.fillStyle = '#c8cecc';
  stctx.fillRect(0, 0, 256, 256);
  const stCols = ['#c8cecc', '#b8bebc', '#d5d9d6'];
  for (let i = 0; i < 900; i++) {
    stctx.fillStyle = stCols[Math.floor(rng() * stCols.length)];
    stctx.globalAlpha = 0.35 + rng() * 0.35;
    stctx.fillRect(rng() * 256, rng() * 256, 3 + rng() * 14, 3 + rng() * 10);
  }
  stctx.globalAlpha = 1.0;
  const c31SteppingMap = configureRepeat(new THREE.CanvasTexture(stc), true);

  // 8. C-34 softened pale weathered grey-buff rubble masonry
  const c34Stone = generateStonePair(
    3401,
    {
      mortar: '#bdb7a8',
      stones: [
        [158, 154, 144],
        [174, 166, 148],
        [142, 140, 134],
        [186, 176, 156],
        [130, 128, 122],
      ],
    },
    { rows: 20, gap: 2.8, ashlar: false }
  );

  // 9. C-34 sun-bleached pale silver-grey Pyrenean slate slabs (pizarra)
  const sc = makeCanvas(512, 512);
  const sb = makeCanvas(512, 512);
  const sctx = sc.getContext('2d');
  const sbctx = sb.getContext('2d');
  sctx.fillStyle = '#9ba0a4';
  sctx.fillRect(0, 0, 512, 512);
  sbctx.fillStyle = '#4c4c4c';
  sbctx.fillRect(0, 0, 512, 512);
  const sRows = 16;
  const sCols = 10;
  const sw = 512 / sCols;
  const sh = 512 / sRows;
  for (let r = 0; r < sRows; r++) {
    const sy = r * sh;
    for (let c = 0; c < sCols; c++) {
      const sx = c * sw + ((r % 2) * sw * 0.5);
      const lum = Math.min(230, Math.round(182 + rng() * 36));
      const warm = rng() > 0.72 ? 6 : 0;
      const drawSlab = (ox) => {
        sctx.fillStyle = `rgb(${lum + warm},${lum + Math.round(warm * 0.7)},${lum + 2})`;
        sctx.fillRect(sx + ox, sy + 1, sw - 1.8, sh - 2.0);
        if (rng() > 0.80) {
          sctx.fillStyle = 'rgba(176, 168, 132, 0.20)';
          sctx.fillRect(sx + ox + 4, sy + 3, sw * 0.45, sh * 0.55);
        }
        sctx.fillStyle = 'rgba(92, 96, 102, 0.35)';
        sctx.fillRect(sx + ox, sy + sh - 2.2, sw, 2.2);
        const bv = Math.min(240, Math.round(170 + rng() * 42));
        sbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
        sbctx.fillRect(sx + ox, sy + 1, sw - 1.8, sh - 2.0);
      };
      drawSlab(0);
      if (sx + sw > 512) drawSlab(-512);
    }
  }
  const c34SlateMap = configureRepeat(new THREE.CanvasTexture(sc), true);
  const c34SlateBump = configureRepeat(new THREE.CanvasTexture(sb), false);

  return {
    c31Stone,
    c31TileRoof: { map: c31RoofMap, bumpMap: c31RoofBump },
    c31HoneyWood: new THREE.MeshStandardMaterial({
      map: c31HoneyTex,
      roughness: 0.82,
      metalness: 0.01,
    }),
    c31LintelWood: new THREE.MeshStandardMaterial({
      color: 0xcab186,
      roughness: 0.84,
      metalness: 0.01,
    }),
    c31SleeperWood: new THREE.MeshStandardMaterial({
      color: 0x91887b,
      roughness: 0.92,
      metalness: 0.01,
    }),
    c31PlanterWood: new THREE.MeshStandardMaterial({
      color: 0xc8beaa,
      roughness: 0.90,
      metalness: 0.01,
    }),
    c31TerracottaFloor: new THREE.MeshStandardMaterial({
      map: c31TerracottaMap,
      roughness: 0.88,
      metalness: 0.02,
    }),
    c31RetainingStone,
    c31LawnGrass: new THREE.MeshStandardMaterial({
      map: c31LawnMap,
      roughness: 0.95,
      metalness: 0.0,
    }),
    c31SteppingStone: new THREE.MeshStandardMaterial({
      map: c31SteppingMap,
      roughness: 0.88,
      metalness: 0.01,
    }),
    c34Stone,
    c34SlateRoof: { map: c34SlateMap, bumpMap: c34SlateBump },
  };
}

/**
 * Generates procedural architectural textures for Casa C-05 (C/ Única, nº 18):
 * sky-tinted aged reflective gallery glass (2 variants), weathered walnut/oak frame wood,
 * pale sandy-grey apron plaster, and transparent welded black steel wire-mesh fence grid.
 */
function createC05Materials() {
  const rng = mulberry32(50018);

  // 1. Reflective sky-tinted aged Pyrenean glass (primary & darker alt pane variants)
  const makeGlass = (stops, streakAlpha, roughness, metalness) => {
    const gc = makeCanvas(256, 256);
    const gctx = gc.getContext('2d');
    const grad = gctx.createLinearGradient(0, 0, 256, 256);
    grad.addColorStop(0, stops[0]);
    grad.addColorStop(0.48, stops[1]);
    grad.addColorStop(1, stops[2]);
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, 256, 256);
    // Subtle diagonal sky reflection sheen
    const sheen = gctx.createLinearGradient(40, 0, 190, 256);
    sheen.addColorStop(0, 'rgba(210, 228, 248, 0.0)');
    sheen.addColorStop(0.45, `rgba(210, 228, 248, ${streakAlpha})`);
    sheen.addColorStop(0.60, `rgba(235, 244, 255, ${streakAlpha * 1.4})`);
    sheen.addColorStop(1, 'rgba(210, 228, 248, 0.0)');
    gctx.fillStyle = sheen;
    gctx.fillRect(0, 0, 256, 256);
    // Faint dust / age mottling near bottom edge
    for (let i = 0; i < 180; i++) {
      gctx.fillStyle = `rgba(180, 175, 160, ${0.03 + rng() * 0.05})`;
      const rx = rng() * 256;
      const ry = 160 + rng() * 96;
      gctx.fillRect(rx, ry, 2 + rng() * 6, 2 + rng() * 8);
    }
    const tex = new THREE.CanvasTexture(gc);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return new THREE.MeshStandardMaterial({
      map: tex,
      roughness,
      metalness,
    });
  };
  const c05GalleryGlass = makeGlass(['#364f6d', '#6487ad', '#2a3d52'], 0.16, 0.16, 0.38);
  const c05GalleryGlassAlt = makeGlass(['#253445', '#445f7e', '#1e2a38'], 0.11, 0.22, 0.30);

  // 2. Warm weathered walnut/oak window frame wood grain + bump
  const wc = makeCanvas(256, 256);
  const wb = makeCanvas(256, 256);
  const wctx = wc.getContext('2d');
  const wbctx = wb.getContext('2d');
  wctx.fillStyle = '#5d4230';
  wctx.fillRect(0, 0, 256, 256);
  wbctx.fillStyle = '#808080';
  wbctx.fillRect(0, 0, 256, 256);
  const wPal = ['#5d4230', '#473123', '#6f523d'];
  for (let y = 0; y < 256; y += 2) {
    wctx.fillStyle = wPal[Math.floor(rng() * wPal.length)];
    wctx.globalAlpha = 0.35 + rng() * 0.45;
    wctx.fillRect(0, y, 256, 2 + rng() * 2);
    const bv = 105 + Math.floor(rng() * 52);
    wbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    wbctx.fillRect(0, y, 256, 2);
  }
  wctx.globalAlpha = 1.0;
  for (let i = 0; i < 24; i++) {
    wctx.fillStyle = 'rgba(32, 20, 12, 0.28)';
    wctx.fillRect(0, rng() * 256, 256, 1 + rng() * 2);
  }
  const c05WoodMap = configureRepeat(new THREE.CanvasTexture(wc), true);
  const c05WoodBump = configureRepeat(new THREE.CanvasTexture(wb), false);

  // 3. Weathered pale sandy-grey cement plaster for gallery apron (antepecho)
  const pc = makeCanvas(256, 256);
  const pb = makeCanvas(256, 256);
  const pctx = pc.getContext('2d');
  const pbctx = pb.getContext('2d');
  pctx.fillStyle = '#9d9483';
  pctx.fillRect(0, 0, 256, 256);
  pbctx.fillStyle = '#808080';
  pbctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 42; i++) {
    const cx = rng() * 256;
    const cy = rng() * 256;
    const r = 16 + rng() * 42;
    const pg = pctx.createRadialGradient(cx, cy, 2, cx, cy, r);
    pg.addColorStop(0, rng() > 0.5 ? 'rgba(116, 108, 94, 0.22)' : 'rgba(182, 174, 158, 0.18)');
    pg.addColorStop(1, 'rgba(157, 148, 131, 0)');
    pctx.fillStyle = pg;
    pctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  for (let i = 0; i < 2400; i++) {
    const gx = rng() * 256;
    const gy = rng() * 256;
    const a = 0.06 + rng() * 0.10;
    pctx.fillStyle = rng() > 0.5 ? `rgba(215, 208, 194, ${a})` : `rgba(82, 74, 64, ${a})`;
    pctx.fillRect(gx, gy, 1.5, 1.5);
    const bv = rng() > 0.5 ? 140 + Math.floor(rng() * 35) : 90 + Math.floor(rng() * 32);
    pbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    pbctx.fillRect(gx, gy, 1.5, 1.5);
  }
  const c05ApronMap = configureRepeat(new THREE.CanvasTexture(pc), true);
  const c05ApronBump = configureRepeat(new THREE.CanvasTexture(pb), false);

  // 4. Transparent welded black steel wire-mesh grid for C-05/C-13 garden fence
  const mc = makeCanvas(128, 128);
  const mctx = mc.getContext('2d');
  mctx.clearRect(0, 0, 128, 128);
  mctx.strokeStyle = '#1d2024';
  mctx.lineWidth = 2;
  for (let i = 0; i <= 128; i += 16) {
    mctx.beginPath();
    mctx.moveTo(i, 0);
    mctx.lineTo(i, 128);
    mctx.stroke();
    mctx.beginPath();
    mctx.moveTo(0, i);
    mctx.lineTo(128, i);
    mctx.stroke();
  }
  const c05WireTex = configureRepeat(new THREE.CanvasTexture(mc), true);
  c05WireTex.repeat.set(4, 2);

  return {
    c05GalleryGlass,
    c05GalleryGlassAlt,
    c05WeatheredWood: new THREE.MeshStandardMaterial({
      map: c05WoodMap,
      bumpMap: c05WoodBump,
      bumpScale: 0.06,
      roughness: 0.86,
      metalness: 0.02,
    }),
    c05GalleryApronPlaster: new THREE.MeshStandardMaterial({
      map: c05ApronMap,
      bumpMap: c05ApronBump,
      bumpScale: 0.05,
      roughness: 0.94,
      metalness: 0.01,
    }),
    c05WireMeshMat: new THREE.MeshStandardMaterial({
      map: c05WireTex,
      alphaTest: 0.25,
      transparent: true,
      side: THREE.DoubleSide,
      roughness: 0.55,
      metalness: 0.45,
    }),
  };
}

/**
 * Generates procedural architectural and garden textures for ruined house C-18
 * (roofless white-plastered ruin with exposed warm stone, pink-terracotta pilasters/trims,
 * rubble interior ground, lush front lawn, weathered wood, concrete planters, and purple irises).
 */
function createC18Materials() {
  const rng = mulberry32(1801894);

  // 1. Bespoke 1024x1024 diffuse + bump map for C-18 East ruined facade
  // Mapped 1:1 to u in [0, 8.7106 m] (SE left -> NE right) and y in [17.40, 26.00 m]
  const eastW = 8.7106;
  const minY = 17.40;
  const maxY = 26.00;
  const spanY = maxY - minY;
  const cw = 1024;
  const ch = 1024;
  const cx = (u) => (u / eastW) * cw;
  const cy = (y) => (1 - (y - minY) / spanY) * ch;
  const cu = (du) => (du / eastW) * cw;
  const cv = (dy) => (dy / spanY) * ch;

  const ec = makeCanvas(cw, ch);
  const eb = makeCanvas(cw, ch);
  const ectx = ec.getContext('2d');
  const ebctx = eb.getContext('2d');

  // Base bright weathered off-white/cream lime plaster
  ectx.fillStyle = '#ede8dc';
  ectx.fillRect(0, 0, cw, ch);
  ebctx.fillStyle = '#c8c8c8'; // intact plaster sits proud
  ebctx.fillRect(0, 0, cw, ch);

  // Soft warm cream/ochre atmospheric variation across intact plaster
  for (let i = 0; i < 65; i++) {
    const px = rng() * cw;
    const py = rng() * ch;
    const r = 45 + rng() * 145;
    const g = ectx.createRadialGradient(px, py, 6, px, py, r);
    const tone = rng() > 0.45 ? 'rgba(222,213,196,0.28)' : 'rgba(246,243,235,0.32)';
    g.addColorStop(0, tone);
    g.addColorStop(1, 'rgba(237,232,220,0)');
    ectx.fillStyle = g;
    ectx.fillRect(px - r, py - r, r * 2, r * 2);
  }
  // Fine trowel stipple grain
  for (let i = 0; i < 4200; i++) {
    const px = rng() * cw;
    const py = rng() * ch;
    const a = 0.04 + rng() * 0.08;
    ectx.fillStyle = rng() > 0.5 ? `rgba(255,252,244,${a})` : `rgba(148,136,118,${a})`;
    ectx.fillRect(px, py, 1.5 + rng() * 2.5, 1.5 + rng() * 2.5);
    const bv = rng() > 0.5 ? 210 + Math.floor(rng() * 30) : 178 + Math.floor(rng() * 28);
    ebctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    ebctx.fillRect(px, py, 2, 2);
  }

  // Subtle pale terracotta-rose corner pilasters (SE left & NE right) with pedestal flare at base
  const drawPilaster = (u0, u1, uBase0, uBase1) => {
    const x0 = cx(u0);
    const x1 = cx(u1);
    const yTop = cy(25.85);
    const yFlare = cy(19.80);
    const yBot = cy(17.40);
    const bx0 = cx(uBase0);
    const bx1 = cx(uBase1);

    ectx.save();
    ectx.beginPath();
    ectx.moveTo(x0, yTop);
    ectx.lineTo(x1, yTop);
    ectx.lineTo(x1, yFlare);
    ectx.lineTo(bx1, yFlare + 18);
    ectx.lineTo(bx1, yBot);
    ectx.lineTo(bx0, yBot);
    ectx.lineTo(bx0, yFlare + 18);
    ectx.lineTo(x0, yFlare);
    ectx.closePath();
    ectx.fillStyle = '#d8a293';
    ectx.fill();
    ectx.clip();
    // Soft vertical mottling & weathered whitewash flaking over pilaster
    for (let i = 0; i < 160; i++) {
      const px = bx0 + rng() * (bx1 - bx0);
      const py = yTop + rng() * (yBot - yTop);
      ectx.fillStyle =
        rng() > 0.52
          ? `rgba(196,138,122,${0.18 + rng() * 0.25})`
          : `rgba(238,230,218,${0.18 + rng() * 0.30})`;
      ectx.beginPath();
      ectx.ellipse(px, py, 8 + rng() * 22, 6 + rng() * 18, rng() * Math.PI, 0, Math.PI * 2);
      ectx.fill();
    }
    ectx.restore();
  };
  drawPilaster(0.0, 0.64, 0.0, 0.80);
  drawPilaster(8.08, 8.7106, 7.92, 8.7106);

  // Subtle horizontal pink-ochre belt trace across floor line (faded under peeling stone)
  ectx.fillStyle = 'rgba(206,158,142,0.22)';
  ectx.fillRect(cx(0.6), cy(22.65), cu(7.5), cv(0.45));

  // Faded terracotta-rose window surrounds (recercos) around the 4 main apertures
  const drawWindowTrim = (u0, u1, yBot, yTop, archRise) => {
    const padU = 0.17;
    const padY = 0.16;
    const lx = cx(u0 - padU);
    const rx = cx(u1 + padU);
    const by = cy(yBot - padY * 0.55);
    const ty = cy(yTop + padY);
    const shoulderY = cy(yTop - archRise);
    ectx.save();
    ectx.beginPath();
    ectx.moveTo(lx, by);
    ectx.lineTo(lx, shoulderY);
    if (archRise > 0.04) {
      ectx.quadraticCurveTo(cx((u0 + u1) * 0.5), ty - cv(archRise * 0.85), rx, shoulderY);
    } else {
      ectx.lineTo(rx, ty);
    }
    ectx.lineTo(rx, by);
    ectx.closePath();
    ectx.fillStyle = '#cf9988';
    ectx.fill();
    ectx.clip();
    // Soft peeling mortar & cream streaks inside trim band
    for (let i = 0; i < 60; i++) {
      ectx.fillStyle =
        rng() > 0.5 ? 'rgba(235,226,210,0.26)' : 'rgba(176,118,100,0.26)';
      ectx.beginPath();
      ectx.ellipse(lx + rng() * (rx - lx), ty + rng() * (by - ty), 6 + rng() * 14, 5 + rng() * 14, 0, 0, Math.PI * 2);
      ectx.fill();
    }
    ectx.restore();

    // Slightly darker arch voussoir keystone accent along the top of the segmental arch
    ectx.save();
    ectx.strokeStyle = 'rgba(148,96,80,0.42)';
    ectx.lineWidth = 4;
    ectx.beginPath();
    ectx.moveTo(cx(u0 - 0.12), cy(yTop - archRise * 0.8));
    ectx.quadraticCurveTo(cx((u0 + u1) * 0.5), cy(yTop + archRise * 1.15), cx(u1 + 0.12), cy(yTop - archRise * 0.8));
    ectx.stroke();
    ectx.restore();
  };
  drawWindowTrim(2.02, 3.04, 22.85, 25.38, 0.08);
  drawWindowTrim(5.22, 6.20, 22.78, 25.18, 0.07);
  drawWindowTrim(2.02, 3.04, 20.02, 21.48, 0.16);
  drawWindowTrim(5.22, 6.18, 19.98, 21.42, 0.15);

  // Subtle pale square plaster repair patch outlined beside lower-right of upper-right opening
  {
    const px = cx(6.24);
    const py = cy(23.68);
    const pw = cu(0.86);
    const ph = cv(1.02);
    ectx.fillStyle = 'rgba(244,240,232,0.72)';
    ectx.fillRect(px, py, pw, ph);
    ectx.strokeStyle = 'rgba(142,132,118,0.52)';
    ectx.lineWidth = 2.5;
    ectx.strokeRect(px, py, pw, ph);
  }

  // Organic ragged peeling plaster patches exposing rough warm stone rubble & dusty mortar
  const stoneShades = ['#b5a58d', '#9e8d75', '#877863', '#c4b49c', '#a9957a', '#7c7060'];
  const drawRaggedBlob = (ctx, x, y, rx, ry, verts = 11) => {
    ctx.beginPath();
    for (let k = 0; k < verts; k++) {
      const ang = (k / verts) * Math.PI * 2;
      const jit = 0.62 + rng() * 0.68;
      const px = x + Math.cos(ang) * rx * jit;
      const py = y + Math.sin(ang) * ry * jit;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  };
  const drawPeeledPatch = (uCenter, yCenter, radU, radY, blobs = 5) => {
    ectx.save();
    ebctx.save();
    // Pre-generate sub-blob offsets once so diffuse and bump match identically
    const specs = [];
    for (let b = 0; b < blobs; b++) {
      const ang = (b / blobs) * Math.PI * 2 + rng() * 0.9;
      const dist = b === 0 ? 0 : 0.28 + rng() * 0.48;
      const bx = cx(uCenter) + Math.cos(ang) * cu(radU) * dist;
      const by = cy(yCenter) + Math.sin(ang) * cv(radY) * dist;
      const rx = cu(radU) * (0.36 + rng() * 0.36);
      const ry = cv(radY) * (0.32 + rng() * 0.34);
      specs.push({ bx, by, rx, ry });
    }
    const buildPath = (ctx) => {
      ctx.beginPath();
      for (const s of specs) {
        const verts = 10;
        for (let k = 0; k < verts; k++) {
          const ang = (k / verts) * Math.PI * 2;
          const jit = 0.66 + 0.34 * Math.sin(ang * 3 + s.bx * 0.1) + 0.24 * Math.cos(ang * 5 - s.by * 0.08);
          const px = s.bx + Math.cos(ang) * s.rx * jit;
          const py = s.by + Math.sin(ang) * s.ry * jit;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
      }
    };
    // Thin crusty shadow lip around peeling lime edge
    buildPath(ectx);
    ectx.fillStyle = 'rgba(138,124,104,0.38)';
    ectx.fill();
    // Clip and paint soft dusty exposed rubble masonry (low-contrast, sun-bleached)
    buildPath(ectx);
    ectx.clip();
    ectx.fillStyle = '#c4b69e';
    ectx.fillRect(cx(uCenter - radU * 1.5), cy(yCenter + radY * 1.5), cu(radU * 3.0), cv(radY * 3.0));
    const xMin = cx(uCenter - radU * 1.5);
    const xMax = cx(uCenter + radU * 1.5);
    const yMin = cy(yCenter + radY * 1.5);
    const yMax = cy(yCenter - radY * 1.5);
    for (let sy = yMin; sy < yMax; sy += 13 + rng() * 10) {
      let sx = xMin + (rng() - 0.5) * 18;
      while (sx < xMax) {
        const sw = 12 + rng() * 32;
        const sh = 9 + rng() * 10;
        ectx.fillStyle = stoneShades[Math.floor(rng() * stoneShades.length)];
        drawRaggedBlob(ectx, sx + sw * 0.5, sy + sh * 0.5, sw * 0.52, sh * 0.52, 7);
        ectx.fill();
        sx += sw * 0.92;
      }
    }
    // Translucent lime-dust & chalky mortar wash so peeled areas blend naturally
    ectx.fillStyle = 'rgba(232,224,208,0.28)';
    ectx.fillRect(xMin, yMin, xMax - xMin, yMax - yMin);
    ectx.restore();

    // Recessed bump depression for peeled patch
    buildPath(ebctx);
    ebctx.fillStyle = '#6c6c6c';
    ebctx.fill();
    ebctx.restore();
  };

  // Peeling patches matching image_2.png composition (horizontal floor belt, ragged top rim, scattered flakes)
  drawPeeledPatch(0.95, 22.38, 0.78, 0.42, 5);
  drawPeeledPatch(2.38, 22.30, 0.68, 0.36, 4);
  drawPeeledPatch(3.85, 22.18, 0.85, 0.48, 6);
  drawPeeledPatch(4.65, 22.52, 0.56, 0.40, 4);
  drawPeeledPatch(5.85, 22.24, 0.72, 0.36, 4);
  drawPeeledPatch(7.42, 22.55, 0.62, 0.34, 4);
  // Weathering along broken upper wall crest (y > 24.7 m)
  drawPeeledPatch(0.85, 25.35, 0.88, 0.46, 6);
  drawPeeledPatch(1.88, 24.92, 0.55, 0.52, 5);
  drawPeeledPatch(3.48, 25.18, 0.72, 0.50, 5);
  drawPeeledPatch(4.55, 24.95, 0.68, 0.48, 5);
  drawPeeledPatch(5.78, 25.18, 0.68, 0.38, 4);
  drawPeeledPatch(6.88, 24.98, 0.65, 0.46, 5);
  drawPeeledPatch(8.18, 24.90, 0.72, 0.52, 5);
  // Subtle patches around upper openings & lower wall
  drawPeeledPatch(1.42, 23.62, 0.42, 0.46, 4);
  drawPeeledPatch(3.38, 23.42, 0.36, 0.42, 4);
  drawPeeledPatch(4.92, 23.58, 0.36, 0.46, 4);
  drawPeeledPatch(6.48, 24.22, 0.38, 0.34, 3);
  drawPeeledPatch(3.72, 20.68, 0.38, 0.36, 3);
  drawPeeledPatch(4.35, 19.72, 0.44, 0.38, 4);
  drawPeeledPatch(1.12, 19.28, 0.46, 0.44, 4);
  drawPeeledPatch(7.18, 19.65, 0.52, 0.42, 4);
  drawPeeledPatch(6.72, 18.65, 0.62, 0.38, 5);
  drawPeeledPatch(1.68, 18.35, 0.58, 0.34, 4);
  // Scattered small flaky lime losses across intact plaster
  for (let i = 0; i < 48; i++) {
    drawPeeledPatch(0.35 + rng() * 8.0, 18.2 + rng() * 7.2, 0.09 + rng() * 0.19, 0.07 + rng() * 0.16, 2);
  }

  // Subtle green lichen/moss streaks & ground-contact dampness along base (y < 18.8 m)
  const dampGrad = ectx.createLinearGradient(0, cy(19.0), 0, ch);
  dampGrad.addColorStop(0, 'rgba(84,78,60,0)');
  dampGrad.addColorStop(0.55, 'rgba(82,78,56,0.28)');
  dampGrad.addColorStop(1, 'rgba(60,64,40,0.62)');
  ectx.fillStyle = dampGrad;
  ectx.fillRect(0, cy(19.0), cw, ch - cy(19.0));

  for (let i = 0; i < 38; i++) {
    const mx = rng() * cw;
    const my = cy(18.9) + rng() * (ch - cy(18.9));
    ectx.fillStyle = `rgba(88,108,52,${0.12 + rng() * 0.20})`;
    ectx.beginPath();
    ectx.ellipse(mx, my, 10 + rng() * 26, 6 + rng() * 14, 0, 0, Math.PI * 2);
    ectx.fill();
  }

  const c18EastMap = new THREE.CanvasTexture(ec);
  c18EastMap.colorSpace = THREE.SRGBColorSpace;
  c18EastMap.anisotropy = 8;
  const c18EastBump = new THREE.CanvasTexture(eb);
  c18EastBump.anisotropy = 4;

  // 2. Rough weathered Sobrarbe rubble masonry for sides, inner faces & window reveals
  const c18StonePair = generateStonePair(
    18021,
    {
      mortar: '#887c6c',
      stones: [
        [138, 125, 106],
        [116, 105, 90],
        [156, 142, 120],
        [98, 92, 84],
        [128, 112, 92],
      ],
    },
    { rows: 16, gap: 3.2, ashlar: false }
  );

  // 3. Interior rocky rubble / debris ground (escombros: stone, mortar dust, broken red tiles)
  const rbc = makeCanvas(512, 512);
  const rbb = makeCanvas(512, 512);
  const rbctx = rbc.getContext('2d');
  const rbbctx = rbb.getContext('2d');
  rbctx.fillStyle = '#6f6556';
  rbctx.fillRect(0, 0, 512, 512);
  rbbctx.fillStyle = '#404040';
  rbbctx.fillRect(0, 0, 512, 512);
  // Dusty mortar grit speckle
  for (let i = 0; i < 4500; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const s = 1 + rng() * 3.5;
    const v = 78 + Math.floor(rng() * 88);
    rbctx.fillStyle = `rgb(${v + 12},${v + 5},${v - 8})`;
    rbctx.fillRect(x, y, s, s);
    rbbctx.fillStyle = `rgb(${v},${v},${v})`;
    rbbctx.fillRect(x, y, s, s);
  }
  // Dense angular fallen limestone fragments & broken terracotta tile shards
  const debPal = ['#9c9180', '#b4a895', '#786e60', '#5b5348', '#8d8272', '#a89a84'];
  const tilePal = ['#9e5a3e', '#b26c4c', '#7f4b36'];
  for (let i = 0; i < 240; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const rw = 8 + rng() * 26;
    const rh = 6 + rng() * 18;
    const rot = rng() * Math.PI;
    const isTile = rng() > 0.84;
    const col = isTile
      ? tilePal[Math.floor(rng() * tilePal.length)]
      : debPal[Math.floor(rng() * debPal.length)];
    for (const [ox, oy] of [[0, 0], [512, 0], [-512, 0], [0, 512], [0, -512]]) {
      if (x + ox < -40 || x + ox > 552 || y + oy < -40 || y + oy > 552) continue;
      rbctx.save();
      rbctx.translate(x + ox, y + oy);
      rbctx.rotate(rot);
      rbctx.fillStyle = 'rgba(28,24,18,0.45)';
      rbctx.fillRect(-rw * 0.5 + 2, -rh * 0.5 + 2, rw, rh);
      rbctx.fillStyle = col;
      rbctx.fillRect(-rw * 0.5, -rh * 0.5, rw, rh);
      rbctx.restore();

      rbbctx.save();
      rbbctx.translate(x + ox, y + oy);
      rbbctx.rotate(rot);
      const bv = Math.floor(155 + rng() * 88);
      rbbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      rbbctx.fillRect(-rw * 0.5, -rh * 0.5, rw, rh);
      rbbctx.restore();
    }
  }
  const c18RubbleMap = configureRepeat(new THREE.CanvasTexture(rbc), true);
  const c18RubbleBump = configureRepeat(new THREE.CanvasTexture(rbb), false);

  // 4. Lush Pyrenean front lawn grass matching image_2.png
  const lc = makeCanvas(512, 512);
  const lctx = lc.getContext('2d');
  lctx.fillStyle = '#4e6d2c';
  lctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 85; i++) {
    const lx = rng() * 512;
    const ly = rng() * 512;
    const lr = 24 + rng() * 68;
    const lg = lctx.createRadialGradient(lx, ly, 4, lx, ly, lr);
    lg.addColorStop(
      0,
      rng() > 0.45 ? 'rgba(105,137,56,0.34)' : 'rgba(56,82,32,0.36)'
    );
    lg.addColorStop(1, 'rgba(78,109,44,0)');
    lctx.fillStyle = lg;
    for (const [ox, oy] of [[0, 0], [512, 0], [-512, 0], [0, 512], [0, -512]]) {
      lctx.fillRect(lx + ox - lr, ly + oy - lr, lr * 2, lr * 2);
    }
  }
  for (let i = 0; i < 6500; i++) {
    const gx = rng() * 512;
    const gy = rng() * 512;
    const rPick = rng();
    lctx.fillStyle =
      rPick > 0.65
        ? 'rgba(116,148,62,0.42)'
        : rPick > 0.25
        ? 'rgba(62,92,36,0.40)'
        : 'rgba(134,126,74,0.28)';
    lctx.fillRect(gx, gy, 1.5 + rng() * 2.5, 3 + rng() * 5);
  }
  const c18LawnMap = configureRepeat(new THREE.CanvasTexture(lc), true);

  return {
    c18EastPlasterMat: new THREE.MeshStandardMaterial({
      map: c18EastMap,
      bumpMap: c18EastBump,
      bumpScale: 0.14,
      roughness: 0.94,
      metalness: 0.01,
    }),
    c18RuinStoneMat: new THREE.MeshStandardMaterial({
      map: c18StonePair.map,
      bumpMap: c18StonePair.bumpMap,
      bumpScale: 0.16,
      roughness: 0.96,
      metalness: 0.01,
      side: THREE.DoubleSide,
    }),
    c18DarkCrestMat: new THREE.MeshStandardMaterial({
      color: 0x3b3632,
      roughness: 0.97,
      metalness: 0.02,
    }),
    c18RubbleGroundMat: new THREE.MeshStandardMaterial({
      map: c18RubbleMap,
      bumpMap: c18RubbleBump,
      bumpScale: 0.22,
      roughness: 0.98,
      metalness: 0.01,
      side: THREE.DoubleSide,
    }),
    c18GardenLawnMat: new THREE.MeshStandardMaterial({
      map: c18LawnMap,
      roughness: 0.95,
      metalness: 0.0,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
      side: THREE.DoubleSide,
    }),
    c18WeatheredWoodMat: new THREE.MeshStandardMaterial({
      color: 0x675746,
      roughness: 0.94,
      metalness: 0.01,
    }),
    c18ConcretePlanterMat: new THREE.MeshStandardMaterial({
      color: 0xa9a59b,
      roughness: 0.94,
      metalness: 0.01,
    }),
    c18IrisLeafMat: new THREE.MeshStandardMaterial({
      color: 0x3b6327,
      roughness: 0.85,
      side: THREE.DoubleSide,
    }),
    c18IrisPetalMat: new THREE.MeshStandardMaterial({
      color: 0x5c3aa6,
      roughness: 0.72,
      side: THREE.DoubleSide,
    }),
    c18IrisPetalBrightMat: new THREE.MeshStandardMaterial({
      color: 0x7c56cc,
      roughness: 0.70,
      side: THREE.DoubleSide,
    }),
  };
}

/**
 * Generates procedural architectural materials for Casa C-07 (C/ Única, nº 24):
 * bright weathered Pyrenean rubble limestone, pale dressed limestone trim,
 * warm weathered chestnut timber, and an aged lime-render wall patch.
 */
function createC07Materials() {
  const rng = mulberry32(702410);

  // 1. Bright weathered warm grey-beige Pyrenean rubble limestone
  const c07Stone = generateStonePair(
    70241,
    {
      mortar: '#7c786e',
      stones: [
        [194, 186, 176],
        [176, 168, 155],
        [155, 148, 136],
        [207, 199, 184],
        [134, 128, 117],
      ],
    },
    { rows: 15, gap: 3.0, ashlar: false }
  );
  const sImg = c07Stone.map.image;
  const sCtx = sImg.getContext('2d');
  const sSz = sImg.width;
  // Subtle pale mortar flecks & warm mineral variation
  for (let i = 0; i < 420; i++) {
    const fx = rng() * sSz;
    const fy = rng() * sSz;
    const fr = 1.5 + rng() * 5.0;
    const pick = rng();
    if (pick < 0.45) sCtx.fillStyle = `rgba(226, 220, 208, ${0.12 + rng() * 0.16})`;
    else if (pick < 0.78) sCtx.fillStyle = `rgba(176, 162, 140, ${0.10 + rng() * 0.14})`;
    else sCtx.fillStyle = `rgba(104, 98, 88, ${0.10 + rng() * 0.12})`;
    sCtx.beginPath();
    sCtx.arc(fx, fy, fr, 0, Math.PI * 2);
    sCtx.fill();
  }
  c07Stone.map.needsUpdate = true;

  // 2. Pale cream-white dressed limestone (lintels, white window frame, arch voussoirs, quoins)
  const wc = makeCanvas(256, 256);
  const wb = makeCanvas(256, 256);
  const wctx = wc.getContext('2d');
  const wbctx = wb.getContext('2d');
  wctx.fillStyle = '#e6e1d5';
  wctx.fillRect(0, 0, 256, 256);
  wbctx.fillStyle = '#808080';
  wbctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 36; i++) {
    const cx = rng() * 256;
    const cy = rng() * 256;
    const r = 12 + rng() * 34;
    const g = wctx.createRadialGradient(cx, cy, 2, cx, cy, r);
    g.addColorStop(0, rng() > 0.5 ? 'rgba(244, 240, 230, 0.28)' : 'rgba(182, 175, 162, 0.22)');
    g.addColorStop(1, 'rgba(230, 225, 213, 0)');
    wctx.fillStyle = g;
    wctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  for (let i = 0; i < 1800; i++) {
    const gx = rng() * 256;
    const gy = rng() * 256;
    const a = 0.05 + rng() * 0.08;
    wctx.fillStyle = rng() > 0.5 ? `rgba(255, 252, 245, ${a})` : `rgba(128, 120, 108, ${a})`;
    wctx.fillRect(gx, gy, 1.5, 1.5);
    const bv = rng() > 0.5 ? 136 + Math.floor(rng() * 36) : 92 + Math.floor(rng() * 30);
    wbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    wbctx.fillRect(gx, gy, 1.5, 1.5);
  }
  const c07WhiteMap = configureRepeat(new THREE.CanvasTexture(wc), true);
  const c07WhiteBump = configureRepeat(new THREE.CanvasTexture(wb), false);

  // 3. Weathered medium-warm chestnut vertical wood planks (arched doorway & balcony casements)
  const tc = makeCanvas(256, 256);
  const tb = makeCanvas(256, 256);
  const tctx = tc.getContext('2d');
  const tbctx = tb.getContext('2d');
  tctx.fillStyle = '#5f422b';
  tctx.fillRect(0, 0, 256, 256);
  tbctx.fillStyle = '#808080';
  tbctx.fillRect(0, 0, 256, 256);
  const plankCount = 8;
  const plankW = 256 / plankCount;
  for (let p = 0; p < plankCount; p++) {
    const x0 = p * plankW;
    const shade = (rng() - 0.5) * 18;
    const r = Math.max(0, Math.min(255, Math.round(95 + shade)));
    const g = Math.max(0, Math.min(255, Math.round(66 + shade * 0.72)));
    const b = Math.max(0, Math.min(255, Math.round(43 + shade * 0.5)));
    tctx.fillStyle = `rgb(${r},${g},${b})`;
    tctx.fillRect(x0, 0, plankW - 1.5, 256);
    for (let s = 0; s < 38; s++) {
      const gx = x0 + 1 + rng() * (plankW - 3);
      tctx.strokeStyle = rng() > 0.45 ? 'rgba(54, 34, 20, 0.22)' : 'rgba(130, 94, 64, 0.16)';
      tctx.lineWidth = 0.8 + rng() * 1.1;
      tctx.beginPath();
      tctx.moveTo(gx, 0);
      tctx.lineTo(gx + (rng() - 0.5) * 3, 256);
      tctx.stroke();
    }
    tctx.fillStyle = 'rgba(28, 18, 10, 0.65)';
    tctx.fillRect(x0 + plankW - 2, 0, 2, 256);
    tbctx.fillStyle = '#282828';
    tbctx.fillRect(x0 + plankW - 2, 0, 2, 256);
  }
  const c07TimberMap = configureRepeat(new THREE.CanvasTexture(tc), true);
  const c07TimberBump = configureRepeat(new THREE.CanvasTexture(tb), false);

  return {
    c07Stone,
    c07WhiteStone: new THREE.MeshStandardMaterial({
      map: c07WhiteMap,
      bumpMap: c07WhiteBump,
      bumpScale: 0.04,
      roughness: 0.86,
      metalness: 0.01,
    }),
    c07WarmTimber: new THREE.MeshStandardMaterial({
      map: c07TimberMap,
      bumpMap: c07TimberBump,
      bumpScale: 0.06,
      roughness: 0.86,
      metalness: 0.02,
    }),
    c07OldPlasterPatch: new THREE.MeshStandardMaterial({
      color: 0xb2a896,
      roughness: 0.95,
      metalness: 0.0,
      side: THREE.DoubleSide,
    }),
  };
}

/**
 * Generates procedural architectural & landscape materials for Casa C-45 (SIGPAC-Norte-2):
 * grey-olive Sobrarbe rubble limestone, weathered terracotta barrel tiles (teja árabe),
 * irregular limestone patio flagstones, lush trimmed front lawn grass, dark bronze frames,
 * charcoal entrance door, pale cream-grey corbels, and subtle warm interior backing.
 */
function createC45Materials() {
  const rng = mulberry32(450219);

  // 1. Daylight weathered grey-taupe Sobrarbe rubble limestone masonry
  const c45Stone = generateStonePair(
    45021,
    {
      mortar: '#878278',
      stones: [
        [176, 170, 160],
        [158, 152, 142],
        [192, 185, 172],
        [140, 136, 128],
        [202, 196, 184],
        [168, 162, 150],
      ],
    },
    { rows: 16, gap: 3.2, ashlar: false }
  );
  const sImg = c45Stone.map.image;
  const sCtx = sImg.getContext('2d');
  const sSz = sImg.width;
  for (let i = 0; i < 420; i++) {
    const fx = rng() * sSz;
    const fy = rng() * sSz;
    const fr = 1.4 + rng() * 4.8;
    const pick = rng();
    if (pick < 0.42) sCtx.fillStyle = `rgba(224, 218, 204, ${0.10 + rng() * 0.14})`;
    else if (pick < 0.76) sCtx.fillStyle = `rgba(165, 156, 140, ${0.09 + rng() * 0.13})`;
    else sCtx.fillStyle = `rgba(98, 94, 86, ${0.10 + rng() * 0.12})`;
    sCtx.beginPath();
    sCtx.arc(fx, fy, fr, 0, Math.PI * 2);
    sCtx.fill();
  }
  c45Stone.map.needsUpdate = true;

  // 2. Weathered brown-terracotta barrel tiles (teja árabe)
  const rc = makeCanvas(256, 256);
  const rb = makeCanvas(256, 256);
  const rctx = rc.getContext('2d');
  const rbctx = rb.getContext('2d');
  rctx.fillStyle = '#644331';
  rctx.fillRect(0, 0, 256, 256);
  rbctx.fillStyle = '#808080';
  rbctx.fillRect(0, 0, 256, 256);
  const tileCols = 10;
  const tileRows = 8;
  const cw = 256 / tileCols;
  const rh = 256 / tileRows;
  const tilePalette = ['#7b533d', '#644331', '#8b6046', '#724c37', '#805640'];
  for (let row = 0; row < tileRows; row++) {
    const y0 = row * rh;
    for (let col = 0; col < tileCols; col++) {
      const x0 = col * cw;
      const base = tilePalette[Math.floor(rng() * tilePalette.length)];
      const grad = rctx.createLinearGradient(x0, y0, x0 + cw, y0);
      grad.addColorStop(0.0, 'rgba(32, 20, 14, 0.72)');
      grad.addColorStop(0.24, base);
      grad.addColorStop(0.55, '#96684c');
      grad.addColorStop(0.84, base);
      grad.addColorStop(1.0, 'rgba(26, 16, 11, 0.78)');
      rctx.fillStyle = base;
      rctx.fillRect(x0, y0, cw, rh);
      rctx.fillStyle = grad;
      rctx.fillRect(x0, y0, cw, rh);
      // Horizontal overlapping lip shadow
      rctx.fillStyle = 'rgba(22, 14, 10, 0.56)';
      rctx.fillRect(x0, y0 + rh - 3.2, cw, 3.2);
      // Subtle moss / mineral variation
      if (rng() < 0.35) {
        rctx.fillStyle = `rgba(92, 98, 68, ${0.10 + rng() * 0.14})`;
        rctx.beginPath();
        rctx.arc(x0 + rng() * cw, y0 + rng() * rh, 3 + rng() * 5, 0, Math.PI * 2);
        rctx.fill();
      }
      // Curved barrel bump profile
      const bGrad = rbctx.createLinearGradient(x0, y0, x0 + cw, y0);
      bGrad.addColorStop(0.0, '#2e2e2e');
      bGrad.addColorStop(0.5, '#dcdcdc');
      bGrad.addColorStop(1.0, '#262626');
      rbctx.fillStyle = bGrad;
      rbctx.fillRect(x0, y0, cw, rh - 2);
      rbctx.fillStyle = '#181818';
      rbctx.fillRect(x0, y0 + rh - 2, cw, 2);
    }
  }
  const c45RoofMap = configureRepeat(new THREE.CanvasTexture(rc), true);
  const c45RoofBump = configureRepeat(new THREE.CanvasTexture(rb), false);

  // 3. Warm pale-beige/grey irregular polygonal limestone patio flagstones
  const pc = makeCanvas(256, 256);
  const pb = makeCanvas(256, 256);
  const pctx = pc.getContext('2d');
  const pbctx = pb.getContext('2d');
  pctx.fillStyle = '#999284';
  pctx.fillRect(0, 0, 256, 256);
  pbctx.fillStyle = '#383838';
  pbctx.fillRect(0, 0, 256, 256);
  const gridN = 4;
  const cell = 256 / gridN;
  const pts = [];
  for (let r = 0; r < gridN; r++) {
    pts[r] = [];
    for (let c = 0; c < gridN; c++) {
      pts[r][c] = [
        c * cell + (rng() - 0.5) * cell * 0.34,
        r * cell + (rng() - 0.5) * cell * 0.34,
      ];
    }
  }
  for (let r = 0; r < gridN; r++) {
    for (let c = 0; c < gridN; c++) {
      const r1 = (r + 1) % gridN;
      const c1 = (c + 1) % gridN;
      const ox = c === gridN - 1 ? 256 : 0;
      const oy = r === gridN - 1 ? 256 : 0;
      const q0 = pts[r][c];
      const q1 = [pts[r][c1][0] + ox, pts[r][c1][1]];
      const q2 = [pts[r1][c1][0] + ox, pts[r1][c1][1] + oy];
      const q3 = [pts[r1][c][0], pts[r1][c][1] + oy];
      const v = 186 + Math.floor((rng() - 0.5) * 32);
      const col = `rgb(${v}, ${v - 5}, ${v - 14})`;
      for (const sx of [0, -256, 256]) {
        for (const sy of [0, -256, 256]) {
          pctx.fillStyle = col;
          pctx.strokeStyle = '#7c7669';
          pctx.lineWidth = 3.2;
          pctx.beginPath();
          pctx.moveTo(q0[0] + sx, q0[1] + sy);
          pctx.lineTo(q1[0] + sx, q1[1] + sy);
          pctx.lineTo(q2[0] + sx, q2[1] + sy);
          pctx.lineTo(q3[0] + sx, q3[1] + sy);
          pctx.closePath();
          pctx.fill();
          pctx.stroke();

          const bv = 160 + Math.floor((rng() - 0.5) * 40);
          pbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
          pbctx.strokeStyle = '#202020';
          pbctx.lineWidth = 3.6;
          pbctx.beginPath();
          pbctx.moveTo(q0[0] + sx, q0[1] + sy);
          pbctx.lineTo(q1[0] + sx, q1[1] + sy);
          pbctx.lineTo(q2[0] + sx, q2[1] + sy);
          pbctx.lineTo(q3[0] + sx, q3[1] + sy);
          pbctx.closePath();
          pbctx.fill();
          pbctx.stroke();
        }
      }
    }
  }
  for (let i = 0; i < 1400; i++) {
    const gx = rng() * 256;
    const gy = rng() * 256;
    pctx.fillStyle = rng() > 0.5 ? 'rgba(240,234,220,0.08)' : 'rgba(90,84,74,0.09)';
    pctx.fillRect(gx, gy, 2, 2);
  }
  const c45PatioMap = configureRepeat(new THREE.CanvasTexture(pc), true);
  const c45PatioBump = configureRepeat(new THREE.CanvasTexture(pb), false);

  // 4. Lush trimmed deep-green Sobrarbe lawn grass
  const gc = makeCanvas(256, 256);
  const gctx = gc.getContext('2d');
  gctx.fillStyle = '#4b702f';
  gctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 42; i++) {
    const cx = rng() * 256;
    const cy = rng() * 256;
    const rad = 18 + rng() * 38;
    const g = gctx.createRadialGradient(cx, cy, 2, cx, cy, rad);
    g.addColorStop(0, rng() > 0.45 ? 'rgba(90, 129, 57, 0.34)' : 'rgba(62, 95, 37, 0.36)');
    g.addColorStop(1, 'rgba(75, 112, 47, 0)');
    gctx.fillStyle = g;
    gctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
  }
  const bladeCols = ['#5a8139', '#4b702f', '#3e5f25', '#689042', '#355420'];
  for (let i = 0; i < 2400; i++) {
    const gx = rng() * 256;
    const gy = rng() * 256;
    gctx.fillStyle = bladeCols[Math.floor(rng() * bladeCols.length)];
    gctx.fillRect(gx, gy, 1.5, 3 + rng() * 3);
  }
  const c45LawnMap = configureRepeat(new THREE.CanvasTexture(gc), true);

  // 5. Dark warm-brown horizontal sectional garage doors (plain + inset pedestrian door)
  const paintGaragePanels = (ctx) => {
    ctx.fillStyle = '#52433d';
    ctx.fillRect(0, 0, 256, 256);
    const panels = 8;
    const ph = 256 / panels;
    for (let i = 0; i < panels; i++) {
      const y0 = i * ph;
      ctx.fillStyle = i % 2 === 0 ? '#52433d' : '#473a34';
      ctx.fillRect(0, y0, 256, ph - 2);
      // Subtle horizontal micro-rib
      ctx.fillStyle = 'rgba(255, 240, 230, 0.05)';
      ctx.fillRect(0, y0 + 2, 256, 2);
      ctx.fillStyle = 'rgba(24, 18, 14, 0.58)';
      ctx.fillRect(0, y0 + ph - 2.5, 256, 2.5);
    }
    // Outer frame shadow
    ctx.strokeStyle = 'rgba(22, 16, 13, 0.65)';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, 250, 250);
  };
  const gd1 = makeCanvas(256, 256);
  paintGaragePanels(gd1.getContext('2d'));
  const c45GarageDoorTex = new THREE.CanvasTexture(gd1);
  c45GarageDoorTex.colorSpace = THREE.SRGBColorSpace;

  const gd2 = makeCanvas(256, 256);
  const gd2Ctx = gd2.getContext('2d');
  paintGaragePanels(gd2Ctx);
  // Centered inset pedestrian door (puerta peatonal integrada)
  gd2Ctx.strokeStyle = '#241c19';
  gd2Ctx.lineWidth = 4.5;
  gd2Ctx.strokeRect(76, 44, 104, 212);
  gd2Ctx.strokeStyle = 'rgba(220, 200, 188, 0.14)';
  gd2Ctx.lineWidth = 1.5;
  gd2Ctx.strokeRect(80, 48, 96, 206);
  // Slim horizontal handle on left edge of pedestrian door
  gd2Ctx.fillStyle = '#1e1a18';
  gd2Ctx.fillRect(85, 160, 18, 5);
  gd2Ctx.fillStyle = '#6c625c';
  gd2Ctx.fillRect(86, 159, 6, 7);
  const c45GarageDoorInsetTex = new THREE.CanvasTexture(gd2);
  c45GarageDoorInsetTex.colorSpace = THREE.SRGBColorSpace;

  // 6. North driveway weathered concrete/stone surface
  const dc = makeCanvas(256, 256);
  const dctx = dc.getContext('2d');
  dctx.fillStyle = '#a8a098';
  dctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 36; i++) {
    const cx = rng() * 256;
    const cy = rng() * 256;
    const r = 14 + rng() * 34;
    const g = dctx.createRadialGradient(cx, cy, 2, cx, cy, r);
    g.addColorStop(0, rng() > 0.5 ? 'rgba(192, 185, 176, 0.28)' : 'rgba(128, 121, 114, 0.24)');
    g.addColorStop(1, 'rgba(168, 160, 152, 0)');
    dctx.fillStyle = g;
    dctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  for (let i = 0; i < 1800; i++) {
    const x = rng() * 256;
    const y = rng() * 256;
    dctx.fillStyle = rng() > 0.5 ? 'rgba(220,214,205,0.14)' : 'rgba(84,78,72,0.15)';
    dctx.fillRect(x, y, 2, 2);
  }
  const c45DrivewayMap = configureRepeat(new THREE.CanvasTexture(dc), true);

  // 7. North compacted earthy gravel/dirt forecourt
  const grc = makeCanvas(256, 256);
  const grctx = grc.getContext('2d');
  grctx.fillStyle = '#9d8f84';
  grctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) {
    const cx = rng() * 256;
    const cy = rng() * 256;
    const r = 16 + rng() * 36;
    const g = grctx.createRadialGradient(cx, cy, 2, cx, cy, r);
    g.addColorStop(0, rng() > 0.45 ? 'rgba(135, 122, 112, 0.36)' : 'rgba(176, 164, 152, 0.26)');
    g.addColorStop(1, 'rgba(157, 143, 132, 0)');
    grctx.fillStyle = g;
    grctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  const pebCols = ['#c2b8ac', '#7d7268', '#b0a496', '#695f56', '#8a8c6c'];
  for (let i = 0; i < 2200; i++) {
    const x = rng() * 256;
    const y = rng() * 256;
    const sz = rng() < 0.08 ? 3.2 : 1.6;
    grctx.fillStyle = pebCols[Math.floor(rng() * (rng() < 0.05 ? 5 : 4))];
    grctx.fillRect(x, y, sz, sz);
  }
  const c45GravelMap = configureRepeat(new THREE.CanvasTexture(grc), true);

  return {
    c45Stone,
    c45TerracottaRoof: { map: c45RoofMap, bumpMap: c45RoofBump },
    c45PatioFlagstone: new THREE.MeshStandardMaterial({
      map: c45PatioMap,
      bumpMap: c45PatioBump,
      bumpScale: 0.08,
      roughness: 0.90,
      metalness: 0.01,
      side: THREE.DoubleSide,
    }),
    c45LawnGrass: new THREE.MeshStandardMaterial({
      map: c45LawnMap,
      roughness: 0.95,
      metalness: 0.0,
      side: THREE.DoubleSide,
    }),
    c45GarageDoor: new THREE.MeshStandardMaterial({
      map: c45GarageDoorTex,
      roughness: 0.76,
      metalness: 0.14,
    }),
    c45GarageDoorInset: new THREE.MeshStandardMaterial({
      map: c45GarageDoorInsetTex,
      roughness: 0.76,
      metalness: 0.14,
    }),
    c45NorthDriveway: new THREE.MeshStandardMaterial({
      map: c45DrivewayMap,
      roughness: 0.92,
      metalness: 0.01,
      side: THREE.DoubleSide,
    }),
    c45NorthGravel: new THREE.MeshStandardMaterial({
      map: c45GravelMap,
      roughness: 0.96,
      metalness: 0.0,
      side: THREE.DoubleSide,
    }),
    c45WindowFrame: new THREE.MeshStandardMaterial({ color: 0x2f251e, roughness: 0.56, metalness: 0.15 }),
    c45FrontDoor: new THREE.MeshStandardMaterial({ color: 0x202325, roughness: 0.72, metalness: 0.12 }),
    c45CorbelMat: new THREE.MeshStandardMaterial({ color: 0xd9d4ca, roughness: 0.85, metalness: 0.01 }),
    c45InteriorWarm: new THREE.MeshStandardMaterial({
      color: 0x4a3d30,
      emissive: 0x6b4b28,
      emissiveIntensity: 0.16,
      roughness: 0.9,
    }),
  };
}

/**
 * Generates procedural textures and botanical materials for the traditional Pyrenean vegetable
 * garden (huerto) beside Borda C-34: tilled dark loamy soil with furrows, packed-earth paths,
 * rustic margin grass, and distinct materials for judías, tomates, acelgas, borrajas,
 * pimientos, patatas, cebollas, rainwater barrel, watering can, and harvest crate.
 */
function createC34HuertoMaterials() {
  const rng = mulberry32(3402026);
  const sz = 512;

  // 1. Rustic Pyrenean garden-edge grass (512x512 seamless)
  const gc = makeCanvas(sz, sz);
  const gctx = gc.getContext('2d');
  gctx.fillStyle = '#4e6d2c';
  gctx.fillRect(0, 0, sz, sz);
  for (let i = 0; i < 80; i++) {
    const lx = rng() * sz;
    const ly = rng() * sz;
    const lr = 24 + rng() * 68;
    const lg = gctx.createRadialGradient(lx, ly, 4, lx, ly, lr);
    lg.addColorStop(0, rng() > 0.45 ? 'rgba(106,137,57,0.34)' : 'rgba(58,84,34,0.36)');
    lg.addColorStop(1, 'rgba(78,109,44,0)');
    gctx.fillStyle = lg;
    for (const [ox, oy] of [[0, 0], [sz, 0], [-sz, 0], [0, sz], [0, -sz]]) {
      gctx.fillRect(lx + ox - lr, ly + oy - lr, lr * 2, lr * 2);
    }
  }
  for (let i = 0; i < 5500; i++) {
    const gx = rng() * sz;
    const gy = rng() * sz;
    const p = rng();
    gctx.fillStyle =
      p > 0.65 ? 'rgba(116,148,62,0.42)' : p > 0.25 ? 'rgba(62,92,36,0.40)' : 'rgba(132,126,74,0.26)';
    gctx.fillRect(gx, gy, 1.5 + rng() * 2.2, 3 + rng() * 5);
  }
  const c34MarginGrassMap = configureRepeat(new THREE.CanvasTexture(gc), true);

  // 2. Dark loamy tilled earth with subtle furrow striations + bump map
  const sc = makeCanvas(sz, sz);
  const sb = makeCanvas(sz, sz);
  const sctx = sc.getContext('2d');
  const sbctx = sb.getContext('2d');
  sctx.fillStyle = '#473322';
  sctx.fillRect(0, 0, sz, sz);
  sbctx.fillStyle = '#808080';
  sbctx.fillRect(0, 0, sz, sz);
  // Subtle parallel tilled striations running along Z (v)
  for (let x = 0; x < sz; x += 2) {
    const wave = Math.sin((x / sz) * Math.PI * 16) * 0.5 + 0.5;
    sctx.fillStyle = wave > 0.5 ? `rgba(92,67,46,${(wave - 0.5) * 0.52})` : `rgba(42,28,17,${(0.5 - wave) * 0.55})`;
    sctx.fillRect(x, 0, 2, sz);
    const bv = Math.round(92 + wave * 96);
    sbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    sbctx.fillRect(x, 0, 2, sz);
  }
  // Crumbly dark soil clods & tiny pale limestone flecks
  for (let i = 0; i < 4200; i++) {
    const sx = rng() * sz;
    const sy = rng() * sz;
    const r = 1.2 + rng() * 3.8;
    const pick = rng();
    if (pick > 0.96) {
      sctx.fillStyle = 'rgba(176,166,146,0.55)';
    } else if (pick > 0.5) {
      sctx.fillStyle = 'rgba(92,67,46,0.45)';
    } else {
      sctx.fillStyle = 'rgba(38,24,14,0.50)';
    }
    sctx.beginPath();
    sctx.arc(sx, sy, r, 0, Math.PI * 2);
    sctx.fill();
    const bv = pick > 0.5 ? 168 + Math.floor(rng() * 68) : 52 + Math.floor(rng() * 48);
    sbctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    sbctx.beginPath();
    sbctx.arc(sx, sy, r, 0, Math.PI * 2);
    sbctx.fill();
  }
  const c34SoilMap = configureRepeat(new THREE.CanvasTexture(sc), true);
  const c34SoilBump = configureRepeat(new THREE.CanvasTexture(sb), false);

  // 3. Compacted warm ochre-brown garden path soil (512x512 seamless)
  const pc = makeCanvas(sz, sz);
  const pctx = pc.getContext('2d');
  pctx.fillStyle = '#8f7b5f';
  pctx.fillRect(0, 0, sz, sz);
  for (let i = 0; i < 70; i++) {
    const px = rng() * sz;
    const py = rng() * sz;
    const pr = 18 + rng() * 58;
    const pg = pctx.createRadialGradient(px, py, 3, px, py, pr);
    pg.addColorStop(0, rng() > 0.5 ? 'rgba(164,144,114,0.28)' : 'rgba(116,96,72,0.28)');
    pg.addColorStop(1, 'rgba(143,123,95,0)');
    pctx.fillStyle = pg;
    for (const [ox, oy] of [[0, 0], [sz, 0], [-sz, 0], [0, sz], [0, -sz]]) {
      pctx.fillRect(px + ox - pr, py + oy - pr, pr * 2, pr * 2);
    }
  }
  for (let i = 0; i < 2800; i++) {
    const px = rng() * sz;
    const py = rng() * sz;
    pctx.fillStyle = rng() > 0.5 ? 'rgba(196,184,160,0.26)' : 'rgba(90,74,56,0.28)';
    pctx.fillRect(px, py, 1.5 + rng() * 3.0, 1.5 + rng() * 3.0);
  }
  const c34PathMap = configureRepeat(new THREE.CanvasTexture(pc), true);

  return {
    c34HuertoMarginGrass: new THREE.MeshStandardMaterial({
      map: c34MarginGrassMap,
      roughness: 0.95,
      metalness: 0.0,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
      side: THREE.DoubleSide,
    }),
    c34TilledSoil: new THREE.MeshStandardMaterial({
      map: c34SoilMap,
      bumpMap: c34SoilBump,
      bumpScale: 0.22,
      roughness: 0.98,
      metalness: 0.0,
      side: THREE.DoubleSide,
    }),
    c34PackedEarthPath: new THREE.MeshStandardMaterial({
      map: c34PathMap,
      roughness: 0.96,
      metalness: 0.0,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      side: THREE.DoubleSide,
    }),
    c34CanePole: new THREE.MeshStandardMaterial({ color: 0xb69c68, roughness: 0.86, metalness: 0.0 }),
    c34BeanPodMat: new THREE.MeshStandardMaterial({ color: 0x6ab03b, roughness: 0.55, metalness: 0.02 }),
    c34TomatoRedMat: new THREE.MeshStandardMaterial({ color: 0xd62b22, roughness: 0.28, metalness: 0.04 }),
    c34TomatoOrangeMat: new THREE.MeshStandardMaterial({ color: 0xe46b24, roughness: 0.34, metalness: 0.03 }),
    c34PepperRedMat: new THREE.MeshStandardMaterial({ color: 0xc81e1b, roughness: 0.22, metalness: 0.06 }),
    c34PepperGreenMat: new THREE.MeshStandardMaterial({ color: 0x2f8527, roughness: 0.24, metalness: 0.05 }),
    c34PepperYellowMat: new THREE.MeshStandardMaterial({ color: 0xe3b622, roughness: 0.24, metalness: 0.05 }),
    c34ChardStalkMat: new THREE.MeshStandardMaterial({ color: 0xf2f0e4, roughness: 0.52, metalness: 0.0 }),
    c34ChardLeafMat: new THREE.MeshStandardMaterial({
      color: 0x328238,
      roughness: 0.48,
      metalness: 0.02,
      side: THREE.DoubleSide,
    }),
    c34BorageLeafMat: new THREE.MeshStandardMaterial({
      color: 0x5c8050,
      roughness: 0.88,
      metalness: 0.0,
      side: THREE.DoubleSide,
    }),
    c34BorageBlueMat: new THREE.MeshStandardMaterial({
      color: 0x4688f2,
      roughness: 0.52,
      metalness: 0.02,
      side: THREE.DoubleSide,
    }),
    c34PotatoLeafMat: new THREE.MeshStandardMaterial({
      color: 0x3e742b,
      roughness: 0.84,
      metalness: 0.0,
      side: THREE.DoubleSide,
    }),
    c34PotatoFlowerMat: new THREE.MeshStandardMaterial({ color: 0xece9f6, roughness: 0.72, metalness: 0.0 }),
    c34PotatoBulbMat: new THREE.MeshStandardMaterial({ color: 0xc5a268, roughness: 0.88, metalness: 0.0 }),
    c34OnionBulbMat: new THREE.MeshStandardMaterial({ color: 0xd8ad6a, roughness: 0.60, metalness: 0.02 }),
    c34OnionSpearMat: new THREE.MeshStandardMaterial({ color: 0x5ca652, roughness: 0.64, metalness: 0.0 }),
    c34CrateWoodMat: new THREE.MeshStandardMaterial({ color: 0x8e6b44, roughness: 0.88, metalness: 0.0 }),
    c34BarrelWoodMat: new THREE.MeshStandardMaterial({ color: 0x593e28, roughness: 0.86, metalness: 0.0 }),
    c34GalvMetalMat: new THREE.MeshStandardMaterial({ color: 0x9ea6ad, roughness: 0.42, metalness: 0.65 }),
  };
}

/**
 * Generates procedural materials for Casa C-44 (SIGPAC-Norte-1):
 * pale warm-grey limestone masonry, darker plinth stone, warm sand-terracotta barrel tiles,
 * pale dado/trim stone, dark espresso-bronze timber, dark glass, and warm olive-ochre planked wood.
 */
function createC44Materials() {
  const rng = mulberry32(440519);

  // 1. Soft pale warm-grey Sobrarbe limestone masonry
  const c44Stone = generateStonePair(
    44051,
    {
      mortar: '#a49b94',
      stones: [
        [164, 152, 146],
        [148, 136, 132],
        [176, 164, 156],
        [136, 126, 122],
        [184, 173, 164],
        [156, 144, 138],
      ],
    },
    { rows: 16, gap: 2.8, ashlar: false }
  );
  const sImg = c44Stone.map.image;
  const sCtx = sImg.getContext('2d');
  const sSz = sImg.width;
  for (let i = 0; i < 380; i++) {
    const fx = rng() * sSz;
    const fy = rng() * sSz;
    const fr = 1.2 + rng() * 4.2;
    const pick = rng();
    if (pick < 0.48) sCtx.fillStyle = `rgba(222, 212, 204, ${0.10 + rng() * 0.13})`;
    else if (pick < 0.78) sCtx.fillStyle = `rgba(176, 162, 152, ${0.09 + rng() * 0.12})`;
    else sCtx.fillStyle = `rgba(104, 96, 92, ${0.09 + rng() * 0.12})`;
    sCtx.beginPath();
    sCtx.arc(fx, fy, fr, 0, Math.PI * 2);
    sCtx.fill();
  }
  c44Stone.map.needsUpdate = true;

  // 2. Darker weathered grey-taupe foundation plinth stone
  const c44PlinthStone = generateStonePair(
    44052,
    {
      mortar: '#746c66',
      stones: [
        [124, 116, 110],
        [110, 104, 98],
        [138, 128, 120],
        [98, 92, 88],
      ],
    },
    { rows: 14, gap: 3.2, ashlar: false }
  );

  // 3. Warm pale sand-terracotta barrel tiles (teja árabe clara)
  const rc = makeCanvas(256, 256);
  const rb = makeCanvas(256, 256);
  const rctx = rc.getContext('2d');
  const rbctx = rb.getContext('2d');
  rctx.fillStyle = '#bc8d6b';
  rctx.fillRect(0, 0, 256, 256);
  rbctx.fillStyle = '#808080';
  rbctx.fillRect(0, 0, 256, 256);
  const tileCols = 10;
  const tileRows = 8;
  const cw = 256 / tileCols;
  const rh = 256 / tileRows;
  const tilePalette = ['#c89a78', '#bc8d6b', '#d3a684', '#b38464', '#cfa27e'];
  for (let row = 0; row < tileRows; row++) {
    const y0 = row * rh;
    for (let col = 0; col < tileCols; col++) {
      const x0 = col * cw;
      const base = tilePalette[Math.floor(rng() * tilePalette.length)];
      const grad = rctx.createLinearGradient(x0, y0, x0 + cw, y0);
      grad.addColorStop(0.0, 'rgba(66, 44, 30, 0.58)');
      grad.addColorStop(0.24, base);
      grad.addColorStop(0.55, '#e0b896');
      grad.addColorStop(0.84, base);
      grad.addColorStop(1.0, 'rgba(58, 38, 26, 0.64)');
      rctx.fillStyle = base;
      rctx.fillRect(x0, y0, cw, rh);
      rctx.fillStyle = grad;
      rctx.fillRect(x0, y0, cw, rh);
      rctx.fillStyle = 'rgba(48, 32, 22, 0.44)';
      rctx.fillRect(x0, y0 + rh - 3.0, cw, 3.0);
      if (rng() < 0.25) {
        rctx.fillStyle = `rgba(116, 108, 86, ${0.08 + rng() * 0.11})`;
        rctx.beginPath();
        rctx.arc(x0 + rng() * cw, y0 + rng() * rh, 2.5 + rng() * 4.5, 0, Math.PI * 2);
        rctx.fill();
      }
      const bGrad = rbctx.createLinearGradient(x0, y0, x0 + cw, y0);
      bGrad.addColorStop(0.0, '#303030');
      bGrad.addColorStop(0.5, '#e0e0e0');
      bGrad.addColorStop(1.0, '#282828');
      rbctx.fillStyle = bGrad;
      rbctx.fillRect(x0, y0, cw, rh - 2);
      rbctx.fillStyle = '#1a1a1a';
      rbctx.fillRect(x0, y0 + rh - 2, cw, 2);
    }
  }
  const c44RoofMap = configureRepeat(new THREE.CanvasTexture(rc), true);
  const c44RoofBump = configureRepeat(new THREE.CanvasTexture(rb), false);

  // 4. Horizontal-planked warm weathered olive-ochre/honey timber door
  const wc = makeCanvas(256, 256);
  const wctx = wc.getContext('2d');
  wctx.fillStyle = '#7b6a3b';
  wctx.fillRect(0, 0, 256, 256);
  const plankCount = 12;
  const ph = 256 / plankCount;
  const plankColors = ['#7b6a3b', '#8b7844', '#6a5b31'];
  for (let i = 0; i < plankCount; i++) {
    const py = i * ph;
    wctx.fillStyle = plankColors[(i + Math.floor(rng() * 3)) % plankColors.length];
    wctx.fillRect(0, py, 256, ph - 2);
    // Subtle horizontal wood grain streaks
    for (let g = 0; g < 10; g++) {
      wctx.fillStyle = rng() > 0.5 ? 'rgba(42, 34, 18, 0.16)' : 'rgba(176, 158, 96, 0.14)';
      wctx.fillRect(0, py + rng() * (ph - 3), 256, 1.0 + rng() * 1.4);
    }
    // Dark horizontal groove between planks
    wctx.fillStyle = 'rgba(28, 22, 12, 0.72)';
    wctx.fillRect(0, py + ph - 2, 256, 2);
  }
  const c44DoorMap = configureRepeat(new THREE.CanvasTexture(wc), true);

  // 5. Weathered pale pinkish-grey lime-plaster dado band (avoids flat untextured strip)
  const dc = makeCanvas(256, 256);
  const dctx = dc.getContext('2d');
  dctx.fillStyle = '#b4a29a';
  dctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 65; i++) {
    const px = rng() * 256;
    const py = rng() * 256;
    const pr = 14 + rng() * 44;
    const dg = dctx.createRadialGradient(px, py, 2, px, py, pr);
    dg.addColorStop(0, rng() > 0.5 ? 'rgba(202, 186, 178, 0.24)' : 'rgba(138, 122, 114, 0.24)');
    dg.addColorStop(1, 'rgba(180, 162, 154, 0)');
    dctx.fillStyle = dg;
    for (const [ox, oy] of [[0, 0], [256, 0], [-256, 0]]) {
      dctx.fillRect(px + ox - pr, py + oy - pr, pr * 2, pr * 2);
    }
  }
  for (let i = 0; i < 1100; i++) {
    const px = rng() * 256;
    const py = rng() * 256;
    dctx.fillStyle = rng() > 0.5 ? 'rgba(218, 206, 198, 0.16)' : 'rgba(110, 96, 88, 0.16)';
    dctx.fillRect(px, py, 1.5 + rng() * 2.5, 1.2 + rng() * 2.0);
  }
  // Subtle top drip shadow & bottom plinth joint
  dctx.fillStyle = 'rgba(220, 210, 202, 0.35)';
  dctx.fillRect(0, 0, 256, 4);
  dctx.fillStyle = 'rgba(92, 82, 76, 0.38)';
  dctx.fillRect(0, 252, 256, 4);
  const c44DadoMap = configureRepeat(new THREE.CanvasTexture(dc), true);

  return {
    c44Stone,
    c44PlinthStone,
    c44Roof: { map: c44RoofMap, bumpMap: c44RoofBump },
    c44DadoBand: new THREE.MeshStandardMaterial({ map: c44DadoMap, roughness: 0.92, metalness: 0.0 }),
    c44TrimStone: new THREE.MeshStandardMaterial({ color: 0xbdb4aa, roughness: 0.88, metalness: 0.02 }),
    c44DarkTimber: new THREE.MeshStandardMaterial({ color: 0x63432f, roughness: 0.78, metalness: 0.02 }),
    c44WindowGlass: new THREE.MeshStandardMaterial({
      color: 0x2d3c47,
      roughness: 0.22,
      metalness: 0.28,
      side: THREE.DoubleSide,
    }),
    c44WarmWoodDoor: new THREE.MeshStandardMaterial({ map: c44DoorMap, roughness: 0.82, metalness: 0.02 }),
  };
}

export function createPhotoFacadeMaterial(img, wallWidth, wallHeight) {
  const cw = 1024;
  const ch = Math.max(256, Math.min(1024, Math.round((wallHeight / Math.max(wallWidth, 1)) * 1024)));
  const canvas = makeCanvas(cw, ch);
  const ctx = canvas.getContext('2d');

  // Subtle dark stone fill background in case of extreme aspect ratio
  ctx.fillStyle = '#5c554c';
  ctx.fillRect(0, 0, cw, ch);

  const imgAspect = img.naturalWidth / Math.max(img.naturalHeight, 1);
  const dstAspect = cw / ch;
  let sx = 0,
    sy = 0,
    sw = img.naturalWidth,
    sh = img.naturalHeight;
  if (imgAspect > dstAspect) {
    sw = img.naturalHeight * dstAspect;
    sx = (img.naturalWidth - sw) * 0.5;
  } else {
    sh = img.naturalWidth / dstAspect;
    sy = (img.naturalHeight - sh) * 0.5;
  }
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);

  // Very subtle grounding vignette at bottom edge where facade meets the street
  const vig = ctx.createLinearGradient(0, ch * 0.82, 0, ch);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(0,0,0,0.22)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, ch * 0.82, cw, ch * 0.18);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;

  return new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.88,
    metalness: 0.02,
  });
}

export function createRoofMaterial(pair, repeatU, repeatV) {
  const m = pair.map.clone();
  const b = pair.bumpMap.clone();
  m.repeat.set(repeatU, repeatV);
  b.repeat.set(repeatU, repeatV);
  m.needsUpdate = true;
  b.needsUpdate = true;
  return new THREE.MeshStandardMaterial({
    map: m,
    bumpMap: b,
    bumpScale: 0.09,
    roughness: 0.86,
    metalness: 0.04,
  });
}
