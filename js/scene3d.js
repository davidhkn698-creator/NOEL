import * as THREE from 'three';

/* ============================================================
   Thèmes visuels 3D (changement en direct sans rechargement)
   ============================================================ */
export const THEMES = {
  tradition: {
    skyTop: 0x040a16,
    skyMid: 0x0d213b,
    skyHorizon: 0x263c58,
    fog: 0x0e1d32,
    aurora1: 0x24e6a4,
    aurora2: 0xf4c453,
    moonColor: 0xfff4d8,
    giftBody: 0xaa1726,
    giftRibbon: 0xf7cd72,
    treeDark: 0x0e3b24,
    treeMid: 0x175633,
    baubles: [0xd92638, 0xf6c96c, 0x2f6fdd, 0xf4a261, 0xe8edf2],
    lights: [0xffd166, 0xff5a5f, 0xfff4cf, 0x62d4e8, 0x80ed99],
    starColor: 0xffe285,
    scarfColor: 0xc92229,
    fireworkPalette: [0xffd166, 0xff5a5f, 0x80ed99, 0xfff4cf, 0xff9f1c],
  },
  polaire: {
    skyTop: 0x030816,
    skyMid: 0x071e3f,
    skyHorizon: 0x154469,
    fog: 0x0a1f3a,
    aurora1: 0x38f2ff,
    aurora2: 0x9170ff,
    moonColor: 0xe6f8ff,
    giftBody: 0x164c99,
    giftRibbon: 0xd4f1ff,
    treeDark: 0x0f3540,
    treeMid: 0x195261,
    baubles: [0x72efdd, 0xe0f7ff, 0x4895ef, 0xb8c0ff, 0xffffff],
    lights: [0x90e0ef, 0xffffff, 0x4cc9f0, 0xc8b6ff, 0x72efdd],
    starColor: 0xc9f4ff,
    scarfColor: 0x2f7cf6,
    fireworkPalette: [0x72efdd, 0x90e0ef, 0xc8b6ff, 0xffffff, 0x4895ef],
  },
  champagne: {
    skyTop: 0x120816,
    skyMid: 0x2c162b,
    skyHorizon: 0x5c333b,
    fog: 0x251424,
    aurora1: 0xf7c59f,
    aurora2: 0xe5989b,
    moonColor: 0xffe8cc,
    giftBody: 0x722536,
    giftRibbon: 0xf5cfa0,
    treeDark: 0x16382b,
    treeMid: 0x234e3c,
    baubles: [0xf5cfa0, 0xe5989b, 0xffedd8, 0xc98a73, 0xd4a373],
    lights: [0xffe4b5, 0xffc8a2, 0xfff5e4, 0xf2b5a7, 0xf6c96c],
    starColor: 0xffe7ba,
    scarfColor: 0x99384b,
    fireworkPalette: [0xffe4b5, 0xf5cfa0, 0xe5989b, 0xfff5e4, 0xffb703],
  },
};

/* ============================================================
   Textures procédurales réalistes (zéro image externe)
   ============================================================ */
function createGlowTexture(inner = 'rgba(255,255,255,1)', mid = 'rgba(255,240,200,0.45)', size = 128) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, inner);
  g.addColorStop(0.26, mid);
  g.addColorStop(0.68, 'rgba(255,255,255,0.06)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSnowBumpTexture(isMobile = false) {
  const c = document.createElement('canvas');
  c.width = c.height = isMobile ? 128 : 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, c.width, c.height);
  const specks = isMobile ? 900 : 3200;
  for (let i = 0; i < specks; i++) {
    const x = Math.random() * c.width;
    const y = Math.random() * c.height;
    const r = 0.8 + Math.random() * 3.0;
    const v = 112 + Math.floor(Math.random() * 58);
    ctx.fillStyle = `rgba(${v},${v},${v},0.22)`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 14);
  return tex;
}

function createBarkTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#3f2818';
  ctx.fillRect(0, 0, 128, 256);
  for (let i = 0; i < 160; i++) {
    const x = Math.random() * 128;
    const y = Math.random() * 256;
    const w = 2 + Math.random() * 5;
    const h = 16 + Math.random() * 44;
    const shade = 28 + Math.floor(Math.random() * 28);
    ctx.fillStyle = `rgb(${shade + 22}, ${shade + 8}, ${shade - 4})`;
    ctx.fillRect(x, y, w, h);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWoodTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#5a3620';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) {
    const shade = 52 + Math.floor(Math.random() * 18);
    const grad = ctx.createLinearGradient(0, y, 0, y + 30);
    grad.addColorStop(0, `rgb(${shade + 10}, ${shade - 6}, ${shade - 18})`);
    grad.addColorStop(0.5, `rgb(${shade + 38}, ${shade + 12}, ${shade - 6})`);
    grad.addColorStop(1, `rgb(${shade + 2}, ${shade - 12}, ${shade - 22})`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, y + 1, 256, 29);

    // Veines du bois
    ctx.strokeStyle = 'rgba(36, 18, 8, 0.22)';
    ctx.lineWidth = 1;
    for (let g = 0; g < 6; g++) {
      ctx.beginPath();
      const gy = y + 5 + g * 4;
      ctx.moveTo(0, gy);
      ctx.bezierCurveTo(85, gy + (Math.random() - 0.5) * 4, 170, gy + (Math.random() - 0.5) * 4, 256, gy);
      ctx.stroke();
    }
    ctx.fillStyle = '#251409';
    ctx.fillRect(0, y, 256, 2.5);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStoneTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#484f58';
  ctx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 22) {
    const offset = (Math.floor(y / 22) % 2) * 16;
    for (let x = -16; x < 144; x += 32) {
      const s = 78 + Math.floor(Math.random() * 34);
      ctx.fillStyle = `rgb(${s}, ${s + 2}, ${s + 6})`;
      ctx.fillRect(x + offset + 2, y + 2, 28, 18);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMoonTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(110, 108, 18, 128, 128, 128);
  g.addColorStop(0, '#fffdf5');
  g.addColorStop(0.75, '#ebe2ca');
  g.addColorStop(1, '#c9bda0');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  // Cratères lunaires réalistes doux
  for (let i = 0; i < 42; i++) {
    const x = 24 + Math.random() * 208;
    const y = 24 + Math.random() * 208;
    const r = 4 + Math.random() * 20;
    ctx.fillStyle = `rgba(120, 110, 92, ${0.06 + Math.random() * 0.12})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWindowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 160;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(80, 95, 10, 80, 80, 112);
  g.addColorStop(0, '#fff8d4');
  g.addColorStop(0.45, '#ffc25c');
  g.addColorStop(1, '#c86818');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 160, 160);

  // Petits rideaux chaleureux en haut
  ctx.fillStyle = 'rgba(130, 32, 32, 0.36)';
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(68, 0); ctx.quadraticCurveTo(22, 42, 0, 90); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(160, 0); ctx.lineTo(92, 0); ctx.quadraticCurveTo(138, 42, 160, 90); ctx.closePath(); ctx.fill();

  // Montants en bois + neige sur rebord
  ctx.strokeStyle = '#331d10';
  ctx.lineWidth = 12;
  ctx.strokeRect(6, 6, 148, 148);
  ctx.beginPath();
  ctx.moveTo(80, 0); ctx.lineTo(80, 160);
  ctx.moveTo(0, 80); ctx.lineTo(160, 80);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSignTextTexture(text) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#5c381f';
  ctx.fillRect(0, 0, 256, 64);
  ctx.strokeStyle = '#3a2110';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 250, 58);
  ctx.fillStyle = '#fff5e0';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 34);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* Texture réaliste de rameau de sapin (aiguilles touffues + givre) */
function createPineBoughTexture(snowy = true) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);

  // Tige centrale
  ctx.strokeStyle = '#382214';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(128, 250);
  ctx.lineTo(128, 24);
  ctx.stroke();

  // Branches latérales & aiguilles denses
  for (let row = 0; row < 28; row++) {
    const t = row / 27;
    const y = 240 - t * 212;
    const maxLen = 112 * (1 - t * 0.72) + 12;

    for (const dir of [-1, 1]) {
      const endX = 128 + dir * maxLen;
      const endY = y - 16 - (1 - t) * 14;

      // Aiguilles sombres de fond
      for (let n = 0; n < 18; n++) {
        const u = n / 17;
        const bx = 128 + dir * maxLen * u;
        const by = y + (endY - y) * u;
        const nLen = 12 + (1 - u) * 12;
        const ang = (dir === 1 ? -0.45 : Math.PI + 0.45) + (n % 2 === 0 ? 0.55 : -0.55);
        ctx.strokeStyle = n % 3 === 0 ? '#113a23' : '#1b5936';
        ctx.lineWidth = 3.6;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(ang) * nLen, by + Math.sin(ang) * nLen);
        ctx.stroke();

        // Pointes vert tendre éclairées
        if (n % 2 === 0) {
          ctx.strokeStyle = '#297246';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(bx + Math.cos(ang) * nLen * 0.9, by + Math.sin(ang) * nLen * 0.9);
          ctx.stroke();
        }
      }

      // Touches réalistes de neige posée sur les branches
      if (snowy && row % 2 === 0) {
        const snowAlpha = 0.55 + Math.random() * 0.35;
        ctx.strokeStyle = `rgba(240, 247, 255, ${snowAlpha})`;
        ctx.lineWidth = 5.5 + (1 - t) * 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(128 + dir * maxLen * 0.28, y + (endY - y) * 0.28 - 4);
        ctx.quadraticCurveTo(
          128 + dir * maxLen * 0.65,
          y + (endY - y) * 0.65 - 6,
          endX * 0.98 + (128 * 0.02),
          endY - 2
        );
        ctx.stroke();
      }
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStarShape(outerR = 0.56, innerR = 0.23, points = 5) {
  const shape = new THREE.Shape();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

/* Hauteur déterministe du terrain enneigé */
function terrainHeight(x, z) {
  const d = Math.hypot(x, z + 0.5);
  const flatFactor = THREE.MathUtils.smoothstep(d, 4.8, 17.0);
  const hills =
    Math.sin(x * 0.13 + 0.4) * Math.cos(z * 0.12) * 1.6 +
    Math.sin((x - z) * 0.08) * 1.15 +
    (d > 14 ? (d - 14) * 0.15 : 0);
  return Math.max(-0.08, hills * flatFactor);
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutBack(t) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

/* Générateur de sapin réaliste (utilisé pour le grand sapin et la forêt) */
function createRealisticPineTree({
  height = 5.0,
  radius = 1.8,
  layers = 7,
  boughsPerLayer = 8,
  barkMat,
  boughMat,
  isHero = false,
  castShadow = true,
}) {
  const group = new THREE.Group();

  // Tronc organique légèrement effilé
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.065, radius * 0.13, height * 0.86, 10),
    barkMat
  );
  trunk.position.y = height * 0.42;
  trunk.castShadow = castShadow;
  trunk.receiveShadow = true;
  group.add(trunk);

  const boughGeo = new THREE.PlaneGeometry(1, 1, 2, 3);
  // Courber légèrement le rameau pour un tombant naturel de vrai sapin !
  const bp = boughGeo.attributes.position;
  for (let i = 0; i < bp.count; i++) {
    const u = bp.getY(i) + 0.5; // 0 = base, 1 = pointe
    bp.setZ(i, -Math.pow(u, 1.7) * 0.22);
  }
  boughGeo.computeVertexNormals();

  // Couronnes successives de rameaux d'épicea retombants
  for (let l = 0; l < layers; l++) {
    const t = l / (layers - 1);
    const y = height * (0.16 + t * 0.78);
    const layerLen = radius * (1.18 - t * 0.82);
    const layerWidth = layerLen * (isHero ? 0.92 : 1.05);
    const count = Math.max(4, Math.round(boughsPerLayer * (1 - t * 0.42)));

    // Petit cône dense interne pour ne jamais voir à travers l'arbre
    const core = new THREE.Mesh(
      new THREE.ConeGeometry(layerLen * 0.52, height * 0.22, 8),
      new THREE.MeshStandardMaterial({ color: 0x0d2d1b, roughness: 0.92 })
    );
    core.position.y = y + 0.08;
    group.add(core);

    for (let b = 0; b < count; b++) {
      const ang = (b / count) * Math.PI * 2 + l * 0.61 + (Math.random() - 0.5) * 0.16;
      const boughPivot = new THREE.Group();
      boughPivot.position.set(0, y + (Math.random() - 0.5) * 0.08, 0);
      boughPivot.rotation.y = ang;

      const card = new THREE.Mesh(boughGeo, boughMat);
      card.scale.set(layerWidth, layerLen * 1.15, 1);
      // Incliner vers l'extérieur comme de vraies branches lourdes de neige
      card.rotation.x = Math.PI * 0.42 - t * 0.22 + (Math.random() - 0.5) * 0.06;
      card.position.set(0, -layerLen * 0.05, layerLen * 0.46);
      card.castShadow = castShadow && l < 5;
      card.receiveShadow = true;

      boughPivot.add(card);
      group.add(boughPivot);
    }
  }

  // Petite flèche verticale au sommet
  const tip = new THREE.Mesh(
    new THREE.PlaneGeometry(radius * 0.34, height * 0.20),
    boughMat
  );
  tip.position.y = height * 0.96;
  const tip2 = tip.clone();
  tip2.rotation.y = Math.PI / 2;
  group.add(tip, tip2);

  return group;
}

export class ChristmasScene {
  constructor(canvas, initialTheme = 'tradition', callbacks = {}) {
    this.canvas = canvas;
    this.callbacks = callbacks || {};
    this.themeName = THEMES[initialTheme] ? initialTheme : 'tradition';
    this.theme = THEMES[this.themeName];

    this.disposed = false;
    this.isMobile = window.innerWidth < 768;
    this.reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.clock = new THREE.Clock();
    this.elapsed = 0;

    // États d'animation cinématographique
    this.mode = 'home'; // 'home' | 'invite' | 'reveal'
    this.giftState = 'closed'; // 'closed' | 'anticipate' | 'opened'
    this.anticipateTime = 0;
    this.openProgress = 0;
    this.revealTime = 0;
    this.santaTime = 0;
    this.santaCelebrateTime = 0;
    this.santaSpeaking = false;
    this.cinemaMode = false;

    // Navigation libre 360° (visiter toute la map à la souris / au doigt / clavier)
    this.freeExplore = false;
    this.orbitTheta = 0;
    this.orbitPhi = 1.24; // angle vertical (radians)
    this.orbitRadius = this.isMobile ? 10.2 : 8.7;
    this.orbitTarget = new THREE.Vector3(0, 1.5, 0.2);
    this.camPresetGoal = null;
    this.keysPressed = new Set();

    // Parallax / gestes tactiles
    this.pointerTarget = { x: 0, y: 0 };
    this.pointerCurrent = { x: 0, y: 0 };
    this.isDragging = false;
    this.isPanning = false;
    this.lastPointer = { x: 0, y: 0 };
    this.lastPinchDist = 0;

    // Références dynamiques
    this.treeLightMeshes = [];
    this.baubleMeshes = [];
    this.auroraMats = [];
    this.forestTrees = [];
    this.villageFairyLights = [];
    this.shootingStars = [];
    this.nextShootingStarAt = 3.5;
    this.clouds = [];
    this.recipientName = '';
    this.confetti = [];
    this.lanterns = [];
    this.smokePuffs = [];
    this.rockets = [];
    this.fireworks = [];
    this.nextFireworkAt = 9999;

    this._initRenderer();
    this._initScene();
    this._buildEnvMap();
    this._buildSharedTextures();
    this._buildSkyAndAurora();
    this._buildTerrain();
    this._buildMainTree();
    this._buildGiftBox();
    this._buildSantaClaus();
    this._buildGuidingPath();
    this._buildChalet();
    this._buildSnowman();
    this._buildForest();
    this._buildVillageDetails();
    this._buildSantaSleigh();
    this._buildSnowfall();
    this._buildSparklesAndBursts();
    this._bindEvents();

    this.applyTheme(this.themeName);
    this._animate();
  }

  _initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: !this.isMobile,
      alpha: false,
      powerPreference: this.isMobile ? 'default' : 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.2 : 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    // Ombres temps réel désactivées sur mobile pour une fluidité instantanée !
    this.renderer.shadowMap.enabled = !this.isMobile;
    if (!this.isMobile) {
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
  }

  _initScene() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(this.theme.fog, 0.020);

    this.camera = new THREE.PerspectiveCamera(
      this.isMobile ? 54 : 44,
      window.innerWidth / window.innerHeight,
      0.1,
      170
    );
    this.camera.position.set(0, 2.55, 8.8);
    this.lookTarget = new THREE.Vector3(0, 1.5, 0.8);
    this.camera.lookAt(this.lookTarget);

    this.hemiLight = new THREE.HemisphereLight(0x88b4e6, 0x203147, 0.78);
    this.scene.add(this.hemiLight);

    // Clair de lune réaliste avec ombres douces (desktop uniquement)
    this.moonLight = new THREE.DirectionalLight(0xe4f1ff, 1.45);
    this.moonLight.position.set(16, 24, -14);
    this.moonLight.castShadow = !this.isMobile;
    if (!this.isMobile) {
      this.moonLight.shadow.mapSize.set(2048, 2048);
      this.moonLight.shadow.camera.near = 2;
      this.moonLight.shadow.camera.far = 70;
      const s = 20;
      this.moonLight.shadow.camera.left = -s;
      this.moonLight.shadow.camera.right = s;
      this.moonLight.shadow.camera.top = s;
      this.moonLight.shadow.camera.bottom = -s;
      this.moonLight.shadow.bias = -0.0005;
    }
    this.scene.add(this.moonLight);

    // Contre-jour doux doré pour sculpter le Père Noël, le cadeau et les branches
    this.warmKeyLight = new THREE.DirectionalLight(0xffd79a, 0.72);
    this.warmKeyLight.position.set(-7, 6, 12);
    this.scene.add(this.warmKeyLight);
  }

  /* Environment map procédural pour des reflets réalistes (ignoré sur mobile pour un démarrage instantané) */
  _buildEnvMap() {
    if (this.isMobile) return;
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x0b1729);
    const warmPanel = new THREE.Mesh(
      new THREE.SphereGeometry(3, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xffd088 })
    );
    warmPanel.position.set(-10, 8, 10);
    const coolPanel = new THREE.Mesh(
      new THREE.SphereGeometry(4, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0x80d8ff })
    );
    coolPanel.position.set(12, 10, -10);
    const topGlow = new THREE.Mesh(
      new THREE.SphereGeometry(5, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0x355c7d })
    );
    topGlow.position.set(0, 14, 0);
    envScene.add(warmPanel, coolPanel, topGlow);

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(envScene, 0.04).texture;
    pmrem.dispose();
  }

  _buildSharedTextures() {
    this.glowTex = createGlowTexture('rgba(255,255,255,1)', 'rgba(255,235,180,0.48)', this.isMobile ? 64 : 128);
    this.snowTex = createGlowTexture('rgba(255,255,255,1)', 'rgba(220,240,255,0.58)', 48);
    this.snowBumpTex = createSnowBumpTexture(this.isMobile);
    this.barkTex = createBarkTexture();
    this.woodTex = createWoodTexture();
    this.stoneTex = createStoneTexture();
    this.pineBoughTex = createPineBoughTexture(true);

    this.barkMat = new THREE.MeshStandardMaterial({
      map: this.barkTex,
      roughness: 0.94,
    });
    this.boughMat = new THREE.MeshStandardMaterial({
      map: this.pineBoughTex,
      alphaTest: 0.25,
      side: THREE.DoubleSide,
      roughness: 0.86,
      metalness: 0.02,
      color: 0xffffff,
    });
    this.snowMat = new THREE.MeshStandardMaterial({
      color: 0xf2f7fd,
      bumpMap: this.snowBumpTex,
      bumpScale: 0.04,
      roughness: 0.82,
      metalness: 0.03,
    });
  }

  _buildSkyAndAurora() {
    // Dôme céleste ultra-réaliste : Voie lactée douce + lueur d'horizon atmosphérique
    const skyGeo = new THREE.SphereGeometry(115, 40, 24);
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uTop: { value: new THREE.Color(this.theme.skyTop) },
        uMid: { value: new THREE.Color(this.theme.skyMid) },
        uHorizon: { value: new THREE.Color(this.theme.skyHorizon) },
        uMoonDir: { value: new THREE.Vector3(17, 17.5, -40).normalize() },
      },
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uTop;
        uniform vec3 uMid;
        uniform vec3 uHorizon;
        uniform vec3 uMoonDir;
        varying vec3 vDir;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }
        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < ${this.isMobile ? 2 : 4}; i++) {
            v += a * noise(p);
            p *= 2.04;
            a *= 0.5;
          }
          return v;
        }

        void main() {
          float h = clamp(vDir.y, 0.0, 1.0);
          vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.30, h));
          col = mix(col, uTop, smoothstep(0.24, 0.88, h));

          // Halo lunaire atmosphérique doux dans le ciel
          float moonDot = max(dot(vDir, uMoonDir), 0.0);
          col += vec3(0.55, 0.65, 0.82) * pow(moonDot, 16.0) * 0.28;
          col += vec3(0.95, 0.90, 0.78) * pow(moonDot, 110.0) * 0.45;

          // Voie lactée réaliste vaporeuse en diagonale
          vec2 skyUv = vec2(atan(vDir.z, vDir.x), vDir.y * 2.2);
          float milkyAxis = abs(vDir.x * 0.62 + vDir.y * 0.55 - vDir.z * 0.22);
          float band = exp(-milkyAxis * milkyAxis * 16.0) * smoothstep(0.08, 0.45, h);
          float nebula = fbm(skyUv * 3.4 + vec2(1.2, 0.5));
          col += vec3(0.32, 0.42, 0.66) * band * (0.10 + nebula * 0.24);

          // Légers nuages nocturnes éclairés par la lune
          if (h > 0.03) {
            vec2 cUv = (vDir.xz / (h + 0.16)) * 0.85 + vec2(uTime * 0.009, uTime * 0.004);
            float cl = fbm(cUv);
            float cloudMask = smoothstep(0.49, 0.78, cl) * smoothstep(0.03, 0.28, h);
            vec3 cloudCol = mix(uHorizon * 1.15, vec3(0.75, 0.82, 0.95), pow(moonDot, 4.0) * 0.65 + 0.15);
            col = mix(col, cloudCol, cloudMask * 0.42);
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    this.scene.add(new THREE.Mesh(skyGeo, this.skyMat));

    // Étoiles réalistes multi-tailles + scintillement organique
    const starCount = this.isMobile ? 420 : 1400;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 70 + Math.random() * 34;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(0.08 + Math.random() * 0.92);
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.cos(phi);
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    this.stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({
        size: 0.74,
        map: this.snowTex,
        transparent: true,
        opacity: 0.92,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        color: 0xfff8eb,
      })
    );
    this.scene.add(this.stars);

    // Couche d'étoiles plus fines & bleutées pour la profondeur
    const faintCount = this.isMobile ? 220 : 900;
    const faintPos = new Float32Array(faintCount * 3);
    for (let i = 0; i < faintCount; i++) {
      const r = 76 + Math.random() * 30;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(0.10 + Math.random() * 0.90);
      faintPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      faintPos[i * 3 + 1] = r * Math.cos(phi);
      faintPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const faintGeo = new THREE.BufferGeometry();
    faintGeo.setAttribute('position', new THREE.BufferAttribute(faintPos, 3));
    this.starsFaint = new THREE.Points(
      faintGeo,
      new THREE.PointsMaterial({
        size: 0.42,
        map: this.snowTex,
        transparent: true,
        opacity: 0.65,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        color: 0xbcd8ff,
      })
    );
    this.scene.add(this.starsFaint);

    // Chaîne de montagnes enneigées lointaines à l'horizon (360° !)
    const mtMat = new THREE.MeshStandardMaterial({
      color: 0x1e2f48,
      roughness: 0.95,
      metalness: 0.02,
      flatShading: true,
    });
    const mtSnowMat = new THREE.MeshStandardMaterial({
      color: 0xc8daf0,
      roughness: 0.9,
      flatShading: true,
    });
    for (let i = 0; i < 20; i++) {
      const ang = (i / 20) * Math.PI * 2;
      const dist = 58 + (i % 3) * 8;
      const h = 14 + (i % 4) * 5.2;
      const r = 11 + (i % 3) * 3.5;
      const peak = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), mtMat);
      peak.position.set(Math.cos(ang) * dist, h * 0.34 - 2.0, Math.sin(ang) * dist);
      peak.rotation.y = ang * 1.7;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.50, h * 0.48, 7), mtSnowMat);
      cap.position.y = h * 0.28;
      peak.add(cap);
      this.scene.add(peak);
    }

    // Pleine Lune texturée avec cratères + halo atmosphérique
    this.moonGroup = new THREE.Group();
    this.moonGroup.position.set(17, 17.5, -40);
    this.moonMesh = new THREE.Mesh(
      new THREE.SphereGeometry(2.8, 32, 32),
      new THREE.MeshBasicMaterial({ map: createMoonTexture(), color: this.theme.moonColor })
    );
    this.moonGroup.add(this.moonMesh);

    this.moonHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.glowTex,
        color: this.theme.moonColor,
        transparent: true,
        opacity: 0.52,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.moonHalo.scale.set(18, 18, 1);
    this.moonGroup.add(this.moonHalo);
    this.scene.add(this.moonGroup);

    // Rubans d'aurores boréales
    for (let i = 0; i < 2; i++) {
      const geo = new THREE.PlaneGeometry(82, 16, 60, 12);
      const pos = geo.attributes.position;
      for (let v = 0; v < pos.count; v++) {
        const px = pos.getX(v);
        pos.setZ(v, Math.sin(px * 0.09 + i * 2.1) * 5.2 + Math.cos(px * 0.04) * 3.0);
      }
      geo.computeVertexNormals();

      const mat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uColor1: { value: new THREE.Color(this.theme.aurora1) },
          uColor2: { value: new THREE.Color(this.theme.aurora2) },
          uSeed: { value: i * 3.17 },
        },
        vertexShader: `
          uniform float uTime;
          uniform float uSeed;
          varying vec2 vUv;
          void main() {
            vUv = uv;
            vec3 p = position;
            p.z += sin(p.x * 0.11 + uTime * 0.35 + uSeed) * 1.4;
            p.y += sin(p.x * 0.07 - uTime * 0.25 + uSeed) * 0.8;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform vec3 uColor1;
          uniform vec3 uColor2;
          uniform float uSeed;
          varying vec2 vUv;
          void main() {
            float wave = sin(vUv.x * 16.0 + uTime * 0.4 + uSeed) * 0.5 + 0.5;
            float wave2 = sin(vUv.x * 29.0 - uTime * 0.65 + uSeed * 1.7) * 0.5 + 0.5;
            float curtain = smoothstep(0.0, 0.28, vUv.y) * (1.0 - smoothstep(0.28, 1.0, vUv.y));
            float edge = smoothstep(0.0, 0.18, vUv.x) * (1.0 - smoothstep(0.82, 1.0, vUv.x));
            float alpha = curtain * edge * (0.12 + 0.16 * wave * wave2);
            vec3 col = mix(uColor1, uColor2, smoothstep(0.15, 0.85, wave + vUv.y * 0.35));
            gl_FragColor = vec4(col, alpha);
          }
        `,
      });
      this.auroraMats.push(mat);

      const ribbon = new THREE.Mesh(geo, mat);
      ribbon.position.set(i === 0 ? -4 : 6, 17.5 + i * 3.5, -36 - i * 8);
      ribbon.rotation.x = 0.25;
      ribbon.rotation.y = i === 0 ? 0.18 : -0.14;
      this.scene.add(ribbon);
    }
  }

  _buildTerrain() {
    const segs = this.isMobile ? 40 : 88;
    const geo = new THREE.PlaneGeometry(120, 120, segs, segs);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      pos.setY(i, terrainHeight(x, z));
    }
    geo.computeVertexNormals();

    const ground = new THREE.Mesh(geo, this.snowMat);
    ground.receiveShadow = true;
    this.scene.add(ground);

    // Paillettes naturelles de givre sur la neige
    const glintCount = this.isMobile ? 280 : 540;
    const glintPos = new Float32Array(glintCount * 3);
    for (let i = 0; i < glintCount; i++) {
      const x = (Math.random() - 0.5) * 40;
      const z = (Math.random() - 0.5) * 36;
      glintPos[i * 3] = x;
      glintPos[i * 3 + 1] = terrainHeight(x, z) + 0.04;
      glintPos[i * 3 + 2] = z;
    }
    const glintGeo = new THREE.BufferGeometry();
    glintGeo.setAttribute('position', new THREE.BufferAttribute(glintPos, 3));
    this.groundGlints = new THREE.Points(
      glintGeo,
      new THREE.PointsMaterial({
        size: 0.17,
        map: this.glowTex,
        color: 0xffffff,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.scene.add(this.groundGlints);

    // Allée de dalles en pierre parfaitement alignées & enfoncées vers la porte du chalet !
    const stoneMat = new THREE.MeshStandardMaterial({ map: this.stoneTex, roughness: 0.90 });
    const pathCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.25, 0, 5.15),
      new THREE.Vector3(-0.35, 0, 3.85),
      new THREE.Vector3(-0.75, 0, 1.35),
      new THREE.Vector3(-1.85, 0, -0.35),
      new THREE.Vector3(-3.35, 0, -2.05),
      new THREE.Vector3(-4.55, 0, -3.55),
      new THREE.Vector3(-5.22, 0, -4.68), // Exactement devant la porte du chalet !
    ]);
    const pathSamples = 11;
    for (let i = 0; i < pathSamples; i++) {
      const u = i / (pathSamples - 1);
      const pt = pathCurve.getPointAt(u);
      const tan = pathCurve.getTangentAt(u);
      const y = terrainHeight(pt.x, pt.z);
      // Inclinaison exacte suivant la pente du sol enneigé (zéro dalle qui flotte !)
      const hPrev = terrainHeight(pt.x - tan.x * 0.3, pt.z - tan.z * 0.3);
      const hNext = terrainHeight(pt.x + tan.x * 0.3, pt.z + tan.z * 0.3);
      const slopeAngle = Math.atan2(hNext - hPrev, 0.6);

      const stone = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.50, 0.14, 12), stoneMat);
      stone.scale.set(1.22, 1, 0.78);
      stone.position.set(pt.x, y - 0.025, pt.z);
      stone.rotation.order = 'YXZ';
      stone.rotation.y = Math.atan2(tan.x, tan.z) + (i % 2 === 0 ? 0.08 : -0.08);
      stone.rotation.x = -slopeAngle;
      stone.receiveShadow = true;
      stone.castShadow = false;
      this.scene.add(stone);

      // Petites balises lumineuses chaleureuses bordant l'allée vers la cabane !
      if (i % 2 === 1 && i < pathSamples - 1) {
        const side = i % 4 === 1 ? 1 : -1;
        const bx = pt.x - tan.z * 0.72 * side;
        const bz = pt.z + tan.x * 0.72 * side;
        const by = terrainHeight(bx, bz);
        const bollard = new THREE.Group();
        const stake = new THREE.Mesh(
          new THREE.CylinderGeometry(0.032, 0.04, 0.42, 8),
          new THREE.MeshStandardMaterial({ color: 0x1d232c, metalness: 0.75, roughness: 0.35 })
        );
        stake.position.y = 0.16;
        const lanternBulb = new THREE.Mesh(
          new THREE.CylinderGeometry(0.055, 0.048, 0.14, 8),
          new THREE.MeshBasicMaterial({ color: 0xffe296 })
        );
        lanternBulb.position.y = 0.38;
        const lanternCap = new THREE.Mesh(
          new THREE.ConeGeometry(0.085, 0.07, 6),
          new THREE.MeshStandardMaterial({ color: 0x1d232c, metalness: 0.8, roughness: 0.3 })
        );
        lanternCap.position.y = 0.48;
        const halo = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: this.glowTex,
            color: 0xffcf70,
            transparent: true,
            opacity: 0.65,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        );
        halo.scale.set(0.75, 0.75, 1);
        halo.position.y = 0.38;
        bollard.add(stake, lanternBulb, lanternCap, halo);
        bollard.position.set(bx, by, bz);
        this.scene.add(bollard);
      }
    }

    // Empreintes discrètes alignées à côté du chemin
    const printMat = new THREE.MeshStandardMaterial({ color: 0xc5d6ea, roughness: 0.95 });
    for (let i = 0; i < 6; i++) {
      const side = i % 2 === 0 ? -0.15 : 0.15;
      const fx = -1.15 + side + i * 0.02;
      const fz = 1.65 + i * 0.34;
      const p = new THREE.Mesh(new THREE.CircleGeometry(0.11, 10), printMat);
      p.rotation.x = -Math.PI / 2;
      p.position.set(fx, terrainHeight(fx, fz) + 0.012, fz);
      p.scale.set(0.7, 1.25, 1);
      this.scene.add(p);
    }
  }

  _buildMainTree() {
    this.treeGroup = new THREE.Group();
    const tx = 0;
    const tz = -2.8;
    this.treeGroup.position.set(tx, terrainHeight(tx, tz), tz);

    // Grand sapin ultra-réaliste à rameaux retombants enneigés
    const heroPine = createRealisticPineTree({
      height: 7.1,
      radius: 2.55,
      layers: this.isMobile ? 9 : 11,
      boughsPerLayer: this.isMobile ? 10 : 13,
      barkMat: this.barkMat,
      boughMat: this.boughMat,
      isHero: true,
      castShadow: true,
    });
    this.treeGroup.add(heroPine);

    // Congère douce au pied du sapin
    const mound = new THREE.Mesh(new THREE.SphereGeometry(2.55, 22, 12), this.snowMat);
    mound.scale.set(1, 0.20, 1);
    mound.position.y = -0.12;
    mound.receiveShadow = true;
    this.treeGroup.add(mound);

    // Guirlande lumineuse dense en spirale avec halo doux
    const bulbGeo = new THREE.SphereGeometry(0.058, 8, 8);
    const totalBulbs = this.isMobile ? 100 : 165;
    for (let i = 0; i < totalBulbs; i++) {
      const u = i / (totalBulbs - 1);
      const angle = u * Math.PI * 14;
      const y = 1.05 + u * 5.3;
      const r = (2.52 * (1 - u * 0.81)) + 0.06;
      const colorHex = this.theme.lights[i % this.theme.lights.length];
      const mat = new THREE.MeshBasicMaterial({ color: colorHex });
      const bulb = new THREE.Mesh(bulbGeo, mat);
      bulb.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
      this.treeGroup.add(bulb);
      this.treeLightMeshes.push({ mesh: bulb, phase: i * 0.38 });
    }

    // Boules de Noël en verre métallique réfléchissant
    const baubleGeo = new THREE.SphereGeometry(0.145, 16, 16);
    const baubleCount = this.isMobile ? 34 : 52;
    for (let i = 0; i < baubleCount; i++) {
      const u = 0.05 + (i / baubleCount) * 0.80;
      const angle = i * 2.39996;
      const y = 1.08 + u * 4.95;
      const r = (2.42 * (1 - u * 0.80)) + 0.04;
      const mat = new THREE.MeshPhysicalMaterial({
        color: this.theme.baubles[i % this.theme.baubles.length],
        metalness: 0.88,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
      });
      const b = new THREE.Mesh(baubleGeo, mat);
      b.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
      b.scale.setScalar(0.8 + Math.random() * 0.45);
      this.treeGroup.add(b);
      this.baubleMeshes.push({ mesh: b, index: i });
    }

    // Guirlande / ruban doré en spirale
    const ribbonPoints = [];
    for (let i = 0; i <= 110; i++) {
      const u = i / 110;
      const angle = u * Math.PI * 10.5 + 0.8;
      const y = 1.1 + u * 5.1;
      const r = (2.46 * (1 - u * 0.81)) + 0.09;
      ribbonPoints.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
    }
    const ribbonCurve = new THREE.CatmullRomCurve3(ribbonPoints);
    const ribbonMesh = new THREE.Mesh(
      new THREE.TubeGeometry(ribbonCurve, 130, 0.032, 6, false),
      new THREE.MeshStandardMaterial({
        color: 0xffd77b,
        metalness: 0.9,
        roughness: 0.22,
        emissive: 0x5c3d00,
        emissiveIntensity: 0.35,
      })
    );
    this.treeGroup.add(ribbonMesh);

    // Étoile dorée 3D au sommet + halo rayonnant
    const starShape = createStarShape(0.58, 0.24, 5);
    const starGeo = new THREE.ExtrudeGeometry(starShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 2,
    });
    starGeo.center();
    this.starMat = new THREE.MeshStandardMaterial({
      color: this.theme.starColor,
      emissive: this.theme.starColor,
      emissiveIntensity: 1.55,
      metalness: 0.72,
      roughness: 0.16,
    });
    this.starMesh = new THREE.Mesh(starGeo, this.starMat);
    this.starMesh.position.y = 7.25;
    this.treeGroup.add(this.starMesh);

    this.starHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.glowTex,
        color: this.theme.starColor,
        transparent: true,
        opacity: 0.88,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.starHalo.scale.set(3.1, 3.1, 1);
    this.starHalo.position.y = 7.25;
    this.treeGroup.add(this.starHalo);

    this.treePointLight = new THREE.PointLight(0xffcb70, 7.2, 16, 1.35);
    this.treePointLight.position.set(0, 3.2, 1.2);
    this.treeGroup.add(this.treePointLight);

    // Paquets cadeaux réalistes déposés sous le sapin
    const miniColors = [
      [0xb52424, 0xf6c96c],
      [0x1d5e91, 0xeaf4ff],
      [0x1a6f3d, 0xf9e79f],
      [0x6e3b82, 0xfad7a0],
      [0xc79518, 0xffffff],
      [0x8f2940, 0xf5cfa0],
    ];
    for (let i = 0; i < 7; i++) {
      const ang = (i / 7) * Math.PI * 2 + 0.3;
      const dist = 1.55 + (i % 2) * 0.5;
      const [bc, rc] = miniColors[i % miniColors.length];
      const w = 0.44 + (i % 3) * 0.14;
      const h = 0.34 + ((i + 1) % 3) * 0.13;
      const p = new THREE.Group();
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, w),
        new THREE.MeshStandardMaterial({ color: bc, roughness: 0.42, metalness: 0.12 })
      );
      box.position.y = h / 2;
      box.castShadow = true;
      p.add(box);
      const rMat = new THREE.MeshStandardMaterial({ color: rc, metalness: 0.75, roughness: 0.22 });
      const r1 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.03, h + 0.02, 0.07), rMat);
      r1.position.y = h / 2;
      const r2 = new THREE.Mesh(new THREE.BoxGeometry(0.07, h + 0.02, w + 0.03), rMat);
      r2.position.y = h / 2;
      p.add(r1, r2);
      p.position.set(Math.cos(ang) * dist, 0.04, Math.sin(ang) * dist);
      p.rotation.y = Math.random() * Math.PI;
      this.treeGroup.add(p);
    }

    this.scene.add(this.treeGroup);
  }

  _buildGiftBox() {
    this.giftGroup = new THREE.Group();
    const gx = 0.85;
    const gz = 2.55;
    this.giftBaseY = terrainHeight(gx, gz) + 0.02;
    this.giftGroup.position.set(gx, this.giftBaseY, gz);

    this.giftBodyMat = new THREE.MeshPhysicalMaterial({
      color: this.theme.giftBody,
      roughness: 0.36,
      metalness: 0.14,
      sheen: 0.6,
      sheenColor: new THREE.Color(0xff9999),
    });
    this.giftRibbonMat = new THREE.MeshStandardMaterial({
      color: this.theme.giftRibbon,
      roughness: 0.18,
      metalness: 0.88,
      emissive: 0x3b2a00,
      emissiveIntensity: 0.24,
    });

    const bw = 1.44;
    const bh = 1.08;
    const body = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bw), this.giftBodyMat);
    body.position.y = bh / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    this.giftGroup.add(body);

    const ribH1 = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.03, bh + 0.01, 0.21), this.giftRibbonMat);
    ribH1.position.y = bh / 2;
    const ribH2 = new THREE.Mesh(new THREE.BoxGeometry(0.21, bh + 0.01, bw + 0.03), this.giftRibbonMat);
    ribH2.position.y = bh / 2;
    this.giftGroup.add(ribH1, ribH2);

    this.giftInnerLight = new THREE.PointLight(0xffd778, 0.9, 10, 1.4);
    this.giftInnerLight.position.set(0, 0.85, 0);
    this.giftGroup.add(this.giftInnerLight);

    // Faisceau doré montant à l'ouverture
    const beamGeo = new THREE.ConeGeometry(1.9, 6.2, 24, 1, true);
    beamGeo.translate(0, 3.1, 0);
    this.giftBeamMat = new THREE.MeshBasicMaterial({
      color: 0xffe494,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.giftBeam = new THREE.Mesh(beamGeo, this.giftBeamMat);
    this.giftBeam.rotation.x = Math.PI;
    this.giftBeam.position.y = 6.9;
    this.giftGroup.add(this.giftBeam);

    // Couvercle animé + nœud papillon 3D satiné
    this.giftLidGroup = new THREE.Group();
    this.giftLidBaseY = bh;
    this.giftLidGroup.position.set(0, this.giftLidBaseY, 0);

    const lid = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.14, 0.27, bw + 0.14), this.giftBodyMat);
    lid.position.y = 0.06;
    lid.castShadow = true;
    this.giftLidGroup.add(lid);

    const lidRib1 = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.17, 0.29, 0.22), this.giftRibbonMat);
    lidRib1.position.y = 0.06;
    const lidRib2 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.29, bw + 0.17), this.giftRibbonMat);
    lidRib2.position.y = 0.06;
    this.giftLidGroup.add(lidRib1, lidRib2);

    const bowGroup = new THREE.Group();
    bowGroup.position.y = 0.23;
    const loopGeo = new THREE.TorusGeometry(0.26, 0.075, 10, 22);
    for (let i = 0; i < 4; i++) {
      const loop = new THREE.Mesh(loopGeo, this.giftRibbonMat);
      loop.rotation.y = (i / 4) * Math.PI * 2 + Math.PI / 4;
      loop.rotation.z = 0.42;
      loop.position.set(Math.cos(loop.rotation.y) * 0.22, 0.12, Math.sin(loop.rotation.y) * 0.22);
      loop.scale.set(1.15, 0.72, 1);
      loop.castShadow = true;
      bowGroup.add(loop);
    }
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), this.giftRibbonMat);
    knot.position.y = 0.08;
    bowGroup.add(knot);
    this.giftLidGroup.add(bowGroup);
    this.giftGroup.add(this.giftLidGroup);

    // Anneau magique autour du cadeau
    this.giftRing = new THREE.Mesh(
      new THREE.RingGeometry(1.12, 1.30, 40),
      new THREE.MeshBasicMaterial({
        color: this.theme.giftRibbon,
        transparent: true,
        opacity: 0.44,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.giftRing.rotation.x = -Math.PI / 2;
    this.giftRing.position.y = 0.03;
    this.giftGroup.add(this.giftRing);

    this.scene.add(this.giftGroup);
  }

  /* Helper pour dessiner la plaque personnalisée devant la cabane */
  _renderPlaqueCanvas(recipientName = '') {
    const c = this._plaqueCanvas || document.createElement('canvas');
    c.width = 512;
    c.height = 176;
    this._plaqueCanvas = c;
    const ctx = c.getContext('2d');

    // Fond bois verni chaleureux
    const wood = ctx.createLinearGradient(0, 0, 0, 176);
    wood.addColorStop(0, '#6e4223');
    wood.addColorStop(0.5, '#543018');
    wood.addColorStop(1, '#3d210f');
    ctx.fillStyle = wood;
    ctx.fillRect(0, 0, 512, 176);

    // Veines du bois
    ctx.strokeStyle = 'rgba(28, 13, 5, 0.25)';
    ctx.lineWidth = 2;
    for (let y = 18; y < 176; y += 22) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(170, y + 6, 340, y - 6, 512, y);
      ctx.stroke();
    }

    // Cadre doré élégant gravé
    ctx.strokeStyle = '#f5ca6d';
    ctx.lineWidth = 8;
    ctx.strokeRect(10, 10, 492, 156);
    ctx.strokeStyle = 'rgba(255, 240, 195, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 20, 472, 136);

    const clean = String(recipientName || '').trim().slice(0, 20);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (clean) {
      ctx.fillStyle = '#ffe7ad';
      ctx.font = '600 28px Georgia, serif';
      ctx.fillText('✦ Joyeux Noël ✦', 256, 56);

      ctx.shadowColor = 'rgba(255, 210, 100, 0.55)';
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#fff9eb';
      const fontSize = clean.length > 13 ? 42 : clean.length > 9 ? 50 : 58;
      ctx.font = `bold ${fontSize}px Georgia, serif`;
      ctx.fillText(clean, 256, 114);
      ctx.shadowBlur = 0;
    } else {
      ctx.fillStyle = '#ffe7ad';
      ctx.font = '600 28px Georgia, serif';
      ctx.fillText('✦ Bienvenue au ✦', 256, 58);
      ctx.fillStyle = '#fff9eb';
      ctx.font = 'bold 54px Georgia, serif';
      ctx.fillText('Pôle Nord', 256, 114);
    }

    if (!this._plaqueTexture) {
      this._plaqueTexture = new THREE.CanvasTexture(c);
      this._plaqueTexture.colorSpace = THREE.SRGBColorSpace;
    } else {
      this._plaqueTexture.needsUpdate = true;
    }
    return this._plaqueTexture;
  }

  setRecipientName(name) {
    this.recipientName = String(name || '').trim().slice(0, 24);
    this._renderPlaqueCanvas(this.recipientName);
  }

  setSantaSpeaking(isSpeaking) {
    this.santaSpeaking = Boolean(isSpeaking);
  }

  /* ============================================================
     PÈRE NOËL 3D COMPLET & ARTICULÉ (épaules/bras/mains soudés !)
     ============================================================ */
  _buildSantaClaus() {
    this.santaGroup = new THREE.Group();
    this.santaHomeX = -1.15;
    this.santaHomeZ = 2.65;
    this.santaBaseY = terrainHeight(this.santaHomeX, this.santaHomeZ);
    this.santaGroup.position.set(this.santaHomeX, this.santaBaseY, this.santaHomeZ);
    this.santaGroup.rotation.y = 0.26;

    const redVelvet = new THREE.MeshPhysicalMaterial({
      color: 0xb81422,
      roughness: 0.58,
      sheen: 0.9,
      sheenColor: new THREE.Color(0xff8080),
    });
    const furMat = new THREE.MeshStandardMaterial({ color: 0xfbfcfe, roughness: 0.90 });
    const leatherMat = new THREE.MeshStandardMaterial({ color: 0x18181f, roughness: 0.34, metalness: 0.28 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xffcf5a, metalness: 0.92, roughness: 0.16 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xf4c29f, roughness: 0.64 });
    const cheekMat = new THREE.MeshStandardMaterial({ color: 0xe67c7c, roughness: 0.68 });
    const mouthMat = new THREE.MeshStandardMaterial({ color: 0x8f2930, roughness: 0.55 });

    // Helper : botte réaliste arrondie avec semelle et revers fourrure
    const makeBoot = (x) => {
      const boot = new THREE.Group();
      boot.position.set(x, 0, 0);
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.155, 0.34, 16), leatherMat);
      shaft.position.set(0, 0.21, 0);
      shaft.castShadow = true;
      const toe = new THREE.Mesh(new THREE.SphereGeometry(0.155, 16, 14), leatherMat);
      toe.scale.set(0.96, 0.72, 1.38);
      toe.position.set(0, 0.115, 0.14);
      toe.castShadow = true;
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.045, 0.44), new THREE.MeshStandardMaterial({ color: 0x0b0b0e, roughness: 0.85 }));
      sole.position.set(0, 0.022, 0.11);
      const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.048, 10, 18), furMat);
      cuff.rotation.x = Math.PI / 2;
      cuff.position.set(0, 0.38, 0);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.145, 0.36, 16), redVelvet);
      leg.position.set(0, 0.54, 0);
      leg.castShadow = true;
      boot.add(shaft, toe, sole, cuff, leg);
      return boot;
    };
    this.santaGroup.add(makeBoot(-0.22), makeBoot(0.22));

    // Manteau galbé sculpté (LatheGeometry = courbe naturelle, zéro cassure !)
    const coatProfile = [
      new THREE.Vector2(0.0, 0.46),
      new THREE.Vector2(0.58, 0.46),
      new THREE.Vector2(0.61, 0.56),
      new THREE.Vector2(0.58, 0.76),
      new THREE.Vector2(0.62, 0.98), // bon petit ventre généreux
      new THREE.Vector2(0.57, 1.24),
      new THREE.Vector2(0.49, 1.46), // épaules rondes et naturelles
      new THREE.Vector2(0.36, 1.62),
      new THREE.Vector2(0.18, 1.68),
      new THREE.Vector2(0.0, 1.68),
    ];
    const coatGeo = new THREE.LatheGeometry(coatProfile, 30);
    const coat = new THREE.Mesh(coatGeo, redVelvet);
    coat.scale.set(1.0, 1.0, 0.92);
    coat.castShadow = true;
    coat.receiveShadow = true;
    this.santaGroup.add(coat);

    // Fourrure moelleuse au bas du manteau
    const furHem = new THREE.Mesh(new THREE.TorusGeometry(0.57, 0.088, 12, 32), furMat);
    furHem.rotation.x = Math.PI / 2;
    furHem.scale.set(1.01, 0.93, 1);
    furHem.position.set(0, 0.49, 0);
    this.santaGroup.add(furHem);

    // Liseré central en fourrure épousant parfaitement la courbe du ventre
    const placketCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.50, 0.54),
      new THREE.Vector3(0, 0.98, 0.58),
      new THREE.Vector3(0, 1.32, 0.51),
      new THREE.Vector3(0, 1.60, 0.34),
    ]);
    const placket = new THREE.Mesh(new THREE.TubeGeometry(placketCurve, 18, 0.078, 10, false), furMat);
    placket.scale.set(1.15, 1, 0.55);
    this.santaGroup.add(placket);

    // Ceinture en cuir + grande boucle dorée
    const belt = new THREE.Mesh(new THREE.TorusGeometry(0.59, 0.072, 12, 32), leatherMat);
    belt.rotation.x = Math.PI / 2;
    belt.scale.set(1.0, 0.93, 1);
    belt.position.set(0, 0.96, 0);
    this.santaGroup.add(belt);

    const buckleOuter = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.21, 0.11), goldMat);
    buckleOuter.position.set(0, 0.96, 0.56);
    const buckleInner = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.11, 0.125), leatherMat);
    buckleInner.position.set(0, 0.96, 0.565);
    this.santaGroup.add(buckleOuter, buckleInner);

    // Boutons dorés polis
    [[0, 1.24, 0.55], [0, 1.44, 0.48]].forEach(([bx, by, bz]) => {
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 10), goldMat);
      btn.position.set(bx, by, bz);
      this.santaGroup.add(btn);
    });

    // Col rond moelleux reliant naturellement la tête et le manteau
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.30, 0.10, 12, 26), furMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, 1.66, 0);
    this.santaGroup.add(collar);

    // ============================================================
    // TÊTE EXPRESSIVE ET CHALEUREUSE
    // ============================================================
    this.santaHeadPivot = new THREE.Group();
    this.santaHeadPivot.position.set(0, 1.92, 0.02);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.30, 24, 20), skinMat);
    head.castShadow = true;
    this.santaHeadPivot.add(head);

    // Petites oreilles rondes
    [-0.29, 0.29].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 10), skinMat);
      ear.position.set(ex, 0.02, -0.02);
      this.santaHeadPivot.add(ear);
    });

    // Nez rond & joues roses joyeuses
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.064, 14, 14), cheekMat);
    nose.position.set(0, 0.0, 0.29);
    const cheekL = new THREE.Mesh(new THREE.SphereGeometry(0.060, 10, 10), cheekMat);
    cheekL.position.set(-0.15, -0.03, 0.24);
    cheekL.scale.set(1.2, 0.78, 0.45);
    const cheekR = cheekL.clone();
    cheekR.position.x = 0.15;
    this.santaHeadPivot.add(nose, cheekL, cheekR);

    // Yeux expressifs avec reflets brillants + lunettes dorées
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x161922 });
    const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    [-0.098, 0.098].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 10), eyeMat);
      eye.position.set(ex, 0.078, 0.262);
      const glint = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 8), glintMat);
      glint.position.set(ex + 0.012, 0.090, 0.291);
      const glass = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.010, 8, 18), goldMat);
      glass.position.set(ex, 0.078, 0.285);
      // Sourcil blanc touffu
      const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.07, 4, 8), furMat);
      brow.rotation.z = Math.PI / 2 + (ex < 0 ? 0.18 : -0.18);
      brow.position.set(ex, 0.152, 0.268);
      this.santaHeadPivot.add(eye, glint, glass, brow);
    });
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.013, 0.013), goldMat);
    bridge.position.set(0, 0.078, 0.29);
    this.santaHeadPivot.add(bridge);

    // Bouche souriante animée pendant qu'il parle !
    this.santaMouth = new THREE.Mesh(new THREE.SphereGeometry(0.048, 12, 10), mouthMat);
    this.santaMouth.scale.set(1.25, 0.45, 0.5);
    this.santaMouth.position.set(0, -0.135, 0.258);
    this.santaHeadPivot.add(this.santaMouth);

    // Moustache galbée + grande barbe nuageuse sans trou
    const mustL = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.11, 6, 10), furMat);
    mustL.rotation.z = Math.PI / 2 - 0.34;
    mustL.position.set(-0.095, -0.068, 0.275);
    const mustR = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.11, 6, 10), furMat);
    mustR.rotation.z = Math.PI / 2 + 0.34;
    mustR.position.set(0.095, -0.068, 0.275);
    this.santaHeadPivot.add(mustL, mustR);

    [
      [0, -0.24, 0.20, 0.22],
      [-0.17, -0.16, 0.17, 0.16],
      [0.17, -0.16, 0.17, 0.16],
      [-0.22, -0.05, 0.10, 0.12],
      [0.22, -0.05, 0.10, 0.12],
      [0, -0.38, 0.16, 0.15],
      [-0.11, -0.32, 0.15, 0.125],
      [0.11, -0.32, 0.15, 0.125],
    ].forEach(([x, y, z, r]) => {
      const b = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 12), furMat);
      b.position.set(x, y, z);
      this.santaHeadPivot.add(b);
    });

    // Bonnet rouge souple recourbé + bordure fourrure + pompon rebondissant
    const hatRim = new THREE.Mesh(new THREE.TorusGeometry(0.285, 0.082, 12, 26), furMat);
    hatRim.rotation.x = Math.PI / 2;
    hatRim.position.set(0, 0.20, -0.01);
    this.santaHeadPivot.add(hatRim);

    const hatCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.22, -0.01),
      new THREE.Vector3(-0.04, 0.44, -0.05),
      new THREE.Vector3(-0.18, 0.56, -0.11),
      new THREE.Vector3(-0.34, 0.46, -0.15),
    ]);
    const hatTubeGeo = new THREE.TubeGeometry(hatCurve, 22, 0.16, 14, false);
    // Affiner le bonnet vers la pointe pour un vrai rendu tissu naturel
    const hp = hatTubeGeo.attributes.position;
    const tmp = new THREE.Vector3();
    for (let i = 0; i < hp.count; i++) {
      const ringIdx = Math.floor(i / 15);
      const t = Math.min(1, ringIdx / 22);
      const center = hatCurve.getPointAt(t);
      tmp.set(hp.getX(i), hp.getY(i), hp.getZ(i));
      tmp.sub(center).multiplyScalar(1.62 - t * 1.25).add(center);
      hp.setXYZ(i, tmp.x, tmp.y, tmp.z);
    }
    hatTubeGeo.computeVertexNormals();
    const hatMesh = new THREE.Mesh(hatTubeGeo, redVelvet);
    hatMesh.castShadow = true;
    this.santaHeadPivot.add(hatMesh);

    this.santaPom = new THREE.Mesh(new THREE.SphereGeometry(0.088, 14, 14), furMat);
    this.santaPom.position.set(-0.35, 0.44, -0.15);
    this.santaHeadPivot.add(this.santaPom);

    this.santaGroup.add(this.santaHeadPivot);

    // ============================================================
    // BRAS ARTICULÉS SOUDÉS AUX ÉPAULES (zéro coupure, zéro trou !)
    // Chaque bras part exactement de (0, 0, 0) vers le bas (-Y)
    // ============================================================
    const buildArm = (isRightScreenSide) => {
      const shoulderPivot = new THREE.Group();
      const sideSign = isRightScreenSide ? 1 : -1;
      // Ancré bien à l'intérieur des épaules du manteau !
      shoulderPivot.position.set(sideSign * 0.43, 1.44, 0.02);

      // Épaule ronde soudée au manteau
      const shoulderBall = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 14), redVelvet);
      shoulderBall.castShadow = true;
      shoulderPivot.add(shoulderBall);

      // Haut du bras (part exactement de 0 jusqu'à -0.32)
      const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.125, 0.34, 16), redVelvet);
      upperArm.position.set(0, -0.16, 0);
      upperArm.castShadow = true;
      shoulderPivot.add(upperArm);

      // Pivot de coude exactement à -0.32
      const elbowPivot = new THREE.Group();
      elbowPivot.position.set(0, -0.32, 0);
      const elbowBall = new THREE.Mesh(new THREE.SphereGeometry(0.125, 14, 12), redVelvet);
      elbowPivot.add(elbowBall);

      // Avant-bras (0 -> -0.30)
      const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.11, 0.30, 16), redVelvet);
      forearm.position.set(0, -0.15, 0);
      forearm.castShadow = true;
      elbowPivot.add(forearm);

      // Revers de fourrure blanche au poignet
      const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.118, 0.048, 10, 18), furMat);
      cuff.rotation.x = Math.PI / 2;
      cuff.position.set(0, -0.30, 0);
      elbowPivot.add(cuff);

      // Moufle noire/cuir avec pouce bien sculpté
      const mitten = new THREE.Mesh(new THREE.SphereGeometry(0.118, 14, 12), leatherMat);
      mitten.scale.set(0.95, 1.15, 0.85);
      mitten.position.set(0, -0.42, 0.01);
      mitten.castShadow = true;
      const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.06, 4, 8), leatherMat);
      thumb.position.set(-sideSign * 0.09, -0.39, 0.05);
      thumb.rotation.z = sideSign * 0.55;
      elbowPivot.add(mitten, thumb);

      shoulderPivot.add(elbowPivot);
      return { shoulder: shoulderPivot, elbow: elbowPivot };
    };

    // Bras droit (du point de vue spectateur : à gauche, salue joyeusement !)
    const waveArm = buildArm(false);
    this.santaRightArm = waveArm.shoulder;
    this.santaRightElbow = waveArm.elbow;
    this.santaGroup.add(this.santaRightArm);

    // Bras gauche (du point de vue spectateur : à droite, montre le cadeau & le bouton !)
    const pointArm = buildArm(true);
    this.santaLeftArm = pointArm.shoulder;
    this.santaLeftElbow = pointArm.elbow;

    this.pointSparkle = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.glowTex,
        color: 0xffdf7a,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.pointSparkle.scale.set(0.65, 0.65, 1);
    this.pointSparkle.position.set(0, -0.46, 0.06);
    this.santaLeftElbow.add(this.pointSparkle);
    this.santaGroup.add(this.santaLeftArm);

    // Hotte en toile de jute fermée par un ruban doré posée à côté de lui
    const sackGroup = new THREE.Group();
    sackGroup.position.set(-0.92, 0.0, -0.18);
    const sackBody = new THREE.Mesh(
      new THREE.SphereGeometry(0.46, 18, 16),
      new THREE.MeshStandardMaterial({ color: 0x7c4e28, roughness: 0.92 })
    );
    sackBody.scale.set(1.0, 1.15, 0.92);
    sackBody.position.y = 0.44;
    sackBody.castShadow = true;
    const sackTie = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.032, 8, 16), goldMat);
    sackTie.rotation.x = Math.PI / 2;
    sackTie.position.y = 0.88;
    const sackTop = new THREE.Mesh(
      new THREE.ConeGeometry(0.20, 0.22, 12),
      new THREE.MeshStandardMaterial({ color: 0x7c4e28, roughness: 0.92 })
    );
    sackTop.rotation.x = Math.PI;
    sackTop.position.y = 0.99;
    sackGroup.add(sackBody, sackTie, sackTop);
    this.santaGroup.add(sackGroup);

    // Lumière douce qui met en valeur le visage du Père Noël
    const santaLight = new THREE.PointLight(0xffe0a8, 2.8, 6.2, 1.5);
    santaLight.position.set(0.15, 2.15, 1.5);
    this.santaGroup.add(santaLight);

    this.scene.add(this.santaGroup);
  }

  /* Chemin lumineux doré guidant visuellement du Père Noël jusqu'au cadeau ! */
  _buildGuidingPath() {
    this.guideGroup = new THREE.Group();
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.55, 1.35, 2.75),
      new THREE.Vector3(-0.1, 1.05, 3.05),
      new THREE.Vector3(0.38, 0.92, 2.95),
      new THREE.Vector3(0.85, 1.15, 2.55),
    ]);
    this.guideCurve = curve;

    // Halo doré discret le long du sentier
    const tubeMat = new THREE.MeshBasicMaterial({
      color: 0xffdf7a,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.guideTube = new THREE.Mesh(new THREE.TubeGeometry(curve, 36, 0.035, 6, false), tubeMat);
    this.guideGroup.add(this.guideTube);

    // Perles d'étoiles qui voyagent du Père Noël vers le cadeau en boucle
    this.guideBeads = [];
    for (let i = 0; i < 8; i++) {
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.glowTex,
          color: 0xffe896,
          transparent: true,
          opacity: 0.95,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      sprite.scale.set(0.36, 0.36, 1);
      this.guideGroup.add(sprite);
      this.guideBeads.push({ sprite, offset: i / 8 });
    }

    // Lumière flash qui illumine la neige quand un feu d'artifice explose
    this.fireworkFlashLight = new THREE.PointLight(0xffd27a, 0, 55, 1.2);
    this.fireworkFlashLight.position.set(0, 12, -12);
    this.scene.add(this.fireworkFlashLight);

    this.guideGroup.visible = false;
    this.scene.add(this.guideGroup);
  }

  _buildChalet() {
    const chalet = new THREE.Group();
    const cx = -6.2;
    const cz = -6.4;
    chalet.position.set(cx, terrainHeight(cx, cz), cz);
    chalet.rotation.y = 0.52;

    const wallMat = new THREE.MeshStandardMaterial({ map: this.woodTex, roughness: 0.85 });
    const roofDarkMat = new THREE.MeshStandardMaterial({ color: 0x362215, roughness: 0.9 });
    const winMat = new THREE.MeshBasicMaterial({ map: createWindowTexture() });
    const iceMat = new THREE.MeshPhysicalMaterial({
      color: 0xdff6ff,
      transparent: true,
      opacity: 0.78,
      roughness: 0.08,
      metalness: 0.05,
      clearcoat: 1.0,
    });

    // Fondation en pierre naturelle
    const foundation = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 0.34, 3.5),
      new THREE.MeshStandardMaterial({ map: this.stoneTex, roughness: 0.95 })
    );
    foundation.position.y = 0.17;
    foundation.receiveShadow = true;
    chalet.add(foundation);

    // Murs en rondins texturés
    const walls = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.35, 3.3), wallMat);
    walls.position.y = 1.44;
    walls.castShadow = true;
    walls.receiveShadow = true;
    chalet.add(walls);

    // Toit + épaisse neige + glaçons translucides
    const roofShape = new THREE.Shape();
    roofShape.moveTo(-2.85, 0);
    roofShape.lineTo(0, 2.02);
    roofShape.lineTo(2.85, 0);
    roofShape.closePath();
    const roofGeo = new THREE.ExtrudeGeometry(roofShape, { depth: 4.35, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.06 });
    roofGeo.center();
    const roof = new THREE.Mesh(roofGeo, roofDarkMat);
    roof.position.set(0, 3.45, 0);
    roof.castShadow = true;
    chalet.add(roof);

    const snowRoofGeo = new THREE.ExtrudeGeometry(roofShape, { depth: 4.45, bevelEnabled: true, bevelThickness: 0.14, bevelSize: 0.12 });
    snowRoofGeo.center();
    const snowRoof = new THREE.Mesh(snowRoofGeo, this.snowMat);
    snowRoof.position.set(0, 3.62, 0);
    snowRoof.scale.set(1.03, 0.92, 1.02);
    chalet.add(snowRoof);

    // Glaçons réalistes suspendus le long de l'avant-toit
    for (let i = -2.2; i <= 2.2; i += 0.36) {
      const h = 0.20 + Math.random() * 0.24;
      const icicle = new THREE.Mesh(new THREE.ConeGeometry(0.036, h, 6), iceMat);
      icicle.rotation.x = Math.PI;
      icicle.position.set(i, 2.45 - h / 2 + Math.abs(i) * 0.02, 2.25);
      chalet.add(icicle);
    }

    // Porte en bois + couronne de Noël + petit ruban
    const door = new THREE.Mesh(
      new THREE.BoxGeometry(0.88, 1.52, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x3b2011, roughness: 0.85 })
    );
    door.position.set(0, 1.08, 1.66);
    chalet.add(door);

    const wreath = new THREE.Mesh(
      new THREE.TorusGeometry(0.22, 0.065, 8, 18),
      new THREE.MeshStandardMaterial({ color: 0x166b3a, roughness: 0.72 })
    );
    wreath.position.set(0, 1.46, 1.75);
    const wreathBow = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0xd9383a, roughness: 0.38 })
    );
    wreathBow.position.set(0, 1.27, 1.79);
    chalet.add(wreath, wreathBow);

    // Fenêtres lumineuses avec rebord enneigé
    const wLeft = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.86), winMat);
    wLeft.position.set(-1.26, 1.58, 1.67);
    const wRight = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.86), winMat);
    wRight.position.set(1.26, 1.58, 1.67);
    const wAttic = new THREE.Mesh(new THREE.CircleGeometry(0.40, 18), winMat);
    wAttic.position.set(0, 3.22, 2.18);
    chalet.add(wLeft, wRight, wAttic);

    // Bûches de cheminée soigneusement rangées contre la façade sur socle en bois
    const logMat = this.barkMat;
    const rackBase = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.08, 0.68), wallMat);
    rackBase.position.set(2.58, 0.04, 0.55);
    chalet.add(rackBase);
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 4 - row; col++) {
        const log = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.62, 10), logMat);
        log.rotation.x = Math.PI / 2;
        log.position.set(2.26 + col * 0.21 + row * 0.105, 0.18 + row * 0.175, 0.55);
        log.castShadow = true;
        chalet.add(log);
      }
    }

    // Guirlande lumineuse scintillante sous l'avant-toit + autour de la porte & des fenêtres !
    const bulbGeo = new THREE.SphereGeometry(0.052, 8, 8);
    for (let i = 0; i < 16; i++) {
      const u = i / 15;
      const x = THREE.MathUtils.lerp(-2.58, 2.58, u);
      const bulb = new THREE.Mesh(
        bulbGeo,
        new THREE.MeshBasicMaterial({ color: this.theme.lights[i % this.theme.lights.length] })
      );
      bulb.position.set(x, 2.48 - Math.sin(u * Math.PI) * 0.14, 2.24);
      chalet.add(bulb);
      this.villageFairyLights.push({ mesh: bulb, phase: i * 0.45 });
    }
    // Contour lumineux festif autour de la porte
    [
      [-0.48, 0.65], [-0.48, 1.15], [-0.48, 1.65], [-0.24, 1.88],
      [0, 1.92], [0.24, 1.88], [0.48, 1.65], [0.48, 1.15], [0.48, 0.65],
    ].forEach(([dx, dy], idx) => {
      const db = new THREE.Mesh(
        new THREE.SphereGeometry(0.042, 6, 6),
        new THREE.MeshBasicMaterial({ color: idx % 2 === 0 ? 0xffd166 : 0xff5a5f })
      );
      db.position.set(dx, dy, 1.72);
      chalet.add(db);
      this.villageFairyLights.push({ mesh: db, phase: idx * 0.7 });
    });

    const cabinLight = new THREE.PointLight(0xffad4f, 6.2, 13, 1.45);
    cabinLight.position.set(0, 1.6, 2.9);
    chalet.add(cabinLight);

    // Cheminée en pierre + fumée douce
    const chimney = new THREE.Mesh(
      new THREE.BoxGeometry(0.72, 1.85, 0.72),
      new THREE.MeshStandardMaterial({ map: this.stoneTex, roughness: 0.94 })
    );
    chimney.position.set(1.18, 3.92, -0.58);
    chimney.castShadow = true;
    const chimneySnow = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.17, 0.86), this.snowMat);
    chimneySnow.position.set(1.18, 4.86, -0.58);
    chalet.add(chimney, chimneySnow);

    const smokeTex = createGlowTexture('rgba(235,240,250,0.68)', 'rgba(200,212,230,0.22)', 64);
    for (let i = 0; i < 9; i++) {
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: smokeTex, transparent: true, opacity: 0.34, depthWrite: false })
      );
      sprite.position.set(1.18, 5.05 + i * 0.52, -0.58);
      sprite.scale.setScalar(0.5 + i * 0.18);
      chalet.add(sprite);
      this.smokePuffs.push({ sprite, offset: i / 9 });
    }

    this.scene.add(chalet);
  }

  _buildSnowman() {
    this.snowmanGroup = new THREE.Group();
    const sx = 4.35;
    const sz = -0.8;
    this.snowmanGroup.position.set(sx, terrainHeight(sx, sz), sz);
    this.snowmanGroup.rotation.y = -0.56;

    const coalMat = new THREE.MeshStandardMaterial({ color: 0x161920, roughness: 0.52 });

    const bottom = new THREE.Mesh(new THREE.SphereGeometry(0.68, 20, 16), this.snowMat);
    bottom.position.y = 0.58;
    bottom.castShadow = true;
    const middle = new THREE.Mesh(new THREE.SphereGeometry(0.49, 20, 16), this.snowMat);
    middle.position.y = 1.44;
    middle.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.35, 20, 16), this.snowMat);
    head.position.y = 2.08;
    head.castShadow = true;
    this.snowmanGroup.add(bottom, middle, head);

    const eyeGeo = new THREE.SphereGeometry(0.042, 8, 8);
    const eyeL = new THREE.Mesh(eyeGeo, coalMat);
    eyeL.position.set(-0.12, 2.16, 0.31);
    const eyeR = eyeL.clone();
    eyeR.position.x = 0.12;
    this.snowmanGroup.add(eyeL, eyeR);

    for (let i = 0; i < 3; i++) {
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), coalMat);
      btn.position.set(0, 1.62 - i * 0.22, 0.46 - Math.abs(i - 1) * 0.03);
      this.snowmanGroup.add(btn);
    }

    const carrot = new THREE.Mesh(
      new THREE.ConeGeometry(0.055, 0.35, 10),
      new THREE.MeshStandardMaterial({ color: 0xff7b24, roughness: 0.65 })
    );
    carrot.rotation.x = Math.PI / 2;
    carrot.position.set(0, 2.07, 0.44);
    this.snowmanGroup.add(carrot);

    this.scarfMat = new THREE.MeshStandardMaterial({ color: this.theme.scarfColor, roughness: 0.78 });
    const scarfRing = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.085, 10, 22), this.scarfMat);
    scarfRing.rotation.x = Math.PI / 2;
    scarfRing.position.y = 1.79;
    this.scarfTail = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.48, 0.06), this.scarfMat);
    this.scarfTail.position.set(0.24, 1.56, 0.32);
    this.scarfTail.rotation.z = 0.18;
    this.snowmanGroup.add(scarfRing, this.scarfTail);

    const hatGroup = new THREE.Group();
    hatGroup.position.set(0, 2.38, 0);
    hatGroup.rotation.z = -0.08;
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.06, 18), coalMat);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.29, 0.46, 18), coalMat);
    top.position.y = 0.24;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.295, 0.295, 0.09, 18), this.scarfMat);
    band.position.y = 0.1;
    hatGroup.add(brim, top, band);
    this.snowmanGroup.add(hatGroup);

    const twigMat = this.barkMat;
    const leftArm = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.045, 0.78, 6), twigMat);
    leftArm.position.set(-0.62, 1.58, 0);
    leftArm.rotation.z = 1.1;
    this.snowmanGroup.add(leftArm);

    this.wavingArmPivot = new THREE.Group();
    this.wavingArmPivot.position.set(0.43, 1.55, 0);
    const rightArm = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.045, 0.82, 6), twigMat);
    rightArm.position.set(0.26, 0.26, 0);
    rightArm.rotation.z = -0.78;
    this.wavingArmPivot.add(rightArm);
    this.snowmanGroup.add(this.wavingArmPivot);

    this.scene.add(this.snowmanGroup);
  }

  _buildForest() {
    // 2 couronnes d'arbres réalistes + petits sapins autour du chalet = vraie forêt alpine !
    const ringConfigs = [
      { count: this.isMobile ? 16 : 36, minR: 9.8, maxR: 18.5, baseScale: 0.85, layers: this.isMobile ? 4 : 6 },
      { count: this.isMobile ? 12 : 30, minR: 19.5, maxR: 34.0, baseScale: 1.15, layers: this.isMobile ? 3 : 5 },
    ];
    let treeIdx = 0;
    const bulbGeo = new THREE.SphereGeometry(0.055, 6, 6);

    ringConfigs.forEach((cfg, rIdx) => {
      for (let i = 0; i < cfg.count; i++) {
        const ang = (i / cfg.count) * Math.PI * 2 + (Math.random() - 0.5) * 0.24;
        const dist = cfg.minR + Math.random() * (cfg.maxR - cfg.minR);
        const x = Math.cos(ang) * dist;
        const z = Math.sin(ang) * dist - 2.6;
        // Garder l'entrée frontale & la vue devant le chalet dégagées
        if (rIdx === 0 && z > 4.6 && Math.abs(x) < 6.8) continue;
        if (Math.hypot(x + 6.2, z + 6.4) < 5.1) continue;
        if (Math.hypot(x - 4.35, z + 0.8) < 2.2) continue;

        const s = cfg.baseScale * (0.72 + Math.random() * 0.78);
        const pine = createRealisticPineTree({
          height: 4.5 * s,
          radius: 1.65 * s,
          layers: cfg.layers,
          boughsPerLayer: this.isMobile ? 5 : 8,
          barkMat: this.barkMat,
          boughMat: this.boughMat,
          isHero: false,
          castShadow: !this.isMobile && rIdx === 0 && treeIdx < 16,
        });
        pine.position.set(x, terrainHeight(x, z), z);
        pine.rotation.y = Math.random() * Math.PI * 2;

        // Ajouter de chaleureuses micro-guirlandes sur quelques sapins proches du village
        if (rIdx === 0 && treeIdx % 5 === 0) {
          for (let b = 0; b < 14; b++) {
            const u = b / 13;
            const ba = u * Math.PI * 5;
            const by = (0.9 + u * 2.8) * s;
            const br = (1.35 * (1 - u * 0.72)) * s;
            const color = this.theme.lights[b % this.theme.lights.length];
            const bulb = new THREE.Mesh(bulbGeo, new THREE.MeshBasicMaterial({ color }));
            bulb.position.set(Math.cos(ba) * br, by, Math.sin(ba) * br);
            pine.add(bulb);
            this.villageFairyLights.push({ mesh: bulb, phase: b * 0.55 + treeIdx });
          }
        }

        this.scene.add(pine);
        this.forestTrees.push({ group: pine, phase: Math.random() * Math.PI * 2, amp: 0.012 + Math.random() * 0.014 });
        treeIdx++;
      }
    });

    // Petits sapins décoratifs encadrant chaleureusement la cabane
    [[-9.1, -4.6, 0.72], [-8.4, -8.5, 0.95], [-3.2, -9.2, 0.88]].forEach(([x, z, s], idx) => {
      const pine = createRealisticPineTree({
        height: 4.5 * s,
        radius: 1.6 * s,
        layers: 5,
        boughsPerLayer: 7,
        barkMat: this.barkMat,
        boughMat: this.boughMat,
        castShadow: true,
      });
      pine.position.set(x, terrainHeight(x, z), z);
      pine.rotation.y = idx * 1.4;
      this.scene.add(pine);
      this.forestTrees.push({ group: pine, phase: idx * 1.8, amp: 0.014 });
    });
  }

  _buildVillageDetails() {
    const metalMat = new THREE.MeshStandardMaterial({ color: 0x1a2029, metalness: 0.78, roughness: 0.34 });
    const glassMat = new THREE.MeshBasicMaterial({ color: 0xffe4a0 });

    // Lampadaires victoriens
    const lampCoords = [
      [-3.35, 1.35],
      [3.15, 1.55],
    ];
    lampCoords.forEach(([x, z]) => {
      const lamp = new THREE.Group();
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 2.85, 8), metalMat);
      post.position.y = 1.42;
      post.castShadow = true;
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.25, 0.34, 8), metalMat);
      base.position.y = 0.17;
      const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.36, 0.28), glassMat);
      bulb.position.y = 2.94;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.24, 4), metalMat);
      cap.position.y = 3.22;
      cap.rotation.y = Math.PI / 4;
      const capSnow = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.10, 4), this.snowMat);
      capSnow.position.y = 3.30;
      capSnow.rotation.y = Math.PI / 4;

      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.glowTex,
          color: 0xffd27a,
          transparent: true,
          opacity: 0.7,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      halo.scale.set(2.15, 2.15, 1);
      halo.position.y = 2.94;

      const light = new THREE.PointLight(0xffbd59, 4.2, 9.5, 1.55);
      light.position.y = 2.8;

      lamp.add(base, post, bulb, cap, capSnow, halo, light);
      lamp.position.set(x, terrainHeight(x, z), z);
      this.scene.add(lamp);
    });

    // ============================================================
    // CLÔTURES EN BOIS PARFAITEMENT ALIGNÉES & ENFONCÉES DANS LA NEIGE
    // (Suivent exactement la pente du terrain, zéro bois qui flotte !)
    // ============================================================
    const fenceMat = new THREE.MeshStandardMaterial({ map: this.woodTex, roughness: 0.88 });
    const wireMat = new THREE.LineBasicMaterial({ color: 0x26292e, transparent: true, opacity: 0.75 });
    const fairyBulbGeo = new THREE.SphereGeometry(0.048, 8, 8);
    const xAxis = new THREE.Vector3(1, 0, 0);

    const buildStringLights = (startVec, endVec, sag = 0.22, bulbsCount = 9) => {
      const mid = startVec.clone().lerp(endVec, 0.5);
      mid.y -= sag;
      const curve = new THREE.CatmullRomCurve3([startVec, mid, endVec]);
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(20)), wireMat);
      this.scene.add(line);
      for (let i = 1; i < bulbsCount; i++) {
        const pt = curve.getPointAt(i / bulbsCount);
        const colorHex = this.theme.lights[i % this.theme.lights.length];
        const b = new THREE.Mesh(fairyBulbGeo, new THREE.MeshBasicMaterial({ color: colorHex }));
        b.position.copy(pt);
        this.scene.add(b);
        this.villageFairyLights.push({ mesh: b, phase: i * 0.65 + startVec.x });
      }
    };

    const buildFenceRun = (coords) => {
      const postHeightAbove = 0.96;
      const sinkDepth = 0.34;
      const totalH = postHeightAbove + sinkDepth;

      coords.forEach(([px, pz], idx) => {
        const gy = terrainHeight(px, pz);
        // Poteau bien profondément ancré dans la neige
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.088, totalH, 10), fenceMat);
        post.position.set(px, gy + (postHeightAbove - sinkDepth) / 2, pz);
        post.castShadow = true;
        post.receiveShadow = true;

        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.098, 10, 8), this.snowMat);
        cap.scale.set(1, 0.48, 1);
        cap.position.set(px, gy + postHeightAbove + 0.01, pz);
        this.scene.add(post, cap);

        if (idx < coords.length - 1) {
          const [nx, nz] = coords[idx + 1];
          const ngy = terrainHeight(nx, nz);

          // 2 traverses horizontales alignées en 3D exactement de centre à centre !
          [0.34, 0.70].forEach((railOffsetY) => {
            const pA = new THREE.Vector3(px, gy + railOffsetY, pz);
            const pB = new THREE.Vector3(nx, ngy + railOffsetY, nz);
            const dir = pB.clone().sub(pA);
            const dist = dir.length();
            const rail = new THREE.Mesh(new THREE.BoxGeometry(dist, 0.085, 0.062), fenceMat);
            rail.position.copy(pA).lerp(pB, 0.5);
            rail.quaternion.setFromUnitVectors(xAxis, dir.normalize());
            rail.castShadow = true;
            rail.receiveShadow = true;
            this.scene.add(rail);
          });

          // Guirlande lumineuse festonnée le long du haut de la clôture !
          buildStringLights(
            new THREE.Vector3(px, gy + 0.86, pz),
            new THREE.Vector3(nx, ngy + 0.86, nz),
            0.16,
            6
          );
        }
      });
    };

    // Clôture gauche (côté chalet) et clôture droite (côté bonhomme de neige)
    buildFenceRun([[-8.0, -2.0], [-6.6, -1.65], [-5.2, -1.25]]);
    buildFenceRun([[3.2, -3.1], [4.7, -2.75], [6.2, -2.35], [7.6, -1.9]]);

    // Guirlande aérienne magique reliant les deux lampadaires au-dessus du village !
    buildStringLights(
      new THREE.Vector3(-3.35, terrainHeight(-3.35, 1.35) + 2.82, 1.35),
      new THREE.Vector3(3.15, terrainHeight(3.15, 1.55) + 2.82, 1.55),
      0.72,
      14
    );

    // ============================================================
    // PLAQUE PERSONNALISÉE ILLUMINÉE DEVANT LA CABANE !
    // Affiche dynamiquement "Joyeux Noël <Prénom>"
    // ============================================================
    const plaqueGroup = new THREE.Group();
    const pxPos = -3.85;
    const pzPos = -2.65;
    plaqueGroup.position.set(pxPos, terrainHeight(pxPos, pzPos), pzPos);
    plaqueGroup.rotation.y = 0.42;

    // Deux poteaux rustiques + neige
    [-0.95, 0.95].forEach((offsetX) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.095, 1.92, 8), fenceMat);
      post.position.set(offsetX, 0.96, 0);
      post.castShadow = true;
      const postSnow = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), this.snowMat);
      postSnow.scale.set(1, 0.55, 1);
      postSnow.position.set(offsetX, 1.94, 0);
      plaqueGroup.add(post, postSnow);
    });

    // Panneau en bois gravé double face bien lisible
    const boardTex = this._renderPlaqueCanvas(this.recipientName);
    const boardFaceMat = new THREE.MeshStandardMaterial({
      map: boardTex,
      roughness: 0.55,
      emissive: new THREE.Color(0x3a2410),
      emissiveMap: boardTex,
      emissiveIntensity: 0.42,
    });
    const boardSideMat = new THREE.MeshStandardMaterial({ color: 0x3b2210, roughness: 0.85 });
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(2.08, 0.72, 0.11),
      [boardSideMat, boardSideMat, boardSideMat, boardSideMat, boardFaceMat, boardFaceMat]
    );
    board.position.set(0, 1.38, 0);
    board.castShadow = true;
    plaqueGroup.add(board);

    // Chapeau de neige posé au sommet de la plaque + petite guirlande dorée entourant le cadre !
    const boardSnow = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.10, 0.16), this.snowMat);
    boardSnow.position.set(0, 1.77, 0);
    plaqueGroup.add(boardSnow);

    for (let i = 0; i < 10; i++) {
      const bx = THREE.MathUtils.lerp(-0.92, 0.92, i / 9);
      const bulb = new THREE.Mesh(
        fairyBulbGeo,
        new THREE.MeshBasicMaterial({ color: this.theme.lights[i % this.theme.lights.length] })
      );
      bulb.position.set(bx, 1.74, 0.085);
      plaqueGroup.add(bulb);
      this.villageFairyLights.push({ mesh: bulb, phase: i * 0.55 });
    }
    [-0.95, 0.95].forEach((sx, sideIdx) => {
      [1.08, 1.38, 1.66].forEach((sy, j) => {
        const sb = new THREE.Mesh(
          fairyBulbGeo,
          new THREE.MeshBasicMaterial({ color: this.theme.lights[(j + sideIdx) % this.theme.lights.length] })
        );
        sb.position.set(sx, sy, 0.088);
        plaqueGroup.add(sb);
        this.villageFairyLights.push({ mesh: sb, phase: j * 0.9 + sideIdx });
      });
    });

    // Petite lanterne chaleureuse éclairant directement le prénom gravé !
    const miniLight = new THREE.PointLight(0xffd27a, 3.6, 5.5, 1.5);
    miniLight.position.set(0, 1.85, 0.95);
    plaqueGroup.add(miniLight);
    const plaqueBulb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffe49a }));
    plaqueBulb.position.set(0, 1.84, 0.16);
    plaqueGroup.add(plaqueBulb);

    this.plaqueGroup = plaqueGroup;
    this.scene.add(plaqueGroup);

    // Rochers givrés naturels en lisière de forêt
    const rockMat = new THREE.MeshStandardMaterial({ map: this.stoneTex, roughness: 0.94 });
    [[-5.2, 2.2, 0.45], [5.8, -3.5, 0.62], [2.6, -6.8, 0.55], [-8.8, -2.5, 0.7]].forEach(([rx, rz, rs]) => {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(rs, 1), rockMat);
      rock.position.set(rx, terrainHeight(rx, rz) + rs * 0.25, rz);
      rock.scale.set(1.2, 0.68, 1);
      rock.castShadow = true;
      rock.receiveShadow = true;
      const cap = new THREE.Mesh(new THREE.SphereGeometry(rs * 0.82, 10, 8), this.snowMat);
      cap.position.set(rx, terrainHeight(rx, rz) + rs * 0.56, rz);
      cap.scale.set(1.15, 0.35, 0.95);
      this.scene.add(rock, cap);
    });
  }

  _buildSantaSleigh() {
    this.sleighGroup = new THREE.Group();
    const sleighBodyMat = new THREE.MeshBasicMaterial({ color: 0x160f14 });
    const redMat = new THREE.MeshBasicMaterial({ color: 0xd9383a });
    const goldMat = new THREE.MeshBasicMaterial({ color: 0xffd97d });

    const hull = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.52, 0.72), redMat);
    hull.position.set(0, 0.28, 0);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.62, 0.68), sleighBodyMat);
    seat.position.set(-0.42, 0.58, 0);
    const runnerL = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.08, 0.08), goldMat);
    runnerL.position.set(0, 0.02, 0.34);
    const runnerR = runnerL.clone();
    runnerR.position.z = -0.34;
    const santaBody = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 10), redMat);
    santaBody.position.set(-0.22, 0.78, 0);
    const santaHead = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffe4cc }));
    santaHead.position.set(-0.2, 1.12, 0);
    const hat = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.32, 8), redMat);
    hat.position.set(-0.24, 1.35, 0);
    hat.rotation.z = 0.25;
    const sack = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), new THREE.MeshBasicMaterial({ color: 0x8b4513 }));
    sack.position.set(-0.55, 0.72, 0);
    this.sleighGroup.add(hull, seat, runnerL, runnerR, santaBody, santaHead, hat, sack);

    this.reindeerPivots = [];
    for (let i = 0; i < 4; i++) {
      const rGroup = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.42, 4, 8), sleighBodyMat);
      body.rotation.z = Math.PI / 2;
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.38, 6), sleighBodyMat);
      neck.position.set(0.28, 0.24, 0);
      neck.rotation.z = -0.35;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), sleighBodyMat);
      head.position.set(0.42, 0.40, 0);
      const antlers = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.32, 0.38), goldMat);
      antlers.position.set(0.34, 0.58, 0);
      rGroup.add(body, neck, head, antlers);

      if (i === 3) {
        const rudolphNose = new THREE.Mesh(
          new THREE.SphereGeometry(0.065, 8, 8),
          new THREE.MeshBasicMaterial({ color: 0xff2a2a })
        );
        rudolphNose.position.set(0.55, 0.39, 0);
        const noseGlow = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: this.glowTex,
            color: 0xff3b3b,
            transparent: true,
            opacity: 0.9,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        );
        noseGlow.scale.set(0.85, 0.85, 1);
        noseGlow.position.set(0.56, 0.39, 0);
        rGroup.add(rudolphNose, noseGlow);
      }

      rGroup.position.set(1.65 + i * 1.15, 0.2 + (i % 2) * 0.14, i % 2 === 0 ? -0.22 : 0.22);
      this.sleighGroup.add(rGroup);
      this.reindeerPivots.push(rGroup);
    }

    const reinLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0.4, 0.72, 0),
        new THREE.Vector3(5.2, 0.58, 0),
      ]),
      new THREE.LineBasicMaterial({ color: 0xffd77b, transparent: true, opacity: 0.78 })
    );
    this.sleighGroup.add(reinLine);

    const trailCount = 54;
    const trailGeo = new THREE.BufferGeometry();
    const trailPos = new Float32Array(trailCount * 3);
    for (let i = 0; i < trailCount; i++) {
      trailPos[i * 3] = -1.1 - i * 0.22;
      trailPos[i * 3 + 1] = 0.2 + (Math.random() - 0.5) * 0.5;
      trailPos[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
    }
    trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPos, 3));
    this.sleighGroup.add(
      new THREE.Points(
        trailGeo,
        new THREE.PointsMaterial({
          size: 0.36,
          map: this.glowTex,
          color: 0xffe28a,
          transparent: true,
          opacity: 0.85,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      )
    );

    this.sleighGroup.scale.setScalar(0.95);
    this.sleighGroup.position.set(-28, 12.2, -24);
    this.scene.add(this.sleighGroup);
  }

  _buildSnowfall() {
    const count = this.isMobile ? 420 : 1400;
    const pos = new Float32Array(count * 3);
    this.snowSpeeds = new Float32Array(count);
    this.snowDrift = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 46;
      pos[i * 3 + 1] = Math.random() * 24;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 40;
      this.snowSpeeds[i] = 0.65 + Math.random() * 1.15;
      this.snowDrift[i] = Math.random() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.snowPoints = new THREE.Points(
      geo,
      new THREE.PointsMaterial({
        size: this.isMobile ? 0.21 : 0.17,
        map: this.snowTex,
        color: 0xffffff,
        transparent: true,
        opacity: 0.88,
        depthWrite: false,
      })
    );
    this.scene.add(this.snowPoints);
  }

  _buildSparklesAndBursts() {
    const auraCount = 46;
    const auraPos = new Float32Array(auraCount * 3);
    for (let i = 0; i < auraCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.72 + Math.random() * 0.88;
      auraPos[i * 3] = 0.85 + Math.cos(a) * r;
      auraPos[i * 3 + 1] = Math.random() * 1.9;
      auraPos[i * 3 + 2] = 2.55 + Math.sin(a) * r;
    }
    const auraGeo = new THREE.BufferGeometry();
    auraGeo.setAttribute('position', new THREE.BufferAttribute(auraPos, 3));
    this.giftAura = new THREE.Points(
      auraGeo,
      new THREE.PointsMaterial({
        size: 0.22,
        map: this.glowTex,
        color: 0xffe596,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.scene.add(this.giftAura);

    const lanternGeo = new THREE.CylinderGeometry(0.16, 0.11, 0.28, 8);
    for (let i = 0; i < 16; i++) {
      const group = new THREE.Group();
      const body = new THREE.Mesh(
        lanternGeo,
        new THREE.MeshBasicMaterial({ color: 0xffd180, transparent: true, opacity: 0.92 })
      );
      const glow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.glowTex,
          color: 0xffb347,
          transparent: true,
          opacity: 0.75,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      glow.scale.set(1.15, 1.15, 1);
      group.add(body, glow);
      group.visible = false;
      this.scene.add(group);
      this.lanterns.push({ group, vel: new THREE.Vector3(), phase: Math.random() * Math.PI * 2, active: false });
    }
  }

  _spawnConfettiBurst() {
    this.confetti.forEach((c) => this.scene.remove(c.mesh));
    this.confetti = [];

    const geo = new THREE.PlaneGeometry(0.16, 0.09);
    const colors = this.theme.fireworkPalette;
    const count = this.isMobile ? 95 : 150;

    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: colors[i % colors.length], side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(0.85, this.giftBaseY + 1.1, 2.55);

      const angle = Math.random() * Math.PI * 2;
      const spread = 1.6 + Math.random() * 4.8;
      this.confetti.push({
        mesh,
        vel: new THREE.Vector3(Math.cos(angle) * spread, 4.9 + Math.random() * 5.2, Math.sin(angle) * spread),
        rotVel: new THREE.Vector3((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9),
        life: 0,
        maxLife: 4.6 + Math.random() * 2.5,
      });
      this.scene.add(mesh);
    }

    this.lanterns.forEach((l, idx) => {
      const ang = (idx / this.lanterns.length) * Math.PI * 2;
      l.group.visible = true;
      l.group.position.set(0.85 + Math.cos(ang) * 0.4, this.giftBaseY + 1.0, 2.55 + Math.sin(ang) * 0.4);
      l.vel.set(Math.cos(ang) * (0.45 + Math.random() * 0.9), 1.05 + Math.random() * 0.85, Math.sin(ang) * (0.45 + Math.random() * 0.9) - 0.4);
      l.active = true;
    });
  }

  /* Lance une vraie fusée lumineuse qui monte puis explose avec flash & son ! */
  _launchFirework(customX = null, customZ = null, intensity = 1.0) {
    const startX = customX ?? (Math.random() - 0.5) * 16;
    const startZ = customZ ?? (-11 - Math.random() * 12);
    const targetY = 9.0 + Math.random() * 5.2;
    const color = this.theme.fireworkPalette[Math.floor(Math.random() * this.theme.fireworkPalette.length)];
    const flightDuration = 0.52 + Math.random() * 0.24;

    const rocket = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.glowTex,
        color: 0xfff3c4,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    rocket.scale.set(0.75, 1.35, 1);
    rocket.position.set(startX, 1.2, startZ);
    this.scene.add(rocket);

    this.rockets.push({
      sprite: rocket,
      startX,
      startY: 1.2,
      targetY,
      z: startZ,
      age: 0,
      duration: flightDuration,
      color,
      intensity,
    });

    if (typeof this.callbacks.onFireworkLaunch === 'function') {
      this.callbacks.onFireworkLaunch(flightDuration);
    }
  }

  _explodeFirework(cx, cy, cz, color, intensity = 1.0) {
    const count = this.isMobile ? 65 : 110;
    const pos = new Float32Array(count * 3);
    const vels = [];

    for (let i = 0; i < count; i++) {
      pos[i * 3] = cx;
      pos[i * 3 + 1] = cy;
      pos[i * 3 + 2] = cz;
      const u = Math.random();
      const v = Math.random();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      const speed = (3.4 + Math.random() * 4.2) * (0.9 + intensity * 0.2);
      vels.push(Math.sin(phi) * Math.cos(theta) * speed, Math.cos(phi) * speed, Math.sin(phi) * Math.sin(theta) * speed);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.50,
      map: this.glowTex,
      color,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const points = new THREE.Points(geo, mat);
    this.scene.add(points);
    this.fireworks.push({ points, mat, vels, life: 0, maxLife: 2.2 + Math.random() * 0.7 });

    // Flash lumineux réaliste sur le paysage enneigé !
    this.fireworkFlashLight.color.setHex(color);
    this.fireworkFlashLight.position.set(cx, cy, cz);
    this.fireworkFlashLight.intensity = 18 * intensity;

    if (typeof this.callbacks.onFireworkBurst === 'function') {
      this.callbacks.onFireworkBurst(intensity);
    }
  }

  setMode(mode) {
    this.mode = mode;
    if (mode === 'invite') {
      this.santaTime = 0;
      this.santaCelebrateTime = 0;
    }
    if (this.guideGroup) {
      this.guideGroup.visible = mode === 'invite' && this.giftState === 'closed';
    }
  }

  applyTheme(themeName) {
    if (!THEMES[themeName]) return;
    this.themeName = themeName;
    this.theme = THEMES[themeName];
    const t = this.theme;

    this.scene.fog.color.setHex(t.fog);
    this.skyMat.uniforms.uTop.value.setHex(t.skyTop);
    this.skyMat.uniforms.uMid.value.setHex(t.skyMid);
    this.skyMat.uniforms.uHorizon.value.setHex(t.skyHorizon);

    this.auroraMats.forEach((m) => {
      m.uniforms.uColor1.value.setHex(t.aurora1);
      m.uniforms.uColor2.value.setHex(t.aurora2);
    });

    this.moonMesh.material.color.setHex(t.moonColor);
    this.moonHalo.material.color.setHex(t.moonColor);

    this.giftBodyMat.color.setHex(t.giftBody);
    this.giftRibbonMat.color.setHex(t.giftRibbon);
    this.giftRing.material.color.setHex(t.giftRibbon);

    this.starMat.color.setHex(t.starColor);
    this.starMat.emissive.setHex(t.starColor);
    this.starHalo.material.color.setHex(t.starColor);
    this.scarfMat.color.setHex(t.scarfColor);

    this.baubleMeshes.forEach((b) => b.mesh.material.color.setHex(t.baubles[b.index % t.baubles.length]));
    this.treeLightMeshes.forEach((l, i) => l.mesh.material.color.setHex(t.lights[i % t.lights.length]));
  }

  openGift() {
    this.giftState = 'anticipate';
    this.anticipateTime = 0;
    this.openProgress = 0;
    this.revealTime = 0;
    this.santaCelebrateTime = 0;
    if (this.guideGroup) this.guideGroup.visible = false;
    this.sleighProgressOverride = 0.14;
  }

  _triggerActualBurst() {
    this.giftState = 'opening';
    this.openProgress = 0;
    this.santaCelebrateTime = 0.01;
    this.nextFireworkAt = 1.65;
    this._spawnConfettiBurst();

    // Physique réelle du couvercle : s'envole, tourne, retombe et rebondit sur la neige !
    this.lidPhysics = {
      active: true,
      landed: false,
      vx: 1.95,
      vy: 5.2,
      vz: -0.65,
      rx: 2.2,
      ry: 1.15,
      rz: -3.1,
      bounces: 0,
    };

    if (typeof this.callbacks.onGiftBurst === 'function') {
      this.callbacks.onGiftBurst();
    }

    // Salve inaugurale spectaculaire synchronisée
    setTimeout(() => !this.disposed && this._launchFirework(-6.5, -15, 1.15), 250);
    setTimeout(() => !this.disposed && this._launchFirework(6.2, -16, 1.15), 650);
    setTimeout(() => !this.disposed && this._launchFirework(0, -18, 1.25), 1450);
    // Bouquet final vers 4.5s - 5.5s avant l'apparition du message !
    setTimeout(() => !this.disposed && this._launchFirework(-4.2, -14, 1.05), 3400);
    setTimeout(() => !this.disposed && this._launchFirework(4.8, -14, 1.05), 3950);
    setTimeout(() => !this.disposed && this._launchFirework(0.5, -17, 1.25), 4600);
  }

  resetGift() {
    this.giftState = 'closed';
    this.anticipateTime = 0;
    this.openProgress = 0;
    this.revealTime = 0;
    this.santaCelebrateTime = 0;
    this.nextFireworkAt = 9999;
    this.giftGroup.rotation.set(0, 0, 0);
    this.giftLidGroup.position.set(0, this.giftLidBaseY, 0);
    this.giftLidGroup.rotation.set(0, 0, 0);
    this.lidPhysics = null;
    this.giftBeamMat.opacity = 0;
    this.giftInnerLight.intensity = 0.9;
    this.fireworkFlashLight.intensity = 0;
    this.confetti.forEach((c) => this.scene.remove(c.mesh));
    this.confetti = [];
    this.rockets.forEach((r) => this.scene.remove(r.sprite));
    this.rockets = [];
    this.lanterns.forEach((l) => {
      l.active = false;
      l.group.visible = false;
    });
    if (this.guideGroup) {
      this.guideGroup.visible = this.mode === 'invite';
    }
  }

  setCinemaMode(enabled) {
    this.cinemaMode = enabled;
    if (enabled && this.giftState === 'closed') {
      this.openGift();
    }
  }

  /* Permet de déplacer librement la caméra vers un point d'intérêt du village */
  focusCamera(preset) {
    this.freeExplore = true;
    if (preset === 'chalet') {
      this.camPresetGoal = { theta: 0.42, phi: 1.32, radius: 5.4, target: new THREE.Vector3(-4.1, 1.55, -2.9) };
    } else if (preset === 'santa') {
      this.camPresetGoal = { theta: 0.12, phi: 1.30, radius: 4.8, target: new THREE.Vector3(-0.6, 1.35, 2.55) };
    } else if (preset === 'overview') {
      this.camPresetGoal = { theta: 0.52, phi: 1.04, radius: 17.5, target: new THREE.Vector3(-1.2, 1.8, -1.8) };
    } else {
      this.freeExplore = false;
      this.camPresetGoal = null;
      this.orbitTheta = 0;
      this.orbitPhi = 1.24;
      this.orbitRadius = this.isMobile ? 9.8 : 8.5;
      this.orbitTarget.set(0, 1.5, 0.4);
    }
  }

  _bindEvents() {
    this._onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.isMobile = w < 768;
      this.camera.fov = this.isMobile ? 54 : 44;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    };
    window.addEventListener('resize', this._onResize);

    // Capturer la position sphérique actuelle au moment où l'utilisateur prend la main
    const enterFreeExplore = () => {
      if (!this.freeExplore) {
        this.freeExplore = true;
        this.camPresetGoal = null;
        const offset = this.camera.position.clone().sub(this.lookTarget);
        this.orbitRadius = Math.max(4.0, Math.min(26.0, offset.length()));
        this.orbitTheta = Math.atan2(offset.x, offset.z);
        this.orbitPhi = Math.max(0.32, Math.min(1.46, Math.acos(Math.max(-1, Math.min(1, offset.y / this.orbitRadius)))));
        this.orbitTarget.copy(this.lookTarget);
      }
    };

    const panTarget = (dx, dy) => {
      const panSpeed = this.orbitRadius * 0.0018;
      const right = new THREE.Vector3(Math.cos(this.orbitTheta), 0, -Math.sin(this.orbitTheta));
      const forward = new THREE.Vector3(-Math.sin(this.orbitTheta), 0, -Math.cos(this.orbitTheta));
      this.orbitTarget.addScaledVector(right, -dx * panSpeed);
      this.orbitTarget.addScaledVector(forward, dy * panSpeed);
      this.orbitTarget.x = Math.max(-14, Math.min(14, this.orbitTarget.x));
      this.orbitTarget.z = Math.max(-14, Math.min(10, this.orbitTarget.z));
      this.orbitTarget.y = Math.max(0.7, Math.min(4.5, this.orbitTarget.y));
    };

    this._onPointerDown = (e) => {
      if (e.target !== this.canvas) return;
      if (e.touches && e.touches.length === 2) {
        this.lastPinchDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        this.isDragging = true;
        this.isPanning = false;
        enterFreeExplore();
        return;
      }
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      this.isDragging = true;
      this.isPanning = Boolean(e.button === 2 || e.shiftKey);
      this.lastPointer.x = clientX;
      this.lastPointer.y = clientY;
      enterFreeExplore();
    };

    this._onPointerMove = (e) => {
      // Pinch zoom tactile à 2 doigts
      if (e.touches && e.touches.length === 2) {
        const dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        if (this.lastPinchDist > 0) {
          this.orbitRadius = Math.max(4.0, Math.min(26.0, this.orbitRadius + (this.lastPinchDist - dist) * 0.032));
        }
        this.lastPinchDist = dist;
        return;
      }

      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      this.pointerTarget.x = (clientX / window.innerWidth - 0.5) * 2;
      this.pointerTarget.y = (clientY / window.innerHeight - 0.5) * 2;

      if (this.isDragging) {
        const dx = clientX - this.lastPointer.x;
        const dy = clientY - this.lastPointer.y;
        this.lastPointer.x = clientX;
        this.lastPointer.y = clientY;
        this.camPresetGoal = null;
        if (this.isPanning) {
          panTarget(dx, dy);
        } else {
          this.orbitTheta -= dx * 0.0062;
          this.orbitPhi = Math.max(0.32, Math.min(1.46, this.orbitPhi - dy * 0.0052));
        }
      }
    };

    this._onPointerUp = () => {
      this.isDragging = false;
      this.isPanning = false;
      this.lastPinchDist = 0;
    };

    this._onWheel = (e) => {
      if (e.target !== this.canvas) return;
      enterFreeExplore();
      this.camPresetGoal = null;
      this.orbitRadius = Math.max(4.0, Math.min(26.0, this.orbitRadius + e.deltaY * 0.01));
    };

    this._onContextMenu = (e) => {
      if (e.target === this.canvas) e.preventDefault();
    };

    this._onKeyDown = (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      const k = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'z', 'q', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        enterFreeExplore();
        this.camPresetGoal = null;
        this.keysPressed.add(k);
      }
    };
    this._onKeyUp = (e) => this.keysPressed.delete(e.key.toLowerCase());

    window.addEventListener('mousemove', this._onPointerMove, { passive: true });
    window.addEventListener('touchmove', this._onPointerMove, { passive: true });
    window.addEventListener('mousedown', this._onPointerDown);
    window.addEventListener('touchstart', this._onPointerDown, { passive: true });
    window.addEventListener('mouseup', this._onPointerUp);
    window.addEventListener('touchend', this._onPointerUp);
    window.addEventListener('wheel', this._onWheel, { passive: true });
    window.addEventListener('contextmenu', this._onContextMenu);
    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
  }

  _updateSanta(dt) {
    this.santaTime += dt;

    // Entrée joyeuse du Père Noël à l'arrivée sur une surprise !
    const entranceP = this.mode === 'invite' ? easeOutBack(Math.min(1, this.santaTime / 1.35)) : 1;
    const walkBounce = this.mode === 'invite' && this.santaTime < 1.35 ? Math.abs(Math.sin(this.santaTime * 9)) * 0.14 : 0;
    const breathe = Math.sin(this.elapsed * 2.1) * 0.015;

    // Bouche animée naturellement quand le Père Noël parle !
    if (this.santaMouth) {
      const talkOpen = this.santaSpeaking ? (0.45 + Math.abs(Math.sin(this.elapsed * 14.5)) * 0.72) : 0.42;
      this.santaMouth.scale.set(1.25, talkOpen, 0.5);
    }
    if (this.santaPom) {
      this.santaPom.position.y = 0.44 + Math.sin(this.elapsed * 4.5) * 0.025;
    }

    if (this.giftState === 'closed') {
      this.santaGroup.position.set(
        THREE.MathUtils.lerp(-3.8, this.santaHomeX, entranceP),
        this.santaBaseY + walkBounce + breathe,
        THREE.MathUtils.lerp(0.8, this.santaHomeZ, entranceP)
      );
      this.santaGroup.rotation.y = 0.24 + Math.sin(this.elapsed * 0.8) * 0.06;

      // Bras droit (à gauche à l'écran) : levé à l'épaule, avant-bras qui fait un grand coucou !
      this.santaRightArm.rotation.set(0.18, 0, -2.35 + Math.sin(this.elapsed * 4.2) * 0.12);
      this.santaRightElbow.rotation.set(0, 0, Math.sin(this.elapsed * 6.0) * 0.36 - 0.18);

      // Bras gauche (à droite à l'écran) : tendu élégamment vers le cadeau / bouton !
      const pointPulse = Math.sin(this.elapsed * 3.8) * 0.10;
      this.santaLeftArm.rotation.set(-0.22, 0, 0.92 + pointPulse);
      this.santaLeftElbow.rotation.set(-0.18, 0, 0.16);
      this.pointSparkle.scale.setScalar(0.58 + Math.sin(this.elapsed * 6.5) * 0.22);
      this.pointSparkle.material.opacity = 0.72 + Math.sin(this.elapsed * 6.5) * 0.22;

      // Tête qui hoche avec chaleur (plus animée quand il parle)
      const nodAmp = this.santaSpeaking ? 0.13 : 0.07;
      this.santaHeadPivot.rotation.x = Math.sin(this.elapsed * (this.santaSpeaking ? 5.2 : 2.1)) * nodAmp;
      this.santaHeadPivot.rotation.z = Math.sin(this.elapsed * 1.5) * 0.05;
    } else {
      // Célébration : les deux bras bien levés au ciel & petits sauts de joie !
      this.santaCelebrateTime += dt;
      const joyHop = this.santaCelebrateTime < 2.4 ? Math.abs(Math.sin(this.santaCelebrateTime * 7.5)) * 0.30 : Math.abs(Math.sin(this.elapsed * 2.2)) * 0.05;
      this.santaGroup.position.set(this.santaHomeX, this.santaBaseY + joyHop, this.santaHomeZ);
      this.santaGroup.rotation.y = 0.36 + Math.sin(this.elapsed * 1.8) * 0.10;

      this.santaRightArm.rotation.set(0.12, 0, -2.55 + Math.sin(this.elapsed * 6.2) * 0.22);
      this.santaRightElbow.rotation.set(0, 0, -0.15);
      this.santaLeftArm.rotation.set(0.12, 0, 2.55 - Math.sin(this.elapsed * 6.2) * 0.22);
      this.santaLeftElbow.rotation.set(0, 0, 0.15);

      this.pointSparkle.material.opacity = 0;
      this.santaHeadPivot.rotation.x = -0.10 + Math.sin(this.elapsed * 3.2) * 0.08;
    }
  }

  _updateCamera(dt) {
    this.pointerCurrent.x += (this.pointerTarget.x - this.pointerCurrent.x) * Math.min(1, dt * 4);
    this.pointerCurrent.y += (this.pointerTarget.y - this.pointerCurrent.y) * Math.min(1, dt * 4);

    // Mode visite libre 360° (souris, tactile, zoom, WASD/flèches)
    if (this.freeExplore) {
      if (this.camPresetGoal) {
        const k = Math.min(1, dt * 3.2);
        this.orbitTheta = THREE.MathUtils.lerp(this.orbitTheta, this.camPresetGoal.theta, k);
        this.orbitPhi = THREE.MathUtils.lerp(this.orbitPhi, this.camPresetGoal.phi, k);
        this.orbitRadius = THREE.MathUtils.lerp(this.orbitRadius, this.camPresetGoal.radius, k);
        this.orbitTarget.lerp(this.camPresetGoal.target, k);
      }

      if (this.keysPressed.size > 0) {
        const moveSpeed = 5.5 * dt;
        const forward = new THREE.Vector3(-Math.sin(this.orbitTheta), 0, -Math.cos(this.orbitTheta));
        const right = new THREE.Vector3(Math.cos(this.orbitTheta), 0, -Math.sin(this.orbitTheta));
        if (this.keysPressed.has('w') || this.keysPressed.has('z') || this.keysPressed.has('arrowup')) this.orbitTarget.addScaledVector(forward, moveSpeed);
        if (this.keysPressed.has('s') || this.keysPressed.has('arrowdown')) this.orbitTarget.addScaledVector(forward, -moveSpeed);
        if (this.keysPressed.has('a') || this.keysPressed.has('q') || this.keysPressed.has('arrowleft')) this.orbitTarget.addScaledVector(right, -moveSpeed);
        if (this.keysPressed.has('d') || this.keysPressed.has('arrowright')) this.orbitTarget.addScaledVector(right, moveSpeed);
        this.orbitTarget.x = Math.max(-14, Math.min(14, this.orbitTarget.x));
        this.orbitTarget.z = Math.max(-14, Math.min(10, this.orbitTarget.z));
      }

      const sinPhi = Math.sin(this.orbitPhi);
      const desiredPos = new THREE.Vector3(
        this.orbitTarget.x + this.orbitRadius * sinPhi * Math.sin(this.orbitTheta),
        this.orbitTarget.y + this.orbitRadius * Math.cos(this.orbitPhi),
        this.orbitTarget.z + this.orbitRadius * sinPhi * Math.cos(this.orbitTheta)
      );
      const minY = terrainHeight(desiredPos.x, desiredPos.z) + 0.9;
      if (desiredPos.y < minY) desiredPos.y = minY;

      this.camera.position.lerp(desiredPos, Math.min(1, dt * 8.0));
      this.lookTarget.lerp(this.orbitTarget, Math.min(1, dt * 8.0));
      this.camera.lookAt(this.lookTarget);
      return;
    }

    const desiredPos = new THREE.Vector3();
    const desiredLook = new THREE.Vector3();

    if (this.giftState === 'closed') {
      const sway = this.reducedMotion ? 0 : Math.sin(this.elapsed * 0.36) * 0.72;
      const isInvite = this.mode === 'invite';
      desiredPos.set(
        sway + this.pointerCurrent.x * 0.85,
        (isInvite ? 2.15 : 2.55) - this.pointerCurrent.y * 0.25,
        this.isMobile ? (isInvite ? 9.4 : 10.2) : (isInvite ? 7.6 : 8.7)
      );
      desiredLook.set(isInvite ? -0.15 : 0, isInvite ? 1.48 : 1.62, isInvite ? 1.85 : 0.4);
    } else {
      this.revealTime += dt;
      if (this.revealTime < 3.5) {
        const p = easeInOutCubic(Math.min(1, this.revealTime / 3.5));
        const angle = p * 0.82;
        const dist = THREE.MathUtils.lerp(this.isMobile ? 9.8 : 8.4, this.isMobile ? 12.2 : 10.6, p);
        desiredPos.set(
          Math.sin(angle) * dist + this.pointerCurrent.x * 0.7,
          THREE.MathUtils.lerp(2.5, 3.85, p) - this.pointerCurrent.y * 0.3,
          Math.cos(angle) * dist
        );
        desiredLook.set(0, THREE.MathUtils.lerp(1.5, 2.35, p), -0.6);
      } else {
        const t = this.revealTime - 3.5;
        const orbitAngle = 0.82 + (this.reducedMotion ? 0 : Math.sin(t * 0.20) * 0.95);
        const radius = (this.isMobile ? 12.5 : 10.8) + Math.sin(t * 0.15) * 0.9;
        desiredPos.set(
          Math.sin(orbitAngle) * radius + this.pointerCurrent.x * 0.75,
          3.9 + Math.sin(t * 0.28) * 0.55 - this.pointerCurrent.y * 0.3,
          Math.cos(orbitAngle) * radius - 0.5
        );
        desiredLook.set(0, 2.35, -1.4);
      }
    }

    this.camera.position.lerp(desiredPos, Math.min(1, dt * 3.0));
    this.lookTarget.lerp(desiredLook, Math.min(1, dt * 3.2));
    this.camera.lookAt(this.lookTarget);
  }

  _animate() {
    if (this.disposed) return;
    requestAnimationFrame(() => this._animate());

    const dt = Math.min(0.05, this.clock.getDelta());
    this.elapsed += dt;

    if (this.skyMat && this.skyMat.uniforms.uTime) {
      this.skyMat.uniforms.uTime.value = this.elapsed;
    }
    this.auroraMats.forEach((m) => (m.uniforms.uTime.value = this.elapsed));

    // Léger balancement naturel de tous les sapins dans la brise hivernale
    if (!this.reducedMotion) {
      this.forestTrees.forEach((t) => {
        t.group.rotation.z = Math.sin(this.elapsed * 0.85 + t.phase) * t.amp;
      });
    }
    this.villageFairyLights.forEach((item) => {
      const s = 0.72 + 0.45 * Math.sin(this.elapsed * 3.2 + item.phase);
      item.mesh.scale.setScalar(s);
    });

    // Étoiles filantes réalistes traversant parfois le ciel nocturne
    if (this.elapsed >= this.nextShootingStarAt) {
      const start = new THREE.Vector3((Math.random() - 0.5) * 44, 24 + Math.random() * 14, -38 - Math.random() * 18);
      const dir = new THREE.Vector3(14 + Math.random() * 10, -8 - Math.random() * 5, 2).normalize();
      const tailGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), dir.clone().multiplyScalar(-5.5)]);
      const line = new THREE.Line(
        tailGeo,
        new THREE.LineBasicMaterial({ color: 0xfff8df, transparent: true, opacity: 0.95 })
      );
      line.position.copy(start);
      this.scene.add(line);
      this.shootingStars.push({ line, dir, life: 0, maxLife: 0.9 + Math.random() * 0.35 });
      this.nextShootingStarAt = this.elapsed + 5.5 + Math.random() * 6.5;
    }
    for (let i = this.shootingStars.length - 1; i >= 0; i--) {
      const ss = this.shootingStars[i];
      ss.life += dt;
      ss.line.position.addScaledVector(ss.dir, 34 * dt);
      ss.line.material.opacity = Math.max(0, 1 - ss.life / ss.maxLife);
      if (ss.life >= ss.maxLife) {
        this.scene.remove(ss.line);
        ss.line.geometry.dispose();
        ss.line.material.dispose();
        this.shootingStars.splice(i, 1);
      }
    }

    const boost = this.giftState === 'closed' ? 1 : 1.38;
    this.treeLightMeshes.forEach((item) => {
      const pulse = 0.65 + 0.54 * Math.sin(this.elapsed * 3.5 + item.phase);
      item.mesh.scale.setScalar(pulse * boost);
    });
    this.treePointLight.intensity = (6.2 + Math.sin(this.elapsed * 2.2) * 0.9) * boost;

    this.starMesh.rotation.y = this.elapsed * 0.82;
    const starPulse = 2.9 + Math.sin(this.elapsed * 3.1) * 0.36;
    this.starHalo.scale.set(starPulse, starPulse, 1);

    this.wavingArmPivot.rotation.z = Math.sin(this.elapsed * 3.6) * 0.32;
    this.scarfTail.rotation.x = Math.sin(this.elapsed * 2.1) * 0.14;

    this.smokePuffs.forEach((p) => {
      const u = (this.elapsed * 0.18 + p.offset) % 1;
      p.sprite.position.y = 4.95 + u * 3.8;
      p.sprite.position.x = 1.18 + Math.sin(u * 4 + this.elapsed * 0.5) * 0.55 + u * 0.85;
      p.sprite.scale.setScalar(0.45 + u * 1.5);
      p.sprite.material.opacity = (1 - u) * 0.36;
    });

    this._updateSanta(dt);

    if (this.giftState === 'closed') {
      const bob = Math.sin(this.elapsed * 2.6) * 0.045;
      this.giftGroup.position.y = this.giftBaseY + Math.max(0, bob);
      this.giftGroup.rotation.y = Math.sin(this.elapsed * 0.85) * 0.10;
      this.giftGroup.rotation.z = 0;
      this.giftRing.scale.setScalar(1 + Math.sin(this.elapsed * 2.8) * 0.08);
      this.giftRing.material.opacity = 0.34 + Math.sin(this.elapsed * 2.8) * 0.14;
      this.giftInnerLight.intensity = 0.7 + Math.sin(this.elapsed * 3.5) * 0.35;
    } else if (this.giftState === 'anticipate') {
      // Suspense : le cadeau tremble, s'illumine fortement puis explose !
      this.anticipateTime += dt;
      const intensity = Math.min(1, this.anticipateTime / 1.15);
      const shake = Math.sin(this.elapsed * 38) * 0.08 * intensity;
      this.giftGroup.position.y = this.giftBaseY + intensity * 0.12;
      this.giftGroup.rotation.z = shake;
      this.giftInnerLight.intensity = 1.2 + intensity * 5.2;
      this.giftRing.scale.setScalar(1 + intensity * 0.48);
      this.giftRing.material.opacity = 0.45 + intensity * 0.48;
      if (this.anticipateTime >= 1.15) {
        this.giftGroup.rotation.z = 0;
        this._triggerActualBurst();
      }
    } else {
      this.openProgress = Math.min(1, this.openProgress + dt * 1.1);
      this.giftGroup.position.y = this.giftBaseY;

      // Vraie chute du couvercle avec gravité, rebond et repos au sol dans la neige !
      if (this.lidPhysics && this.lidPhysics.active && !this.lidPhysics.landed) {
        const lp = this.lidPhysics;
        lp.vy -= 12.8 * dt; // gravité réaliste
        this.giftLidGroup.position.x += lp.vx * dt;
        this.giftLidGroup.position.y += lp.vy * dt;
        this.giftLidGroup.position.z += lp.vz * dt;
        this.giftLidGroup.rotation.x += lp.rx * dt;
        this.giftLidGroup.rotation.y += lp.ry * dt;
        this.giftLidGroup.rotation.z += lp.rz * dt;

        // Hauteur locale du solenneigé à la position actuelle du couvercle
        const worldLidX = this.giftGroup.position.x + this.giftLidGroup.position.x;
        const worldLidZ = this.giftGroup.position.z + this.giftLidGroup.position.z;
        const localGroundY = terrainHeight(worldLidX, worldLidZ) - this.giftBaseY + 0.14;

        if (this.giftLidGroup.position.y <= localGroundY) {
          this.giftLidGroup.position.y = localGroundY;
          lp.bounces += 1;
          if (lp.bounces >= 2 || Math.abs(lp.vy) < 1.1) {
            // Posé naturellement dans la neige à côté du cadeau !
            lp.landed = true;
            this.giftLidGroup.rotation.x = THREE.MathUtils.clamp(this.giftLidGroup.rotation.x % (Math.PI * 2), -0.18, 0.18);
            this.giftLidGroup.rotation.z = THREE.MathUtils.clamp(this.giftLidGroup.rotation.z % (Math.PI * 2), -0.22, 0.22);
          } else {
            // Petit rebond réaliste amorti
            lp.vy = -lp.vy * 0.34;
            lp.vx *= 0.45;
            lp.vz *= 0.45;
            lp.rx *= 0.32;
            lp.ry *= 0.32;
            lp.rz *= 0.32;
          }
        }
      }

      this.giftInnerLight.intensity = 4.6 + Math.sin(this.elapsed * 6) * 0.9;
      this.giftBeamMat.opacity = Math.min(0.36, this.openProgress * 0.6) * (0.85 + Math.sin(this.elapsed * 4) * 0.15);
      this.giftBeam.rotation.y = this.elapsed * 0.6;
      this.giftRing.scale.setScalar(1.18 + Math.sin(this.elapsed * 3) * 0.1);
      this.giftRing.material.opacity = 0.68;
    }

    // Animation des étoiles du chemin lumineux reliant le Père Noël au cadeau
    if (this.guideGroup && this.guideGroup.visible && this.guideCurve) {
      this.guideTube.material.opacity = 0.25 + Math.sin(this.elapsed * 3.8) * 0.14;
      this.guideBeads.forEach((b) => {
        const u = (this.elapsed * 0.55 + b.offset) % 1;
        this.guideCurve.getPointAt(u, b.sprite.position);
        b.sprite.scale.setScalar(0.28 + Math.sin(u * Math.PI) * 0.24);
      });
    }

    const auraAttr = this.giftAura.geometry.attributes.position;
    for (let i = 0; i < auraAttr.count; i++) {
      let y = auraAttr.getY(i) + dt * (this.giftState === 'closed' ? 0.45 : 1.15);
      if (y > 3.2) y = 0.15;
      auraAttr.setY(i, y);
    }
    auraAttr.needsUpdate = true;

    for (let i = this.confetti.length - 1; i >= 0; i--) {
      const c = this.confetti[i];
      c.life += dt;
      c.vel.y -= 5.2 * dt;
      c.vel.multiplyScalar(Math.pow(0.68, dt));
      c.mesh.position.addScaledVector(c.vel, dt);
      c.mesh.rotation.x += c.rotVel.x * dt;
      c.mesh.rotation.y += c.rotVel.y * dt;
      c.mesh.rotation.z += c.rotVel.z * dt;
      if (c.mesh.position.y < 0.08) {
        c.mesh.position.y = 0.08;
        c.vel.set(0, 0, 0);
      }
      if (c.life > c.maxLife) {
        this.scene.remove(c.mesh);
        this.confetti.splice(i, 1);
      }
    }

    this.lanterns.forEach((l) => {
      if (!l.active) return;
      l.group.position.addScaledVector(l.vel, dt);
      l.group.position.x += Math.sin(this.elapsed * 1.1 + l.phase) * dt * 0.42;
      if (l.group.position.y > 22) {
        l.group.position.y = 2.2;
        l.group.position.x = (Math.random() - 0.5) * 10;
      }
    });

    // Fusées montantes avant chaque explosion !
    for (let i = this.rockets.length - 1; i >= 0; i--) {
      const r = this.rockets[i];
      r.age += dt;
      const p = Math.min(1, r.age / r.duration);
      const ease = 1 - Math.pow(1 - p, 2);
      r.sprite.position.y = THREE.MathUtils.lerp(r.startY, r.targetY, ease);
      r.sprite.position.x = r.startX + Math.sin(p * 14) * 0.18;
      if (p >= 1) {
        this.scene.remove(r.sprite);
        r.sprite.material.dispose();
        this.rockets.splice(i, 1);
        this._explodeFirework(r.startX, r.targetY, r.z, r.color, r.intensity);
      }
    }

    // Atténuer doucement le flash des explosions sur la neige
    if (this.fireworkFlashLight) {
      this.fireworkFlashLight.intensity *= Math.pow(0.06, dt);
    }

    if (this.giftState === 'opening' && this.revealTime >= this.nextFireworkAt) {
      this._launchFirework();
      this.nextFireworkAt = this.revealTime + 2.1 + Math.random() * 1.9;
    }
    for (let i = this.fireworks.length - 1; i >= 0; i--) {
      const fw = this.fireworks[i];
      fw.life += dt;
      const pAttr = fw.points.geometry.attributes.position;
      for (let j = 0; j < pAttr.count; j++) {
        const idx = j * 3;
        fw.vels[idx + 1] -= 2.4 * dt;
        pAttr.array[idx] += fw.vels[idx] * dt;
        pAttr.array[idx + 1] += fw.vels[idx + 1] * dt;
        pAttr.array[idx + 2] += fw.vels[idx + 2] * dt;
      }
      pAttr.needsUpdate = true;
      fw.mat.opacity = Math.max(0, 1 - fw.life / fw.maxLife);
      if (fw.life >= fw.maxLife) {
        this.scene.remove(fw.points);
        fw.points.geometry.dispose();
        fw.mat.dispose();
        this.fireworks.splice(i, 1);
      }
    }

    let sleighCycle = (this.elapsed * 0.042) % 1;
    if (typeof this.sleighProgressOverride === 'number') {
      this.sleighProgressOverride = Math.min(1, this.sleighProgressOverride + dt * 0.085);
      sleighCycle = this.sleighProgressOverride;
      if (this.sleighProgressOverride >= 1) this.sleighProgressOverride = undefined;
    }
    const sx = THREE.MathUtils.lerp(-34, 34, sleighCycle);
    const sy = 12.2 + Math.sin(sleighCycle * Math.PI) * 4.4 + Math.sin(this.elapsed * 2.2) * 0.25;
    const sz = -26 + Math.cos(sleighCycle * Math.PI) * 3.5;
    this.sleighGroup.position.set(sx, sy, sz);
    this.sleighGroup.rotation.z = Math.cos(sleighCycle * Math.PI) * 0.14;
    this.reindeerPivots.forEach((r, idx) => {
      r.position.y = 0.2 + Math.sin(this.elapsed * 6.5 + idx * 1.1) * 0.16;
      r.rotation.z = Math.cos(this.elapsed * 6.5 + idx * 1.1) * 0.12;
    });

    const snowAttr = this.snowPoints.geometry.attributes.position;
    for (let i = 0; i < snowAttr.count; i++) {
      let y = snowAttr.getY(i) - this.snowSpeeds[i] * dt;
      let x = snowAttr.getX(i) + Math.sin(this.elapsed * 0.8 + this.snowDrift[i]) * 0.35 * dt;
      if (y < -0.2) {
        y = 22;
        x = (Math.random() - 0.5) * 46;
      }
      snowAttr.setY(i, y);
      snowAttr.setX(i, x);
    }
    snowAttr.needsUpdate = true;

    this._updateCamera(dt);
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.disposed = true;
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('mousemove', this._onPointerMove);
    window.removeEventListener('touchmove', this._onPointerMove);
    window.removeEventListener('mousedown', this._onPointerDown);
    window.removeEventListener('touchstart', this._onPointerDown);
    window.removeEventListener('mouseup', this._onPointerUp);
    window.removeEventListener('touchend', this._onPointerUp);
    window.removeEventListener('wheel', this._onWheel);
    window.removeEventListener('contextmenu', this._onContextMenu);
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    this.renderer.dispose();
  }
}
