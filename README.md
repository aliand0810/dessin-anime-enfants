# Dessin Animé Studio

Application web pour créer des **dessins animés, bandes dessinées et vidéos pour enfants** : histoire, illustrations, voix, texte animé, montage et export MP4.

**Ouvrir l'application :** https://aliand0810.github.io/dessin-anime-enfants/

Elle s'installe comme une application sur iPhone (Safari → Partager → « Sur l'écran d'accueil ») et sur PC (Chrome ou Edge → icône d'installation dans la barre d'adresse).

## Ce qu'elle fait

| Étape | Fonctions |
|---|---|
| **Histoire** | écrite par l'IA à partir d'une idée, ou votre texte gardé tel quel ; dictée à la voix ; photo de départ |
| **Images** | illustrations par Agnes AI ou 1min.ai (Flux, Gemini Image…), style au choix, tenues par scène, corrections image par image, ZIP de toutes les images |
| **Animation** | clips animés par Agnes, Gemini Video ou 1min.ai (Kling, Hailuo, Seedance…) |
| **Voix** | voix de synthèse (navigateur, Piper, Supertonic) ou votre propre enregistrement |
| **Synchro** | texte calé automatiquement sur les pauses de la voix, réglage fin sur une ligne de temps, plein écran |
| **Texte animé** | styles enfants : Ballon, Bulles, Arc-en-ciel, BD |
| **Montage** | vos propres vidéos insérées en plein écran entre les images, ou incrustées dans l'image (position, taille, forme, découpe, son) |
| **Fin de film** | carte « Fin », générique avec les noms, signature, votre PDF affiché page par page |
| **Export** | MP4 H.264 + AAC calculé directement dans le navigateur (9:16, 16:9, 4:5, 1:1), sous-titres .srt, miniature, fiche de réalisation PDF |

## Confidentialité

- Les clés API (Agnes, Gemini, 1min.ai) restent **sur l'appareil** : elles ne sont jamais envoyées sur GitHub ni dans les sauvegardes.
- Les projets, enregistrements et vidéos sont gardés dans le navigateur (IndexedDB). Une sauvegarde complète en fichier et une sauvegarde Google Drive sont proposées dans l'application.

## Organisation du dépôt

```
index.html        l'application entière (HTML, CSS, JavaScript)
sw.js             cache hors connexion (changer CACHE à chaque version)
manifest.json     installation comme application
vendor/           bibliothèques locales (aucun CDN nécessaire)
  ffmpeg/         conversion du son (AAC) si le navigateur ne sait pas l'encoder
  mp4-muxer/      assemblage du fichier MP4
  jspdf/          fiches PDF
  pdfjs/          lecture de votre PDF de fin
  piper/, supertonic/   voix de synthèse hors ligne
  baloo2/         police du texte animé (licence OFL)
relais-1min/      relais Cloudflare pour l'API 1min.ai (voir son README)
.github/workflows/verifier.yml   vérification automatique à chaque envoi
```

## Publier une nouvelle version

1. Modifier `index.html`, puis augmenter `APP_VERSION`, `APP_DATE` et ajouter une ligne au début de `CHANGELOG`.
2. Augmenter le numéro de cache dans `sw.js` (`dessin-anime-vNN`), sinon les appareils gardent l'ancienne version.
3. Envoyer sur `main` : GitHub Pages publie en 1 à 2 minutes, et la vérification automatique contrôle le JavaScript.

## Licences des bibliothèques

jsPDF (MIT), mp4-muxer (MIT), PDF.js (Apache 2.0), ffmpeg.wasm (LGPL/MIT), Piper et Supertonic (voir leurs dossiers), police Baloo 2 (SIL Open Font License).
