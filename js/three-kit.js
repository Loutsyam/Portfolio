/* =====================================================================
   OUTILS 3D PARTAGÉS (nécessite three.js ; hand.js pour la démo de la main)
   Éclairage, modèles de démonstration, vignettes 3D, visuels d'attente.
   ===================================================================== */
import { THREE, GLTFLoader, RoomEnvironment } from './three-load.js';
import { buildHand, poseHand } from './hand.js';
import { t } from './i18n.js';
import { reduce } from './core.js';

export const GL_OK = (() => {
  try{ const c = document.createElement('canvas'); return !!(THREE && (c.getContext('webgl2') || c.getContext('webgl'))); }
  catch(e){ return false; }
})();
export const is3D = p => p.cat === '3D' && (p.glb || p.demo);

// Intensités × π : depuis three.js r155, l'éclairage est physique (même rendu qu'avant)
export function addLights(scene){
  const PI = Math.PI;
  scene.add(new THREE.HemisphereLight(0xffeef6, 0x3a1b45, .75 * PI));
  const key = new THREE.DirectionalLight(0xfff0e0, 2 * PI); key.position.set(-3, 4, 4); scene.add(key);
  const rim = new THREE.DirectionalLight(0xff9ac4, 1.4 * PI); rim.position.set(4, 2, -3); scene.add(rim);
  return key;
}
export const envFor = R => new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), .04).texture;

// Centre un objet dans un pivot, le pose au sol et le met à l'échelle
export function fitPivot(obj, size = 2.2){
  const pivot = new THREE.Group(); pivot.add(obj);
  const box = new THREE.Box3().setFromObject(obj), s = box.getSize(new THREE.Vector3());
  obj.scale.multiplyScalar(size / Math.max(s.x, s.y, s.z));
  box.setFromObject(obj); const c = box.getCenter(new THREE.Vector3());
  obj.position.sub(new THREE.Vector3(c.x, box.min.y, c.z));
  return pivot;
}

/* ---- Modèles générés dans le code (à remplacer par tes .glb) ---- */
export const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color:c, roughness:.5, ...o });
export const DEMOS = {
  main(pose = 1){
    const h = buildHand({ forearm:.9 }); poseHand(h, pose); h.rotation.z = Math.PI;
    const g = new THREE.Group(); g.add(h); g.userData.hand = h; return g;
  },
  vase(){
    const p = [];
    for(let i = 0; i <= 60; i++){ const t = i / 60; p.push(new THREE.Vector2(Math.max(.05, .35 + .45 * Math.sin(t * Math.PI * .95) + .06 * Math.sin(t * 22) * (1 - t)), t * 2.2)); }
    const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.LatheGeometry(p, 96), std(0xF98A5E, { side:THREE.DoubleSide, roughness:.7 }))); return g;
  },
  cristal(){
    const g = new THREE.Group(); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const m = std(0xB98BE0, { roughness:.2, flatShading:true });
    for(let i = 0; i < 11; i++){
      const h = .8 + r() * 1.6, c = new THREE.Mesh(new THREE.OctahedronGeometry(.28, 0), m);
      c.scale.set(1, h * 1.8, 1); c.position.set((r() - .5) * .9, h * .4, (r() - .5) * .9); c.rotation.set((r() - .5) * .9, r() * 3, (r() - .5) * .9); g.add(c);
    }
    const b = new THREE.Mesh(new THREE.DodecahedronGeometry(.7, 0), std(0x2A1230, { flatShading:true, roughness:.9 })); b.scale.set(1.2, .45, 1.2); g.add(b);
    return g;
  },
  totem(){
    const g = new THREE.Group(); let y = 0;
    const a = (geo, mat, h) => { const m = new THREE.Mesh(geo, mat); m.position.y = y + h / 2; y += h; g.add(m); };
    a(new THREE.CylinderGeometry(.55, .65, .5, 48), std(0x2A1230, { roughness:.9 }), .5);
    a(new THREE.SphereGeometry(.42, 48, 32), std(0xEE4F86, { roughness:.35 }), .84);
    a(new THREE.TorusGeometry(.35, .12, 24, 64).rotateX(Math.PI / 2), std(0xFFE36E, { metalness:1, roughness:.25 }), .24);
    a(new THREE.BoxGeometry(.55, .55, .55).rotateY(Math.PI / 4), std(0x6B3FA0), .55);
    a(new THREE.ConeGeometry(.3, .7, 48), std(0xFBF1E6, { roughness:.6 }), .7);
    return g;
  }
};

/* ---- Vignettes 3D vivantes : un seul rendu WebGL, recopié dans chaque vignette ---- */
export const TH = { pivots:new Map(), targets:[], hover:null, paused:false, R:null };
function initThumbs(){
  if(TH.R || !GL_OK) return;
  const dpr = Math.min(devicePixelRatio, 1.5), W = Math.round(640 * dpr), H = Math.round(480 * dpr);
  const R = new THREE.WebGLRenderer({ antialias:true, alpha:true, preserveDrawingBuffer:true }); R.setSize(W, H, false);
  R.toneMapping = THREE.ACESFilmicToneMapping;
  const S = new THREE.Scene(); S.environment = envFor(R); addLights(S);
  const cam = new THREE.PerspectiveCamera(30, W / H, .1, 50); cam.position.set(2.9, 2.2, 4); cam.lookAt(0, 1.08, 0);
  Object.assign(TH, { R, S, cam, W, H });
  const vis = new IntersectionObserver(es => es.forEach(e => e.target._vis = e.isIntersecting));
  TH.observe = c => vis.observe(c);
  let last = performance.now();
  (function loop(now){
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if(!TH.paused && !document.hidden){
      const spun = new Set();
      TH.targets.forEach(t => {
        if(!t.canvas._vis || !t.canvas.isConnected) return;
        const id = t.get(); const e = id && TH.pivots.get(id); if(!e || !e.pivot) return;
        if(!spun.has(id)){ e.pivot.rotation.y += dt * (reduce ? 0 : (TH.hover === id ? 1.5 : .4)); spun.add(id); }
        e.pivot.visible = true; R.render(S, cam); e.pivot.visible = false;
        const cw = t.canvas.width, ch = t.canvas.height, a = cw / ch; t.ctx.clearRect(0, 0, cw, ch);
        if(a > W / H * 1.05){ const dw = ch * W / H; t.ctx.drawImage(R.domElement, 0, 0, W, H, (cw - dw) / 2, 0, dw, ch); }
        else { const sw = H * a, sx = (W - sw) / 2; t.ctx.drawImage(R.domElement, sx, 0, sw, H, 0, 0, cw, ch); }
      });
    }
    requestAnimationFrame(loop);
  })(last);
}
export function pivotFor(p){
  initThumbs();
  if(TH.pivots.has(p.id)) return;
  const e = { pivot:null }; TH.pivots.set(p.id, e);
  const put = o => { e.pivot = fitPivot(o); e.pivot.visible = false; TH.S.add(e.pivot); };
  if(p.glb) new GLTFLoader().load(p.glb, g => put(g.scene));
  else if(p.demo) put(DEMOS[p.demo](.8));
}
export function target3D(get, { w = 640, h = 480 } = {}){
  initThumbs();
  const c = document.createElement('canvas'), dpr = Math.min(devicePixelRatio, 1.5);
  c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); c.setAttribute('aria-hidden', 'true');
  TH.targets.push({ canvas:c, ctx:c.getContext('2d'), get }); TH.observe(c);
  return c;
}

/* ---- Visuels d'attente pour les projets sans média ---- */
const ICONS = {
  Photo:'<svg class="placeholder__icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="13" width="38" height="27" rx="5"/><path d="M17 13l3-5h8l3 5"/><circle cx="24" cy="26" r="7.5"/></svg>',
  'Vidéo':'<svg class="placeholder__icon" viewBox="0 0 48 48" fill="currentColor"><path d="M17 12v24l20-12z"/></svg>',
  Motion:'<svg class="placeholder__icon" viewBox="0 0 240 120"><circle class="placeholder__shape placeholder__shape--a" cx="60" cy="70" r="22" fill="currentColor"/><rect class="placeholder__shape placeholder__shape--b" x="108" y="38" width="44" height="44" rx="6" fill="none" stroke="currentColor" stroke-width="6"/><circle class="placeholder__shape placeholder__shape--c" cx="200" cy="60" r="10" fill="#FFE36E"/></svg>',
  Jeu:'<svg class="placeholder__icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="14" width="40" height="22" rx="11"/><path d="M15 20v10M10 25h10"/><circle cx="33" cy="25" r="3"/></svg>',
  '2D':'<svg class="placeholder__icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M34 8l6 6-22 22-8 2 2-8z"/></svg>',
  '3D':'<svg class="placeholder__icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M24 6l16 9v18l-16 9-16-9V15z"/><path d="M8 15l16 9 16-9M24 24v18"/></svg>'
};
const ATTENTE = { Photo:'Photos à venir', 'Vidéo':'Vidéo à venir', Motion:'Animation à venir', Jeu:'Images à venir', '2D':'Image à venir', '3D':'Rendu à venir' };
// compact : version réduite (icône seule) pour les petites vignettes du journal
export function placeholder(p, compact = false){
  // En <span> : ce visuel peut se trouver dans un <button>, qui n'accepte pas de <div>
  const d = document.createElement('span');
  d.className = 'placeholder' + (p.cat === 'Motion' ? ' placeholder--motion' : '') + (compact ? ' placeholder--compact' : '');
  d.innerHTML = `<span>${ICONS[p.cat]}<span>${t(ATTENTE[p.cat])}</span></span>`; return d;
}
const firstImg = p => p.img || (p.images && p.images[0]) || p.poster || '';

// Le bon visuel pour un projet (dans un bloc .media) : 3D vivante, image ou visuel d'attente
export function mediaFor(p, o = {}){
  if(is3D(p) && GL_OK){ pivotFor(p); const c = target3D(() => p.id, o); c.className = 'media__canvas'; return c; }
  const src = firstImg(p);
  if(src){
    const i = document.createElement('img'); i.src = src; i.alt = ''; i.loading = 'lazy';
    i.className = 'media__img' + (p.rond ? ' media__img--round' : ''); return i;
  }
  return placeholder(p, o.compact);
}
