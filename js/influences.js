/* =====================================================================
   PAGE INFLUENCES : la collection
   ===================================================================== */
const LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
$('coll').innerHTML = INFLUENCES.map(it => it.img
  ? `<figure><div class="cv"><img src="${esc(it.img)}" alt="${esc(it.titre || 'Influence')}" loading="lazy"></div><figcaption>${esc(it.titre)}</figcaption></figure>`
  : `<figure><div class="cv"><div class="lock">${LOCK}À débloquer</div></div><figcaption>???</figcaption></figure>`
).join('');
