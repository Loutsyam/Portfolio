/* =====================================================================
   PAGE MULTIJOUEUR : contact
   ===================================================================== */
import { $, toast } from './core.js';
import './music.js';
import { LIENS } from './contenu.js';
import { t } from './i18n.js';
$('lnArtstation').href = LIENS.artstation;
$('lnLinkedin').href = LIENS.linkedin;
$('lnInsta').href = LIENS.instagram;
$('copyMail').onclick = () => navigator.clipboard?.writeText(LIENS.email)
  .then(() => toast(t('Adresse copiée')), () => toast(LIENS.email));
