/* =====================================================================
   PAGE D'ACCUEIL : écran titre (l'arche) + menu principal
   Le personnage (autoportrait 3D) se présente à droite du menu.
   ===================================================================== */
import { $, reduce, blip, MENU } from './core.js';
import './music.js';
import { PROJETS, PROFIL } from './contenu.js';
import { tr } from './i18n.js';
import { THREE, GLTFLoader } from './three-load.js';
import { GL_OK, envFor, addLights, fitPivot, std } from './three-kit.js';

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
  a.onclick = e => {                       // le personnage saute avant de changer de page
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

/* ---- Présentation du personnage, façon écran d'accueil de jeu ----
   Le modèle vient de PROFIL.avatar (.glb), cadré en plan rapproché.
   Sans modèle, une silhouette l'attend. */
$('plateName').textContent = PROFIL.pseudo;
$('plateClass').textContent = tr(PROFIL, 'classe');
$('plateCount').textContent = PROJETS.length;
$('plateNote').hidden = !!PROFIL.avatar;
if(!GL_OK) $('avatarStage').hidden = true;
else (function(){
  const canvas = $('avatarCanvas');
  const R = new THREE.WebGLRenderer({ canvas, antialias:true, alpha:true });
  R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.toneMapping = THREE.ACESFilmicToneMapping;
  const S = new THREE.Scene(); S.environment = envFor(R); addLights(S);
  // Plan rapproché : la tête en haut du cadre, le corps coupé vers la taille
  const cam = new THREE.PerspectiveCamera(28, 1, .1, 60); cam.position.set(0, 2.1, 5.8); cam.lookAt(0, 1.85, 0);

  const turn = new THREE.Group(); S.add(turn);
  const put = obj => { turn.clear(); turn.add(fitPivot(obj, 3)); };
  function silhouette(){
    const g = new THREE.Group(), m = std(0x6B3FA0, { roughness:.35, emissive:0x2A1230 });
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(.3, 1, 8, 24), m); body.position.y = .8; g.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(.25, 32, 24), m); head.position.y = 1.72; g.add(head);
    return g;
  }
  put(silhouette());
  if(PROFIL.avatar) new GLTFLoader().load(PROFIL.avatar, g => put(g.scene), undefined, () => { $('plateNote').hidden = false; });

  // Glisser pour faire tourner ; une fois lâché, le personnage revient face à toi
  let drag = null, user = 0;
  canvas.addEventListener('pointerdown', e => { drag = e.clientX; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => { if(drag === null) return; user += (e.clientX - drag) * .012; drag = e.clientX; });
  canvas.addEventListener('pointerup', () => { drag = null; });
  let hopT = -9999;
  poke = () => { hopT = performance.now(); };                // petit saut quand on choisit une option

  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if(!w) return; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  new ResizeObserver(size).observe(canvas); size();

  let running = false; const t0 = performance.now();
  function frame(now){
    const t = (now - t0) / 1000;
    if(drag === null) user *= .94;
    // Pose de repos : léger trois-quarts, balancement et respiration
    turn.rotation.y = -.35 + user + (reduce ? 0 : Math.sin(t * .6) * .12);
    turn.scale.y = 1 + (reduce ? 0 : Math.sin(t * 1.8) * .006);
    const k = Math.min(1, (now - hopT) / 320); turn.position.y = Math.sin(k * Math.PI) * .2;
    R.render(S, cam);
    if(running) requestAnimationFrame(frame);
  }
  new IntersectionObserver(([en]) => {
    const was = running; running = en.isIntersecting;
    if(running && !was) requestAnimationFrame(frame);
  }).observe(canvas);
})();
