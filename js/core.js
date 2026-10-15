/* =====================================================================
   NOYAU COMMUN À TOUTES LES PAGES
   HUD, sons, barre de commandes, raccourcis.
   ===================================================================== */
import { PROJETS } from './contenu.js';
import { LANG, t } from './i18n.js';

export const $ = id => document.getElementById(id);
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Échappe un texte avant de l'insérer dans du HTML (guillemets, chevrons...)
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
export const byId = Object.fromEntries(PROJETS.map(p => [p.id, p]));
// Cadre d'un projet : étiquette affichée sur les cartes et dans la fiche (vide = pas d'étiquette)
export const CADRE = { universitaire:t('Universitaire'), perso:t('Perso') };
export const PAGE = document.body.dataset.screen;            // menu, projets, profil...

// Les six écrans du menu, utilisés par le menu et par la barre d'exploration
export const MENU = [
  { id:'projets',     href:'projets.html',     lb:t('Projets'),     ds:t('Mes réalisations') },
  { id:'profil',      href:'profil.html',      lb:t('Profil'),      ds:t('Qui je suis') },
  { id:'competences', href:'competences.html', lb:t('Compétences'), ds:t('Ce que je sais faire') },
  { id:'cinematique', href:'cinematique.html', lb:t('Cinématique'), ds:t('Mon showreel') },
  { id:'influences',  href:'influences.html',  lb:t('Influences'),  ds:t('Ce qui m’inspire') },
  { id:'contact',     href:'contact.html',     lb:t('Multijoueur'), ds:t('Me contacter') }
];

/* ---- Stockage local sans risque ---- */
export const store = {
  get(k, d){ try{ const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
};

/* ---- Message court en bas de l'écran ---- */
let toastTimer;
export function toast(msg){
  const t = $('toast'); if(!t) return;
  t.textContent = msg; t.classList.add('toast--visible');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('toast--visible'), 2400);
}

/* ---- Sons d'interface et musique (activés par défaut) ---- */
export let soundOn = store.get('lsp-sound', true);
let actx = null;
// Contexte audio partagé par les bips et la musique (créé au premier besoin)
export function audio(){
  try{ actx = actx || new (window.AudioContext || window.webkitAudioContext)(); }catch(e){}
  return actx;
}
export function blip(type = 'move'){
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
// La musique (music.js) se déclare ici en se chargeant
let music = null;
export const setMusic = m => { music = m; };

const soundBtn = $('soundBtn');
soundBtn.setAttribute('aria-pressed', String(soundOn));
soundBtn.onclick = () => {
  // Son actif mais encore bloqué par le navigateur : ce premier clic le lance au lieu de le couper
  if(!(soundOn && music?.blocked)){ soundOn = !soundOn; store.set('lsp-sound', soundOn); }
  soundBtn.setAttribute('aria-pressed', String(soundOn));
  music?.set(soundOn);
  blip('ok'); toast(t(soundOn ? 'Son activé' : 'Son coupé'));
};

// Anciennes données du système de succès (retiré) : on les efface chez les visiteurs
try{ localStorage.removeItem('lsp-ach'); localStorage.removeItem('lsp-visited'); }catch(e){}

/* ---- Barre des commandes (rappel des touches) ---- */
const prompt = (keys, label) => `<span class="prompts__item">${keys.map(k => `<kbd>${t(k)}</kbd>`).join('')} ${t(label)}</span>`;
const PROMPTS = {
  menu:   prompt(['↑', '↓'], 'Naviguer') + prompt(['Entrée'], 'Choisir'),
  projets:prompt(['Q', 'E'], 'Onglets') + prompt(['Tab'], 'Parcourir') + prompt(['Entrée'], 'Inspecter') + prompt(['Échap'], 'Menu')
};
$('prompts').innerHTML = PROMPTS[PAGE] || prompt(['Échap'], 'Retour au menu');

/* ---- Bouton de langue (barre du haut) : recharge la page dans l'autre langue ---- */
const langBtn = document.createElement('button');
langBtn.className = 'icon-btn icon-btn--lang';
langBtn.textContent = LANG === 'en' ? 'FR' : 'EN';
langBtn.lang = LANG === 'en' ? 'fr' : 'en';
langBtn.setAttribute('aria-label', LANG === 'en' ? 'Passer le site en français' : 'Switch the site to English');
langBtn.onclick = () => { store.set('lsp-lang', LANG === 'en' ? 'fr' : 'en'); location.reload(); };
document.querySelector('.hud__actions')?.prepend(langBtn);

/* ---- Échap : retour au menu (sauf si une fenêtre est ouverte) ---- */
addEventListener('keydown', e => {
  if(PAGE === 'menu' || e.key !== 'Escape') return;
  if(document.querySelector('dialog[open]')) return;
  blip('back'); location.href = 'index.html';
});

/* ---- À l'arrivée sur une page, on place le focus sur le titre ---- */
if(PAGE !== 'menu') document.querySelector('.screen__title')?.focus({ preventScroll:true });
