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
  histoire:['Hi, I’m Loutsyam, a multimedia student passionate about 3D creation. I love bringing ideas to life through shapes, lighting, and the small details that make a project stand out.','For me, it’s not just about making something look good, but about building visual worlds and experiences that leave an impact. I created this space to let my work speak for itself and maybe so we can imagine something even more ambitious together.'],
  histoireLangue:'en',
  traits:['Calme','Discret','Pro','Un brin badass'],
  origines:['Française','Espagnole','Africaine','Italienne'],
  compagnon:'Maki catta',
  equipement:['Blender','Photoshop','After Effects','Premiere Pro','Lightroom','Figma']
};

const DISCIPLINES = { '3D':'3D', '2D':'Illustration 2D', Photo:'Photographie', 'Vidéo':'Vidéo', Motion:'Motion design' };

/* Tous les projets (« quêtes »).
   cat     : 3D, 2D, Photo, Vidéo ou Motion
   rarete  : legendaire (tes meilleurs), epique ou rare
   Médias  : img (une image), images:[...] (galerie), video (.mp4), demo (modèle généré), glb (ton fichier .glb) */
const PROJETS = [
  { id:'autoportrait', titre:'autoportrait', cat:'2D', annee:2026, outils:'illustrator', tags:'autoportrait', rarete:'rare',
    desc:"réalisation d'un autoportrait avec recherche personnel ", img:'assets/img/arche-parcours.svg' },
  { id:'main', titre:'Main, étude', cat:'3D', annee:2026, outils:'Blender, Three.js', tags:'Personnage, rig', rarete:'legendaire',
    desc:'Une main stylisée dont chaque phalange est articulée. Le curseur Geste plie les doigts en direct.', demo:'main' },
  { id:'loup', titre:'Guerrier loup', cat:'3D', annee:2025, outils:'Blender, Substance Painter', tags:'Personnage, texturing', rarete:'legendaire',
    desc:'Personnage en pose de référence, sculpté puis texturé. Ajoute le fichier .glb pour le faire tourner en 3D.', img:'assets/img/guerrier-loup.jpg' },
  { id:'portrait', titre:'Portrait peint', cat:'2D', annee:2025, outils:'Photoshop', tags:'Peinture numérique', rarete:'epique',
    desc:'Autoportrait au miroir, travail de la lumière sur les cheveux et la peau.', img:'assets/img/portrait-peint.jpg', rond:true },
  { id:'cameleon', titre:'Caméléon en costume', cat:'3D', annee:2025, outils:'Blender', tags:'Personnage, stylisé', rarete:'epique',
    desc:"Personnage cartoon, chemise et cravate. Ajoute le fichier .glb pour l'ouvrir en 3D.", img:'assets/img/cameleon.jpg' },
  { id:'reel-ecole', titre:'Court-métrage de fin d’année', cat:'Vidéo', annee:2025, outils:'Premiere Pro, DaVinci Resolve', tags:'Réalisation, montage', rarete:'rare',
    desc:'Exemple : remplace par ta vidéo, son résumé et ton rôle sur le tournage.' },
  { id:'logo-anime', titre:'Logo animé', cat:'Motion', annee:2025, outils:'After Effects', tags:'Identité, animation', rarete:'rare',
    desc:"Exemple : animation d'un logo en quelques secondes. Ajoute ton export .mp4." },
  { id:'studio', titre:'Portraits en studio', cat:'Photo', annee:2025, outils:'Lightroom', tags:'Portrait, lumière', rarete:'rare',
    desc:'Exemple : série de portraits. Ajoute tes photos dans images:[...] pour créer une galerie.' },
  { id:'etudes', titre:'Études de personnage', cat:'2D', annee:2024, outils:'Encre, papier', tags:'Croquis, recherche', rarete:'rare',
    desc:"Planche de recherche : expressions, silhouette et costume d'un même personnage.", img:'assets/img/etudes-personnage.jpg' },
  { id:'vase', titre:'Vase à ondes', cat:'3D', annee:2024, outils:'Blender', tags:'Objet, procédural', rarete:'rare',
    desc:"Un profil tourné dont le galbe suit une onde amortie, pensé pour l'impression 3D.", demo:'vase' },
  { id:'nuit', titre:'Ville la nuit', cat:'Photo', annee:2024, outils:'Lightroom', tags:'Urbain, pose longue', rarete:'rare',
    desc:'Exemple : série photo en extérieur. Ajoute tes images.' },
  { id:'titres', titre:'Typographie animée', cat:'Motion', annee:2024, outils:'After Effects', tags:'Texte, rythme', rarete:'rare',
    desc:'Exemple : titres animés sur une musique. Ajoute ta vidéo.' },
  { id:'concert', titre:'Captation de concert', cat:'Vidéo', annee:2024, outils:'Premiere Pro', tags:'Tournage, multicam', rarete:'rare',
    desc:'Exemple : captation live. Ajoute ta vidéo.' },
  { id:'cristal', titre:'Grappe minérale', cat:'3D', annee:2024, outils:'Blender', tags:'Low poly, environnement', rarete:'rare',
    desc:"Des prismes facettés orientés autour d'un socle, comme une géode ouverte.", demo:'cristal' },
  { id:'totem', titre:'Totem', cat:'3D', annee:2023, outils:'Blender', tags:'Matières, lookdev', rarete:'rare',
    desc:'Cinq volumes empilés, chacun dans une matière différente, pour tester les rendus.', demo:'totem' }
];

const COMPETENCES = [
  { cat:'3D', nom:'Modélisation 3D', outil:'Blender', items:['Modélisation','Sculpt','Texturing','Lighting','Rendu','Rig simple'] },
  { cat:'2D', nom:'Illustration 2D', outil:'Photoshop', items:['Peinture numérique','Croquis','Character design','Retouche'] },
  { cat:'Photo', nom:'Photographie', outil:'Lightroom', items:['Portrait','Studio','Urbain','Étalonnage'] },
  { cat:'Vidéo', nom:'Vidéo', outil:'Premiere Pro', items:['Tournage','Montage','Étalonnage','Sound design'] },
  { cat:'Motion', nom:'Motion design', outil:'After Effects', items:['Logo animé','Typographie animée','Transitions','Compositing'] }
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
