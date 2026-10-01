/* =====================================================================
   PAGE COMPÉTENCES : arbre de talents
   ===================================================================== */
$('tree').innerHTML = COMPETENCES.map(c => {
  const n = PROJETS.filter(p => p.cat === c.cat).length;
  return `<div class="panel talent">
    <div class="talent__head"><h2 class="talent__title">${esc(c.nom)}</h2></div>
    <p class="talent__tool">${esc(c.outil)} · ${n} projet${n > 1 ? 's' : ''}</p>
    <ul class="talent__nodes">${c.items.map(x => `<li class="talent__node">${esc(x)}</li>`).join('')}</ul>
    <a class="btn talent__link" href="projets.html?cat=${encodeURIComponent(c.cat)}">Voir les projets</a>
  </div>`;
}).join('');
