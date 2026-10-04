/* =====================================================================
   CONTENU DU PORTFOLIO : c'est le seul fichier à modifier au quotidien
   (tu peux aussi passer par l'espace admin : admin/index.html)
   Les champs qui finissent par « En » sont les versions anglaises : vides, le français s'affiche.
   ===================================================================== */

const LIENS = { artstation:'https://www.artstation.com/cosmos-san2', linkedin:'https://www.linkedin.com/in/loutsyam-sanchez-perrault-a61958300/', instagram:'https://www.instagram.com/louscastor/', email:'sanchezloutsyam@gmail.com' };

// Ta cinématique (showreel) : chemin du .mp4 et image d'aperçu.
// Tant que video est vide, un aperçu 3D animé s'affiche.
const SHOWREEL = { video:'', poster:'' };

const PROFIL = {
  pseudo:'Loulou',
  classe:'Créateur multimédia',
  avatar:'',
  classeEn:'Multimedia creator',
  histoire:['Salut, moi c’est Loutsyam, étudiant en métiers du multimédia, passionné par la création 3D. J’aime donner vie aux idées à travers les formes, la lumière et les petits détails qui font la différence dans un projet.','Pour moi, il ne s’agit pas seulement de faire quelque chose de beau, mais de construire des univers visuels et des expériences qui marquent. J’ai créé cet espace pour laisser mon travail parler de lui-même, et peut-être pour qu’on imagine ensemble quelque chose d’encore plus ambitieux.'],
  histoireEn:['Hi, I’m Loutsyam, a multimedia professions student passionate about 3D creation. I love bringing ideas to life through shapes, lighting, and the small details that make a project stand out.','For me, it’s not just about making something look good, but about building visual worlds and experiences that leave an impact. I created this space to let my work speak for itself and maybe so we can imagine something even more ambitious together.'],
  traits:['Calme','Discret','Pro'],
  passions:['Jeux vidéo','Films d’animation','Mangas et animés','Dessin','Photographie'],
  passionsEn:['Video games','Animated films','Manga and anime','Drawing','Photography'],
  compagnon:'Maki catta',
  equipement:['Blender','Photoshop','After Effects','Premiere Pro','Lightroom','Figma','Illustrator','Procreate']
};

const DISCIPLINES = { '3D':'3D', '2D':'Illustration 2D', Photo:'Photographie', 'Vidéo':'Vidéo', Motion:'Motion design' };

/* Tous les projets.
   cat     : 3D, 2D, Photo, Vidéo ou Motion
   cadre   : universitaire, perso, ou vide (pas d'étiquette)
   Médias  : img (une image), images:[...] (galerie), video (.mp4), demo (modèle généré), glb (ton fichier .glb)
   Anglais : titreEn, tagsEn, descEn (le français s'affiche s'ils sont vides) */
const PROJETS = [
  { id:'dinosaure-mignon', titre:'Dinosaure mignon', cat:'3D', annee:2026, outils:'Blender', tags:'Dinosaure', cadre:'perso',
    desc:"Pour ma première création 3D, j'ai modélisé un petit T-Rex mignon, aux formes arrondies et aux proportions cartoon. Ce projet m'a permis de découvrir les bases de la modélisation 3D.", img:'assets/img/capture-d-ecran-2026-10-04-170448.png', glb:'assets/3d/dino-fini3-2.glb', titreEn:'Cute dinosaur', tagsEn:'Dinosaur', descEn:'For my first 3D creation, I modeled a cute little T-Rex with rounded shapes and cartoon-like proportions. This project helped me learn the basics of 3D modeling.' },
  { id:'icone-application', titre:'Icone Application', cat:'2D', annee:2025, outils:'Illustrator', tags:'Icone', cadre:'universitaire',
    desc:"Pour ce projet, j'ai créé l'icône d'une application de voyage. Après des recherches sur les icônes existantes et les symboles liés au voyage (avion, valise, globe, repère de carte), j'ai réalisé plusieurs croquis pour trouver une forme simple et reconnaissable. J'ai ensuite travaillé les couleurs et les proportions pour que l'icône reste lisible en petit format et donne envie de partir.", img:'assets/img/capture-d-ecran-2026-10-03-140629.png', titreEn:'App Icon', tagsEn:'Icon', descEn:'For this project, I created the icon for a travel app. After researching existing icons and travel symbols (plane, suitcase, globe, map pin), I made several sketches to find a simple, recognizable shape. I then worked on the colors and proportions so the icon stays readable at small sizes and makes you want to travel.' },
  { id:'google-typographie', titre:'Google Typographie', cat:'2D', annee:2026, outils:'Illustrator', tags:'Typographie', cadre:'universitaire',
    desc:"Dans la continuité du projet, j'ai créé une typographie pour le logo Google, cette fois sans le thème années 50-60. Après des recherches sur différents styles de lettrages, j'ai dessiné mes propres lettres en travaillant leurs formes, leurs proportions et leur cohérence d'ensemble. L'objectif était de proposer une identité différente du logo d'origine, tout en gardant le mot lisible et reconnaissable.", img:'assets/img/typographie-creee.png', titreEn:'Google Typography', tagsEn:'Typography', descEn:'Continuing the project, I created a typeface for the Google logo, this time without the 1950s–60s theme. After researching different lettering styles, I drew my own letters, working on their shapes, proportions and overall consistency. The goal was to offer an identity different from the original logo while keeping the word readable and recognizable.' },
  { id:'doodle-google', titre:'Doodle google', cat:'2D', annee:2026, outils:'Illustrator', tags:'', cadre:'universitaire',
    desc:"Pour ce Doodle, je me suis inspiré de l'univers des années 50-60. Mes recherches (affiches publicitaires, pochettes de vinyles, diners américains, typographies rétro) m'ont permis de dégager les codes de l'époque : couleurs pastel et acidulées, formes arrondies, motifs d'étoiles et de damiers. J'ai ensuite intégré ces éléments aux lettres du logo, en gardant le mot lisible, pour retrouver l'ambiance joyeuse et optimiste de ces années.", img:'assets/img/logo-type-doodle.png', titreEn:'Google Doodle', descEn:'For this Doodle, I drew inspiration from the 1950s–60s. My research (advertising posters, record sleeves, American diners, retro typefaces) helped me identify the codes of the era: pastel and candy colors, rounded shapes, star and checkerboard patterns. I then built these elements into the letters of the logo, keeping the word readable, to capture the cheerful, optimistic mood of those years.' },
  { id:'competences-hard-skills', titre:'Compétences Hard-skills', cat:'2D', annee:2025, outils:'Illustrator', tags:'', cadre:'universitaire',
    desc:'Représentation des compétences: Hard-skills', img:'assets/img/esprit-d-equipe.jpg', images:['assets/img/esprit-d-equipe.jpg','assets/img/calme.jpg','assets/img/capacite-d-ecoute.jpg'], titreEn:'Hard Skills', descEn:'A visual representation of my hard skills.' },
  { id:'competences-soft-skills', titre:'Compétences Soft-skills', cat:'Photo', annee:2025, outils:'Photoshop', tags:'Personnage', cadre:'universitaire',
    desc:'Représentation des compétences: soft-skills', img:'assets/img/sport-collectif-sae103.png', images:['assets/img/sport-collectif-sae103.png','assets/img/autoportrait.png','assets/img/geste-1er-secours.png','assets/img/peinture-numeriquesae103.png','assets/img/production-mecanique.png','assets/img/programmation-c.png'], titreEn:'Soft Skills', tagsEn:'Character', descEn:'A visual representation of my soft skills.' },
  { id:'amour', titre:'Amour', cat:'2D', annee:2024, outils:'Procreate', tags:'Personnage', cadre:'perso',
    desc:'Portrait peint d’une jeune femme, la main posée sur le front. J’ai surtout travaillé les cheveux mèche par mèche et la lumière douce sur le visage, dans un cadre rond qui ramène le regard vers ses yeux.', img:'assets/img/amour.jpg', rond:true, titreEn:'Love', tagsEn:'Character', descEn:'A painted portrait of a young woman with her hand on her forehead. I focused on the hair, strand by strand, and the soft light on her face, in a round frame that draws the eye to hers.' },
  { id:'all-might', titre:'All might', cat:'2D', annee:2020, outils:'Procreate', tags:'Personnage', cadre:'perso',
    desc:'All Might, de My Hero Academia, qui pointe le spectateur du doigt. J’ai choisi cette pose pour la perspective : le bras passe au premier plan et paraît immense, ce qui donne toute sa force au geste.', img:'assets/img/all-might.jpg', titreEn:'All Might', tagsEn:'Character', descEn:'All Might, from My Hero Academia, pointing at the viewer. I chose this pose for its perspective: the arm comes into the foreground and looks huge, which gives the gesture all its power.' },
  { id:'ace', titre:'Ace', cat:'2D', annee:2020, outils:'Procreate', tags:'Personnage', cadre:'perso',
    desc:'Portgas D. Ace, de One Piece, en pose de combat, la main tendue vers le spectateur. Un exercice de raccourci : la main en grand au premier plan, le corps qui recule et se tord derrière.', img:'assets/img/ace.jpg', tagsEn:'Character', descEn:'Portgas D. Ace, from One Piece, in a fighting stance, his hand reaching toward the viewer. A foreshortening exercise: the hand large in the foreground, the body receding and twisting behind it.' },
  { id:'sanji', titre:'Sanji', cat:'2D', annee:2022, outils:'Procreate', tags:'Personnage', cadre:'perso',
    desc:'Sanji, de One Piece : deux portraits encadrent une scène de son enfance, de dos face à une silhouette bien plus grande. Un dessin au trait seul, pour me concentrer sur les expressions et sur une composition qui raconte une histoire.', img:'assets/img/sanji.jpg', tagsEn:'Character', descEn:'Sanji, from One Piece: two portraits frame a scene from his childhood, seen from behind facing a much larger figure. A line-only drawing, to focus on the expressions and on a composition that tells a story.' },
  { id:'dracaufeu', titre:'Dracaufeu', cat:'2D', annee:2021, outils:'Procreate', tags:'Créature, fan art', cadre:'perso',
    desc:'Dracaufeu, le Pokémon, en train de cracher du feu. Un dessin rapide en couleurs vives, centré sur le mouvement de la tête et des flammes.', img:'assets/img/dracaufeu.jpg', titreEn:'Charizard', tagsEn:'Creature, fan art', descEn:'Charizard, the Pokémon, breathing fire. A quick drawing in bright colors, focused on the movement of the head and the flames.' },
  { id:'galaxie', titre:'Galaxie', cat:'2D', annee:2022, outils:'Procreate', tags:'environnement', cadre:'perso',
    desc:'Une galaxie violette qui tourbillonne dans le noir, entourée de petits motifs blancs comme des fleurs étranges. Un travail sur les dégradés et la lumière, sans personnage cette fois.', img:'assets/img/galaxy.jpg', titreEn:'Galaxy', tagsEn:'Environment', descEn:'A purple galaxy swirling in the dark, surrounded by small white patterns like strange flowers. A study of gradients and light, with no character this time.' },
  { id:'souvenir', titre:'Souvenir', cat:'2D', annee:2022, outils:'Procreate', tags:'', cadre:'perso',
    desc:'Un œil en très gros plan, une larme au bord. Dans l’iris, on devine la silhouette d’un chat, comme un souvenir qui reste. J’ai travaillé les reflets, les cils et le volume de la larme.', img:'assets/img/oeil-triste.jpg', titreEn:'Memory', descEn:'An eye in extreme close-up, a tear on its edge. In the iris, you can make out the silhouette of a cat, like a memory that lingers. I worked on the reflections, the lashes and the volume of the tear.' },
  { id:'autoportrait', titre:'autoportrait', cat:'2D', annee:2026, outils:'illustrator', tags:'autoportrait', cadre:'perso',
    desc:"réalisation d'un autoportrait avec recherche personnel ", img:'assets/img/arche-parcours.svg', titreEn:'Self-portrait', tagsEn:'Self-portrait', descEn:'A self-portrait built from my own personal research.' },
  { id:'main', titre:'Main, étude', cat:'3D', annee:2026, outils:'Blender, Three.js', tags:'Personnage, rig', cadre:'',
    desc:'Une main stylisée dont chaque phalange est articulée. Le curseur Geste plie les doigts en direct.', demo:'main', titreEn:'Hand Study', tagsEn:'Character, rig', descEn:'A stylized hand with every finger joint articulated. The Pose slider bends the fingers live.' },
  { id:'loup', titre:'Guerrier loup', cat:'3D', annee:2025, outils:'Blender, Substance Painter', tags:'Personnage, texturing', cadre:'',
    desc:'Personnage en pose de référence, sculpté puis texturé. Ajoute le fichier .glb pour le faire tourner en 3D.', img:'assets/img/guerrier-loup.jpg', titreEn:'Wolf Warrior', tagsEn:'Character, texturing', descEn:'A character in a reference pose, sculpted then textured.' },
  { id:'cameleon', titre:'Caméléon en costume', cat:'3D', annee:2025, outils:'Blender', tags:'Personnage, stylisé', cadre:'',
    desc:"Personnage cartoon, chemise et cravate. Ajoute le fichier .glb pour l'ouvrir en 3D.", img:'assets/img/cameleon.jpg', titreEn:'Chameleon in a Suit', tagsEn:'Character, stylized', descEn:'A cartoon character in a shirt and tie.' },
  { id:'reel-ecole', titre:'Aftermovies Rock en seine', cat:'Vidéo', annee:2026, outils:'Premiere Pro', tags:'montage', cadre:'universitaire',
    desc:"Réalisation d'un aftermovie dans le cadre d'un redesign du site et de sa communication.", video:'assets/video/res25.mp4', poster:'assets/img/capture-d-ecran-2026-10-01-201041.png', titreEn:'Rock en Seine Aftermovie', tagsEn:'Editing', descEn:'An aftermovie made as part of a redesign of the festival’s website and communication.' },
  { id:'logo-anime', titre:'Logo animé', cat:'Motion', annee:2025, outils:'After Effects', tags:'Identité, animation', cadre:'',
    desc:"Exemple : animation d'un logo en quelques secondes. Ajoute ton export .mp4.", titreEn:'Animated Logo', tagsEn:'Identity, animation', descEn:'A logo brought to life in a few seconds.' },
  { id:'studio', titre:'Corbeaux', cat:'Photo', annee:2025, outils:'Photoshop', tags:'Animalier, paysage', cadre:'perso',
    desc:'Deux corbeaux au sommet d’un arbre, sous un ciel blanc. J’ai gardé beaucoup de ciel vide dans le cadre pour que les deux silhouettes noires ressortent et installent une ambiance un peu inquiétante.', img:'assets/img/image-corbeaux.jpg', titreEn:'Crows', tagsEn:'Wildlife, landscape', descEn:'Two crows at the top of a tree under a white sky. I kept a lot of empty sky in the frame so the two black silhouettes stand out and set a slightly eerie mood.' },
  { id:'vase', titre:'Vase à ondes', cat:'3D', annee:2024, outils:'Blender', tags:'Objet, procédural', cadre:'',
    desc:"Un profil tourné dont le galbe suit une onde amortie, pensé pour l'impression 3D.", demo:'vase', titreEn:'Wave Vase', tagsEn:'Object, procedural', descEn:'A turned profile whose curve follows a damped wave, designed for 3D printing.' },
  { id:'nuit', titre:'Chat', cat:'Photo', annee:2026, outils:'Lightroom', tags:'pose longue', cadre:'perso',
    desc:'Photographie de Chat', img:'assets/img/dsc-0057-1.jpg', titreEn:'Cat', tagsEn:'Long exposure', descEn:'A photograph of a cat.' },
  { id:'titres', titre:'Typographie animée', cat:'Motion', annee:2024, outils:'After Effects', tags:'Texte, rythme', cadre:'',
    desc:'Exemple : titres animés sur une musique. Ajoute ta vidéo.', titreEn:'Kinetic Typography', tagsEn:'Text, rhythm', descEn:'Titles animated to music.' },
  { id:'Pub', titre:'"One Step in a better World"', cat:'Vidéo', annee:2025, outils:'Premiere Pro', tags:'Tournage, Montage', cadre:'universitaire',
    desc:"Projet universitaire: Réalisation d'une pub Nike mettant en scene le recyclage des chaussures usées en les transformant en outils sportif comme le sol, barrière d'athlétisme ou autre", video:'assets/video/pub.mp4', poster:'assets/img/capture-d-ecran-2026-10-01-194544.png', tagsEn:'Shooting, editing', descEn:'University project: a Nike ad showing how worn-out shoes are recycled into sports equipment, such as flooring, athletics hurdles and more.' },
  { id:'cristal', titre:'Grappe minérale', cat:'3D', annee:2024, outils:'Blender', tags:'Low poly, environnement', cadre:'',
    desc:"Des prismes facettés orientés autour d'un socle, comme une géode ouverte.", demo:'cristal', titreEn:'Mineral Cluster', tagsEn:'Low poly, environment', descEn:'Faceted prisms arranged around a base, like an open geode.' },
  { id:'totem', titre:'Totem', cat:'3D', annee:2023, outils:'Blender', tags:'Matières, lookdev', cadre:'',
    desc:'Cinq volumes empilés, chacun dans une matière différente, pour tester les rendus.', demo:'totem', tagsEn:'Materials, lookdev', descEn:'Five stacked volumes, each in a different material, to test renders.' }
];

const COMPETENCES = [
  { cat:'3D', nom:'Modélisation 3D', outil:'Blender', items:['Modélisation','Sculpt','Texturing','Lighting','Rendu','Rig simple'], nomEn:'3D modeling', itemsEn:['Modeling','Sculpting','Texturing','Lighting','Rendering','Basic rigging'] },
  { cat:'2D', nom:'Illustration 2D', outil:'Photoshop', items:['Peinture numérique','Croquis','Retouche'], nomEn:'2D illustration', itemsEn:['Digital painting','Sketching','Retouching'] },
  { cat:'Photo', nom:'Photographie', outil:'Lightroom', items:['Portrait','Studio','Urbain','Étalonnage','Nature'], nomEn:'Photography', itemsEn:['Portrait','Studio','Urban','Color grading','Nature'] },
  { cat:'Vidéo', nom:'Vidéo', outil:'Premiere Pro', items:['Tournage','Montage','Sound design'], nomEn:'Video', itemsEn:['Shooting','Editing','Sound design'] },
  { cat:'Motion', nom:'Motion design', outil:'After Effects', items:['Logo animé','Typographie animée','Transitions','Compositing'], nomEn:'Motion design', itemsEn:['Logo animation','Kinetic typography','Transitions','Compositing'] },
  { cat:'2D', nom:'Illustration 2D', outil:'Illustrator', items:['Création de logo','Typographie','Motifs'], nomEn:'2D illustration', itemsEn:['Logo design','Typography','Patterns'] },
  { cat:'2D', nom:'Illustration 2D', outil:'Procreate', items:['Peinture numérique','Character design'], nomEn:'2D illustration', itemsEn:['Digital painting','Character design'] }
];

// Ton CV, au centre de la page Compétences : fichier = le .pdf, apercu = une image de la première page
// (fichierEn / apercuEn : un CV en anglais, montré quand le site est en anglais)
const CV = { fichier:'assets/doc/cv-loutsyam-2-1-2.pdf', apercu:'assets/img/capture-d-ecran-2026-10-03-135418.png' };

// Langues : niveau en toutes lettres, points de 1 à 5 pour la jauge
const LANGUES = [
  { nom:'Français', niveau:'Langue maternelle', points:5, nomEn:'French', niveauEn:'Native language' },
  { nom:'Anglais', niveau:'B1+', points:3, nomEn:'English' }
];

// Influences : laisse img vide pour un emplacement « à débloquer »
const INFLUENCES = [
  { titre:'Red Dead Redemption 2', img:'assets/img/hpl5mtwqgovf9vjqlfui6sdb5jl4obsq.avif' },
  { titre:'Chat Potté', img:'assets/img/chat-potte.jpg', titreEn:'Puss in Boots' },
  { titre:'Arcane', img:'assets/img/arcane.jpg' },
  { titre:'Overwatch', img:'assets/img/overwatch-tracer-cover.webp' },
  { titre:'Skylanders', img:'assets/img/skylanders-swap-force.jpg' },
  { titre:'Spider-Man : New Generation', img:'assets/img/mv5bmjmwndkxmtgzof5bml5banbnxkftztgwntkwntq3njm-v1.jpg', titreEn:'Spider-Man: Into the Spider-Verse' },
  { titre:"Baldur's gate 3", img:'assets/img/apps-11593-13550459053619040-9c555c73-a698-4992-b0f3-c5084cf18b5e.jpg' },
  { titre:'Kung Fu Panda', img:'assets/img/18944269-2.jpg' },
  { titre:'Arthur et les Minimoys', img:'assets/img/arthuir-et-les-minimoys.jpg', titreEn:'Arthur and the Invisibles' },
  { titre:'Ready Player One', img:'assets/img/ready-player-one.jpg' }
];
