import { ChristmasScene } from './scene3d.js';
import { MusicBoxAudio } from './audio.js';
import { ChristmasGiftGame } from './game.js';
import {
  MESSAGE_PRESETS,
  buildSurpriseUrl,
  buildWhatsAppUrl,
  copyToClipboard,
  getSavedSenderName,
  parseSurpriseFromUrl,
  saveSenderName,
} from './share.js';

/* ============================================================
   Références DOM
   ============================================================ */
const $ = (id) => document.getElementById(id);

const canvas = $('scene-canvas');
const stageInvite = $('stage-invite');
const stageHome = $('stage-home');
const stageReveal = $('stage-reveal');

const inviteHeading = $('invite-heading');
const inviteFrom = $('invite-from');
const santaToName = $('santa-to-name');
const santaTranscript = $('santa-transcript');
const voiceDot = $('voice-dot');
const btnReplayVoice = $('btn-replay-voice');
const audioHint = $('audio-hint');
const inviteChain = $('invite-chain');
const inviteChainNum = $('invite-chain-num');

const revealTo = $('reveal-to');
const revealMsg = $('reveal-msg');
const revealFrom = $('reveal-from');
const revealChain = $('reveal-chain');
const revealChainNum = $('reveal-chain-num');

const creatorModal = $('creator-modal');
const creatorForm = $('creator-form');
const shareResult = $('share-result');
const inputFrom = $('input-from');
const inputTo = $('input-to');
const inputMsg = $('input-msg');
const msgCount = $('msg-count');
const selectMusic = $('select-music');
const creatorChainNote = $('creator-chain-note');
const creatorChainNum = $('creator-chain-num');

const generatedLinkInput = $('generated-link');
const shareToLabel = $('share-to-label');
const btnWhatsapp = $('btn-whatsapp');
const btnNativeShare = $('btn-native-share');

const audioIconOn = $('audio-icon-on');
const audioIconOff = $('audio-icon-off');
const btnCinemaExit = $('btn-cinema-exit');
const btnSkipShow = $('btn-skip-show');
const toastEl = $('toast');

/* ============================================================
   État applicatif
   ============================================================ */
const audio = new MusicBoxAudio();
let scene = null;
let currentTheme = 'tradition';
let activeSurprise = null; // Surprise actuellement affichée (si lien ouvert)
let latestGeneratedUrl = '';
let latestGeneratedPayload = null;
let revealTimeout = null;
let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2600);
}

function setTheme(themeName) {
  if (!['tradition', 'polaire', 'champagne'].includes(themeName)) return;
  currentTheme = themeName;
  document.body.dataset.theme = themeName;

  document.querySelectorAll('.theme-pill, .theme-opt').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.theme === themeName);
  });

  if (scene) scene.applyTheme(themeName);
}

function updateAudioIcons() {
  audioIconOn.classList.toggle('hidden', audio.muted);
  audioIconOff.classList.toggle('hidden', !audio.muted);
}

function setStage(stageName) {
  clearTimeout(revealTimeout);
  btnSkipShow.classList.add('hidden');
  stageInvite.classList.add('hidden');
  stageHome.classList.add('hidden');
  stageReveal.classList.add('hidden');
  stageInvite.classList.remove('stage-leaving');
  stageHome.classList.remove('stage-leaving');

  document.body.dataset.mode = stageName;
  if (stageName === 'invite') stageInvite.classList.remove('hidden');
  if (stageName === 'home') stageHome.classList.remove('hidden');
  if (stageName === 'reveal') stageReveal.classList.remove('hidden');

  if (scene) scene.setMode(stageName);
}

function formatGreeting(toName) {
  const clean = (toName || '').trim();
  if (!clean) return 'Joyeux Noël !';
  const lower = clean.toLowerCase();
  if (lower.startsWith('mon ') || lower.startsWith('ma ') || lower.startsWith('mes ') || lower.startsWith('tous ')) {
    return `Joyeux Noël à ${clean} !`;
  }
  return `Joyeux Noël ${clean} !`;
}

function getSantaSpeechLine(surprise) {
  const to = (surprise?.to || "l'ami").trim();
  const from = (surprise?.from || 'Un ami').trim();
  return `Ho Ho Ho ! Bienvenue ${to} ! J'ai inscrit ton prénom sur la plaque devant ma cabane. ${from} t'a préparé une merveilleuse surprise de Noël ! Appuie sur le bouton juste en dessous pour ouvrir ton cadeau !`;
}

function playSantaVoice(surprise = activeSurprise) {
  if (!surprise) return;
  const line = getSantaSpeechLine(surprise);
  if (santaTranscript) santaTranscript.textContent = '« … »';
  if (voiceDot) voiceDot.classList.add('speaking');
  if (scene) scene.setSantaSpeaking(true);

  audio.speakSantaMessage(line, {
    onProgress: (partial) => {
      if (santaTranscript) santaTranscript.textContent = `« ${partial} »`;
    },
    onEnd: () => {
      if (voiceDot) voiceDot.classList.remove('speaking');
      if (scene) scene.setSantaSpeaking(false);
    },
  });
}

function populateSurpriseUI(surprise) {
  activeSurprise = surprise;
  setTheme(surprise.theme);
  audio.setSong(surprise.music);

  const toClean = (surprise.to || 'toi').trim();
  inviteHeading.textContent = `Pour ${toClean}…`;
  if (santaToName) santaToName.textContent = toClean;
  if (inviteFrom) inviteFrom.textContent = surprise.from || 'Un ami';
  if (santaTranscript) {
    santaTranscript.textContent = `« ${getSantaSpeechLine(surprise)} »`;
  }
  if (scene) scene.setRecipientName(toClean);

  if (surprise.chain >= 2) {
    inviteChain.classList.remove('hidden');
    inviteChainNum.textContent = String(surprise.chain);
    revealChain.classList.remove('hidden');
    revealChainNum.textContent = String(surprise.chain);
  } else {
    inviteChain.classList.add('hidden');
    revealChain.classList.add('hidden');
  }

  revealTo.textContent = formatGreeting(surprise.to);
  revealMsg.textContent = surprise.msg || MESSAGE_PRESETS.classique;
  revealFrom.textContent = `— ${surprise.from || 'Un ami'}`;

  document.title = `🎄 Surprise de Noël de ${surprise.from} pour ${surprise.to}`;
}

function triggerGiftReveal(surpriseToReveal = activeSurprise) {
  if (!surpriseToReveal) {
    // Mode démo depuis l'accueil
    surpriseToReveal = {
      from: 'Noël Magique',
      to: 'toi',
      msg: MESSAGE_PRESETS.classique,
      theme: currentTheme,
      music: 'pop',
      chain: 1,
    };
    populateSurpriseUI(surpriseToReveal);
  }

  // Effacer en douceur la carte d'invitation / accueil + stopper la voix pour laisser le spectacle !
  audio.stopSpeech();
  if (voiceDot) voiceDot.classList.remove('speaking');
  if (scene) scene.setSantaSpeaking(false);

  stageInvite.classList.add('stage-leaving');
  stageHome.classList.add('stage-leaving');

  // Étape 1 : anticipation (cadeau qui tremble + tintements de grelots)
  audio.playGiftAnticipation();
  if (surpriseToReveal.music !== 'none' && !audio.muted) {
    audio.start(surpriseToReveal.music, 'celebrate');
  }
  updateAudioIcons();

  if (scene) {
    scene.openGift();
  }

  // Afficher le petit bouton discret "Voir le message →" pendant le spectacle
  btnSkipShow.classList.remove('hidden');

  // Laisser TOUTE l'animation cinématique (~7,2s : cadeau qui tremble, explosion,
  // confettis, lanternes, traîneau devant la lune et salve de feux d'artifice) se jouer
  // PUIS seulement à la fin révéler la carte du message surprise !
  clearTimeout(revealTimeout);
  revealTimeout = setTimeout(() => {
    btnSkipShow.classList.add('hidden');
    setStage('reveal');
  }, 7200);
}

function openCreatorModal({ isChain = false, keepRecipientBlank = true } = {}) {
  creatorModal.classList.remove('hidden');
  creatorForm.classList.remove('hidden');
  shareResult.classList.add('hidden');

  // Pré-remplir le prénom si déjà connu ou si l'utilisateur prolonge la chaîne
  if (isChain && activeSurprise) {
    const nextChain = activeSurprise.chain + 1;
    creatorChainNote.classList.remove('hidden');
    creatorChainNum.textContent = String(nextChain);
    inputFrom.value = getSavedSenderName() || '';
    if (keepRecipientBlank) inputTo.value = '';
    if (!inputMsg.value.trim()) inputMsg.value = MESSAGE_PRESETS.classique;
    selectMusic.value = activeSurprise.music || 'wish';
    creatorModal.dataset.chain = String(nextChain);
  } else {
    creatorChainNote.classList.add('hidden');
    if (!inputFrom.value.trim()) inputFrom.value = getSavedSenderName() || '';
    if (!inputMsg.value.trim()) inputMsg.value = MESSAGE_PRESETS.classique;
    creatorModal.dataset.chain = '1';
  }

  msgCount.textContent = String(inputMsg.value.length);
  setTimeout(() => {
    if (!inputFrom.value.trim()) inputFrom.focus();
    else inputTo.focus();
  }, 180);
}

function closeCreatorModal() {
  creatorModal.classList.add('hidden');
}

function enterCinemaMode() {
  const hint = $('cinema-hint');
  if (hint) hint.classList.add('dismissed');
  document.body.classList.add('cinema-mode');
  btnCinemaExit.classList.remove('hidden');
  if (scene) scene.setCinemaMode(true);
  if (!audio.muted && !audio.playing && audio.songName !== 'none') {
    audio.start();
  }
}

function exitCinemaMode() {
  document.body.classList.remove('cinema-mode');
  btnCinemaExit.classList.add('hidden');
  if (scene) scene.setCinemaMode(false);
}

/* ============================================================
   Initialisation de la scène 3D + routage URL
   ============================================================ */
function initScene(initialTheme) {
  try {
    // Sons de feux d'artifice désactivés comme demandé : seulement la musique & le carillon du cadeau !
    scene = new ChristmasScene(canvas, initialTheme, {
      onGiftBurst: () => audio.playOpenSparkle(),
    });
    if (activeSurprise && activeSurprise.to) {
      scene.setRecipientName(activeSurprise.to);
    }
  } catch (err) {
    console.warn('WebGL indisponible :', err);
    $('webgl-fallback').classList.remove('hidden');
  }
}

let welcomeAudioUnlocked = false;
function tryStartWelcomeAudio({ fromUserGesture = false } = {}) {
  if (audio.muted) return;
  if (document.body.dataset.mode !== 'invite') return;
  if (welcomeAudioUnlocked && !fromUserGesture) return;

  // Sur téléphone, ne marquer "déverrouillé" que lors d'un vrai geste utilisateur
  // (sinon un autoplay bloqué empêchait la voix de se lancer au premier clic !)
  if (fromUserGesture) {
    welcomeAudioUnlocked = true;
  }

  if (audio.songName !== 'none') {
    const running = audio.start(activeSurprise ? activeSurprise.music : 'pop', 'welcome');
    if (running) welcomeAudioUnlocked = true;
  }
  playSantaVoice(activeSurprise);
}

function loadFromHash() {
  const parsed = parseSurpriseFromUrl();
  welcomeAudioUnlocked = false;
  if (parsed) {
    populateSurpriseUI(parsed);
    if (!scene) initScene(parsed.theme);
    else {
      scene.setRecipientName(parsed.to);
      scene.resetGift();
    }
    setStage('invite');
    // Tenter la voix & musique douce à l'arrivée (sinon déverrouillée au 1er toucher !)
    setTimeout(() => tryStartWelcomeAudio({ fromUserGesture: false }), 500);
  } else {
    activeSurprise = null;
    audio.stopSpeech();
    document.title = 'Noël Magique ✨ — Envoie une surprise 3D de Joyeux Noël';
    if (!scene) initScene(currentTheme);
    else {
      scene.setRecipientName('');
      scene.resetGift();
    }
    setStage('home');
  }
}

// Déverrouille SYNCHRONEMENT la voix & la musique au tout premier toucher/clic mobile !
['pointerdown', 'touchstart', 'keydown'].forEach((evt) => {
  window.addEventListener(
    evt,
    (e) => {
      if (e.target && typeof e.target.closest === 'function') {
        if (e.target.closest('#btn-open-gift') || e.target.closest('#btn-replay-voice') || e.target.closest('#btn-open-game')) {
          return;
        }
      }
      if (!audio.muted && document.body.dataset.mode === 'invite' && !welcomeAudioUnlocked) {
        tryStartWelcomeAudio({ fromUserGesture: true });
      }
    },
    { passive: true }
  );
});

/* ============================================================
   Écouteurs d'événements UI
   ============================================================ */
$('brand-home').addEventListener('click', (e) => {
  e.preventDefault();
  if (window.location.hash) {
    history.pushState(null, '', window.location.pathname + window.location.search);
  }
  loadFromHash();
});

$('btn-open-gift').addEventListener('click', () => triggerGiftReveal(activeSurprise));

$('btn-start-create').addEventListener('click', () => openCreatorModal({ isChain: false }));

$('btn-preview-demo').addEventListener('click', () => {
  triggerGiftReveal({
    from: 'Noël Magique',
    to: 'toi',
    msg: MESSAGE_PRESETS.classique,
    theme: currentTheme,
    music: 'pop',
    chain: 1,
  });
});

$('btn-pass-it-on').addEventListener('click', () => openCreatorModal({ isChain: Boolean(activeSurprise) }));

$('btn-replay').addEventListener('click', () => {
  if (scene) scene.resetGift();
  setTimeout(() => triggerGiftReveal(activeSurprise), 180);
});

$('btn-share-current').addEventListener('click', async () => {
  const url = window.location.href;
  const ok = await copyToClipboard(url);
  showToast(ok ? 'Lien de cette surprise copié ✨' : 'Impossible de copier automatiquement');
});

$('btn-audio').addEventListener('click', () => {
  const muted = audio.toggleMute();
  updateAudioIcons();
  showToast(muted ? 'Musique coupée 🔇' : 'Boîte à musique activée 🎵');
});

$('btn-cinema').addEventListener('click', enterCinemaMode);
btnCinemaExit.addEventListener('click', exitCinemaMode);
btnSkipShow.addEventListener('click', () => {
  clearTimeout(revealTimeout);
  btnSkipShow.classList.add('hidden');
  setStage('reveal');
});

if (btnReplayVoice) {
  btnReplayVoice.addEventListener('click', (e) => {
    e.stopPropagation();
    welcomeAudioUnlocked = true;
    if (audio.muted) {
      audio.toggleMute();
      updateAudioIcons();
    }
    if (audio.songName !== 'none') audio.start(activeSurprise?.music || 'wish', 'welcome');
    playSantaVoice(activeSurprise);
  });
}

// Boutons de visite rapide de la map 3D
document.querySelectorAll('.explore-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.explore-btn').forEach((b) => b.classList.remove('active'));
    if (btn.dataset.cam !== 'reset') btn.classList.add('active');
    if (scene) scene.focusCamera(btn.dataset.cam);
  });
});

// Sélecteurs de thème (accueil + modal)
document.querySelectorAll('.theme-pill, .theme-opt').forEach((btn) => {
  btn.addEventListener('click', () => {
    setTheme(btn.dataset.theme);
  });
});

// Suggestions rapides de destinataire
document.querySelectorAll('.chip[data-to]').forEach((chip) => {
  chip.addEventListener('click', () => {
    inputTo.value = chip.dataset.to;
    inputTo.focus();
  });
});

// Modèles de messages
document.querySelectorAll('.chip.preset').forEach((chip) => {
  chip.addEventListener('click', () => {
    const preset = MESSAGE_PRESETS[chip.dataset.preset];
    if (preset) {
      inputMsg.value = preset;
      msgCount.textContent = String(preset.length);
    }
  });
});

inputMsg.addEventListener('input', () => {
  msgCount.textContent = String(inputMsg.value.length);
});

// Modal fermer (bouton ou clic fond ou Escape)
$('btn-close-creator').addEventListener('click', closeCreatorModal);
creatorModal.addEventListener('click', (e) => {
  if (e.target === creatorModal) closeCreatorModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!gameModal.classList.contains('hidden')) closeGameModal();
    else if (!creatorModal.classList.contains('hidden')) closeCreatorModal();
    else if (document.body.classList.contains('cinema-mode')) exitCinemaMode();
  }
});

// Soumission du formulaire -> génération du lien unique
creatorForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const from = inputFrom.value.trim();
  const to = inputTo.value.trim();
  const msg = inputMsg.value.trim();
  const music = selectMusic.value;
  const chain = Number(creatorModal.dataset.chain || '1');

  if (!from || !to || !msg) {
    showToast('Remplis les deux prénoms et ton message 🎁');
    return;
  }

  saveSenderName(from);

  latestGeneratedPayload = { from, to, msg, theme: currentTheme, music, chain };
  latestGeneratedUrl = buildSurpriseUrl(latestGeneratedPayload);

  generatedLinkInput.value = latestGeneratedUrl;
  shareToLabel.textContent = to;
  btnWhatsapp.href = buildWhatsAppUrl(latestGeneratedUrl, to, from);

  // Afficher / masquer le bouton partage natif selon l'appareil
  btnNativeShare.classList.toggle('hidden', typeof navigator.share !== 'function');

  creatorForm.classList.add('hidden');
  shareResult.classList.remove('hidden');
  showToast('Ton lien surprise est prêt 🎉');
});

$('btn-copy-link').addEventListener('click', async () => {
  const ok = await copyToClipboard(latestGeneratedUrl);
  const btn = $('btn-copy-link');
  if (ok) {
    btn.textContent = 'Copié ✓';
    showToast('Lien copié ! Colle-le à ton ami(e) 💌');
    setTimeout(() => (btn.textContent = 'Copier'), 2200);
  } else {
    generatedLinkInput.select();
    showToast('Sélectionne le lien et copie-le');
  }
});

btnNativeShare.addEventListener('click', async () => {
  if (!navigator.share || !latestGeneratedPayload) return;
  try {
    await navigator.share({
      title: `🎄 Surprise de Noël pour ${latestGeneratedPayload.to}`,
      text: `${latestGeneratedPayload.from} t'a envoyé un cadeau de Noël en 3D avec musique ! Ouvre-le ici :`,
      url: latestGeneratedUrl,
    });
  } catch {
    // Partage annulé par l'utilisateur
  }
});

$('btn-open-preview').addEventListener('click', () => {
  if (!latestGeneratedPayload || !latestGeneratedUrl) return;
  closeCreatorModal();
  history.pushState(null, '', latestGeneratedUrl);
  loadFromHash();
});

$('btn-edit-again').addEventListener('click', () => {
  shareResult.classList.add('hidden');
  creatorForm.classList.remove('hidden');
});

$('btn-send-another').addEventListener('click', () => {
  inputTo.value = '';
  shareResult.classList.add('hidden');
  creatorForm.classList.remove('hidden');
  inputTo.focus();
});

// Écouter les changements d'ancre URL (#s=...)
window.addEventListener('hashchange', loadFromHash);

// ============================================================
// Mini-jeu de Noël lancé depuis le village !
// ============================================================
const gameModal = $('game-modal');
const gameCanvas = $('game-canvas');
const gameIntro = $('game-intro');
const gameOver = $('game-over');
const gameScoreEl = $('game-score');
const gameBestEl = $('game-best');
const gameLevelEl = $('game-level');
const gameLivesEl = $('game-lives');
const gameComboEl = $('game-combo');
const gameMagnetEl = $('game-magnet');
const gameFinalVal = $('game-final-val');
const gameFinalLevel = $('game-final-level');
const gameFinalBestVal = $('game-final-best-val');

const giftGame = new ChristmasGiftGame(gameCanvas, {
  onHud: ({ score, best, lives, combo, level = 1, magnet = false }) => {
    gameScoreEl.textContent = String(score);
    gameBestEl.textContent = String(best);
    if (gameLevelEl) gameLevelEl.textContent = String(level);
    gameLivesEl.textContent = '❤️'.repeat(Math.max(0, lives)) + '🖤'.repeat(Math.max(0, 3 - lives));
    const mult = Math.min(5, 1 + Math.floor(combo / 4));
    if (mult > 1) {
      gameComboEl.classList.remove('hidden');
      gameComboEl.textContent = `x${mult}`;
    } else {
      gameComboEl.classList.add('hidden');
    }
    if (gameMagnetEl) {
      gameMagnetEl.classList.toggle('hidden', !magnet);
    }
  },
  onCatch: () => audio.playCatchGift(),
  onStar: () => audio.playCatchStar(),
  onOops: () => audio.playOops(),
  onGameOver: ({ score, best, level = 1 }) => {
    gameFinalVal.textContent = String(score);
    if (gameFinalLevel) gameFinalLevel.textContent = String(level);
    gameFinalBestVal.textContent = String(best);
    gameOver.classList.remove('hidden');
  },
});

function openGameModal() {
  audio.stopSpeech();
  gameModal.classList.remove('hidden');
  gameIntro.classList.remove('hidden');
  gameOver.classList.add('hidden');
  giftGame.resize();
  gameBestEl.textContent = String(giftGame.bestScore);
}

function closeGameModal() {
  giftGame.stop();
  gameModal.classList.add('hidden');
}

function startGameRound() {
  if (!audio.muted && !audio.playing && audio.songName !== 'none') {
    audio.start(audio.songName, 'celebrate');
  }
  gameIntro.classList.add('hidden');
  gameOver.classList.add('hidden');
  giftGame.start();
}

$('btn-open-game').addEventListener('click', openGameModal);
$('btn-start-game').addEventListener('click', startGameRound);
$('btn-restart-game').addEventListener('click', startGameRound);
$('btn-close-game').addEventListener('click', closeGameModal);
$('btn-exit-game').addEventListener('click', closeGameModal);
gameModal.addEventListener('click', (e) => {
  if (e.target === gameModal) closeGameModal();
});

// Démarrage immédiat !
loadFromHash();
