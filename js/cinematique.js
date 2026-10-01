/* =====================================================================
   PAGE CINÉMATIQUE : le showreel
   ===================================================================== */
(function(){
  const f = $('reelFrame');
  if(SHOWREEL.video){
    const v = document.createElement('video');
    v.src = SHOWREEL.video; v.poster = SHOWREEL.poster; v.playsInline = true; v.preload = 'metadata'; f.appendChild(v);
    const b = document.createElement('button'); b.className = 'reel-play'; b.setAttribute('aria-label', 'Lancer la cinématique');
    b.innerHTML = '<svg viewBox="0 0 10 12"><path d="M0 0L10 6L0 12Z" fill="currentColor"/></svg>'; f.appendChild(b);
    b.onclick = () => { v.controls = true; b.remove(); v.play(); };
    return;
  }
  // Pas encore de vidéo : les modèles 3D défilent en attendant
  const ids = PROJETS.filter(is3D).map(p => p.id);
  if(GL_OK && ids.length){
    ids.forEach(id => pivotFor(byId[id]));
    const t0 = performance.now();
    f.appendChild(target3D(() => ids[Math.floor((performance.now() - t0) / 3500) % ids.length], { w:1280, h:720 }));
  }
  const o = document.createElement('div'); o.className = 'reel-over';
  o.innerHTML = `<span class="pill">Cinématique en préparation</span><span class="count">${PROJETS.length} projets · 5 disciplines</span>`;
  f.appendChild(o);
})();
