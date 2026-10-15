/* =====================================================================
   PASSERELLE VERS data.js
   data.js reste un script classique (l'espace admin le réécrit tel quel) :
   ses constantes sont globales, ce module les rend importables.
   ===================================================================== */
const liens = LIENS, showreel = SHOWREEL, profil = PROFIL, disciplines = DISCIPLINES;
const projets = PROJETS, competences = COMPETENCES, influences = INFLUENCES;
const cv = typeof CV === 'undefined' ? {} : CV;
const langues = typeof LANGUES === 'undefined' ? [] : LANGUES;

export {
  liens as LIENS, showreel as SHOWREEL, profil as PROFIL, disciplines as DISCIPLINES,
  projets as PROJETS, competences as COMPETENCES, influences as INFLUENCES, cv as CV, langues as LANGUES
};
