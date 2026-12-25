/* =====================================================================
   PAGE CINÉMATIQUE : le showreel
   ===================================================================== */
import { $, byId } from './core.js';
import './music.js';
import { PROJETS, SHOWREEL, DISCIPLINES } from './contenu.js';
import { t } from './i18n.js';
import { GL_OK, is3D, pivotFor, target3D } from './three-kit.js';
(function(){
  const f = $('reelFrame');
  if(SHOWREEL.video){
    const v = document.createElement('video'); v.className = 'reel__media';
    v.src = SHOWREEL.video; v.poster = SHOWREEL.poster; v.playsInline = true; v.preload = 'metadata'; f.appendChild(v);
    const b = document.createElement('button'); b.className = 'reel__play'; b.setAttribute('aria-label', t('Lancer la cinématique'));
    b.innerHTML = '<svg class="reel__play-icon" viewBox="0 0 10 12"><path d="M0 0L10 6L0 12Z" fill="currentColor"/></svg>'; f.appendChild(b);
    b.onclick = () => { v.controls = true; b.remove(); v.play(); };
    return;
  }
  // Pas encore de vidéo : les modèles 3D défilent en attendant
  const ids = PROJETS.filter(is3D).map(p => p.id);
  if(GL_OK && ids.length){
    ids.forEach(id => pivotFor(byId[id]));
    const t0 = performance.now();
    const c = target3D(() => ids[Math.floor((performance.now() - t0) / 3500) % ids.length], { w:1280, h:720 });
    c.className = 'reel__media'; f.appendChild(c);
  }
  const o = document.createElement('div'); o.className = 'reel__overlay';
  o.innerHTML = `<span class="reel__pill">${t('Cinématique en préparation')}</span><span class="reel__count">${PROJETS.length} ${t('projets')} · ${Object.keys(DISCIPLINES).length} disciplines</span>`;
  f.appendChild(o);
})();
