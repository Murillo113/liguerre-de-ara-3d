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
  };
}

/**
 * Builds an aspect-preserving facade material from a user-selected Image element.
 */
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
