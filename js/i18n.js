/* =====================================================================
   LANGUE DU SITE : français ou anglais
   Le français est écrit directement dans les pages. Ici :
   - EN traduit les textes de l'interface (la clé est le texte français) ;
   - tr() prend la version anglaise d'un contenu de data.js (champ titreEn, descEn…) ;
   - translatePage() traduit les textes et attributs déjà présents dans la page.
   Choix retenu dans le navigateur ; sinon, anglais si le navigateur n'est pas en français.
   ===================================================================== */
export const LANG = (() => {
  try{ const s = JSON.parse(localStorage.getItem('lsp-lang')); if(s === 'fr' || s === 'en') return s; }catch(e){}
  return /^fr\b/i.test(navigator.language || 'fr') ? 'fr' : 'en';
})();

const EN = {
  /* Titres d'onglet et descriptions */
  'Loutsyam Sanchez-Perrault · Portfolio':'Loutsyam Sanchez-Perrault · Portfolio',
  'Projets · Loutsyam Sanchez-Perrault':'Projects · Loutsyam Sanchez-Perrault',
  'Profil · Loutsyam Sanchez-Perrault':'Profile · Loutsyam Sanchez-Perrault',
  'Compétences · Loutsyam Sanchez-Perrault':'Skills · Loutsyam Sanchez-Perrault',
  'Cinématique · Loutsyam Sanchez-Perrault':'Cinematic · Loutsyam Sanchez-Perrault',
  'Influences · Loutsyam Sanchez-Perrault':'Influences · Loutsyam Sanchez-Perrault',
  'Multijoueur · Loutsyam Sanchez-Perrault':'Multiplayer · Loutsyam Sanchez-Perrault',
  'Mentions légales · Loutsyam Sanchez-Perrault':'Legal notice · Loutsyam Sanchez-Perrault',
  'Portfolio de Loutsyam Sanchez-Perrault : 3D, illustration, photographie, vidéo et motion design.':'Portfolio of Loutsyam Sanchez-Perrault: 3D, illustration, photography, video and motion design.',
  'Tous les projets de Loutsyam : 3D, 2D, photo, vidéo, motion.':'All of Loutsyam’s projects: 3D, 2D, photo, video, motion.',
  'Qui est Loutsyam Sanchez-Perrault.':'Who Loutsyam Sanchez-Perrault is.',
  'Le CV, les compétences techniques et les langues de Loutsyam Sanchez-Perrault.':'The résumé, technical skills and languages of Loutsyam Sanchez-Perrault.',
  'Le showreel de Loutsyam.':'Loutsyam’s showreel.',
  'Les influences de Loutsyam.':'Loutsyam’s influences.',
  'Contacter Loutsyam Sanchez-Perrault.':'Contact Loutsyam Sanchez-Perrault.',
  'Mentions légales et politique de confidentialité du portfolio de Loutsyam Sanchez-Perrault.':'Legal notice and privacy policy of Loutsyam Sanchez-Perrault’s portfolio.',

  /* Barre du haut, commandes, messages */
  'Menu principal':'Main menu',
  'Retour au menu':'Back to menu',
  'Son de l\'interface':'Interface sound',
  'Son activé':'Sound on',
  'Son coupé':'Sound off',
  'Naviguer':'Navigate',
  'Choisir':'Select',
  'Onglets':'Tabs',
  'Parcourir':'Browse',
  'Inspecter':'Inspect',
  'Entrée':'Enter',
  'Échap':'Esc',

  /* Les six écrans */
  'Projets':'Projects',
  'Mes réalisations':'My work',
  'Profil':'Profile',
  'Qui je suis':'Who I am',
  'Compétences':'Skills',
  'Ce que je sais faire':'What I can do',
  'Cinématique':'Cinematic',
  'Mon showreel':'My showreel',
  'Ce qui m’inspire':'What inspires me',
  'Multijoueur':'Multiplayer',
  'Me contacter':'Contact me',
  'Mentions légales':'Legal notice',

  /* Disciplines et cadre des projets */
  'Illustration 2D':'2D illustration',
  'Jeu vidéo':'Video game',
  'Voir le site':'Visit the website',
  'Photographie':'Photography',
  'Vidéo':'Video',
  'Tout':'All',
  'Universitaire':'University',
  'Perso':'Personal',
  'Projet universitaire':'University project',
  'Projet perso':'Personal project',

  /* Accueil */
  'Écran titre':'Title screen',
  'Chargement…':'Loading…',
  'Arche en pierre ouvrant sur un ciel de coucher de soleil, une lune, une tour et un chemin':'Stone arch opening onto a sunset sky, a moon, a tower and a path',
  'Portfolio · 3D, 2D, photo, vidéo, motion':'Portfolio · 3D, 2D, photo, video, motion',
  'Appuie pour commencer':'Press to start',
  'Quelques œuvres au hasard':'A few random artworks',
  'projets ·':'projects ·',
  'Créateur multimédia · 3D, 2D, photo, vidéo, motion':'Multimedia creator · 3D, 2D, photo, video, motion',
  'clique sur une œuvre pour l’ouvrir':'click an artwork to open it',

  /* Projets */
  'Tous mes projets, des plus récents aux plus anciens':'All my projects, newest first',
  'Filtrer par discipline':'Filter by discipline',
  'Affichage':'View',
  'Inventaire':'Inventory',
  'Journal':'Log',
  'Aucun projet dans cette discipline pour l’instant.':'No projects in this discipline yet.',
  'projet':'project',
  'projets':'projects',
  'Retour aux projets':'Back to projects',
  'Menu':'Menu',
  'Discipline':'Discipline',
  'Année':'Year',
  'Outils':'Tools',
  'Catégorie':'Category',
  'Geste':'Pose',
  'Plier les doigts':'Bend the fingers',
  'Rotation':'Rotate',
  'Filaire':'Wireframe',
  'Recentrer':'Recenter',
  'Plein écran':'Full screen',
  'Projet précédent':'Previous project',
  'Projet suivant':'Next project',
  'Glisse pour tourner l’objet':'Drag to rotate the object',
  'La 3D n’est pas disponible sur ce navigateur':'3D is not available in this browser',
  'Le modèle n’a pas pu être chargé':'The model could not be loaded',
  'Photos à venir':'Photos coming soon',
  'Vidéo à venir':'Video coming soon',
  'Animation à venir':'Animation coming soon',
  'Image à venir':'Image coming soon',
  'Images à venir':'Images coming soon',
  'Rendu à venir':'Render coming soon',

  /* Profil */
  'Qui je suis, en fiche de personnage':'Who I am, as a character sheet',
  'Arche en pierre ouvrant sur un ciel de coucher de soleil':'Stone arch opening onto a sunset sky',
  'Histoire':'Story',
  'Ce que j’aime':'What I love',
  'Animal totem':'Spirit animal',
  'Équipement':'Gear',
  'Pseudo : ':'Nickname: ',

  /* Compétences */
  'Mon CV, mes outils et mes langues':'My résumé, my tools and my languages',
  'Compétences techniques':'Technical skills',
  'Mon CV':'My résumé',
  'Langues':'Languages',
  'Aperçu du CV de Loutsyam Sanchez-Perrault':'Preview of Loutsyam Sanchez-Perrault’s résumé',
  'Ouvrir le CV dans un nouvel onglet':'Open the résumé in a new tab',
  'Ouvrir':'Open',
  'Télécharger le CV':'Download résumé',
  'bientôt disponible':'coming soon',
  'Niveau':'Level',
  'sur':'out of',

  /* Cinématique */
  'Le récap de ce dont je suis le plus fier':'A recap of the work I’m proudest of',
  'Lancer la cinématique':'Play the cinematic',
  'Cinématique en préparation':'Cinematic in the works',

  /* Influences */
  'Les univers qui m’ont construit':'The worlds that shaped me',
  'À débloquer':'Locked',
  'Design et art':'Design and art',
  'Mouvements et styles':'Movements and styles',
  'Jeux, films et séries':'Games, films and series',

  /* Multijoueur */
  'Une idée, un stage, une collab ? On lance la partie':'An idea, an internship, a collab? Let’s start the game',
  'Travaillons':'Let’s work',
  'ensemble':'together',
  'Réseau':'Network',
  'Copier l’adresse e-mail':'Copy e-mail address',
  'Adresse copiée':'Address copied',

  /* Mentions légales */
  'Qui édite ce site, qui l’héberge, et ce qu’il fait de tes données':'Who publishes this site, who hosts it, and what it does with your data',
  'Éditeur du site':'Publisher',
  'Ce site est le portfolio personnel et non commercial de':'This site is the personal, non-commercial portfolio of',
  ', étudiant en création multimédia.':', a multimedia design student.',
  'Directeur de la publication':'Publication director',
  'Contact':'Contact',
  'Hébergement':'Hosting',
  'Hébergeur':'Host',
  'GitHub, Inc. (service GitHub Pages)':'GitHub, Inc. (GitHub Pages service)',
  'Adresse':'Address',
  '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis':'88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA',
  'Téléphone':'Phone',
  'Site':'Website',
  'Propriété intellectuelle':'Intellectual property',
  'Les créations présentées sur ce site (modèles 3D, illustrations, photographies, vidéos, animations, logo et interface, musique de fond) sont la propriété de Loutsyam Sanchez-Perrault, sauf mention contraire. Toute reproduction, représentation ou réutilisation, totale ou partielle, sans autorisation écrite préalable est interdite (articles L.122-4 et suivants du Code de la propriété intellectuelle).':'The works shown on this site (3D models, illustrations, photographs, videos, animations, logo and interface, background music) belong to Loutsyam Sanchez-Perrault unless stated otherwise. Any reproduction, display or reuse, in whole or in part, without prior written permission is prohibited (articles L.122-4 et seq. of the French Intellectual Property Code).',
  'Les visuels de la page Influences (films, séries et jeux vidéo) appartiennent à leurs ayants droit respectifs. Ils sont présentés uniquement comme références personnelles, sans but commercial. Pour demander le retrait d’un visuel, écris à l’adresse de contact ci-dessus.':'The images on the Influences page (films, series and video games) belong to their respective rights holders. They are shown only as personal references, for non-commercial purposes. To request the removal of an image, write to the contact address above.',
  'Le site utilise la bibliothèque three.js (licence MIT) et les polices Bricolage Grotesque et Hanken Grotesk (licence SIL Open Font).':'This site uses the three.js library (MIT license) and the Bricolage Grotesque and Hanken Grotesk fonts (SIL Open Font License).',
  'Données personnelles et cookies':'Personal data and cookies',
  'Ce site ne demande aucune inscription, ne contient aucun formulaire, ne dépose aucun cookie et ne mesure pas l’audience.':'This site requires no sign-up, has no forms, sets no cookies and does not track visitors.',
  'Pour son fonctionnement, il enregistre uniquement dans ton navigateur, sans jamais les transmettre :':'To work, it only stores the following in your browser, without ever sending them anywhere:',
  'ta préférence pour le son et la musique (activés ou coupés) ;':'your sound and music preference (on or off);',
  'ta langue préférée pour le site (français ou anglais) ;':'your preferred language for the site (French or English);',
  'le fait d’avoir déjà vu l’écran titre, le temps de ta visite, pour ne pas le rejouer à chaque page ;':'whether you have already seen the title screen during your visit, so it does not replay on every page;',
  'l’endroit où en est la musique, le temps de ta visite, pour qu’elle continue d’une page à l’autre.':'where the music is, during your visit, so it carries on from page to page.',
  'Pour afficher les polices et les objets 3D, ta visite charge des fichiers depuis':'To display fonts and 3D objects, your visit loads files from',
  '(Google) et':'(Google) and',
  '. Comme pour tout site web, ces services reçoivent alors ton adresse IP. Leurs politiques de confidentialité s’appliquent à ces échanges.':'. As with any website, these services then receive your IP address. Their privacy policies apply to these exchanges.',
  'Si tu m’écris par e-mail, ton adresse et ton message servent seulement à te répondre et ne sont ni partagés ni réutilisés.':'If you e-mail me, your address and message are only used to reply to you and are never shared or reused.',
  'Conformément au RGPD et à la loi Informatique et Libertés, tu peux demander l’accès, la rectification ou la suppression de tes données en écrivant à l’adresse de contact. Tu peux aussi adresser une réclamation à la':'Under the GDPR and the French Data Protection Act, you can request access to, correction or deletion of your data by writing to the contact address. You can also file a complaint with the',
  'Liens externes et droit applicable':'External links and governing law',
  'Le site renvoie vers des services externes (ArtStation, LinkedIn, Instagram). Leur contenu et leur politique de confidentialité ne dépendent pas de l’éditeur de ce site.':'This site links to external services (ArtStation, LinkedIn, Instagram). Their content and privacy policies are not controlled by the publisher of this site.',
  'Le présent site et ces mentions sont soumis au droit français.':'This site and this notice are governed by French law.',
  'Dernière mise à jour : 1':'Last updated: October 1',
  'er':'',
  'octobre 2026':', 2026'
};

export const t = s => LANG === 'en' && EN[s] != null ? EN[s] : s;
// Contenu de data.js : la version anglaise (champ « …En ») si elle existe, sinon le français
export const tr = (o, k) => {
  const en = o && o[k + 'En'];
  return LANG === 'en' && en && (!Array.isArray(en) || en.length) ? en : o[k];
};

// Traduit les textes et les attributs déjà présents dans la page
function translatePage(){
  if(LANG !== 'en') return;
  document.documentElement.lang = 'en';
  document.title = t(document.title);
  const desc = document.querySelector('meta[name="description"]');
  if(desc) desc.content = t(desc.content);
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for(let n; (n = walk.nextNode());){
    const k = n.nodeValue.trim();
    if(k && EN[k] != null && n.parentNode.nodeName !== 'STYLE') n.nodeValue = n.nodeValue.replace(k, EN[k]);
  }
  document.querySelectorAll('[aria-label], [alt]').forEach(el => ['aria-label', 'alt'].forEach(a => {
    const v = el.getAttribute(a); if(v && EN[v] != null) el.setAttribute(a, EN[v]);
  }));
}
translatePage();
