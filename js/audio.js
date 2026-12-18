/* ============================================================
   Musiques de Noël modernes & chaleureuses (Web Audio API)
   - Zéro voix IA robotique ! Carillon d'accueil authentique
     + lecture auto de ./assets/pere-noel.mp3 si tu ajoutes ta vraie voix
   - 5 ambiances : Noël Pop Moderne, Douceur Lo-Fi, Douce Nuit,
     We Wish You a Merry Christmas & Jingle Bells
   ============================================================ */

const NOTE_FREQ = {
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.00, Ab4: 415.30, A4: 440.00, Bb4: 466.16, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, A5: 880.00, B5: 987.77,
  C6: 1046.50, D6: 1174.66, E6: 1318.51, G6: 1567.98,
};

// Accords riches pour donner un vrai son moderne (piano électrique / pad chaud)
const CHORDS = {
  Cmaj7: ['C3', 'E4', 'G4', 'B4'],
  Am7:   ['A3', 'C4', 'E4', 'G4'],
  Fmaj7: ['F3', 'A4', 'C5', 'E5'],
  G6:    ['G3', 'B4', 'D5', 'E5'],
  G:     ['G3', 'B4', 'D5'],
  C:     ['C3', 'E4', 'G4'],
  F:     ['F3', 'A4', 'C5'],
  Dm7:   ['D3', 'F4', 'A4', 'C5'],
  Em7:   ['E3', 'G4', 'B4', 'D5'],
  D7:    ['D3', 'Fs4', 'A4', 'C5'],
};

// [note, beats, accord, kick?, bell?]
const SONGS = {
  pop: {
    tempo: 0.25,
    style: 'pop',
    notes: [
      ['G5', 1, 'Cmaj7', 1, 1], ['E5', 0.5], ['G5', 0.5], ['C6', 1.5, null, 0, 1], ['B5', 0.5],
      ['A5', 1, 'Am7', 1, 1], ['E5', 1], ['G5', 1, null, 1, 0], ['E5', 1],
      ['F5', 1, 'Fmaj7', 1, 1], ['A5', 0.5], ['G5', 0.5], ['F5', 1], ['E5', 1, null, 1, 0],
      ['D5', 1.5, 'G6', 1, 1], ['G5', 0.5], ['E5', 1], ['D5', 1, null, 0, 1],
      ['E5', 1, 'Cmaj7', 1, 1], ['G5', 1], ['C6', 1, null, 1, 1], ['D6', 1],
      ['C6', 1, 'Am7', 1, 1], ['B5', 0.5], ['A5', 0.5], ['G5', 2, null, 1, 0],
      ['A5', 1, 'Fmaj7', 1, 1], ['F5', 1], ['D5', 1, 'Dm7', 1, 0], ['G5', 1, 'G6', 0, 1],
      ['C5', 3, 'Cmaj7', 1, 1], [null, 1],
    ],
  },
  lofi: {
    tempo: 0.36,
    style: 'lofi',
    notes: [
      ['E5', 1.5, 'Cmaj7', 1, 0], ['G5', 0.5], ['B5', 1.5], ['A5', 0.5],
      ['G5', 2, 'Am7', 0, 1], ['E5', 1, null, 1, 0], ['D5', 1],
      ['C5', 1.5, 'Fmaj7', 1, 0], ['E5', 0.5], ['A5', 1.5], ['G5', 0.5],
      ['E5', 2, 'Em7', 0, 0], ['D5', 2, 'G6', 1, 1],
      ['E5', 1.5, 'Dm7', 1, 0], ['F5', 0.5], ['A5', 1], ['G5', 1],
      ['F5', 1.5, 'G6', 0, 1], ['E5', 0.5], ['D5', 2],
      ['C5', 2, 'Cmaj7', 1, 0], [null, 2],
    ],
  },
  wish: {
    tempo: 0.39,
    style: 'classic',
    notes: [
      ['D5', 1, 'G', 0, 1], ['G5', 1], ['G5', 0.5], ['A5', 0.5], ['G5', 0.5], ['Fs5', 0.5],
      ['E5', 1, 'C', 0, 1], ['E5', 1], ['E5', 1],
      ['A5', 1, 'Am7', 0, 1], ['A5', 0.5], ['B5', 0.5], ['A5', 0.5], ['G5', 0.5],
      ['Fs5', 1, 'D7', 0, 1], ['D5', 1], ['D5', 1],
      ['B5', 1, 'G', 0, 1], ['B5', 0.5], ['C6', 0.5], ['B5', 0.5], ['A5', 0.5],
      ['G5', 1, 'Em7', 0, 1], ['E5', 1], ['D5', 0.5], ['D5', 0.5],
      ['E5', 1, 'C', 0, 1], ['A5', 1, 'D7', 0, 1], ['Fs5', 1], ['G5', 2.2, 'G', 0, 1],
      [null, 0.7],
    ],
  },
  jingle: {
    tempo: 0.32,
    style: 'pop',
    notes: [
      ['E5', 1, 'C', 1, 1], ['E5', 1], ['E5', 2, null, 1, 1],
      ['E5', 1, 'C', 1, 1], ['E5', 1], ['E5', 2, null, 1, 1],
      ['E5', 1, 'C', 1, 1], ['G5', 1], ['C5', 1.4], ['D5', 0.6], ['E5', 3, 'Cmaj7', 1, 1], [null, 0.7],
      ['F5', 1, 'F', 1, 1], ['F5', 1], ['F5', 1.4], ['F5', 0.6],
      ['F5', 1, 'C', 1, 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
      ['E5', 1, 'G', 1, 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2, 'G6', 1, 1], ['G5', 2],
      ['E5', 1, 'C', 1, 1], ['E5', 1], ['E5', 2, null, 1, 1],
      ['E5', 1, 'C', 1, 1], ['E5', 1], ['E5', 2, null, 1, 1],
      ['E5', 1, 'C', 1, 1], ['G5', 1], ['C5', 1.4], ['D5', 0.6], ['E5', 3, 'Cmaj7', 1, 1], [null, 0.7],
      ['F5', 1, 'F', 1, 1], ['F5', 1], ['F5', 1.4], ['F5', 0.6],
      ['F5', 1, 'C', 1, 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
      ['G5', 1, 'G6', 1, 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 3.2, 'Cmaj7', 1, 1], [null, 0.7],
    ],
  },
  silent: {
    tempo: 0.48,
    style: 'classic',
    notes: [
      ['G5', 1.5, 'C', 0, 0], ['A5', 0.5], ['G5', 1], ['E5', 3],
      ['G5', 1.5, 'C', 0, 0], ['A5', 0.5], ['G5', 1], ['E5', 3],
      ['D6', 2, 'G6', 0, 1], ['D6', 1], ['B5', 3],
      ['C6', 2, 'C', 0, 1], ['C6', 1], ['G5', 3],
      ['A5', 2, 'F', 0, 0], ['A5', 1], ['C6', 1.5], ['B5', 0.5], ['A5', 1],
      ['G5', 1.5, 'C', 0, 0], ['A5', 0.5], ['G5', 1], ['E5', 3],
      ['D6', 2, 'G6', 0, 1], ['D6', 1], ['F6', 1.5], ['D6', 0.5], ['B5', 1],
      ['C6', 3, 'C', 0, 1], ['G5', 2], ['E5', 1], ['C5', 3],
    ],
  },
};
// Petite note manquante F6 pour Douce Nuit
NOTE_FREQ.F6 = 1396.91;

export class MusicBoxAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.noiseBuffer = null;
    this.muted = false;
    this.playing = false;
    this.songName = 'pop';
    this.mode = 'welcome';
    this.isSpeaking = false;
    this._timer = null;
    this._step = 0;
    this._transcriptTimer = null;
    this._cachedFrVoice = null;

    // Précharger la liste des voix françaises dès qu'elles sont prêtes (mobile & Chrome)
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const pickVoice = () => {
        try {
          const voices = window.speechSynthesis.getVoices() || [];
          const frVoices = voices.filter((v) => /^fr/i.test(v.lang));
          this._cachedFrVoice =
            frVoices.find((v) => /natural|online.*(henri|remy|paul|denise|vivienne)/i.test(v.name)) ||
            frVoices.find((v) => /google français/i.test(v.name)) ||
            frVoices.find((v) => /thomas|paul|henri|nicolas|daniel|alain|male|homme/i.test(v.name)) ||
            frVoices[0] ||
            null;
        } catch {
          this._cachedFrVoice = null;
        }
      };
      pickVoice();
      if (typeof window.speechSynthesis.addEventListener === 'function') {
        window.speechSynthesis.addEventListener('voiceschanged', pickVoice);
      } else {
        window.speechSynthesis.onvoiceschanged = pickVoice;
      }
    }
  }

  _ensureContext() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();

      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : this._targetMusicGain();
      this.master.connect(this.ctx.destination);

      const sr = this.ctx.sampleRate;
      const len = sr * 0.4;
      const buf = this.ctx.createBuffer(1, len, sr);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuffer = buf;
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx.state === 'running';
  }

  _targetMusicGain() {
    if (this.muted) return 0;
    if (this.isSpeaking) return 0.11;
    return this.mode === 'celebrate' ? 0.30 : 0.22;
  }

  _updateMusicDuck() {
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this._targetMusicGain(), this.ctx.currentTime, 0.18);
    }
  }

  _playBell(freq, duration = 0.85, gainScale = 1, when = null) {
    if (!this.ctx || !freq) return;
    const t = when ?? this.ctx.currentTime;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const g1 = this.ctx.createGain();
    const g2 = this.ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, t);
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, t);

    g1.gain.setValueAtTime(0.0001, t);
    g1.gain.exponentialRampToValueAtTime(0.28 * gainScale, t + 0.015);
    g1.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.42, duration * 2.1));

    g2.gain.setValueAtTime(0.0001, t);
    g2.gain.exponentialRampToValueAtTime(0.07 * gainScale, t + 0.01);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.26, duration * 1.1));

    osc1.connect(g1).connect(this.master);
    osc2.connect(g2).connect(this.master);
    osc1.start(t);
    osc2.start(t);
    const stopAt = t + Math.max(0.55, duration * 2.2);
    osc1.stop(stopAt);
    osc2.stop(stopAt);
  }

  /* Accords riches de piano électrique / pad chaud (son pop & lo-fi moderne) */
  _playChord(chordName, duration = 1.4, style = 'pop') {
    const notes = CHORDS[chordName];
    if (!this.ctx || !notes) return;
    const t = this.ctx.currentTime;
    const isLofi = style === 'lofi';

    notes.forEach((n, idx) => {
      const f = NOTE_FREQ[n];
      if (!f) return;
      const osc = this.ctx.createOscillator();
      const lp = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();

      osc.type = idx === 0 ? 'sine' : (isLofi ? 'triangle' : 'sine');
      osc.frequency.setValueAtTime(f, t);

      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(isLofi ? 950 : 1800, t);

      const peak = idx === 0 ? 0.14 : (isLofi ? 0.052 : 0.042);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(peak, t + (isLofi ? 0.06 : 0.025));
      g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.65, duration * 1.6));

      osc.connect(lp).connect(g).connect(this.master);
      osc.start(t);
      osc.stop(t + Math.max(0.75, duration * 1.7));
    });
  }

  /* Kick doux & moderne pour les pistes Pop / Lo-Fi */
  _playSoftKick(gainScale = 0.22) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(125, t);
    osc.frequency.exponentialRampToValueAtTime(42, t + 0.14);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(gainScale, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.20);
    osc.connect(g).connect(this.master);
    osc.start(t);
    osc.stop(t + 0.22);
  }

  _playSleighBell(when = null, gainScale = 0.085) {
    if (!this.ctx || !this.noiseBuffer) return;
    const t = when ?? this.ctx.currentTime;
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 6200;
    filter.Q.value = 3.2;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(gainScale, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);

    noise.connect(filter).connect(gain).connect(this.master);
    noise.start(t);
    noise.stop(t + 0.11);
  }

  /* ============================================================
     VOIX DU PÈRE NOËL (appel SYNCHRONE pour fonctionner sur mobile
     & GitHub Pages sans être bloqué par iOS Safari / Android Chrome !)
     ============================================================ */
  stopSpeech() {
    clearInterval(this._transcriptTimer);
    this._transcriptTimer = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignorer
      }
    }
    this.isSpeaking = false;
    this._updateMusicDuck();
  }

  _speakWithBestFrenchVoice(text, { startReveal, onProgress, onEnd }) {
    if (this.muted || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      startReveal(90);
      setTimeout(() => {
        if (typeof onProgress === 'function') onProgress(text, true);
        if (typeof onEnd === 'function') onEnd(false);
      }, Math.min(2600, text.split(/\s+/).length * 95 + 200));
      return false;
    }

    try {
      const synth = window.speechSynthesis;
      if (synth.paused) synth.resume();

      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'fr-FR';
      utter.pitch = 0.90;
      utter.rate = 0.96;
      utter.volume = 1.0;

      // Utiliser la voix mise en cache ou relire immédiatement la liste disponible
      let voice = this._cachedFrVoice;
      if (!voice && synth.getVoices) {
        const frVoices = (synth.getVoices() || []).filter((v) => /^fr/i.test(v.lang));
        voice =
          frVoices.find((v) => /natural|online.*(henri|remy|paul|denise|vivienne)/i.test(v.name)) ||
          frVoices.find((v) => /google français/i.test(v.name)) ||
          frVoices.find((v) => /thomas|paul|henri|nicolas|daniel|alain|male|homme/i.test(v.name)) ||
          frVoices[0] ||
          null;
        if (voice) this._cachedFrVoice = voice;
      }
      if (voice) utter.voice = voice;

      let gotBoundary = false;
      let started = false;

      // Sécurité si le navigateur bloque silencieusement speechSynthesis sans onstart/onerror
      const startWatchdog = setTimeout(() => {
        if (!started && typeof onProgress === 'function') {
          startReveal(95);
        }
      }, 900);

      utter.onstart = () => {
        started = true;
        clearTimeout(startWatchdog);
        this.isSpeaking = true;
        this._updateMusicDuck();
        startReveal(255);
      };
      utter.onboundary = (ev) => {
        if (ev.name === 'word' && typeof ev.charIndex === 'number') {
          if (!gotBoundary) {
            gotBoundary = true;
            clearInterval(this._transcriptTimer);
          }
          const upto = text.slice(0, ev.charIndex + (ev.charLength || 12));
          if (typeof onProgress === 'function') onProgress(upto.trim(), false);
        }
      };
      utter.onend = () => {
        clearTimeout(startWatchdog);
        clearInterval(this._transcriptTimer);
        this.isSpeaking = false;
        this._updateMusicDuck();
        if (typeof onProgress === 'function') onProgress(text, true);
        if (typeof onEnd === 'function') onEnd(true);
      };
      utter.onerror = () => {
        clearTimeout(startWatchdog);
        clearInterval(this._transcriptTimer);
        this.isSpeaking = false;
        this._updateMusicDuck();
        if (typeof onProgress === 'function') onProgress(text, true);
        if (typeof onEnd === 'function') onEnd(false);
      };

      // Conserver une référence pour éviter le garbage-collection anticipé sous Chrome !
      this._currentUtterance = utter;
      synth.speak(utter);
      return true;
    } catch {
      startReveal(90);
      return false;
    }
  }

  speakSantaMessage(text, { onProgress, onEnd } = {}) {
    this.stopSpeech();
    if (!text) return false;

    const words = text.split(/\s+/).filter(Boolean);
    let shown = 0;
    const startReveal = (msPerWord = 240) => {
      clearInterval(this._transcriptTimer);
      this._transcriptTimer = setInterval(() => {
        shown = Math.min(words.length, shown + 1);
        if (typeof onProgress === 'function') {
          onProgress(words.slice(0, shown).join(' '), shown >= words.length);
        }
        if (shown >= words.length) {
          clearInterval(this._transcriptTimer);
          this._transcriptTimer = null;
        }
      }, msPerWord);
    };

    if (!this.muted) {
      this.playWelcomeChime();
    }

    // Appel SYNCHRONE (zéro requête 404 pere-noel.mp3 qui cassait le geste utilisateur mobile !)
    return this._speakWithBestFrenchVoice(text, { startReveal, onProgress, onEnd });
  }

  /* Petits sons joyeux pour le mini-jeu de Noël */
  playCatchGift() {
    if (this.muted) return;
    this._ensureContext();
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    this._playBell(NOTE_FREQ.G5, 0.22, 0.55, now);
    this._playBell(NOTE_FREQ.C6, 0.30, 0.62, now + 0.06);
  }

  playCatchStar() {
    if (this.muted) return;
    this._ensureContext();
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    [NOTE_FREQ.C5, NOTE_FREQ.E5, NOTE_FREQ.G5, NOTE_FREQ.C6, NOTE_FREQ.E6].forEach((f, i) => {
      this._playBell(f, 0.32, 0.52, now + i * 0.045);
    });
    this._playSleighBell(now, 0.14);
  }

  playOops() {
    if (this.muted) return;
    this._ensureContext();
    if (!this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220, t);
    osc.frequency.exponentialRampToValueAtTime(110, t + 0.24);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.22, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    osc.connect(g).connect(this.master);
    osc.start(t);
    osc.stop(t + 0.3);
  }

  playGiftAnticipation() {
    if (this.muted) return;
    this._ensureContext();
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    [523.25, 587.33, 659.25, 783.99, 880, 1046.5].forEach((f, idx) => {
      this._playBell(f, 0.35, 0.25 + idx * 0.08, now + idx * 0.12);
    });
    this._playSleighBell(now + 0.25, 0.12);
    this._playSleighBell(now + 0.52, 0.16);
    this._playSleighBell(now + 0.78, 0.20);
  }

  playWelcomeChime() {
    if (this.muted || this.songName === 'none') return;
    this._ensureContext();
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    this._playSleighBell(now, 0.14);
    this._playSleighBell(now + 0.18, 0.11);
    [NOTE_FREQ.C5, NOTE_FREQ.E5, NOTE_FREQ.G5, NOTE_FREQ.C6].forEach((f, i) => {
      this._playBell(f, 0.6, 0.42, now + i * 0.085);
    });
  }

  playOpenSparkle() {
    if (this.muted) return;
    this._ensureContext();
    if (!this.ctx) return;
    this.mode = 'celebrate';
    this._updateMusicDuck();
    const now = this.ctx.currentTime;
    this._playSleighBell(now, 0.18);
    this._playSleighBell(now + 0.15, 0.15);
    [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98].forEach((freq, i) => {
      this._playBell(freq, 0.95, 0.75, now + i * 0.07);
    });
  }

  setSong(name) {
    this.songName = name && (SONGS[name] || name === 'none') ? name : 'pop';
    if (this.songName === 'none') {
      this.stop();
      return;
    }
    this._step = 0;
  }

  start(songName, mode = 'welcome') {
    if (songName) this.setSong(songName);
    this.mode = mode;
    if (this.songName === 'none' || this.muted) return false;
    this._ensureContext();
    this._updateMusicDuck();
    if (this.playing) return true;
    this.playing = true;
    this._scheduleNext();
    return this.ctx && this.ctx.state === 'running';
  }

  _scheduleNext() {
    if (!this.playing) return;
    const song = SONGS[this.songName] || SONGS.pop;
    const [note, beats, chordName, kick, bell] = song.notes[this._step % song.notes.length];
    const dur = beats * song.tempo;

    if (!this.muted && this.ctx && this.ctx.state === 'running') {
      if (chordName) {
        this._playChord(chordName, dur * 2.3, song.style);
      }
      if (kick && (song.style === 'pop' || song.style === 'lofi')) {
        this._playSoftKick(song.style === 'lofi' ? 0.16 : 0.22);
      }
      if (note && NOTE_FREQ[note]) {
        const vol = this.mode === 'celebrate' ? 0.88 : 0.70;
        this._playBell(NOTE_FREQ[note], dur, vol);
      }
      if (bell && (song.style === 'pop' || this.mode === 'celebrate')) {
        this._playSleighBell(null, this.mode === 'celebrate' ? 0.07 : 0.048);
      }
    }

    this._step = (this._step + 1) % song.notes.length;
    this._timer = setTimeout(() => this._scheduleNext(), dur * 1000);
  }

  stop() {
    this.playing = false;
    if (this._timer) {
      clearTimeout(this._timer);
      this._timer = null;
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) this.stopSpeech();
    this._updateMusicDuck();
    if (!this.muted && !this.playing && this.songName !== 'none') {
      this.start(this.songName, this.mode);
    }
    return this.muted;
  }
}
