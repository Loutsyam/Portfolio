/* =====================================================================
   PAGE D'ACCUEIL : écran titre (l'arche) + menu principal
   À droite du menu : des œuvres tirées au hasard, en parallaxe.
   ===================================================================== */
import { $, reduce, blip, MENU } from './core.js';
import './music.js';
import { PROJETS } from './contenu.js';
import { tr } from './i18n.js';

/* ---- Écran titre : on passe l'arche, une fois par visite ---- */
(function(){
  const el = $('intro'); if(!el) return;
  let seen = false; try{ seen = sessionStorage.getItem('lsp-intro') === '1'; }catch(e){}
  if(seen){ el.remove(); return; }
  document.documentElement.classList.add('no-scroll');
  let done = false, auto = null;
  const start = () => requestAnimationFrame(() => requestAnimationFrame(() => {
    if(done) return;
    el.classList.add('intro--in'); auto = setTimeout(enter, 5000);
    $('introEnter').focus({ preventScroll:true });
  }));
  if(document.readyState === 'complete') start(); else addEventListener('load', start, { once:true });

  function enter(){
    if(done) return; done = true; clearTimeout(auto);
    try{ sessionStorage.setItem('lsp-intro', '1'); }catch(e){}
    blip('ok'); el.classList.add('intro--go');
    const d = reduce ? 300 : 1150;
    setTimeout(() => el.classList.add('intro--out'), d);
    setTimeout(() => {
      el.remove(); document.documentElement.classList.remove('no-scroll');
      dispatchEvent(new Event('resize')); items[sel].focus({ preventScroll:true });
    }, d + 650);
  }
  el.addEventListener('click', enter);
  addEventListener('keydown', e => { if(!done && document.contains(el)){ e.preventDefault(); enter(); } }, { capture:true });
  addEventListener('wheel', () => { if(!done) enter(); }, { passive:true });
  addEventListener('touchmove', () => { if(!done) enter(); }, { passive:true });
})();

/* ---- Menu principal ---- */
const MARK = '<svg class="menu__marker" viewBox="0 0 10 12" aria-hidden="true"><path d="M0 0L10 6L0 12Z" fill="currentColor"/></svg>';
let sel = 0; const items = [];
let poke = () => {};

MENU.forEach((m, i) => {
  const li = document.createElement('li'); li.setAttribute('role', 'none');
  const a = document.createElement('a'); a.className = 'menu__link'; a.href = m.href; a.setAttribute('role', 'menuitem');
  a.innerHTML = `${MARK}<span class="menu__label">${m.lb}</span><span class="menu__desc">${m.ds}</span>`;
  a.onmouseenter = () => select(i);
  a.onfocus = () => select(i, false);
  a.onclick = e => {                       // les œuvres sautent avant de changer de page
    e.preventDefault(); blip('ok'); poke();
    setTimeout(() => location.href = m.href, reduce ? 0 : 220);
  };
  li.appendChild(a); $('mlist').appendChild(li); items.push(a);
});
function select(i, focus){
  if(i !== sel) blip('move');
  sel = (i + MENU.length) % MENU.length;
  items.forEach((b, k) => b.setAttribute('aria-current', String(k === sel)));
  if(focus) items[sel].focus({ preventScroll:true });
}
select(0);

addEventListener('keydown', e => {
  if(document.getElementById('intro') || document.querySelector('dialog[open]')) return;
  if(e.key === 'ArrowDown' || e.key === 's'){ e.preventDefault(); select(sel + 1, true); }
  else if(e.key === 'ArrowUp' || e.key === 'z' || e.key === 'w'){ e.preventDefault(); select(sel - 1, true); }
});
if(!document.getElementById('intro')) items[0].focus({ preventScroll:true });

/* ---- Œuvres au hasard, en parallaxe ----
   À chaque chargement, on tire des projets qui ont une image (sans doublon).
   Chaque œuvre a une profondeur : plus elle est proche, plus elle bouge avec la souris.
   Les emplacements (.artwork--1, le plus grand, à .artwork--6) sont réglés dans style.css. */
$('projectCount').textContent = PROJETS.length;
(function(){
  const HORS_ACCUEIL = ['autoportrait', 'herbier-des-fees', 'motif-bague', 'maillot', 'streaming-films'];                    // id des projets à ne jamais montrer ici
  const MAX_PAR_DISCIPLINE = 3;                             // pour garder un tirage varié
  const PROFONDEUR = [1, .7, .6, .8, .5, .3];               // par emplacement, de 0 (loin) à 1 (tout près)
  const AMPLITUDE = 46;                                     // déplacement maximal, en pixels

  const stage = $('gallery'), menu = stage.parentElement;
  const nb = matchMedia('(max-width: 860px)').matches ? 3 : 6;
  const visuel = p => p.img || (p.images && p.images[0]) || p.poster || '';

  // Mélange de Fisher-Yates, puis on garde les premiers sans dépasser le quota par discipline
  const pool = PROJETS.filter(p => visuel(p) && !HORS_ACCUEIL.includes(p.id));
  for(let i = pool.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  const parCat = {};
  const tirage = pool.filter(p => (parCat[p.cat] = (parCat[p.cat] || 0) + 1) <= MAX_PAR_DISCIPLINE).slice(0, nb);

  const libres = tirage.map((_, i) => i), cartes = [];
  tirage.forEach(p => {
    const img = new Image(); img.alt = ''; img.className = 'artwork__img'; img.draggable = false;
    img.onload = () => {
      // Les petites images prennent les petits emplacements, pour rester nettes
      const petite = Math.min(img.naturalWidth, img.naturalHeight) < 400;
      const k = petite ? libres.pop() : libres.shift();
      const ratio = p.rond ? 1 : Math.min(1.6, Math.max(.65, img.naturalWidth / img.naturalHeight || 1));
      const a = document.createElement('a');
      a.className = `artwork artwork--${k + 1}` + (p.rond ? ' artwork--round' : '');
      a.href = 'projets.html?projet=' + encodeURIComponent(p.id);
      a.draggable = false;
      a.style.setProperty('--rx', Math.sqrt(ratio)); a.style.setProperty('--tilt', (Math.random() * 10 - 5).toFixed(1) + 'deg');
      const cadre = document.createElement('span'); cadre.className = 'artwork__frame'; cadre.appendChild(img);
      const titre = document.createElement('span'); titre.className = 'artwork__title'; titre.textContent = tr(p, 'titre');
      a.append(cadre, titre); a.onclick = () => blip('ok');
      stage.appendChild(a);
      cartes.push({ el:a, z:PROFONDEUR[k], phase:Math.random() * 6.28 });
    };
    img.src = visuel(p);
  });

  if(reduce) return;                                        // animations refusées : les œuvres restent fixes

  // Cible = position de la souris (-1 à 1) ; la position suit en douceur
  let cx = 0, cy = 0, x = 0, y = 0, hop = -9999;
  menu.addEventListener('pointermove', e => { cx = e.clientX / innerWidth * 2 - 1; cy = e.clientY / innerHeight * 2 - 1; });
  document.documentElement.addEventListener('pointerleave', () => { cx = cy = 0; });
  poke = () => { hop = performance.now(); };                // petit saut quand on choisit une option

  const collines = menu.querySelector('.menu__hills'), etoiles = menu.querySelector('.menu__sparkles');
  let avant = performance.now();
  (function frame(now){
    const suivi = 1 - Math.exp(-Math.max(0, now - avant) / 160); avant = now;
    x += (cx - x) * suivi; y += (cy - y) * suivi;
    const saut = Math.sin(Math.min(1, Math.max(0, now - hop) / 320) * Math.PI) * 18;
    cartes.forEach(c => {
      const flotte = Math.sin(now / 1700 + c.phase) * 7 * c.z;
      c.el.style.transform = `translate(-50%, -50%) translate3d(${(-x * AMPLITUDE * c.z).toFixed(2)}px, ${(-y * AMPLITUDE * .7 * c.z + flotte - saut * c.z).toFixed(2)}px, 0)`;
    });
    // Le décor, plus loin, bouge à peine
    collines.style.transform = `translate3d(${(-x * 9).toFixed(2)}px, 0, 0)`;
    etoiles.style.transform = `translate3d(${(-x * 4).toFixed(2)}px, ${(-y * 3).toFixed(2)}px, 0)`;
    requestAnimationFrame(frame);
  })(avant);
})();
