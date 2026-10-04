/* =====================================================================
   PAGE MULTIJOUEUR : contact
   ===================================================================== */
$('lnArtstation').href = LIENS.artstation;
$('lnLinkedin').href = LIENS.linkedin;
$('lnInsta').href = LIENS.instagram;
$('copyMail').onclick = () => navigator.clipboard?.writeText(LIENS.email)
  .then(() => toast(t('Adresse copiée')), () => toast(LIENS.email));
