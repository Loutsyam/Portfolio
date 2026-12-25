/* =====================================================================
   PAGE INFLUENCES : la collection
   ===================================================================== */
import { $, esc } from './core.js';
import './music.js';
import { INFLUENCES } from './contenu.js';
import { t, tr } from './i18n.js';
const LOCK = '<svg class="collection__lock-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
const GROUPES = [['design', 'Design et art'], ['mouvement', 'Mouvements et styles'], ['', 'Jeux, films et séries']];

// Vignette : une image, le titre en grand s'il n'y a pas d'image, ou un cadenas si l'emplacement est vide
const cover = (it, n) => it.img ? `<img class="collection__img" src="${esc(it.img)}" alt="" loading="lazy">`
  : it.titre ? `<span class="collection__type collection__type--${n % 4}" aria-hidden="true">${esc(tr(it, 'titre'))}</span>`
  : `<div class="collection__lock">${LOCK}${t('À débloquer')}</div>`;

const item = (it, n) => {
  const note = it.note ? `<small class="collection__note">${esc(tr(it, 'note'))}</small>` : '';
  const corps = `<div class="collection__cover">${cover(it, n)}</div><figcaption class="collection__caption">${esc(tr(it, 'titre')) || '???'}${note}</figcaption>`;
  return it.projet
    ? `<a class="collection__link" href="projets.html?projet=${encodeURIComponent(it.projet)}"><figure class="collection__item">${corps}</figure></a>`
    : `<figure class="collection__item">${corps}</figure>`;
};

$('coll').innerHTML = GROUPES.map(([g, nom]) => {
  const liste = INFLUENCES.filter(it => (it.groupe || '') === g);
  return liste.length ? `<section class="influences"><h2 class="influences__title">${t(nom)}</h2><div class="collection">${liste.map(item).join('')}</div></section>` : '';
}).join('');
