/* =====================================================================
   PAGE PROFIL : fiche de personnage
   ===================================================================== */
$('pCls').textContent = PROFIL.classe;
$('pPseudo').textContent = 'Pseudo : ' + PROFIL.pseudo;
$('pComp').textContent = PROFIL.compagnon;

(PROFIL.histoire || []).forEach(t => {
  const p = document.createElement('p'); p.textContent = t; p.lang = PROFIL.histoireLangue || 'fr';
  $('pBio').appendChild(p);
});

$('pOrig').innerHTML = PROFIL.origines.map(t => `<span class="tag">${esc(t)}</span>`).join('');
$('pGear').innerHTML = PROFIL.equipement.map(t => `<span class="slot">${esc(t)}</span>`).join('');
