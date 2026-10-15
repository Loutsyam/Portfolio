/* =====================================================================
   PAGE COMPÉTENCES : CV au centre, compétences techniques et langues autour
   ===================================================================== */
import { $, esc } from './core.js';
import './music.js';
import { PROJETS, COMPETENCES, CV, LANGUES } from './contenu.js';
import { t, tr } from './i18n.js';

/* Compétences techniques : un bloc par logiciel, avec un lien vers les projets de sa discipline */
$('techList').innerHTML = COMPETENCES.map(c => {
  const n = PROJETS.filter(p => p.cat === c.cat).length;
  return `<article class="tech">
    <h3 class="tech__name">${esc(c.outil || tr(c, 'nom'))}</h3>
    <p class="tech__meta">${esc(tr(c, 'nom'))} · <a class="tech__link" href="projets.html?cat=${encodeURIComponent(c.cat)}">${n} ${t(n > 1 ? 'projets' : 'projet')}</a></p>
    <ul class="tech__items">${(tr(c, 'items') || []).map(x => `<li class="tech__item">${esc(x)}</li>`).join('')}</ul>
  </article>`;
}).join('');

/* CV : aperçu cliquable et boutons, ou un emplacement vide tant qu'il n'est pas ajouté.
   fichierEn / apercuEn : un CV en anglais, montré quand le site est en anglais */
const cvFichier = tr(CV, 'fichier'), cvApercu = cvFichier === CV.fichierEn ? tr(CV, 'apercu') : CV.apercu;
if(cvFichier){
  const sheet = cvApercu
    ? `<img class="cv__img" src="${esc(cvApercu)}" alt="${t('Aperçu du CV de Loutsyam Sanchez-Perrault')}">`
    : '<span class="cv__placeholder">CV<small class="cv__hint">PDF</small></span>';
  $('cvBody').innerHTML = `<a class="cv__sheet" href="${esc(cvFichier)}" target="_blank" rel="noopener" aria-label="${t('Ouvrir le CV dans un nouvel onglet')}">${sheet}</a>
    <div class="cv__actions">
      <a class="btn" href="${esc(cvFichier)}" target="_blank" rel="noopener">${t('Ouvrir')}</a>
      <a class="btn cv__download" href="${esc(cvFichier)}" download>${t('Télécharger le CV')}</a>
    </div>`;
} else {
  $('cvBody').innerHTML = `<div class="cv__sheet cv__sheet--empty"><span class="cv__placeholder">CV<small class="cv__hint">${t('bientôt disponible')}</small></span></div>`;
}

/* Langues : niveau en toutes lettres et jauge de 5 points */
$('langList').innerHTML = LANGUES.map(l => {
  const pts = Math.max(0, Math.min(5, Math.round(+l.points || 0)));
  return `<li class="langs__item">
    <span class="langs__name">${esc(tr(l, 'nom'))}</span>
    <span class="langs__level">${esc(tr(l, 'niveau'))}</span>
    <span class="langs__gauge" role="img" aria-label="${t('Niveau')} ${pts} ${t('sur')} 5">${[1, 2, 3, 4, 5].map(i => `<span class="langs__pip${i <= pts ? ' langs__pip--on' : ''}"></span>`).join('')}</span>
  </li>`;
}).join('');
