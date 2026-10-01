/* =====================================================================
   PAGE QUÊTES : inventaire (grille) et journal (liste)
   ===================================================================== */
const ORDRE = { legendaire:0, epique:1, rare:2 };
const sorted = [...PROJETS].sort((a, b) => (ORDRE[a.rarete] - ORDRE[b.rarete]) || b.annee - a.annee);
const TABS = { Tout:'Tout', ...DISCIPLINES };
const urlCat = new URLSearchParams(location.search).get('cat');   // quetes.html?cat=3D
let qFilter = TABS[urlCat] ? urlCat : 'Tout', qView = 'inv';

/* Onglets par discipline */
const tabBtns = [];
Object.entries(TABS).forEach(([k, lab]) => {
  const n = k === 'Tout' ? PROJETS.length : PROJETS.filter(p => p.cat === k).length;
  const b = document.createElement('button'); b.className = 'btn'; b.dataset.k = k;
  b.innerHTML = `${lab}<sup>${n}</sup>`;
  b.onclick = () => { setFilter(k); blip('move'); };
  tabBtns.push(b); $('qTabs').appendChild(b);
});
$('qTabs').insertAdjacentHTML('beforeend', '<span class="hint"><kbd>E</kbd></span>');

const listQ = () => sorted.filter(p => qFilter === 'Tout' || p.cat === qFilter);
function setFilter(k){
  qFilter = k;
  tabBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === k)));
  const url = new URL(location); if(k === 'Tout') url.searchParams.delete('cat'); else url.searchParams.set('cat', k);
  history.replaceState(null, '', url);
  renderQ();
}
function setView(v){
  qView = v;
  $('vInv').setAttribute('aria-pressed', String(v === 'inv')); $('vLog').setAttribute('aria-pressed', String(v === 'log'));
  $('qInv').hidden = v !== 'inv'; $('qLog').hidden = v !== 'log';
  renderQ();
}
$('vInv').onclick = () => setView('inv');
$('vLog').onclick = () => setView('log');

/* Cartes d'inventaire et lignes du journal (créées une seule fois) */
const cInv = new Map(), cLog = new Map();
function itemEl(p){
  if(cInv.has(p.id)) return cInv.get(p.id);
  const b = document.createElement('button'); b.className = 'item'; b.dataset.r = p.rarete;
  b.innerHTML = `<span class="card"><span class="media"><span class="rar">${RAR[p.rarete]}</span></span><span class="nm"><b></b><span>${p.annee}</span></span><span class="ty">${DISCIPLINES[p.cat]}</span></span>`;
  b.querySelector('b').textContent = p.titre;
  b.querySelector('.media').prepend(mediaFor(p));
  b.onpointerenter = () => { TH.hover = p.id; }; b.onpointerleave = () => { TH.hover = null; }; b.onfocus = () => { TH.hover = p.id; };
  b.onclick = () => { blip('ok'); openProject(p, listQ()); };
  cInv.set(p.id, b); return b;
}
function rowEl(p){
  if(cLog.has(p.id)) return cLog.get(p.id);
  const b = document.createElement('button'); b.className = 'qrow'; b.dataset.r = p.rarete;
  b.innerHTML = `<span class="media"></span><span><b></b><small>${DISCIPLINES[p.cat]} · ${esc(p.outils)}</small></span><span class="rr">${RAR[p.rarete]}</span><span class="yr">${p.annee}</span>`;
  b.querySelector('b').textContent = p.titre;
  b.querySelector('.media').appendChild(mediaFor(p, { w:160, h:160 }));
  b.onclick = () => { blip('ok'); openProject(p, listQ()); };
  cLog.set(p.id, b); return b;
}
function renderQ(){
  const l = listQ(); $('qEmpty').hidden = l.length > 0;
  if(qView === 'inv') $('qInv').replaceChildren(...l.map(itemEl));
  else $('qLog').replaceChildren(...l.map(rowEl));
}

/* Q / E (ou A / E en AZERTY) pour changer d'onglet */
addEventListener('keydown', e => {
  if(document.querySelector('dialog[open]') || e.target.tagName === 'INPUT') return;
  if(e.key === 'q' || e.key === 'a' || e.key === 'e'){
    const ks = Object.keys(TABS), i = ks.indexOf(qFilter);
    setFilter(ks[(i + (e.key === 'e' ? 1 : -1) + ks.length) % ks.length]); blip('move');
  }
});

setFilter(qFilter);
setView('inv');
