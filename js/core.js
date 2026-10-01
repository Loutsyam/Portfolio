/* =====================================================================
   NOYAU COMMUN À TOUTES LES PAGES
   HUD, sons, barre de commandes, raccourcis.
   ===================================================================== */

const $ = id => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Échappe un texte avant de l'insérer dans du HTML (guillemets, chevrons...)
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
const byId = Object.fromEntries(PROJETS.map(p => [p.id, p]));
// Cadre d'un projet : étiquette affichée sur les cartes et dans la fiche (vide = pas d'étiquette)
const CADRE = { universitaire:'Universitaire', perso:'Perso' };
const PAGE = document.body.dataset.screen;            // menu, projets, profil...

// Les six écrans du menu, utilisés par le menu et par la barre d'exploration
const MENU = [
  { id:'projets',     href:'projets.html',      lb:'Projets',     ds:'Mes réalisations' },
  { id:'profil',      href:'profil.html',      lb:'Profil',      ds:'Qui je suis' },
  { id:'competences', href:'competences.html', lb:'Compétences', ds:'Ce que je sais faire' },
  { id:'cinematique', href:'cinematique.html', lb:'Cinématique', ds:'Mon showreel' },
  { id:'influences',  href:'influences.html',  lb:'Influences',  ds:'Ce qui m’inspire' },
  { id:'contact',     href:'contact.html',     lb:'Multijoueur', ds:'Me contacter' }
];

/* ---- Stockage local sans risque ---- */
const store = {
  get(k, d){ try{ const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
};

/* ---- Message court en bas de l'écran ---- */
let toastTimer;
function toast(msg){
  const t = $('toast'); if(!t) return;
  t.textContent = msg; t.classList.add('toast--visible');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('toast--visible'), 2400);
}

/* ---- Sons d'interface et musique (activés par défaut) ---- */
let soundOn = store.get('lsp-sound', true), actx = null;
// Contexte audio partagé par les bips et la musique (créé au premier besoin)
function audio(){
  try{ actx = actx || new (window.AudioContext || window.webkitAudioContext)(); }catch(e){}
  return actx;
}
function blip(type = 'move'){
  if(!soundOn) return;
  try{
    // Son encore bloqué par le navigateur : on n'empile pas des bips qui partiraient tous d'un coup
    if(!audio() || actx.state !== 'running') return;
    const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime;
    const f = { move:660, ok:880, back:440 }[type] || 660;
    o.type = 'triangle'; o.frequency.setValueAtTime(f, t);
    if(type === 'ok') o.frequency.exponentialRampToValueAtTime(f * 1.5, t + .12);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.08, t + .01);
    g.gain.exponentialRampToValueAtTime(.0001, t + .12);
    o.connect(g).connect(actx.destination); o.start(t); o.stop(t + .4);
  }catch(e){}
}
const soundBtn = $('soundBtn');
soundBtn.setAttribute('aria-pressed', String(soundOn));
soundBtn.onclick = () => {
  // Son actif mais encore bloqué par le navigateur : ce premier clic le lance au lieu de le couper
  if(!(soundOn && typeof music !== 'undefined' && music.blocked)){ soundOn = !soundOn; store.set('lsp-sound', soundOn); }
  soundBtn.setAttribute('aria-pressed', String(soundOn));
  if(typeof music !== 'undefined') music.set(soundOn);
  blip('ok'); toast(soundOn ? 'Son activé' : 'Son coupé');
};

// Anciennes données du système de succès (retiré) : on les efface chez les visiteurs
try{ localStorage.removeItem('lsp-ach'); localStorage.removeItem('lsp-visited'); }catch(e){}

/* ---- Barre des commandes (rappel des touches) ---- */
const PROMPTS = {
  menu:   '<span class="prompts__item"><kbd>↑</kbd><kbd>↓</kbd> Naviguer</span><span class="prompts__item"><kbd>Entrée</kbd> Choisir</span>',
  projets:'<span class="prompts__item"><kbd>Q</kbd><kbd>E</kbd> Onglets</span><span class="prompts__item"><kbd>Tab</kbd> Parcourir</span><span class="prompts__item"><kbd>Entrée</kbd> Inspecter</span><span class="prompts__item"><kbd>Échap</kbd> Menu</span>'
};
$('prompts').innerHTML = PROMPTS[PAGE] || '<span class="prompts__item"><kbd>Échap</kbd> Retour au menu</span>';

/* ---- Échap : retour au menu (sauf si une fenêtre est ouverte) ---- */
addEventListener('keydown', e => {
  if(PAGE === 'menu' || e.key !== 'Escape') return;
  if(document.querySelector('dialog[open]')) return;
  blip('back'); location.href = 'index.html';
});

/* ---- À l'arrivée sur une page, on place le focus sur le titre ---- */
if(PAGE !== 'menu') document.querySelector('.screen__title')?.focus({ preventScroll:true });
