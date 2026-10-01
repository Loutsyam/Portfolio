# Portfolio de Loutsyam Sanchez-Perrault

Portfolio façon interface de jeu vidéo : écran titre (l'arche), menu principal avec une main 3D qui sert de curseur, et six écrans.

## Structure

```
index.html          Écran titre + menu principal
quetes.html         Projets (inventaire / journal) + fenêtre d'inspection
profil.html         Fiche de personnage
competences.html    Arbre de talents
cinematique.html    Showreel
influences.html     Collection d'influences
contact.html        Multijoueur (contact)

css/style.css       Styles communs à toutes les pages

js/data.js          TON CONTENU : projets, profil, compétences, liens (le fichier à modifier)
js/core.js          Commun à toutes les pages : HUD, sons, succès, raccourcis clavier
js/hand.js          La main 3D (modèle et poses des doigts)
js/three-kit.js     Outils 3D partagés : lumières, modèles de démo, vignettes 3D
js/menu.js          Écran titre + menu + main curseur (index.html)
js/quetes.js        Page Quêtes
js/inspect.js       Fenêtre d'inspection d'un projet (3D, images, vidéo)
js/profil.js, competences.js, cinematique.js, influences.js, contact.js

admin/              Espace admin local (à ne pas mettre en ligne)

assets/logo.svg     Ton logo (maki sur la spirale)
assets/arche.svg    Ton arche (version d'origine ; une copie est intégrée dans index.html pour animer les étoiles)
assets/img/         Images des projets et ta photo
```

## Lancer le site en local

Ouvre le dossier avec un petit serveur local, par exemple l'extension **Live Server** de VS Code
(clic droit sur `index.html` > Open with Live Server), ou dans un terminal :

```
python -m http.server
```

puis va sur http://localhost:8000. Un serveur est nécessaire pour charger tes fichiers `.glb` et `.mp4`.

## Espace admin (`admin/`)

Une interface façon WordPress pour tout modifier sans toucher au code : projets, profil, compétences,
influences, showreel et liens. Elle n'est liée nulle part sur le site.

1. Ouvre `admin/index.html` dans **Chrome ou Edge** (double-clic suffit, pas besoin de serveur).
2. Clique sur « Ouvrir le dossier du site » et choisis le dossier racine du portfolio (la première fois seulement ; ensuite « Reprendre »).
3. Modifie, ajoute tes images / vidéos / `.glb` avec « Choisir un fichier » : ils sont copiés dans `assets/img`, `assets/video` ou `assets/3d`.
4. **Enregistrer** (ou Ctrl + S) réécrit `js/data.js`. L'ancienne version est gardée dans `admin/sauvegardes/`.

Tout se passe sur ton ordinateur : la page ne peut rien modifier sans accès à ton dossier, donc même en ligne
personne d'autre ne peut s'en servir. Le plus simple reste de **ne pas mettre le dossier `admin/` en ligne**.
Tes modifications non enregistrées sont gardées en brouillon si la page se ferme ou se recharge.

## Ajouter ou modifier un projet à la main

Tout se passe dans `js/data.js`, dans la liste `PROJETS` :

- `cat` : `3D`, `2D`, `Photo`, `Vidéo` ou `Motion`
- `rarete` : `legendaire` (tes meilleurs projets), `epique` ou `rare`
- médias :
  - `img: 'assets/img/mon-image.jpg'` pour une image
  - `images: ['assets/img/a.jpg', 'assets/img/b.jpg']` pour une galerie photo
  - `video: 'assets/video/mon-film.mp4'` pour une vidéo ou du motion
  - `glb: 'assets/3d/mon-modele.glb'` pour un modèle 3D à faire tourner (exporte depuis Blender en glTF binaire)

Pour ton showreel : `SHOWREEL.video` dans le même fichier.

## Dépendances

- three.js 0.147 depuis le CDN jsDelivr (pages avec de la 3D : index, quêtes, cinématique)
- Polices Google Fonts : Bricolage Grotesque et Hanken Grotesk
