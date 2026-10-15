/* =====================================================================
   PAGE PROJETS : inventaire (grille) et journal (liste)
   ===================================================================== */
import { $, esc, byId, CADRE, blip } from './core.js';
import './music.js';
import { PROJETS, DISCIPLINES } from './contenu.js';
import { t, tr } from './i18n.js';
import { TH, mediaFor } from './three-kit.js';
import { openProject, openFromUrl } from './inspect.js';
// Du plus récent au plus ancien ; à année égale, l'ordre de data.js est conservé
const sorted = [...PROJETS].sort((a, b) => b.annee - a.annee);
// Modificateur BEM et texte de l'étiquette de cadre (rien si le cadre n'est pas précisé)
const cadreMod = (bloc, p) => CADRE[p.cadre] ? ` ${bloc}--${p.cadre}` : '';
const cadreTxt = p => CADRE[p.cadre] || '';
const TABS = { Tout:t('Tout'), ...Object.fromEntries(Object.entries(DISCIPLINES).map(([k, v]) => [k, t(v)])) };
const urlCat = new URLSearchParams(location.search).get('cat');   // projets.html?cat=3D
let filter = TABS[urlCat] ? urlCat : 'Tout', view = 'inv';

/* Onglets par discipline */
const tabBtns = [];
Object.entries(TABS).forEach(([k, lab]) => {
  const n = k === 'Tout' ? PROJETS.length : PROJETS.filter(p => p.cat === k).length;
  const b = document.createElement('button'); b.className = 'btn'; b.dataset.k = k;
  b.innerHTML = `${lab}<sup class="btn__count">${n}</sup>`;
  b.onclick = () => { setFilter(k); blip('move'); };
  tabBtns.push(b); $('projectTabs').appendChild(b);
});
$('projectTabs').insertAdjacentHTML('beforeend', '<span class="tabs__hint"><kbd>E</kbd></span>');

const visibleProjects = () => sorted.filter(p => filter === 'Tout' || p.cat === filter);
function setFilter(k){
  filter = k;
  tabBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === k)));
  const url = new URL(location); if(k === 'Tout') url.searchParams.delete('cat'); else url.searchParams.set('cat', k);
  history.replaceState(null, '', url);
  renderProjects();
}
function setView(v){
  view = v;
  $('vInv').setAttribute('aria-pressed', String(v === 'inv')); $('vLog').setAttribute('aria-pressed', String(v === 'log'));
  $('projectGrid').hidden = v !== 'inv'; $('projectLog').hidden = v !== 'log';
  renderProjects();
}
$('vInv').onclick = () => setView('inv');
$('vLog').onclick = () => setView('log');

/* Cartes d'inventaire et lignes du journal (créées une seule fois) */
const cardCache = new Map(), rowCache = new Map();
function cardEl(p){
  if(cardCache.has(p.id)) return cardCache.get(p.id);
  const b = document.createElement('button'); b.className = 'project-card' + cadreMod('project-card', p);
  const badge = cadreTxt(p) ? `<span class="project-card__badge">${cadreTxt(p)}</span>` : '';
  b.innerHTML = `<span class="project-card__frame"><span class="media">${badge}</span><span class="project-card__head"><b class="project-card__title"></b><span class="project-card__year">${p.annee}</span></span><span class="project-card__type">${t(DISCIPLINES[p.cat])}</span></span>`;
  b.querySelector('.project-card__title').textContent = tr(p, 'titre');
  b.querySelector('.media').prepend(mediaFor(p));
  b.onpointerenter = () => { TH.hover = p.id; }; b.onpointerleave = () => { TH.hover = null; }; b.onfocus = () => { TH.hover = p.id; };
  b.onclick = () => { blip('ok'); openProject(p, visibleProjects()); };
  cardCache.set(p.id, b); return b;
}
function rowEl(p){
  if(rowCache.has(p.id)) return rowCache.get(p.id);
  const b = document.createElement('button'); b.className = 'project-row' + cadreMod('project-row', p);
  b.innerHTML = `<span class="media project-row__media"></span><span><b class="project-row__title"></b><small class="project-row__meta">${t(DISCIPLINES[p.cat])} · ${esc(p.outils)}</small></span><span class="project-row__cadre">${cadreTxt(p)}</span><span class="project-row__year">${p.annee}</span>`;
  b.querySelector('.project-row__title').textContent = tr(p, 'titre');
  b.querySelector('.media').appendChild(mediaFor(p, { w:160, h:160, compact:true }));
  b.onclick = () => { blip('ok'); openProject(p, visibleProjects()); };
  rowCache.set(p.id, b); return b;
}
function renderProjects(){
  const l = visibleProjects(); $('projectEmpty').hidden = l.length > 0;
  if(view === 'inv') $('projectGrid').replaceChildren(...l.map(cardEl));
  else $('projectLog').replaceChildren(...l.map(rowEl));
}

/* Q / E (ou A / E en AZERTY) pour changer d'onglet */
addEventListener('keydown', e => {
  if(document.querySelector('dialog[open]') || e.target.tagName === 'INPUT') return;
  if(e.key === 'q' || e.key === 'a' || e.key === 'e'){
    const ks = Object.keys(TABS), i = ks.indexOf(filter);
    setFilter(ks[(i + (e.key === 'e' ? 1 : -1) + ks.length) % ks.length]); blip('move');
  }
});

setFilter(filter);
setView('inv');

// Lien direct vers un projet (projets.html?projet=amour) : la fiche s'ouvre, la fermer laisse sur la grille
const urlProjet = byId[new URLSearchParams(location.search).get('projet')];
if(urlProjet) openFromUrl(urlProjet, visibleProjects());
