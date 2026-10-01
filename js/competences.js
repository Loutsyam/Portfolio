/* =====================================================================
   PAGE COMPÉTENCES : arbre de talents
   ===================================================================== */
$('tree').innerHTML = COMPETENCES.map(c => {
  const n = PROJETS.filter(p => p.cat === c.cat).length;
  return `<div class="panel talent">
    <div class="tl-top"><h2>${esc(c.nom)}</h2></div>
    <p class="tool">${esc(c.outil)} · ${n} projet${n > 1 ? 's' : ''}</p>
    <ul class="nodes">${c.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    <a class="btn see" href="quetes.html?cat=${encodeURIComponent(c.cat)}">Voir les projets</a>
  </div>`;
}).join('');
