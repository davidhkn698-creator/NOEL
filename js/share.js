/* ============================================================
   Encodage & partage de liens 100% côté client (sans serveur)
   Les données sont compactées dans l'ancre URL #s=...
   ============================================================ */

export const MESSAGE_PRESETS = {
  classique:
    "Que la magie de Noël illumine ton cœur, remplisse ta maison de rires et t'apporte plein de bonheur, de santé et de belles surprises !",
  drole:
    "Joyeux Noël ! J'espère que le Père Noël t'apportera des cadeaux géniaux… et pas seulement des chaussettes. Passe des fêtes incroyables !",
  emouvant:
    "Merci d'être dans ma vie cette année. Je te souhaite un Noël tout doux, entouré(e) des gens que tu aimes, et une année lumineuse.",
  famille:
    "Joyeux Noël à toute la famille ! Profitons de ces instants précieux, des rires autour du sapin et de toute la chaleur de notre foyer.",
};

const STORAGE_KEY = 'noel_magique_sender_name';

/* Encodage UTF-8 sûr vers base64url compact */
function toBase64Url(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64) {
  const norm = b64.replace(/-/g, '+').replace(/_/g, '/');
  const padded = norm + '='.repeat((4 - (norm.length % 4)) % 4);
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function saveSenderName(name) {
  try {
    if (name && name.trim()) {
      localStorage.setItem(STORAGE_KEY, name.trim().slice(0, 32));
    }
  } catch {
    // Stockage désactivé (navigation privée stricte)
  }
}

export function getSavedSenderName() {
  try {
    return localStorage.getItem(STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function buildSurpriseUrl({ from, to, msg, theme = 'tradition', music = 'wish', chain = 1 }) {
  const payload = {
    f: String(from || '').trim().slice(0, 32),
    t: String(to || '').trim().slice(0, 32),
    m: String(msg || '').trim().slice(0, 260),
    th: ['tradition', 'polaire', 'champagne'].includes(theme) ? theme : 'tradition',
    mu: ['pop', 'lofi', 'wish', 'jingle', 'silent', 'none'].includes(music) ? music : 'pop',
    c: Math.max(1, Math.min(9999, Number(chain) || 1)),
  };

  const encoded = toBase64Url(JSON.stringify(payload));
  const base = window.location.origin + window.location.pathname;
  return `${base}#s=${encoded}`;
}

export function parseSurpriseFromUrl() {
  try {
    const hash = window.location.hash || '';
    const match = hash.match(/s=([A-Za-z0-9_-]+)/);
    let raw = match ? match[1] : null;

    // Fallback paramètre ?s=
    if (!raw) {
      const qs = new URLSearchParams(window.location.search);
      raw = qs.get('s');
    }

    if (!raw) return null;
    const data = JSON.parse(fromBase64Url(raw));
    if (!data || (!data.f && !data.t && !data.m)) return null;

    return {
      from: String(data.f || 'Un ami').slice(0, 32),
      to: String(data.t || 'toi').slice(0, 32),
      msg: String(data.m || MESSAGE_PRESETS.classique).slice(0, 260),
      theme: ['tradition', 'polaire', 'champagne'].includes(data.th) ? data.th : 'tradition',
      music: ['pop', 'lofi', 'wish', 'jingle', 'silent', 'none'].includes(data.mu) ? data.mu : 'pop',
      chain: Math.max(1, Math.min(9999, Number(data.c) || 1)),
    };
  } catch {
    return null;
  }
}

export function buildWhatsAppUrl(url, toName, fromName) {
  const text =
    `🎄🎁 Coucou ${toName} ! ${fromName} t'a préparé une surprise de Joyeux Noël en 3D avec musique.\n\n` +
    `Clique ici pour ouvrir ton cadeau magique :\n${url}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback ci-dessous
    }
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}
