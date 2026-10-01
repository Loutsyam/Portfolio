/* =====================================================================
   PAGE D'ACCUEIL : écran titre (l'arche) + menu principal
   La main 3D sert de curseur et pointe l'option sélectionnée.
   ===================================================================== */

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
  a.onclick = e => {                       // petit coup de doigt avant de changer de page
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

/* ---- La main 3D qui pointe l'option choisie ---- */
if(GL_OK)(function(){
  const canvas = $('handCanvas');
  const R = new THREE.WebGLRenderer({ canvas, antialias:true, alpha:true });
  R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.outputEncoding = THREE.sRGBEncoding; R.toneMapping = THREE.ACESFilmicToneMapping;
  const S = new THREE.Scene(); S.environment = envFor(R); addLights(S);
  const cam = new THREE.PerspectiveCamera(30, 1, .1, 60); cam.position.set(0, 0, 7);

  const hand = buildHand(); hand.scale.setScalar(.8); poseHand(hand, 1);
  hand.userData.fingers.thumbBase.rotation.set(1.2, -.3, -1.5);                     // pouce replié
  hand.userData.fingers.thumb.forEach((j, k) => j.rotation.x = [.5, .7, .6][k]);
  hand.rotation.set(-.15, -.25, -Math.PI / 2);                                       // l'index pointe vers la gauche
  S.add(hand);

  // Onde jaune au bout du doigt
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d');
  g.strokeStyle = '#FFE36E'; g.lineWidth = 6; g.beginPath(); g.arc(64, 64, 52, 0, 7); g.stroke();
  g.fillStyle = '#FFE36E'; g.beginPath(); g.arc(64, 64, 12, 0, 7); g.fill();
  const ring = new THREE.Sprite(new THREE.SpriteMaterial({ map:new THREE.CanvasTexture(cv), transparent:true, depthWrite:false }));
  S.add(ring);

  let w = 1, h = 1;
  const size = () => { w = canvas.clientWidth; h = canvas.clientHeight; if(!w) return; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  new ResizeObserver(size).observe(canvas); size();

  const tip = new THREE.Vector3(); let pokeT = -9999; poke = () => { pokeT = performance.now(); };
  let running = false; const t0 = performance.now();

  function frame(now){
    const time = (now - t0) / 1000;
    // Point visé à l'écran : juste à droite du libellé sélectionné
    const r = items[sel].querySelector('.menu__label').getBoundingClientRect(), cr = canvas.getBoundingClientRect();
    const sx = r.right - cr.left + 28, sy = r.top + r.height / 2 - cr.top;
    const visH = 2 * cam.position.z * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)), visW = visH * cam.aspect;
    const tx = (sx / w - .5) * visW, ty = (.5 - sy / h) * visH;
    const pk = Math.max(0, 1 - (now - pokeT) / 350), push = Math.sin(pk * Math.PI) * .35;
    const bob = reduce ? 0 : Math.sin(time * 2) * .04;
    hand.updateMatrixWorld(true); hand.userData.tip.getWorldPosition(tip);
    hand.position.x += ((tx - push + bob) - tip.x) * .18;
    hand.position.y += (ty - tip.y) * .18;
    hand.rotation.y = -.25 + Math.sin(time * .8) * (reduce ? 0 : .06);
    ring.position.set(tip.x - .18, tip.y, tip.z);
    const pl = reduce ? 0 : (time * .9) % 1, s = .25 + pl * .35;
    ring.scale.set(s, s, 1); ring.material.opacity = reduce ? .9 : 1 - pl;
    R.render(S, cam);
    if(running) requestAnimationFrame(frame);
  }
  new IntersectionObserver(([en]) => {
    const was = running; running = en.isIntersecting;
    if(running && !was) requestAnimationFrame(frame);
  }).observe(canvas);
})();
