/* =====================================================================
   CONTENU DU PORTFOLIO : c'est le seul fichier à modifier au quotidien
   (tu peux aussi passer par l'espace admin : admin/index.html)
   ===================================================================== */

const LIENS = { artstation:'https://www.artstation.com/cosmos-san2', linkedin:'https://www.linkedin.com/in/loutsyam-sanchez-perrault-a61958300/', instagram:'https://www.instagram.com/louscastor/', email:'sanchezloutsyam@gmail.com' };

// Ta cinématique (showreel) : chemin du .mp4 et image d'aperçu.
// Tant que video est vide, un aperçu 3D animé s'affiche.
const SHOWREEL = { video:'', poster:'' };

const PROFIL = {
  pseudo:'Loulou',
  classe:'Créateur multimédia',
  avatar:'',
  histoire:['Hi, I’m Loutsyam, a multimedia student passionate about 3D creation. I love bringing ideas to life through shapes, lighting, and the small details that make a project stand out.','For me, it’s not just about making something look good, but about building visual worlds and experiences that leave an impact. I created this space to let my work speak for itself and maybe so we can imagine something even more ambitious together.'],
  histoireLangue:'en',
  traits:['Calme','Discret','Pro','Un brin badass'],
  origines:['Française','Espagnole','Africaine','Italienne'],
  compagnon:'Maki catta',
  equipement:['Blender','Photoshop','After Effects','Premiere Pro','Lightroom','Figma']
};

const DISCIPLINES = { '3D':'3D', '2D':'Illustration 2D', Photo:'Photographie', 'Vidéo':'Vidéo', Motion:'Motion design' };

/* Tous les projets.
   cat     : 3D, 2D, Photo, Vidéo ou Motion
   cadre   : universitaire, perso, ou vide (pas d'étiquette)
   Médias  : img (une image), images:[...] (galerie), video (.mp4), demo (modèle généré), glb (ton fichier .glb) */
const PROJETS = [
  { id:'competences-hard-skills', titre:'Compétences Hard-skills', cat:'2D', annee:2025, outils:'Illustrator', tags:'', cadre:'universitaire',
    desc:'Représentation des compétences: Hard-skills', img:'assets/img/esprit-d-equipe.jpg', images:['assets/img/calme.jpg','assets/img/capacite-d-ecoute.jpg'] },
  { id:'competences-soft-skills', titre:'Compétences Soft-skills', cat:'Photo', annee:2025, outils:'Photoshop', tags:'Personnage', cadre:'universitaire',
    desc:'Représentation des compétences: soft-skills', img:'assets/img/sport-collectif-sae103.png', images:['assets/img/autoportrait.png','assets/img/geste-1er-secours.png','assets/img/peinture-numeriquesae103.png','assets/img/production-mecanique.png','assets/img/programmation-c.png','assets/img/sport-collectif-sae103.png'] },
  { id:'amour', titre:'Amour', cat:'2D', annee:2024, outils:'Procreate', tags:'Personnage', cadre:'perso',
    desc:'Portrait peint d’une jeune femme, la main posée sur le front. J’ai surtout travaillé les cheveux mèche par mèche et la lumière douce sur le visage, dans un cadre rond qui ramène le regard vers ses yeux.', img:'assets/img/amour.jpg', rond:true },
  { id:'all-might', titre:'All might', cat:'2D', annee:2020, outils:'Procreate', tags:'Personnage', cadre:'perso',
    desc:'All Might, de My Hero Academia, qui pointe le spectateur du doigt. J’ai choisi cette pose pour la perspective : le bras passe au premier plan et paraît immense, ce qui donne toute sa force au geste.', img:'assets/img/all-might.jpg' },
  { id:'ace', titre:'Ace', cat:'2D', annee:2020, outils:'Procreate', tags:'Personnage', cadre:'perso',
    desc:'Portgas D. Ace, de One Piece, en pose de combat, la main tendue vers le spectateur. Un exercice de raccourci : la main en grand au premier plan, le corps qui recule et se tord derrière.', img:'assets/img/ace.jpg' },
  { id:'sanji', titre:'Sanji', cat:'2D', annee:2022, outils:'Procreate', tags:'Personnage', cadre:'perso',
    desc:'Sanji, de One Piece : deux portraits encadrent une scène de son enfance, de dos face à une silhouette bien plus grande. Un dessin au trait seul, pour me concentrer sur les expressions et sur une composition qui raconte une histoire.', img:'assets/img/sanji.jpg' },
  { id:'dracaufeu', titre:'Dracaufeu', cat:'2D', annee:2021, outils:'Procreate', tags:'Créature, fan art', cadre:'perso',
    desc:'Dracaufeu, le Pokémon, en train de cracher du feu. Un dessin rapide en couleurs vives, centré sur le mouvement de la tête et des flammes.', img:'assets/img/dracaufeu.jpg' },
  { id:'galaxie', titre:'Galaxie', cat:'2D', annee:2022, outils:'Procreate', tags:'environnement', cadre:'perso',
    desc:'Une galaxie violette qui tourbillonne dans le noir, entourée de petits motifs blancs comme des fleurs étranges. Un travail sur les dégradés et la lumière, sans personnage cette fois.', img:'assets/img/galaxy.jpg' },
  { id:'souvenir', titre:'Souvenir', cat:'2D', annee:2022, outils:'Procreate', tags:'', cadre:'perso',
    desc:'Un œil en très gros plan, une larme au bord. Dans l’iris, on devine la silhouette d’un chat, comme un souvenir qui reste. J’ai travaillé les reflets, les cils et le volume de la larme.', img:'assets/img/oeil-triste.jpg' },
  { id:'autoportrait', titre:'autoportrait', cat:'2D', annee:2026, outils:'illustrator', tags:'autoportrait', cadre:'perso',
    desc:"réalisation d'un autoportrait avec recherche personnel ", img:'assets/img/arche-parcours.svg' },
  { id:'main', titre:'Main, étude', cat:'3D', annee:2026, outils:'Blender, Three.js', tags:'Personnage, rig', cadre:'',
    desc:'Une main stylisée dont chaque phalange est articulée. Le curseur Geste plie les doigts en direct.', demo:'main' },
  { id:'loup', titre:'Guerrier loup', cat:'3D', annee:2025, outils:'Blender, Substance Painter', tags:'Personnage, texturing', cadre:'',
    desc:'Personnage en pose de référence, sculpté puis texturé. Ajoute le fichier .glb pour le faire tourner en 3D.', img:'assets/img/guerrier-loup.jpg' },
  { id:'cameleon', titre:'Caméléon en costume', cat:'3D', annee:2025, outils:'Blender', tags:'Personnage, stylisé', cadre:'',
    desc:"Personnage cartoon, chemise et cravate. Ajoute le fichier .glb pour l'ouvrir en 3D.", img:'assets/img/cameleon.jpg' },
  { id:'reel-ecole', titre:'Aftermovies Rock en seine', cat:'Vidéo', annee:2026, outils:'Premiere Pro', tags:'montage', cadre:'universitaire',
    desc:"Réalisation d'un aftermovie dans le cadre d'un redesign du site et de sa communication.", video:'assets/video/res25.mp4', poster:'assets/img/capture-d-ecran-2026-10-01-201041.png' },
  { id:'logo-anime', titre:'Logo animé', cat:'Motion', annee:2025, outils:'After Effects', tags:'Identité, animation', cadre:'',
    desc:"Exemple : animation d'un logo en quelques secondes. Ajoute ton export .mp4." },
  { id:'studio', titre:'Corbeaux', cat:'Photo', annee:2025, outils:'Photoshop', tags:'Animalier, paysage', cadre:'perso',
    desc:'Deux corbeaux au sommet d’un arbre, sous un ciel blanc. J’ai gardé beaucoup de ciel vide dans le cadre pour que les deux silhouettes noires ressortent et installent une ambiance un peu inquiétante.', img:'assets/img/image-corbeaux.jpg' },
  { id:'vase', titre:'Vase à ondes', cat:'3D', annee:2024, outils:'Blender', tags:'Objet, procédural', cadre:'',
    desc:"Un profil tourné dont le galbe suit une onde amortie, pensé pour l'impression 3D.", demo:'vase' },
  { id:'nuit', titre:'Chat', cat:'Photo', annee:2026, outils:'Lightroom', tags:'pose longue', cadre:'perso',
    desc:'Photographie de Chat', img:'assets/img/dsc-0057-1.jpg' },
  { id:'titres', titre:'Typographie animée', cat:'Motion', annee:2024, outils:'After Effects', tags:'Texte, rythme', cadre:'',
    desc:'Exemple : titres animés sur une musique. Ajoute ta vidéo.' },
  { id:'Pub', titre:'"One Step in a better World"', cat:'Vidéo', annee:2025, outils:'Premiere Pro', tags:'Tournage, Montage', cadre:'universitaire',
    desc:"Projet universitaire: Réalisation d'une pub Nike mettant en scene le recyclage des chaussures usées en les transformant en outils sportif comme le sol, barrière d'athlétisme ou autre", video:'assets/video/pub.mp4', poster:'assets/img/capture-d-ecran-2026-10-01-194544.png' },
  { id:'cristal', titre:'Grappe minérale', cat:'3D', annee:2024, outils:'Blender', tags:'Low poly, environnement', cadre:'',
    desc:"Des prismes facettés orientés autour d'un socle, comme une géode ouverte.", demo:'cristal' },
  { id:'totem', titre:'Totem', cat:'3D', annee:2023, outils:'Blender', tags:'Matières, lookdev', cadre:'',
    desc:'Cinq volumes empilés, chacun dans une matière différente, pour tester les rendus.', demo:'totem' }
];

const COMPETENCES = [
  { cat:'3D', nom:'Modélisation 3D', outil:'Blender', items:['Modélisation','Sculpt','Texturing','Lighting','Rendu','Rig simple'] },
  { cat:'2D', nom:'Illustration 2D', outil:'Photoshop', items:['Peinture numérique','Croquis','Retouche'] },
  { cat:'Photo', nom:'Photographie', outil:'Lightroom', items:['Portrait','Studio','Urbain','Étalonnage','Nature'] },
  { cat:'Vidéo', nom:'Vidéo', outil:'Premiere Pro', items:['Tournage','Montage','Sound design'] },
  { cat:'Motion', nom:'Motion design', outil:'After Effects', items:['Logo animé','Typographie animée','Transitions','Compositing'] },
  { cat:'2D', nom:'Illustration 2D', outil:'Illustrator', items:['Création de logo','Typographie','Motifs'] },
  { cat:'2D', nom:'Illustration 2D', outil:'Procreate', items:['Peinture numérique','Character design'] }
];

// Influences : laisse img vide pour un emplacement « à débloquer »
const INFLUENCES = [
  { titre:'Red Dead Redemption 2', img:'assets/img/hpl5mtwqgovf9vjqlfui6sdb5jl4obsq.avif' },
  { titre:'Chat Potté', img:'assets/img/chat-potte.jpg' },
  { titre:'Arcane', img:'assets/img/arcane.jpg' },
  { titre:'Overwatch', img:'assets/img/overwatch-tracer-cover.webp' },
  { titre:'Skylanders', img:'assets/img/skylanders-swap-force.jpg' },
  { titre:'Spider-man : into the spider-verse', img:'assets/img/mv5bmjmwndkxmtgzof5bml5banbnxkftztgwntkwntq3njm-v1.jpg' },
  { titre:"Baldur's gate 3", img:'assets/img/apps-11593-13550459053619040-9c555c73-a698-4992-b0f3-c5084cf18b5e.jpg' },
  { titre:'Kung Fu Panda', img:'assets/img/18944269-2.jpg' },
  { titre:'Arthur et les Minimoys', img:'assets/img/arthuir-et-les-minimoys.jpg' },
  { titre:'Ready Player One', img:'assets/img/ready-player-one.jpg' }
];
