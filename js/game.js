/* ============================================================
   Mini-jeu de Noël Deluxe : « La Hotte Magique ! »
   - Décoré avec les vraies images (hotte rouge & cadeaux dorés,
     guirlandes enneigées, vrai Père Noël tirant son traîneau)
   - Power-ups (Aimant 6s, Bonnet bonus vie), niveaux, combos x5,
     tremblement d'écran, squash & stretch, ultra fluide sur mobile !
   ============================================================ */

const BEST_SCORE_KEY = 'noel_magique_game_best';

function loadImage(src) {
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
  return img;
}

export class ChristmasGiftGame {
  constructor(canvas, callbacks = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.cb = callbacks;

    // Vraies images décoratives WebP ultra-légères (préchargées dès le démarrage)
    this.imgSack = loadImage('./assets/santa-sack.webp');
    this.imgHat = loadImage('./assets/santa-hat.webp');
    this.imgFrameTop = loadImage('./assets/frame-top.webp');
    this.imgFrameBottom = loadImage('./assets/frame-bottom.webp');
    this.imgSantaWalk = loadImage('./assets/santa-sled-real.webp');

    this.running = false;
    this.rafId = null;
    this.lastTime = 0;

    this.width = 800;
    this.height = 600;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.score = 0;
    this.bestScore = this._loadBest();
    this.lives = 3;
    this.combo = 0;
    this.level = 1;
    this.magnetTime = 0;
    this.timeElapsed = 0;
    this.spawnTimer = 0;
    this.shakeTime = 0;
    this.shakeMag = 0;
    this.flashAlpha = 0;
    this.flashColor = '#ffffff';
    this.walkerX = -180;

    this.player = {
      x: 400,
      targetX: 400,
      prevX: 400,
      y: 500,
      w: 102,
      h: 90,
      tilt: 0,
      bounce: 0,
    };
    this.keys = new Set();

    this.items = [];
    this.particles = [];
    this.popups = [];
    this.trail = [];
    this.stars = [];
    this.snow = [];
    this.pines = [];

    for (let i = 0; i < 48; i++) {
      this.stars.push({
        x: Math.random(),
        y: Math.random() * 0.65,
        r: 0.7 + Math.random() * 1.8,
        p: Math.random() * Math.PI * 2,
      });
    }
    for (let i = 0; i < 72; i++) {
      this.snow.push({
        x: Math.random(),
        y: Math.random(),
        r: 1 + Math.random() * 2.6,
        s: 0.04 + Math.random() * 0.09,
        d: Math.random() * Math.PI * 2,
      });
    }
    for (let i = 0; i < 11; i++) {
      this.pines.push({
        x: i / 10,
        h: 46 + (i % 3) * 22 + Math.random() * 18,
        w: 30 + (i % 3) * 10,
      });
    }

    this._onResize = () => this.resize();
    this._onMove = (e) => {
      if (!this.running) return;
      const rect = this.canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const pad = Math.max(46, this.player.w * 0.45);
      this.player.targetX = Math.max(pad, Math.min(this.width - pad, clientX - rect.left));
    };
    this._onKeyDown = (e) => {
      if (!this.running) return;
      const k = e.key.toLowerCase();
      if (['arrowleft', 'arrowright', 'a', 'q', 'd'].includes(k)) {
        this.keys.add(k);
      }
    };
    this._onKeyUp = (e) => this.keys.delete(e.key.toLowerCase());
  }

  _loadBest() {
    try {
      return Number(localStorage.getItem(BEST_SCORE_KEY) || 0) || 0;
    } catch {
      return 0;
    }
  }

  _saveBest(val) {
    try {
      localStorage.setItem(BEST_SCORE_KEY, String(val));
    } catch {
      // Ignorer
    }
  }

  resize() {
    if (!this.canvas || !this.canvas.parentElement) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.width = Math.max(280, rect.width);
    this.height = Math.max(300, rect.height);
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    // Adapter la taille de la hotte sur petits téléphones !
    const isNarrow = this.width < 460;
    this.player.w = isNarrow ? 78 : 102;
    this.player.h = isNarrow ? 70 : 90;
    this.player.y = this.height - (isNarrow ? 64 : 74);

    const pad = Math.max(42, this.player.w * 0.45);
    this.player.x = Math.max(pad, Math.min(this.width - pad, this.player.x || this.width / 2));
    this.player.targetX = Math.max(pad, Math.min(this.width - pad, this.player.targetX || this.width / 2));
  }

  start() {
    this.resize();
    this.score = 0;
    this.lives = 3;
    this.combo = 0;
    this.level = 1;
    this.magnetTime = 0;
    this.timeElapsed = 0;
    this.spawnTimer = 0.22;
    this.shakeTime = 0;
    this.flashAlpha = 0;
    this.walkerX = -220;
    this.items = [];
    this.particles = [];
    this.popups = [];
    this.trail = [];
    this.player.x = this.width / 2;
    this.player.targetX = this.width / 2;
    this.player.prevX = this.width / 2;
    this.player.tilt = 0;
    this.player.bounce = 0;

    if (!this.running) {
      this.running = true;
      window.addEventListener('resize', this._onResize);
      this.canvas.addEventListener('mousemove', this._onMove);
      this.canvas.addEventListener('touchmove', this._onMove, { passive: true });
      this.canvas.addEventListener('touchstart', this._onMove, { passive: true });
      window.addEventListener('keydown', this._onKeyDown);
      window.addEventListener('keyup', this._onKeyUp);
    }

    this._emitHud();
    this.lastTime = performance.now();
    cancelAnimationFrame(this.rafId);
    const loop = (now) => {
      if (!this.running) return;
      const dt = Math.min(0.05, (now - this.lastTime) / 1000);
      this.lastTime = now;
      this._update(dt);
      this._draw();
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this._onResize);
    this.canvas.removeEventListener('mousemove', this._onMove);
    this.canvas.removeEventListener('touchmove', this._onMove);
    this.canvas.removeEventListener('touchstart', this._onMove);
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    this.keys.clear();
  }

  _emitHud() {
    if (typeof this.cb.onHud === 'function') {
      this.cb.onHud({
        score: this.score,
        best: this.bestScore,
        lives: this.lives,
        combo: this.combo,
        level: this.level,
        magnet: this.magnetTime > 0,
      });
    }
  }

  _spawnItem() {
    const r = Math.random();
    const diff = 1 + (this.level - 1) * 0.14 + Math.min(0.9, this.timeElapsed * 0.015);
    const isNarrow = this.width < 460;
    const baseScale = isNarrow ? 0.88 : 1.0;

    let type = 'gift';
    let color = ['#e63946', '#2a9d8f', '#f4a261', '#3b82f6', '#b5179e'][Math.floor(Math.random() * 5)];
    let points = 10;
    let speed = (155 + Math.random() * 65) * diff;
    let size = 36 * baseScale;

    const coalChance = 0.19 + Math.min(0.16, (this.level - 1) * 0.025);
    if (r < coalChance) {
      type = 'coal';
      color = '#1f2937';
      points = 0;
      speed = (185 + Math.random() * 75) * diff;
      size = 33 * baseScale;
    } else if (r > 0.945 && this.magnetTime <= 0.5) {
      type = 'magnet';
      color = '#72efdd';
      points = 20;
      speed = (175 + Math.random() * 40) * diff;
      size = 34 * baseScale;
    } else if (r > 0.905) {
      type = 'hat';
      color = '#ff4d6d';
      points = 40;
      speed = (165 + Math.random() * 45) * diff;
      size = 40 * baseScale;
    } else if (r > 0.81) {
      type = 'star';
      color = '#ffd166';
      points = 25;
      speed = (210 + Math.random() * 55) * diff;
      size = 34 * baseScale;
    } else if (r > 0.68) {
      type = 'candy';
      color = '#ff5a5f';
      points = 15;
      speed = (175 + Math.random() * 55) * diff;
      size = 32 * baseScale;
    }

    this.items.push({
      type,
      color,
      points,
      size,
      x: 32 + Math.random() * (this.width - 64),
      y: -44,
      vx: (Math.random() - 0.5) * 32,
      vy: speed,
      rot: (Math.random() - 0.5) * 0.6,
      rotVel: (Math.random() - 0.5) * 2.4,
      wobbleSeed: Math.random() * Math.PI * 2,
    });
  }

  _burst(x, y, color, count = 14) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 60 + Math.random() * 170;
      this.particles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 55,
        color,
        life: 0,
        maxLife: 0.45 + Math.random() * 0.3,
        r: 2.4 + Math.random() * 3.8,
        spark: i % 3 === 0,
      });
    }
  }

  _popup(x, y, text, color = '#ffe596', big = false) {
    this.popups.push({ x, y, text, color, big, life: 0, maxLife: big ? 1.15 : 0.85 });
  }

  _triggerShake(mag = 8, duration = 0.25) {
    this.shakeMag = mag;
    this.shakeTime = duration;
  }

  _update(dt) {
    this.timeElapsed += dt;

    // Clavier fluide
    const keySpeed = 540 * dt;
    const pad = Math.max(42, this.player.w * 0.45);
    if (this.keys.has('arrowleft') || this.keys.has('a') || this.keys.has('q')) {
      this.player.targetX -= keySpeed;
    }
    if (this.keys.has('arrowright') || this.keys.has('d')) {
      this.player.targetX += keySpeed;
    }
    this.player.targetX = Math.max(pad, Math.min(this.width - pad, this.player.targetX));

    this.player.prevX = this.player.x;
    this.player.x += (this.player.targetX - this.player.x) * Math.min(1, dt * 16);
    const velX = (this.player.x - this.player.prevX) / Math.max(0.001, dt);
    this.player.tilt += (Math.max(-0.22, Math.min(0.22, velX * 0.0005)) - this.player.tilt) * Math.min(1, dt * 12);
    this.player.bounce = Math.max(0, this.player.bounce - dt * 5.2);

    // Poussière dorée magique qui suit la hotte
    if (Math.abs(velX) > 45 || this.magnetTime > 0) {
      this.trail.push({
        x: this.player.x + (Math.random() - 0.5) * this.player.w * 0.6,
        y: this.player.y + 18 + (Math.random() - 0.5) * 14,
        r: 2 + Math.random() * 3.5,
        life: 0,
        maxLife: 0.42,
        color: this.magnetTime > 0 ? '#72efdd' : '#ffe285',
      });
    }

    // Père Noël tirant son vrai traîneau sur la colline en fond !
    this.walkerX += (36 + this.level * 5) * dt;
    if (this.walkerX > this.width + 210) this.walkerX = -220;

    // Timers effets
    if (this.shakeTime > 0) this.shakeTime = Math.max(0, this.shakeTime - dt);
    if (this.flashAlpha > 0) this.flashAlpha = Math.max(0, this.flashAlpha - dt * 2.2);
    if (this.magnetTime > 0) {
      const prevSec = Math.ceil(this.magnetTime);
      this.magnetTime = Math.max(0, this.magnetTime - dt);
      if (Math.ceil(this.magnetTime) !== prevSec) this._emitHud();
    }

    // Niveau dynamique tous les 120 pts !
    const newLevel = 1 + Math.floor(this.score / 120);
    if (newLevel > this.level) {
      this.level = newLevel;
      this.flashColor = '#ffe596';
      this.flashAlpha = 0.25;
      this._popup(this.width / 2, this.height * 0.42, `✨ NIVEAU ${this.level} ! ✨`, '#ffe285', true);
      if (typeof this.cb.onStar === 'function') this.cb.onStar();
      this._emitHud();
    }

    // Spawn des objets
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      this._spawnItem();
      // À partir du niveau 2, petit bonus de 2 cadeaux simultanés parfois !
      if (this.level >= 2 && Math.random() < 0.22) {
        this._spawnItem();
      }
      const baseInterval = Math.max(0.32, 0.88 - (this.level - 1) * 0.08 - this.timeElapsed * 0.008);
      this.spawnTimer = baseInterval + Math.random() * 0.20;
    }

    // Items tombants + attraction aimant
    const px = this.player.x;
    const py = this.player.y;
    const catchHalfW = this.player.w * 0.50;
    const catchTop = py - this.player.h * 0.46;
    const catchBot = py + this.player.h * 0.36;

    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i];

      if (this.magnetTime > 0 && it.type !== 'coal') {
        const dx = px - it.x;
        const dy = py - it.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 260 && dist > 10) {
          it.x += (dx / dist) * 320 * dt;
          it.y += (dy / dist) * 210 * dt;
        }
      }

      it.x += (it.vx + Math.sin(this.timeElapsed * 2.2 + it.wobbleSeed) * 18) * dt;
      it.x = Math.max(24, Math.min(this.width - 24, it.x));
      it.y += it.vy * dt;
      it.rot += it.rotVel * dt;

      if (
        it.y + it.size * 0.4 >= catchTop &&
        it.y - it.size * 0.4 <= catchBot &&
        Math.abs(it.x - px) <= catchHalfW + it.size * 0.38
      ) {
        this.items.splice(i, 1);

        if (it.type === 'coal') {
          this.lives -= 1;
          this.combo = 0;
          this.magnetTime = 0;
          this._triggerShake(10, 0.32);
          this.flashColor = '#ff4d4f';
          this.flashAlpha = 0.35;
          this._burst(it.x, it.y, '#ff6b6b', 20);
          this._popup(it.x, it.y - 14, 'Aïe ! -1 ❤️', '#ff8787', true);
          if (typeof this.cb.onOops === 'function') this.cb.onOops();
          this._emitHud();
          if (this.lives <= 0) {
            this._endGame();
            return;
          }
        } else if (it.type === 'magnet') {
          this.magnetTime = 6.0;
          this.player.bounce = 1;
          this._burst(it.x, it.y, '#72efdd', 20);
          this._popup(it.x, it.y - 16, '✨ AIMANT 6s !', '#72efdd', true);
          if (typeof this.cb.onStar === 'function') this.cb.onStar();
          this._emitHud();
        } else if (it.type === 'hat') {
          this.player.bounce = 1;
          if (this.lives < 3) {
            this.lives += 1;
            this._popup(it.x, it.y - 16, '+1 VIE ❤️', '#ff8fab', true);
          } else {
            this.score += 40;
            this._popup(it.x, it.y - 16, 'BONUS +40 !', '#ffe066', true);
          }
          if (this.score > this.bestScore) {
            this.bestScore = this.score;
            this._saveBest(this.bestScore);
          }
          this._burst(it.x, it.y, '#ff8fab', 22);
          if (typeof this.cb.onStar === 'function') this.cb.onStar();
          this._emitHud();
        } else {
          this.combo += 1;
          this.player.bounce = 0.85;
          const mult = Math.min(5, 1 + Math.floor(this.combo / 4));
          const gain = it.points * mult;
          this.score += gain;
          if (this.score > this.bestScore) {
            this.bestScore = this.score;
            this._saveBest(this.bestScore);
          }
          this._burst(it.x, it.y, it.type === 'star' ? '#ffe066' : it.color, it.type === 'star' ? 20 : 12);
          this._popup(
            it.x,
            it.y - 18,
            mult > 1 ? `+${gain} x${mult}` : `+${gain}`,
            it.type === 'star' ? '#ffe066' : '#a7f3d0',
            it.type === 'star'
          );
          if (it.type === 'star' && typeof this.cb.onStar === 'function') this.cb.onStar();
          else if (typeof this.cb.onCatch === 'function') this.cb.onCatch();
          this._emitHud();
        }
        continue;
      }

      if (it.y > this.height + 54) {
        if (it.type === 'gift') {
          this.combo = 0;
          this._emitHud();
        }
        this.items.splice(i, 1);
      }
    }

    // Neige douce
    this.snow.forEach((s) => {
      s.y += s.s * dt;
      s.x += Math.sin(this.timeElapsed * 1.1 + s.d) * 0.015 * dt;
      if (s.y > 1.02) { s.y = -0.02; s.x = Math.random(); }
    });

    // Trail
    for (let i = this.trail.length - 1; i >= 0; i--) {
      this.trail[i].life += dt;
      this.trail[i].y += 16 * dt;
      if (this.trail[i].life >= this.trail[i].maxLife) this.trail.splice(i, 1);
    }

    // Particules
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;
      p.vy += 290 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.life >= p.maxLife) this.particles.splice(i, 1);
    }

    // Textes flottants
    for (let i = this.popups.length - 1; i >= 0; i--) {
      const pop = this.popups[i];
      pop.life += dt;
      pop.y -= (pop.big ? 36 : 52) * dt;
      if (pop.life >= pop.maxLife) this.popups.splice(i, 1);
    }
  }

  _endGame() {
    this.stop();
    if (typeof this.cb.onGameOver === 'function') {
      this.cb.onGameOver({ score: this.score, best: this.bestScore, level: this.level });
    }
  }

  _draw() {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    ctx.save();
    if (this.shakeTime > 0) {
      const sx = (Math.random() - 0.5) * this.shakeMag * 2;
      const sy = (Math.random() - 0.5) * this.shakeMag * 2;
      ctx.translate(sx, sy);
    }

    // Ciel de nuit polaire + lueur d'aurore discrète
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#040b1a');
    sky.addColorStop(0.55, '#0f284c');
    sky.addColorStop(1, '#1e426c');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Ruban d'aurore boréale douce
    const aur = ctx.createLinearGradient(0, h * 0.14, w, h * 0.42);
    aur.addColorStop(0, 'rgba(36, 230, 164, 0)');
    aur.addColorStop(0.42, 'rgba(36, 230, 164, 0.13)');
    aur.addColorStop(0.7, 'rgba(246, 201, 108, 0.11)');
    aur.addColorStop(1, 'rgba(36, 230, 164, 0)');
    ctx.fillStyle = aur;
    ctx.fillRect(0, h * 0.08, w, h * 0.38);

    // Étoiles scintillantes
    this.stars.forEach((s) => {
      const a = 0.35 + 0.6 * (Math.sin(this.timeElapsed * 2.5 + s.p) * 0.5 + 0.5);
      ctx.fillStyle = `rgba(255, 248, 224, ${a})`;
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Pleine lune douce
    const mx = w * 0.80;
    const my = h * 0.22;
    const moonGlow = ctx.createRadialGradient(mx, my, 8, mx, my, 72);
    moonGlow.addColorStop(0, 'rgba(255, 247, 214, 0.92)');
    moonGlow.addColorStop(0.32, 'rgba(255, 240, 195, 0.30)');
    moonGlow.addColorStop(1, 'rgba(255, 240, 195, 0)');
    ctx.fillStyle = moonGlow;
    ctx.beginPath();
    ctx.arc(mx, my, 72, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff8e0';
    ctx.beginPath();
    ctx.arc(mx, my, 24, 0, Math.PI * 2);
    ctx.fill();

    // Silhouette de forêt de sapins en arrière-plan
    this.pines.forEach((p, idx) => {
      const px = p.x * w;
      const baseY = h - 42;
      ctx.fillStyle = idx % 2 === 0 ? '#0c2738' : '#103144';
      ctx.beginPath();
      ctx.moveTo(px, baseY - p.h);
      ctx.lineTo(px - p.w * 0.6, baseY);
      ctx.lineTo(px + p.w * 0.6, baseY);
      ctx.closePath();
      ctx.fill();
    });

    // Colline enneigée
    ctx.fillStyle = '#dde9f7';
    ctx.beginPath();
    ctx.ellipse(w * 0.25, h + 18, w * 0.62, 82, 0, Math.PI, 0, false);
    ctx.fill();
    ctx.fillStyle = '#eef5fd';
    ctx.beginPath();
    ctx.ellipse(w * 0.72, h + 20, w * 0.68, 76, 0, Math.PI, 0, false);
    ctx.fill();

    // VRAI Père Noël tirant son traîneau en promenade sur la neige en fond !
    if (this.imgSantaWalk.complete && this.imgSantaWalk.naturalWidth > 0) {
      const walkH = w < 460 ? 58 : 78;
      const walkW = walkH * (this.imgSantaWalk.naturalWidth / this.imgSantaWalk.naturalHeight);
      const bob = Math.abs(Math.sin(this.timeElapsed * 5.2)) * 3.5;
      ctx.save();
      ctx.globalAlpha = 0.88;
      ctx.drawImage(this.imgSantaWalk, this.walkerX, h - walkH - 36 - bob, walkW, walkH);
      ctx.restore();
    }

    // Neige atmosphérique
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    this.snow.forEach((s) => {
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Trail lumineux derrière la hotte
    this.trail.forEach((tr) => {
      const a = 1 - tr.life / tr.maxLife;
      ctx.fillStyle = tr.color;
      ctx.globalAlpha = Math.max(0, a * 0.65);
      ctx.beginPath();
      ctx.arc(tr.x, tr.y, tr.r * a, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Objets tombants
    this.items.forEach((it) => {
      ctx.save();
      ctx.translate(it.x, it.y);
      ctx.rotate(it.rot);
      const half = it.size / 2;

      if (it.type === 'gift') {
        ctx.shadowColor = it.color;
        ctx.shadowBlur = 10;
        ctx.fillStyle = it.color;
        ctx.beginPath();
        ctx.roundRect(-half, -half, it.size, it.size, 7);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#ffd166';
        ctx.fillRect(-4, -half, 8, it.size);
        ctx.fillRect(-half, -4, it.size, 8);
        // Petit nœud doré en haut
        ctx.beginPath();
        ctx.arc(-5, -half, 4.5, 0, Math.PI * 2);
        ctx.arc(5, -half, 4.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (it.type === 'star') {
        ctx.fillStyle = '#ffe066';
        ctx.shadowColor = '#ffd166';
        ctx.shadowBlur = 16;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const rad = i % 2 === 0 ? half : half * 0.44;
          const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
          if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
          else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
        }
        ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0;
      } else if (it.type === 'hat' && this.imgHat.complete && this.imgHat.naturalWidth > 0) {
        ctx.shadowColor = '#ff8fab';
        ctx.shadowBlur = 14;
        ctx.drawImage(this.imgHat, -half * 1.15, -half, it.size * 1.15, it.size);
        ctx.shadowBlur = 0;
      } else if (it.type === 'magnet') {
        ctx.shadowColor = '#72efdd';
        ctx.shadowBlur = 14;
        ctx.fillStyle = 'rgba(14, 116, 144, 0.85)';
        ctx.beginPath();
        ctx.arc(0, 0, half * 0.92, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#72efdd';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.font = `${Math.round(it.size * 0.65)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🧲', 0, 1);
      } else if (it.type === 'candy') {
        ctx.font = `${Math.round(it.size)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🍬', 0, 2);
      } else {
        ctx.shadowColor = '#ff4d4f';
        ctx.shadowBlur = 10;
        ctx.fillStyle = '#1b202c';
        ctx.strokeStyle = '#ff6b6b';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(0, 0, half * 0.84, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#ff8787';
        ctx.font = 'bold 14px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('✕', 0, 1);
      }
      ctx.restore();
    });

    // Joueur : VRAIE HOTTE ROUGE & CADEAUX DORÉS avec squash & stretch + halo aimant !
    const { x, y, w: pw, h: ph, tilt, bounce } = this.player;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);

    if (this.magnetTime > 0) {
      const pulse = 1 + Math.sin(this.timeElapsed * 10) * 0.08;
      ctx.strokeStyle = 'rgba(114, 239, 221, 0.72)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, -4, pw * 0.68 * pulse, 0, Math.PI * 2);
      ctx.stroke();
    }

    const scaleX = 1 + bounce * 0.14;
    const scaleY = 1 - bounce * 0.10;
    ctx.scale(scaleX, scaleY);

    if (this.imgSack.complete && this.imgSack.naturalWidth > 0) {
      const ratio = this.imgSack.naturalWidth / this.imgSack.naturalHeight;
      const drawH = ph;
      const drawW = drawH * ratio;
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 8;
      ctx.drawImage(this.imgSack, -drawW / 2, -drawH / 2 - 4, drawW, drawH);
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
    } else {
      ctx.fillStyle = '#d9383a';
      ctx.beginPath();
      ctx.roundRect(-pw * 0.45, -24, pw * 0.9, 44, 14);
      ctx.fill();
    }
    ctx.restore();

    // Particules festives
    this.particles.forEach((p) => {
      const a = 1 - p.life / p.maxLife;
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, a);
      ctx.beginPath();
      if (p.spark) {
        ctx.rect(p.x - p.r, p.y - p.r * 0.5, p.r * 2, p.r);
      } else {
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      }
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Popups score / bonus
    this.popups.forEach((pop) => {
      const a = 1 - pop.life / pop.maxLife;
      ctx.globalAlpha = Math.max(0, a);
      ctx.font = `800 ${pop.big ? 21 : 17}px "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = 'center';
      ctx.strokeStyle = 'rgba(5, 13, 30, 0.85)';
      ctx.lineWidth = 4;
      ctx.strokeText(pop.text, pop.x, pop.y);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, pop.x, pop.y);
    });
    ctx.globalAlpha = 1;

    // Guirlandes enneigées réelles décorant le haut & le bas du jeu !
    if (this.imgFrameTop.complete && this.imgFrameTop.naturalWidth > 0) {
      const topH = Math.min(82, w * 0.16);
      ctx.save();
      ctx.globalAlpha = 0.90;
      ctx.drawImage(this.imgFrameTop, -6, -6, w + 12, topH);
      ctx.restore();
    }
    if (this.imgFrameBottom.complete && this.imgFrameBottom.naturalWidth > 0) {
      const botH = Math.min(72, w * 0.14);
      ctx.save();
      ctx.globalAlpha = 0.82;
      ctx.drawImage(this.imgFrameBottom, -6, h - botH + 10, w + 12, botH);
      ctx.restore();
    }

    // Flash lumineux subtil (niveau + ou choc)
    if (this.flashAlpha > 0) {
      ctx.fillStyle = this.flashColor;
      ctx.globalAlpha = this.flashAlpha;
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;
    }

    ctx.restore();
  }
}
