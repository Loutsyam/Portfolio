/* =====================================================================
   NOYAU COMMUN À TOUTES LES PAGES
   HUD, sons, succès, barre de commandes, raccourcis.
   ===================================================================== */

const $ = id => document.getElementById(id);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Échappe un texte avant de l'insérer dans du HTML (guillemets, chevrons...)
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
const byId = Object.fromEntries(PROJETS.map(p => [p.id, p]));
const RAR = { legendaire:'Légendaire', epique:'Épique', rare:'Rare' };
const RARCOL = { legendaire:'#FFE36E', epique:'#EE4F86', rare:'#B98BE0' };
const PAGE = document.body.dataset.screen;            // menu, quetes, profil...

// Les six écrans du menu, utilisés par le menu et par la barre d'exploration
const MENU = [
  { id:'quetes',      href:'quetes.html',      lb:'Projets',     ds:'Mes réalisations' },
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
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

/* ---- Sons d'interface (désactivés par défaut) ---- */
let soundOn = store.get('lsp-sound', false), actx = null;
function blip(type = 'move'){
  if(!soundOn) return;
  try{
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime;
    const f = { move:660, ok:880, back:440, ach:990 }[type] || 660;
    o.type = 'triangle'; o.frequency.setValueAtTime(f, t);
    if(type === 'ok' || type === 'ach') o.frequency.exponentialRampToValueAtTime(f * 1.5, t + .12);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.08, t + .01);
    g.gain.exponentialRampToValueAtTime(.0001, t + (type === 'ach' ? .35 : .12));
    o.connect(g).connect(actx.destination); o.start(t); o.stop(t + .4);
  }catch(e){}
}
const soundBtn = $('soundBtn');
soundBtn.setAttribute('aria-pressed', String(soundOn));
soundBtn.onclick = () => {
  soundOn = !soundOn; store.set('lsp-sound', soundOn);
  soundBtn.setAttribute('aria-pressed', String(soundOn));
  blip('ok'); toast(soundOn ? 'Son activé' : 'Son coupé');
};

/* ---- Succès ---- */
const ACHS = [
  { id:'arche',       nom:'Passer l’arche',          d:'Entrer dans le portfolio' },
  { id:'quete',       nom:'Premier projet',          d:'Ouvrir un projet' },
  { id:'inspecteur',  nom:'Inspecteur',              d:'Faire tourner un objet 3D' },
  { id:'explorateur', nom:'Explorateur',             d:'Visiter les six écrans du menu' },
  { id:'contact',     nom:'Prêt pour le multijoueur', d:'Prendre contact' }
];
const TROPHY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/></svg>';
const got = new Set(store.get('lsp-ach', []));

function renderAchs(){
  $('achCount').textContent = got.size + '/' + ACHS.length;
  $('achList').innerHTML = ACHS.map(a =>
    `<li class="${got.has(a.id) ? 'ok' : ''}"><span class="ic">${TROPHY}</span><div><b>${a.nom}</b><span>${got.has(a.id) ? a.d : 'Verrouillé : ' + a.d.toLowerCase()}</span></div></li>`
  ).join('');
}
function unlock(id){
  if(got.has(id)) return;
  got.add(id); store.set('lsp-ach', [...got]); renderAchs(); blip('ach');
  const a = ACHS.find(x => x.id === id);
  const el = document.createElement('div'); el.className = 'panel ach';
  el.innerHTML = `<span class="ic">${TROPHY}</span><div><small>Succès débloqué</small><b>${a.nom}</b></div>`;
  $('toasts').appendChild(el);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
  setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 500); }, 3200);
}
$('achBtn').onclick = () => { renderAchs(); $('achs').showModal(); };
$('achsClose').onclick = () => $('achs').close();
renderAchs();
document.querySelectorAll('[data-ach]').forEach(a => a.addEventListener('click', () => unlock(a.dataset.ach)));

/* ---- Exploration : visiter les six écrans débloque un succès ---- */
const visited = new Set(store.get('lsp-visited', []));
if(MENU.some(m => m.id === PAGE)){
  visited.add(PAGE); store.set('lsp-visited', [...visited]);
  if(MENU.every(m => visited.has(m.id))) setTimeout(() => unlock('explorateur'), 600);
}

/* ---- Barre des commandes (rappel des touches) ---- */
const PROMPTS = {
  menu:   '<span><kbd>↑</kbd><kbd>↓</kbd> Naviguer</span><span><kbd>Entrée</kbd> Choisir</span>',
  quetes: '<span><kbd>Q</kbd><kbd>E</kbd> Onglets</span><span><kbd>Tab</kbd> Parcourir</span><span><kbd>Entrée</kbd> Inspecter</span><span><kbd>Échap</kbd> Menu</span>'
};
$('prompts').innerHTML = PROMPTS[PAGE] || '<span><kbd>Échap</kbd> Retour au menu</span>';

/* ---- Échap : retour au menu (sauf si une fenêtre est ouverte) ---- */
addEventListener('keydown', e => {
  if(PAGE === 'menu' || e.key !== 'Escape') return;
  if(document.querySelector('dialog[open]')) return;
  blip('back'); location.href = 'index.html';
});

/* ---- À l'arrivée sur une page, on place le focus sur le titre ---- */
if(PAGE !== 'menu') document.querySelector('.scr-head h1')?.focus({ preventScroll:true });
