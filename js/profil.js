/* =====================================================================
   PAGE PROFIL : fiche de personnage
   ===================================================================== */
import { $, esc } from './core.js';
import './music.js';
import { PROFIL } from './contenu.js';
import { LANG, t, tr } from './i18n.js';
$('pCls').textContent = tr(PROFIL, 'classe');
$('pPseudo').textContent = t('Pseudo : ') + PROFIL.pseudo;
$('pComp').textContent = PROFIL.compagnon;

// Histoire dans la langue du site (en français si la version anglaise n'est pas écrite)
const histoire = tr(PROFIL, 'histoire') || [];
const histoireLang = LANG === 'en' && histoire === PROFIL.histoireEn ? 'en' : 'fr';
histoire.forEach(x => {
  const p = document.createElement('p'); p.className = 'bio__text'; p.textContent = x; p.lang = histoireLang;
  $('pBio').appendChild(p);
});

$('pLove').innerHTML = (tr(PROFIL, 'passions') || []).map(x => `<span class="tags__item">${esc(x)}</span>`).join('');
$('pGear').innerHTML = (PROFIL.equipement || []).map(x => `<span class="slots__item">${esc(x)}</span>`).join('');
