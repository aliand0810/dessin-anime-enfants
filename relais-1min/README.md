# Relais 1min.ai — Dessin Animé Studio

1min.ai n'accepte les appels venant d'un navigateur que depuis ses propres sites :
coller `https://api.1min.ai/...` dans l'application ne peut donc pas fonctionner.
Ce petit relais gratuit (Cloudflare Worker) fait le lien entre l'application et l'API 1min.ai.
Il se crée une seule fois.

## Méthode 1 — en un clic (recommandée)

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/aliand0810/dessin-anime-enfants/tree/main/relais-1min)

1. Cliquez sur le bouton ci-dessus (ou sur **🚀 Déployer sur Cloudflare** dans l'application, panneau **🧩 1min.ai**).
2. Connectez-vous à Cloudflare (ou créez un compte gratuit), puis autorisez GitHub :
   Cloudflare copie ce relais dans votre compte GitHub et le publie.
3. Dans le champ **ONEMIN_KEY**, collez votre clé API 1min.ai
   (elle reste chez Cloudflare et n'est jamais enregistrée dans le navigateur), puis **Deploy**.
4. Copiez l'adresse affichée à la fin (ex. `https://relais-1min.votre-nom.workers.dev`)
   et collez-la dans l'application : **🧩 1min.ai** → étape 2 → **Enregistrer et tester**.

## Méthode 2 — à la main, sans GitHub

1. Sur **dash.cloudflare.com** : **Workers & Pages** → **Create application** → **Create Worker** → **Deploy**.
2. **Edit code** : remplacez tout le contenu par celui de `worker.js`
   (bouton **📋 Copier le code** dans l'application), puis **Deploy**.
3. Recommandé : **Settings** → **Variables and Secrets** → **Add** → type **Secret**,
   nom `ONEMIN_KEY`, valeur = votre clé API 1min.ai → **Deploy**.
4. Copiez l'adresse du Worker (`https://….workers.dev`) dans l'application (étape 2).

## Si le test échoue

L'application dit précisément ce qui bloque :

- « C'est l'adresse de l'API 1min.ai » : collez l'adresse **de votre relais** (`….workers.dev`), pas celle de 1min.ai.
- « Ce n'est pas le relais » : le Worker contient encore le code « Hello World » → **Edit code**, collez `worker.js`, **Deploy**.
- « Le relais ne répond pas » : adresse mal recopiée, ou déploiement pas encore terminé (attendez une minute).
- « 1min.ai refuse la clé » : recopiez la clé depuis votre compte 1min.ai (rubrique API), sans espace.

Si vous hébergez l'application ailleurs que sur `https://aliand0810.github.io`,
ajoutez son adresse dans `ALLOWED_ORIGINS` en haut de `worker.js`.

## Clips Agnes dans la vidéo finale (facultatif)

Pour assembler les clips animés dans le MP4, l'application doit pouvoir copier leur fichier.
Si la console affiche « le serveur … interdit la copie », ajoutez ce nom de domaine dans
**Settings** → **Variables and Secrets** → **Add** → type **Text**, nom `FILE_HOSTS`,
valeur = le domaine (plusieurs : séparés par des virgules) → **Deploy**.
Le relais copiera alors ces clips pour l'application (et seulement depuis vos origines autorisées).
