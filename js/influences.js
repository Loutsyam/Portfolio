/* =====================================================================
   PAGE INFLUENCES : la collection
   ===================================================================== */
import { $, esc } from './core.js';
import './music.js';
import { INFLUENCES } from './contenu.js';
import { t, tr } from './i18n.js';
const LOCK = '<svg class="collection__lock-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
$('coll').innerHTML = INFLUENCES.map(it => it.img
  ? `<figure class="collection__item"><div class="collection__cover"><img class="collection__img" src="${esc(it.img)}" alt="${esc(tr(it, 'titre') || 'Influence')}" loading="lazy"></div><figcaption class="collection__caption">${esc(tr(it, 'titre'))}</figcaption></figure>`
  : `<figure class="collection__item"><div class="collection__cover"><div class="collection__lock">${LOCK}${t('À débloquer')}</div></div><figcaption class="collection__caption">???</figcaption></figure>`
).join('');
