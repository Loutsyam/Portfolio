/* =====================================================================
   INSPECTION D'UN PROJET (fenêtre projet)
   3D : objet à faire tourner dans le cercle. 2D et photo : image ou galerie.
   Vidéo et motion : lecteur 16:9.
   ===================================================================== */
import { $, reduce, esc, byId, CADRE, blip, toast } from './core.js';
import { PROJETS, DISCIPLINES } from './contenu.js';
import { t, tr } from './i18n.js';
import { THREE, OrbitControls, GLTFLoader } from './three-load.js';
import { GL_OK, is3D, TH, envFor, addLights, fitPivot, DEMOS, placeholder } from './three-kit.js';
import { poseHand } from './hand.js';
const pm = $('pm'), circle = $('circle'), circleImg = $('circleImg');
let V = null, model = null, rotateOn = !reduce, wireOn = false, navList = PROJETS;
$('btnRotate').setAttribute('aria-pressed', String(rotateOn));

function setMode(m){
  circle.dataset.mode = m; pm.dataset.mode = m;
  if(V) V.R.setAnimationLoop(m === '3d' && pm.open ? V.loop : null);
}

export function openProject(p, list, fromHistory = false){
  navList = list && list.length ? list : PROJETS;
  const i = navList.indexOf(p), n = navList.length;
  $('flat').querySelector('video')?.pause();
  const cadre = CADRE[p.cadre];                        // « Projet universitaire », « Projet perso » ou rien
  $('pmCadre').hidden = !cadre; $('pmCadre').textContent = cadre ? t('Projet ' + (p.cadre === 'perso' ? 'perso' : 'universitaire')) : '';
  $('pmCadre').className = 'inspect__cadre' + (cadre ? ' inspect__cadre--' + p.cadre : '');
  $('pmCrumb').textContent = tr(p, 'titre');
  $('pmTitle').textContent = tr(p, 'titre'); $('pmKind').textContent = t(DISCIPLINES[p.cat]); $('pmYear').textContent = p.annee;
  $('pmTools').textContent = p.outils; $('pmTags').textContent = tr(p, 'tags'); $('pmDesc').textContent = tr(p, 'desc');
  $('pmLien').hidden = !p.lien; if(p.lien) $('pmLien').href = p.lien;          // site en ligne
  const pp = navList[(i - 1 + n) % n], np = navList[(i + 1) % n];
  $('pmPrevT').textContent = tr(pp, 'titre'); $('pmNextT').textContent = tr(np, 'titre');
  $('pmPrev').onclick = () => { blip('move'); openProject(pp, navList); };
  $('pmNext').onclick = () => { blip('move'); openProject(np, navList); };
  pm.dataset.hand = '0';
  // L'adresse suit le projet ouvert (projets.html?projet=…) : le bouton Retour du navigateur ferme la fiche
  const url = new URL(location); url.searchParams.set('projet', p.id);
  if(!pm.open){
    if(!fromHistory) history.pushState({ projet:p.id }, '', url);
    pushed = true; pm.showModal(); TH.paused = true;
  }
  else history.replaceState(history.state, '', url);
  const useCircle = p.cat === '3D';
  $('circleWrap').hidden = !useCircle; $('flatWrap').hidden = useCircle;
  if(useCircle){
    circle.classList.remove('viewer__circle--touched');
    if(is3D(p)) load3D(p); else { circleImg.src = p.img || ''; circleImg.alt = tr(p, 'titre'); setMode('image'); }
  } else { setMode('flat'); fillFlat(p); }
  pm.querySelector('.inspect__body').scrollTop = 0;
}

function fillFlat(p){
  const f = $('flat'), g = $('gallery'); f.replaceChildren(); g.replaceChildren();
  const vid = p.cat === 'Vidéo' || p.cat === 'Motion'; f.classList.toggle('flat--wide', vid); f.classList.remove('flat--animated', 'flat--tall');
  if(vid && p.video){
    const v = document.createElement('video'); v.className = 'flat__media flat__media--video'; v.src = p.video; v.controls = true; v.playsInline = true;
    v.onloadedmetadata = () => f.classList.toggle('flat--tall', v.videoHeight > v.videoWidth);   // vidéo verticale : cadre 9:16
    if(p.poster) v.poster = p.poster; f.appendChild(v); return;
  }
  const imgs = p.images && p.images.length ? p.images : (p.img ? [p.img] : []);
  if(!imgs.length){ f.classList.add('flat--animated'); f.appendChild(placeholder(p)); return; }
  const big = document.createElement('img'); big.className = 'flat__media'; big.src = imgs[0]; big.alt = tr(p, 'titre'); f.appendChild(big);
  if(imgs.length > 1) imgs.forEach((s, k) => {
    const b = document.createElement('button'); b.className = 'gallery__thumb';
    b.setAttribute('aria-label', 'Image ' + (k + 1)); b.setAttribute('aria-current', String(k === 0));
    b.innerHTML = `<img class="gallery__img" src="${esc(s)}" alt="">`;
    b.onclick = () => { big.src = s; g.querySelectorAll('button').forEach(x => x.setAttribute('aria-current', String(x === b))); };
    g.appendChild(b);
  });
}

$('pmClose').onclick = () => pm.close();
$('pmCrumbBack').onclick = e => { e.preventDefault(); pm.close(); };
let pushed = false;          // la fiche a ajouté une étape à l'historique du navigateur
pm.addEventListener('close', () => {
  TH.paused = false; if(V) V.R.setAnimationLoop(null);
  $('flat').querySelector('video')?.pause(); blip('back');
  if(pushed){ pushed = false; history.back(); }                 // revient à la grille dans l'historique
  else{ const url = new URL(location); url.searchParams.delete('projet'); history.replaceState(null, '', url); }
});
// Bouton Retour du navigateur : ferme la fiche ouverte (ou rouvre celle vers laquelle on avance)
addEventListener('popstate', e => {
  if(pm.open){ pushed = false; pm.close(); }
  else if(e.state?.projet && byId[e.state.projet]) openProject(byId[e.state.projet], navList, true);
});
pm.addEventListener('keydown', e => {
  if(e.target.tagName === 'INPUT' || e.target.tagName === 'VIDEO') return;
  if(e.key === 'ArrowRight') $('pmNext').click();
  if(e.key === 'ArrowLeft') $('pmPrev').click();
});

/* ---- Visualiseur 3D du cercle ---- */
function initV(){
  const R = new THREE.WebGLRenderer({ antialias:true, alpha:true }); R.domElement.className = 'viewer__canvas';
  R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.toneMapping = THREE.ACESFilmicToneMapping;
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; $('gl').appendChild(R.domElement);
  const S = new THREE.Scene(); S.environment = envFor(R);
  const key = addLights(S); key.castShadow = true; key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left:-3, right:3, top:3, bottom:-3 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.ShadowMaterial({ opacity:.35 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; S.add(ground);
  const cam = new THREE.PerspectiveCamera(32, 1, .05, 100);
  const C = new OrbitControls(cam, R.domElement);
  C.enableDamping = true; C.autoRotate = rotateOn; C.autoRotateSpeed = 1.5; C.maxPolarAngle = Math.PI * .55; C.minDistance = 1; C.maxDistance = 15;
  R.domElement.addEventListener('pointerdown', () => { circle.classList.add('viewer__circle--touched'); });
  const rs = () => { const s = circle.clientWidth; if(!s) return; R.setSize(s, s, false); cam.aspect = 1; cam.updateProjectionMatrix(); };
  new ResizeObserver(rs).observe(circle); rs();
  V = { R, S, cam, C, loop:() => { C.update(); R.render(S, cam); } };
}
function setModel(obj){
  if(model) V.S.remove(model);
  model = fitPivot(obj);
  model.traverse(o => { if(o.isMesh){ o.castShadow = true; [].concat(o.material).forEach(m => m.wireframe = wireOn); } });
  V.S.add(model); frame3D(); setMode('3d');
}
function frame3D(){
  const b = new THREE.Box3().setFromObject(model), c = b.getCenter(new THREE.Vector3()), r = b.getSize(new THREE.Vector3()).length() / 2;
  const d = r / Math.sin(THREE.MathUtils.degToRad(V.cam.fov / 2)) * .9;
  V.cam.position.set(c.x + d * .6, c.y + d * .3, c.z + d * .75); V.C.target.copy(c); V.C.update();
}
function load3D(p){
  if(!GL_OK){ toast(t('La 3D n’est pas disponible sur ce navigateur')); return; }
  if(!V) initV();
  if(p.glb) return new GLTFLoader().load(p.glb, g => setModel(g.scene), undefined, () => toast(t('Le modèle n’a pas pu être chargé')));
  const obj = DEMOS[p.demo](+$('poseRange').value / 100); setModel(obj);
  if(p.demo === 'main'){ pm.dataset.hand = '1'; V.hand = obj.userData.hand; }
}
$('poseRange').oninput = e => { if(V?.hand) poseHand(V.hand, e.target.value / 100); };
$('btnRotate').onclick = e => { rotateOn = !rotateOn; V.C.autoRotate = rotateOn; e.currentTarget.setAttribute('aria-pressed', String(rotateOn)); };
$('btnWire').onclick = e => {
  wireOn = !wireOn; e.currentTarget.setAttribute('aria-pressed', String(wireOn));
  model?.traverse(o => { if(o.isMesh) [].concat(o.material).forEach(m => m.wireframe = wireOn); });
};
$('btnReset').onclick = () => model && frame3D();
$('btnFull').onclick = () => document.fullscreenElement ? document.exitFullscreen() : circle.requestFullscreen?.();

// Fiche ouverte par l'adresse (projets.html?projet=…) : la fermer laisse sur la grille
export function openFromUrl(p, list){ openProject(p, list, true); pushed = false; }
