# Portfolio de Loutsyam Sanchez-Perrault

Portfolio façon interface de jeu vidéo : écran titre (l'arche), menu principal avec des œuvres tirées au hasard en parallaxe, et six écrans.

## Structure

```
index.html          Écran titre + menu principal
projets.html        Projets (inventaire / journal) + fenêtre d'inspection
profil.html         Fiche de personnage
competences.html    CV, compétences techniques et langues
cinematique.html    Showreel
influences.html     Collection d'influences
contact.html        Multijoueur (contact)
mentions-legales.html Mentions légales et données personnelles

css/style.css       Styles communs à toutes les pages

js/data.js          TON CONTENU : projets, profil, compétences, liens (le fichier à modifier)
js/contenu.js       Passerelle : rend le contenu de data.js importable par les modules
js/i18n.js          Langue du site (français / anglais) : traductions de l'interface
js/core.js          Commun à toutes les pages : HUD, sons, raccourcis clavier
js/music.js         Musique de fond originale (harpe et orchestre), jouée en direct par le navigateur
js/hand.js          Main 3D procédurale (modèle de démo du projet « Main, étude »)
js/three-load.js    Chargement de three.js (le site reste utilisable sans 3D si le CDN ne répond pas)
js/three-kit.js     Outils 3D partagés : lumières, modèles de démo, vignettes 3D
js/menu.js          Écran titre + menu + œuvres au hasard en parallaxe (index.html)
js/projets.js       Page Projets
js/inspect.js       Fenêtre d'inspection d'un projet (3D, images, vidéo)
js/profil.js, competences.js, cinematique.js, influences.js, contact.js

admin/              Espace admin local (à ne pas mettre en ligne)
admin/manuel/       Manuel complet du site : chaque outil, pourquoi lui, comment tout refaire

assets/logo.svg     Ton logo (maki sur la spirale)
assets/arche.svg    Ton arche (version d'origine ; une copie est intégrée dans index.html pour animer les étoiles)
assets/img/         Images des projets, des influences et ta photo
assets/video/       Vidéos des projets (.mp4, compressées pour le web)
assets/3d/          Modèles 3D (.glb) des projets
```

## Lancer le site en local

Ouvre le dossier avec un petit serveur local, par exemple l'extension **Live Server** de VS Code
(clic droit sur `index.html` > Open with Live Server), ou dans un terminal :

```
python -m http.server
```

puis va sur http://localhost:8000. Un serveur est nécessaire pour charger tes fichiers `.glb` et `.mp4`.

## Organisation du JavaScript

Chaque page charge `js/data.js` (script classique, réécrit par l'espace admin), puis un seul module ES
(`<script type="module">`) qui importe ce dont il a besoin avec `import` / `export`.
Les modules ne fonctionnent pas en ouvrant le fichier par double-clic : il faut un serveur local (voir ci-dessus).

## Mise en ligne (GitHub Pages)

Le site est publié par GitHub Pages depuis la branche `main` : chaque `git push` met le site en ligne à jour
(compte une minute). Le dossier `admin/` est ignoré par Git, il n'est donc jamais publié.
Le fichier vide `.nojekyll` dit à GitHub de servir les fichiers tels quels, sans les transformer.

## Espace admin (`admin/`)

Une interface façon WordPress pour tout modifier sans toucher au code : projets, profil, compétences,
influences, showreel et liens. Elle n'est liée nulle part sur le site.

1. Ouvre `admin/index.html` dans **Chrome ou Edge** (double-clic suffit, pas besoin de serveur).
2. Clique sur « Ouvrir le dossier du site » et choisis le dossier racine du portfolio (la première fois seulement ; ensuite « Reprendre »).
3. Modifie, ajoute tes images / vidéos / `.glb` avec « Choisir un fichier » : ils sont copiés dans `assets/img`, `assets/video` ou `assets/3d`.
4. **Enregistrer** (ou Ctrl + S) réécrit `js/data.js`. L'ancienne version est gardée dans `admin/sauvegardes/`
   (en `.txt` : renomme-la en `data.js` pour la restaurer).
   Le navigateur vérifie chaque fichier `.js` écrit par une page avant de l'enregistrer : compte une dizaine
   de secondes, le temps que « Enregistrement… » disparaisse.

Tout se passe sur ton ordinateur : la page ne peut rien modifier sans accès à ton dossier, donc même en ligne
personne d'autre ne peut s'en servir. Le plus simple reste de **ne pas mettre le dossier `admin/` en ligne**.
Tes modifications non enregistrées sont gardées en brouillon si la page se ferme ou se recharge.

## Ajouter ou modifier un projet à la main

Tout se passe dans `js/data.js`, dans la liste `PROJETS` :

- `cat` : `3D`, `2D`, `Photo`, `Vidéo` ou `Motion`
- `cadre` : `universitaire` ou `perso` (affiche une étiquette sur la carte), ou vide pour ne rien afficher
- versions anglaises : `titreEn`, `tagsEn`, `descEn` (vides, le français s'affiche)
- médias :
  - `img: 'assets/img/mon-image.jpg'` pour une image
  - `images: ['assets/img/a.jpg', 'assets/img/b.jpg']` pour une galerie photo
  - `video: 'assets/video/mon-film.mp4'` pour une vidéo ou du motion
  - `glb: 'assets/3d/mon-modele.glb'` pour un modèle 3D à faire tourner (exporte depuis Blender en glTF binaire)

Pour ton showreel : `SHOWREEL.video` dans le même fichier.
Pour les œuvres de l’accueil : tout projet avec une image peut être tiré au sort ; pour en écarter un, ajoute son `id` à `HORS_ACCUEIL` dans `js/menu.js`.
Pour ton CV : `CV.fichier` (le `.pdf`, dans `assets/doc`) et `CV.apercu` (une image de la première page).
Pour tes langues : la liste `LANGUES` (niveau en toutes lettres et `points` de 1 à 5).

## Conventions CSS (BEM)

Les classes suivent la méthode BEM : `.bloc`, `.bloc__element`, `.bloc--modificateur`.

- Un bloc est un composant autonome : `.project-card`, `.panel`, `.inspect`, `.menu`…
- Un élément n'existe que dans son bloc : `.project-card__title`, `.menu__link`.
- Un modificateur est une variante ou un état : `.project-card--perso`, `.toast--visible`.
- On style toujours une classe, jamais une balise dans un bloc (`.tech__name`, pas `.tech h3`).
- Les états d'accessibilité (`aria-pressed`, `aria-current`) et les `data-*` pilotés par le JS
  (`data-mode`, `data-hand`) servent directement d'états, sans classe en double.
- Exceptions assumées : les styles de base des balises (`body`, `kbd`, `img`…) et l'intérieur des SVG
  (`#ar-etoiles`, `.menu__sparkles > path`).

## Dépendances

- three.js 0.186.1 depuis le CDN jsDelivr, en modules ES via une importmap (pages avec de la 3D : projets, cinématique)
- Polices Google Fonts : Bricolage Grotesque et Hanken Grotesk
