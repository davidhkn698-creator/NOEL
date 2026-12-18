# 🎄 Noël Magique — Surprise de Noël en 3D (100% Gratuit)

Un site web interactif **sans serveur ni base de données** permettant à n'importe qui de créer une **surprise de Joyeux Noël en 3D animée**, de la partager par lien (WhatsApp, SMS, réseaux), puis au destinataire d'**ouvrir son cadeau**, de lire son message et de **mettre son propre nom pour l'envoyer à un autre ami** (système viral de « chaîne de Noël »).

## ✨ Ce qui est inclus
- **Décor 3D cinématographique** (Three.js / WebGL) :
  - Grand sapin décoré avec guirlandes scintillantes, boules métalliques, ruban doré et étoile lumineuse
  - Chalet enneigé avec fenêtres chaudes, couronne de Noël et fumée de cheminée animée
  - Bonhomme de neige avec écharpe flottante qui fait signe
  - Traîneau du Père Noël et 4 rennes (dont Rodolphe au nez rouge !) volant devant la lune
  - Aurores boréales animées, chute de neige, lampadaires d'époque et forêt de sapins
  - **Cadeau interactif** qui s'ouvre avec faisceau doré, confettis 3D, lanternes célestes et **feux d'artifice**
- **3 ambiances 3D en direct** : *Sapin & Or*, *Nuit Polaire*, *Luxe Doré*
- **Boîte à musique intégrée** (Web Audio API, sans fichier MP3) : *We Wish You a Merry Christmas* & *Jingle Bells*
- **Mode vidéo plein écran (« Décor 3D »)** pour admirer ou enregistrer l'animation sans texte
- **Chaîne virale de Noël** : chaque destinataire peut mettre son prénom et renvoyer son propre lien, en faisant monter le numéro de maillon de la chaîne
- **100% gratuit & privé** : toutes les informations du message sont encodées directement dans le lien (`#s=...`), aucun serveur requis.

## 🚀 Mettre le site en ligne GRATUITEMENT en 2 minutes

### Option 1 : Netlify Drop (la plus simple — zéro compte compliqué)
1. Va sur [https://app.netlify.com/drop](https://app.netlify.com/drop)
2. Glisse-dépose tout le dossier `noel` sur la page
3. En 10 secondes tu obtiens un lien public gratuit `https://...netlify.app` que tu peux partager sur WhatsApp !

### Option 2 : GitHub Pages (gratuit à vie)
1. Crée un dépôt public sur [GitHub](https://github.com/new)
2. Upload les fichiers (`index.html`, `style.css`, dossier `js/`)
3. Va dans **Settings → Pages → Source : `main` / `/root`** → Save
4. Ton site est en ligne à `https://ton-pseudo.github.io/ton-depot/`

### Option 3 : Cloudflare Pages / Vercel
Déploie directement ce dossier en mode site statique (aucune commande de build nécessaire).

## 💻 Tester en local sur ton ordinateur
Comme le site utilise des modules JavaScript ES6, lance simplement un petit serveur local depuis ce dossier :

```bash
python -m http.server 8000
```

Puis ouvre [http://localhost:8000](http://localhost:8000) dans ton navigateur.
