/* =====================================================================
   ESPACE ADMIN (local)
   Lit et réécrit js/data.js directement dans le dossier du site, et copie
   tes fichiers (images, vidéos, .glb) dans assets/. Rien n'est envoyé en ligne :
   même publiée par erreur, cette page ne peut rien modifier sans ton dossier.
   Navigateur conseillé : Chrome ou Edge (accès aux dossiers).
   ===================================================================== */

const $ = id => document.getElementById(id);
const FS = 'showDirectoryPicker' in window;        // accès direct au dossier
const NOMS = ['LIENS', 'SHOWREEL', 'PROFIL', 'DISCIPLINES', 'PROJETS', 'COMPETENCES', 'INFLUENCES'];
const RAR = { legendaire:'Légendaire', epique:'Épique', rare:'Rare' };
const RARCOL = { legendaire:'#FFE36E', epique:'#EE4F86', rare:'#B98BE0' };
const DEMOS = { '':'Aucun', main:'Main', vase:'Vase', cristal:'Cristal', totem:'Totem' };
const KINDS = {
  image:{ accept:'image/*', dossier:'assets/img' },
  video:{ accept:'video/mp4,video/webm', dossier:'assets/video' },
  glb:  { accept:'.glb,.gltf', dossier:'assets/3d' }
};
const DRAFT = 'lsp-admin-draft';

let dir = null;          // dossier du site
let D = null;            // contenu en cours d'édition
let baseSrc = '';        // data.js tel qu'il était à l'ouverture
let dirty = false, tab = 'projets', sel = 0, uid = 0;

/* ---- Petits outils ---- */
const store = {
  get(k){ try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} },
  del(k){ try{ localStorage.removeItem(k); }catch(e){} }
};
const slug = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const hash = s => { let x = 5381; for(let i = 0; i < s.length; i++) x = (x * 33 ^ s.charCodeAt(i)) >>> 0; return x.toString(36); };
const clone = o => JSON.parse(JSON.stringify(o));
const move = (arr, i, d) => { const j = i + d; if(j < 0 || j >= arr.length) return false; [arr[i], arr[j]] = [arr[j], arr[i]]; return true; };

let toastTimer;
function toast(msg, ms = 2800){
  const t = $('toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), ms);
}

// Crée un élément : h('div', { class:'x', onclick:fn }, enfants...)
function h(tag, a = {}, ...kids){
  const el = document.createElement(tag);
  for(const [k, v] of Object.entries(a)){
    if(v == null || v === false) continue;
    if(k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if(k === 'class') el.className = v;
    else if(k === 'text') el.textContent = v;
    else if(k in el && !k.includes('-')) el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...kids.flat().filter(k => k != null && k !== false));
  return el;
}
const btn = (text, onclick, cls = 'btn sm', extra = {}) => h('button', { type:'button', class:cls, text, onclick, ...extra });

/* ---- Mémoire du dossier choisi (IndexedDB) ---- */
const idb = (mode, fn) => new Promise((res, rej) => {
  const r = indexedDB.open('lsp-admin', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('kv');
  r.onerror = () => rej(r.error);
  r.onsuccess = () => {
    const t = r.result.transaction('kv', mode), q = fn(t.objectStore('kv'));
    t.oncomplete = () => res(q.result); t.onerror = () => rej(t.error);
  };
});
const idbGet = k => idb('readonly', s => s.get(k)).catch(() => null);
const idbSet = (k, v) => idb('readwrite', s => s.put(v, k)).catch(() => {});

/* ---- Fichiers du dossier ---- */
async function fileHandle(path, create = false){
  const parts = path.split('/').filter(Boolean), name = parts.pop();
  let cur = dir;
  for(const p of parts) cur = await cur.getDirectoryHandle(p, { create });
  return cur.getFileHandle(name, { create });
}
const readText = async path => (await (await fileHandle(path)).getFile()).text();
async function writeFile(path, data){
  const w = await (await fileHandle(path, true)).createWritable();
  await w.write(data); await w.close();
}

// Copie un fichier choisi dans assets/... et renvoie son chemin pour data.js
async function importFile(f, dossier){
  const m = f.name.match(/^(.*?)(\.[^.]*)?$/);
  const base = slug(m[1]) || 'fichier', ext = (m[2] || '').toLowerCase();
  let name = base + ext, n = 1;
  for(;;){
    try{
      const ex = await (await fileHandle(dossier + '/' + name)).getFile();
      if(ex.size === f.size) break;                 // déjà copié
      name = `${base}-${++n}${ext}`;
    }catch(e){ await writeFile(dossier + '/' + name, f); break; }
  }
  toast('Fichier ajouté : ' + dossier + '/' + name);
  return dossier + '/' + name;
}

/* ---- Aperçus ---- */
const urls = new Map();
async function srcFor(path){
  if(/^(https?:|data:|blob:)/.test(path)) return path;
  if(!dir) return '../' + path;
  if(urls.has(path)) return urls.get(path);
  try{ const u = URL.createObjectURL(await (await fileHandle(path)).getFile()); urls.set(path, u); return u; }
  catch(e){ return ''; }
}
async function preview(el, path, kind = 'image'){
  el._p = path; el.replaceChildren();
  if(!path) return el.append(h('span', { text:'Aucun' }));
  const src = await srcFor(path);
  if(el._p !== path) return;                        // un autre aperçu a été demandé entre-temps
  if(!src) return el.append(h('span', { class:'err', text:'Introuvable' }));
  if(kind === 'glb') return el.append(h('span', { class:'ok', text:'3D' }));
  el.append(kind === 'video' ? h('video', { src, muted:true, preload:'metadata' }) : h('img', { src, alt:'' }));
}

/* =====================================================================
   LECTURE ET ÉCRITURE DE data.js
   ===================================================================== */
function parseData(src){
  return new Function(src + '\n;return {' + NOMS.map(n => `${n}:typeof ${n}==='undefined'?undefined:${n}`).join(',') + '};')();
}
function normalize(d){
  d.LIENS = { artstation:'', linkedin:'', instagram:'', email:'', ...d.LIENS };
  d.SHOWREEL = { video:'', poster:'', ...d.SHOWREEL };
  d.PROFIL = { pseudo:'', classe:'', histoire:[], histoireLangue:'fr', traits:[], origines:[], compagnon:'', equipement:[], ...d.PROFIL };
  d.DISCIPLINES = d.DISCIPLINES || { '3D':'3D', '2D':'Illustration 2D', 'Photo':'Photographie', 'Vidéo':'Vidéo', 'Motion':'Motion design' };
  d.PROJETS = d.PROJETS || []; d.COMPETENCES = d.COMPETENCES || []; d.INFLUENCES = d.INFLUENCES || [];
  return d;
}

// Écriture façon code source : clés sans guillemets, guillemets simples si possible
const q = s => (s = String(s)).includes("'") ? JSON.stringify(s) : "'" + s.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n') + "'";
const key = k => /^[A-Za-z_$][\w$]*$/.test(k) ? k : q(k);
function lit(v){
  if(Array.isArray(v)) return '[' + v.map(lit).join(',') + ']';
  if(v && typeof v === 'object'){
    const e = Object.entries(v); return e.length ? '{ ' + e.map(([k, x]) => key(k) + ':' + lit(x)).join(', ') + ' }' : '{}';
  }
  return typeof v === 'string' ? q(v) : String(v);
}
const P_BASE = ['id', 'titre', 'cat', 'annee', 'outils', 'tags', 'rarete', 'desc'];
const P_MEDIA = ['img', 'images', 'video', 'poster', 'glb', 'demo', 'rond'];
function projLine(p){
  const o = {};
  P_BASE.forEach(k => o[k] = p[k] ?? '');
  P_MEDIA.forEach(k => { const v = p[k]; if(v && !(Array.isArray(v) && !v.length)) o[k] = v; });
  // champs ajoutés à la main : conservés (ceux en _ sont internes à l'admin)
  Object.keys(p).forEach(k => { if(!(k in o) && !P_MEDIA.includes(k) && k[0] !== '_') o[k] = p[k]; });
  const ks = Object.keys(o), i = ks.indexOf('desc');
  const part = a => a.map(k => key(k) + ':' + lit(o[k])).join(', ');
  return '  { ' + part(ks.slice(0, i)) + ',\n    ' + part(ks.slice(i)) + ' }';
}
const rows = a => a.map(x => '  ' + lit(x)).join(',\n');

function generate(d){
  return `/* =====================================================================
   CONTENU DU PORTFOLIO : c'est le seul fichier à modifier au quotidien
   (tu peux aussi passer par l'espace admin : admin/index.html)
   ===================================================================== */

const LIENS = ${lit(d.LIENS)};

// Ta cinématique (showreel) : chemin du .mp4 et image d'aperçu.
// Tant que video est vide, un aperçu 3D animé s'affiche.
const SHOWREEL = ${lit(d.SHOWREEL)};

const PROFIL = {
${Object.entries(d.PROFIL).map(([k, v]) => '  ' + key(k) + ':' + lit(v)).join(',\n')}
};

const DISCIPLINES = ${lit(d.DISCIPLINES)};

/* Tous les projets (« quêtes »).
   cat     : 3D, 2D, Photo, Vidéo ou Motion
   rarete  : legendaire (tes meilleurs), epique ou rare
   Médias  : img (une image), images:[...] (galerie), video (.mp4), demo (modèle généré), glb (ton fichier .glb) */
const PROJETS = [
${d.PROJETS.map(projLine).join(',\n')}
];

const COMPETENCES = [
${rows(d.COMPETENCES)}
];

// Influences : laisse img vide pour un emplacement « à débloquer »
const INFLUENCES = [
${rows(d.INFLUENCES)}
];
`;
}

function validate(){
  const ids = new Set();
  for(const [i, p] of D.PROJETS.entries()){
    if(!String(p.titre).trim()){ sel = i; return 'Un projet n’a pas de titre'; }
    if(!p.id) p.id = uniqueId(p.titre, p);
    if(ids.has(p.id)){ sel = i; return 'Deux projets ont le même identifiant : ' + p.id; }
    if(!p.annee){ sel = i; return `« ${p.titre} » n’a pas d’année`; }
    ids.add(p.id);
  }
  return '';
}
function uniqueId(titre, self){
  const base = slug(titre) || 'projet'; let id = base, n = 1;
  while(D.PROJETS.some(p => p !== self && p.id === id)) id = `${base}-${++n}`;
  return id;
}

/* ---- Enregistrer ---- */
async function save(){
  if(!D) return;
  const err = validate();
  if(err){ tab = 'projets'; render(); return toast(err); }
  const src = generate(D);
  try{ parseData(src); }catch(e){ return toast('Erreur interne, rien n’a été écrit : ' + e.message); }
  if(dir){
    try{
      const cur = await readText('js/data.js');
      if(cur !== baseSrc && !confirm('js/data.js a été modifié ailleurs depuis l’ouverture de l’admin.\nL’écraser avec la version de l’admin ?')) return;
      const t = new Date(), z = n => String(n).padStart(2, '0');
      const stamp = `${t.getFullYear()}-${z(t.getMonth() + 1)}-${z(t.getDate())}_${z(t.getHours())}${z(t.getMinutes())}${z(t.getSeconds())}`;
      await writeFile(`admin/sauvegardes/data-${stamp}.js`, cur);    // ancienne version gardée au cas où
      await writeFile('js/data.js', src);
    }catch(e){ return toast('Échec de l’enregistrement : ' + e.message, 5000); }
    toast('Enregistré dans js/data.js');
  } else {
    const a = h('a', { href:URL.createObjectURL(new Blob([src], { type:'text/javascript' })), download:'data.js' });
    a.click(); toast('data.js téléchargé : remplace js/data.js par ce fichier', 5000);
  }
  baseSrc = src; dirty = false; store.del(DRAFT); refreshBar();
}

// Chaque modification est gardée en brouillon (au cas où la page se recharge)
function touch(){
  dirty = true; refreshBar();
  store.set(DRAFT, { base:hash(baseSrc), data:D });
}
function refreshBar(){
  $('status').textContent = dirty ? '● Modifications non enregistrées' : '';
  $('saveBtn').disabled = !dirty;
  document.querySelectorAll('#nav small[data-n]').forEach(s => s.textContent = D[s.dataset.n].length);
}

/* =====================================================================
   CONNEXION AU DOSSIER
   ===================================================================== */
async function pickDir(){
  try{ await useDir(await showDirectoryPicker({ id:'portfolio', mode:'readwrite' })); }
  catch(e){ if(e.name !== 'AbortError') toast(e.message); }
}
async function resumeDir(d){
  try{
    if(await d.requestPermission({ mode:'readwrite' }) !== 'granted') return toast('Accès refusé');
    await useDir(d);
  }catch(e){ toast('Dossier introuvable, choisis-le à nouveau'); }
}
async function useDir(d){
  const prev = dir; dir = d;
  let src;
  try{ src = await readText('js/data.js'); }
  catch(e){ dir = prev; return toast('Pas de js/data.js ici : choisis le dossier racine du site', 4500); }
  idbSet('dir', d);
  load(src, d.name);
}
function load(src, label){
  let data;
  try{ data = normalize(parseData(src)); }catch(e){ return toast('data.js illisible : ' + e.message, 5000); }
  baseSrc = src; D = data; dirty = false;
  const dr = store.get(DRAFT);
  if(dr && dr.data && JSON.stringify(dr.data) !== JSON.stringify(D)){
    const same = dr.base === hash(src);
    if(same || confirm('Un brouillon non enregistré existe, mais data.js a changé depuis.\nRestaurer le brouillon (sinon il est supprimé) ?')){
      D = normalize(dr.data); dirty = true; if(same) toast('Modifications non enregistrées restaurées');
    } else store.del(DRAFT);
  }
  $('folder').textContent = label;
  $('gate').hidden = true; $('app').hidden = false;
  render(); refreshBar();
}

async function initGate(){
  const b = $('gateBtns');
  if(!FS){
    $('gateNote').textContent = 'Ce navigateur ne permet pas d’ouvrir un dossier : utilise Chrome ou Edge pour tout faire. Ici, tu peux importer data.js, le modifier puis le télécharger (sans ajout de fichiers).';
    const f = h('input', { type:'file', accept:'.js', hidden:true, onchange: async e => { const x = e.target.files[0]; if(x) load(await x.text(), x.name + ' (mode manuel)'); } });
    b.append(f, btn('Importer js/data.js', () => f.click(), 'btn primary'));
    return;
  }
  const d = await idbGet('dir');
  if(d){
    if(await d.queryPermission({ mode:'readwrite' }).catch(() => '') === 'granted') return useDir(d);
    b.append(btn('Reprendre « ' + d.name + ' »', () => resumeDir(d), 'btn primary'));
  }
  b.append(btn(d ? 'Choisir un autre dossier' : 'Ouvrir le dossier du site', pickDir, d ? 'btn' : 'btn primary'));
}

/* =====================================================================
   CHAMPS DE FORMULAIRE
   ===================================================================== */
function field(label, input, o = {}){
  input.id = input.id || 'f' + (++uid);
  return h('div', { class:'field' + (o.wide ? ' wide' : '') }, h('label', { for:input.id, text:label }), input, o.hint && h('small', { text:o.hint }));
}
function text(label, obj, k, o = {}){
  const inp = h(o.rows ? 'textarea' : 'input', {
    type:o.rows ? null : (o.type || 'text'), rows:o.rows, placeholder:o.ph, value:obj[k] ?? '',
    oninput: e => { const v = e.target.value; obj[k] = o.type === 'number' ? (v === '' ? '' : +v) : v; o.on?.(v); touch(); }
  });
  return field(label, inp, o);
}
function select(label, obj, k, opts, o = {}){
  const s = h('select', { onchange: e => { obj[k] = e.target.value; touch(); o.on?.(e.target.value); } },
    Object.entries(opts).map(([v, l]) => h('option', { value:v, text:l })));
  s.value = obj[k] ?? '';
  return field(label, s, o);
}
function check(label, obj, k){
  const c = h('input', { type:'checkbox', checked:!!obj[k], onchange: e => { obj[k] = e.target.checked; touch(); } });
  c.id = 'f' + (++uid);
  return h('div', { class:'field check' }, c, h('label', { for:c.id, text:label }));
}
function tags(label, arr, o = {}){
  const wrap = h('div', { class:'tags' });
  const inp = h('input', { placeholder:o.ph || 'Ajouter puis Entrée', onkeydown: e => {
    if(e.key === 'Enter' || e.key === ','){
      e.preventDefault(); const v = inp.value.trim();
      if(v){ arr.push(v); inp.value = ''; touch(); draw(); inp.focus(); }
    } else if(e.key === 'Backspace' && !inp.value && arr.length){ arr.pop(); touch(); draw(); inp.focus(); }
  } });
  const draw = () => wrap.replaceChildren(...arr.map((t, i) =>
    h('span', { class:'tag' }, t, h('button', { type:'button', 'aria-label':'Retirer ' + t, text:'×', onclick:() => { arr.splice(i, 1); touch(); draw(); } }))
  ), inp);
  draw();
  inp.id = 'f' + (++uid);
  return h('div', { class:'field' + (o.wide ? ' wide' : '') }, h('label', { for:inp.id, text:label }), wrap, o.hint && h('small', { text:o.hint }));
}
function media(label, obj, k, kind, o = {}){
  const K = KINDS[kind], prev = h('div', { class:'prev' });
  const show = () => { preview(prev, obj[k], kind); o.on?.(); };
  const path = h('input', { value:obj[k] || '', placeholder:K.dossier + '/…', oninput: e => { obj[k] = e.target.value.trim(); touch(); show(); } });
  const file = h('input', { type:'file', accept:K.accept, hidden:true, onchange: async e => {
    const f = e.target.files[0]; e.target.value = ''; if(!f) return;
    try{ obj[k] = await importFile(f, K.dossier); }catch(err){ return toast('Copie impossible : ' + err.message); }
    path.value = obj[k]; touch(); show();
  } });
  show();
  path.id = 'f' + (++uid);
  return h('div', { class:'field media' + (o.wide ? ' wide' : '') },
    h('label', { for:path.id, text:label }),
    h('div', { class:'mrow' }, prev, h('div', { class:'mcol' }, path,
      h('div', { class:'mbtns' },
        dir && btn('Choisir un fichier', () => file.click()),
        btn('Retirer', () => { obj[k] = ''; path.value = ''; touch(); show(); }, 'btn sm ghost')),
      o.hint && h('small', { text:o.hint }))),
    file);
}
function gallery(label, obj, k){
  if(!Array.isArray(obj[k])) obj[k] = [];
  const arr = obj[k], grid = h('div', { class:'gal' });
  const file = h('input', { type:'file', accept:'image/*', multiple:true, hidden:true, onchange: async e => {
    const fs = [...e.target.files]; e.target.value = '';
    try{ for(const f of fs) arr.push(await importFile(f, 'assets/img')); }catch(err){ toast('Copie impossible : ' + err.message); }
    touch(); draw();
  } });
  const add = dir
    ? h('button', { type:'button', class:'add', text:'+ Ajouter des images', onclick:() => file.click() })
    : h('button', { type:'button', class:'add', text:'+ Ajouter un chemin', onclick:() => { const v = prompt('Chemin de l’image (ex. assets/img/photo.jpg)'); if(v){ arr.push(v.trim()); touch(); draw(); } } });
  const draw = () => grid.replaceChildren(...arr.map((p, i) => {
    const pv = h('div', { class:'prev' }); preview(pv, p);
    return h('figure', {}, pv, h('figcaption', { text:p.split('/').pop(), title:p }),
      h('div', { class:'gbtns' },
        btn('←', () => { if(move(arr, i, -1)){ touch(); draw(); } }, 'btn sm icon', { 'aria-label':'Avancer' }),
        btn('→', () => { if(move(arr, i, 1)){ touch(); draw(); } }, 'btn sm icon', { 'aria-label':'Reculer' }),
        btn('×', () => { arr.splice(i, 1); touch(); draw(); }, 'btn sm icon danger', { 'aria-label':'Retirer' })));
  }), add);
  draw();
  return h('div', { class:'field wide' }, h('span', { class:'lbl', text:label }), grid, h('small', { text:'La première image est celle affichée en grand.' }), file);
}
const panel = (title, ...kids) => h('div', { class:'panel' }, title && h('h3', { text:title }), ...kids);
const grid = (...kids) => h('div', { class:'grid' }, ...kids);

/* =====================================================================
   SECTIONS
   ===================================================================== */
const TABS = {
  projets:     { lb:'Projets',     n:'PROJETS',     draw:drawProjets },
  profil:      { lb:'Profil',                       draw:drawProfil },
  competences: { lb:'Compétences', n:'COMPETENCES', draw:drawCompetences },
  influences:  { lb:'Influences',  n:'INFLUENCES',  draw:drawInfluences },
  cinematique: { lb:'Cinématique',                  draw:drawCinematique },
  liens:       { lb:'Liens',                        draw:drawLiens }
};

function render(){
  $('nav').replaceChildren(...Object.entries(TABS).map(([id, t]) =>
    h('button', { type:'button', 'aria-current':String(id === tab), onclick:() => { tab = id; render(); } },
      t.lb, t.n && h('small', { 'data-n':t.n, text:D[t.n].length }))));
  const m = $('main'); m.replaceChildren(); TABS[tab].draw(m); m.scrollTop = 0;
}

/* ---- Projets ---- */
const firstImg = p => p.img || (p.images && p.images[0]) || p.poster || '';
function drawProjets(m){
  m.append(h('h2', { text:'Projets' }),
    h('p', { class:'lead', text:'Sur le site, les projets sont triés par rareté puis par année. L’ordre ci-dessous départage les égalités.' }));
  sel = Math.min(sel, D.PROJETS.length - 1);
  const list = h('div', { class:'plist' }), ed = h('div', {});
  const drawList = () => list.replaceChildren(
    btn('+ Nouveau projet', () => {
      D.PROJETS.unshift({ id:uniqueId('Nouveau projet'), titre:'Nouveau projet', cat:'3D', annee:new Date().getFullYear(), outils:'', tags:'', rarete:'rare', desc:'', _autoId:true });
      sel = 0; touch(); render();
    }, 'btn primary'),
    ...D.PROJETS.map((p, i) => {
      const pv = h('div', { class:'prev' }); preview(pv, firstImg(p));
      return h('div', { class:'pitem', role:'button', tabindex:0, 'aria-current':String(i === sel),
          onclick:() => { sel = i; drawList(); drawEd(); },
          onkeydown:e => { if(e.key === 'Enter' && e.target === e.currentTarget){ sel = i; drawList(); drawEd(); } } },
        pv,
        h('div', {}, h('b', { text:p.titre || 'Sans titre' }),
          h('small', {}, h('span', { class:'rdot', style:'background:' + RARCOL[p.rarete] }), `${D.DISCIPLINES[p.cat] || p.cat} · ${p.annee}`)),
        h('div', { class:'mv' },
          h('button', { type:'button', text:'▲', 'aria-label':'Monter', onclick:e => { e.stopPropagation(); if(move(D.PROJETS, i, -1)){ sel = i - 1; touch(); drawList(); drawEd(); } } }),
          h('button', { type:'button', text:'▼', 'aria-label':'Descendre', onclick:e => { e.stopPropagation(); if(move(D.PROJETS, i, 1)){ sel = i + 1; touch(); drawList(); drawEd(); } } })));
    }));
  const drawEd = () => { ed.replaceChildren(); if(D.PROJETS[sel]) ed.append(...editProjet(D.PROJETS[sel], drawList, drawEd)); };
  drawList(); drawEd();
  m.append(h('div', { class:'split' }, list, ed));
}
function editProjet(p, drawList, drawEd){
  const idF = text('Identifiant', p, 'id', { hint:'Unique, sans espace. Rempli tout seul d’après le titre.', on:() => { delete p._autoId; } });
  const titre = text('Titre', p, 'titre', { wide:true, on:v => {
    if(p._autoId){ p.id = uniqueId(v, p); idF.querySelector('input').value = p.id; }
    drawList();
  } });
  const cat = p.cat, mediaFields = [];
  if(cat === '3D') mediaFields.push(
    media('Image (rendu ou vignette)', p, 'img', 'image', { on:drawList, hint:'Affichée si aucun modèle 3D.' }),
    media('Modèle 3D (.glb)', p, 'glb', 'glb', { hint:'Exporte depuis Blender en glTF binaire (.glb).' }),
    select('Modèle de démonstration', p, 'demo', DEMOS, { hint:'Utilisé seulement s’il n’y a pas de .glb.' }));
  else if(cat === 'Vidéo' || cat === 'Motion') mediaFields.push(
    media('Vidéo (.mp4)', p, 'video', 'video'),
    media('Image d’aperçu', p, 'poster', 'image', { on:drawList }));
  else mediaFields.push(
    media('Image principale', p, 'img', 'image', { on:drawList, hint:'Ignorée si la galerie contient des images.' }),
    check('Image ronde (portrait)', p, 'rond'),
    gallery('Galerie', p, 'images'));
  return [
    panel('Informations', grid(
      titre,
      select('Discipline', p, 'cat', D.DISCIPLINES, { on:() => { drawList(); drawEd(); } }),
      text('Année', p, 'annee', { type:'number' }),
      select('Rareté', p, 'rarete', RAR, { on:drawList, hint:'Légendaire : tes meilleurs projets.' }),
      idF,
      text('Outils', p, 'outils', { ph:'Blender, Substance Painter' }),
      text('Tags', p, 'tags', { ph:'Personnage, texturing' }),
      text('Description', p, 'desc', { rows:5, wide:true }))),
    panel('Médias', grid(...mediaFields)),
    h('div', { class:'actions' },
      btn('Dupliquer', () => {
        const c = clone(p); c.titre += ' (copie)'; c.id = uniqueId(c.titre, c); D.PROJETS.splice(sel + 1, 0, c);
        sel++; touch(); render();
      }, 'btn'),
      btn('Supprimer ce projet', () => {
        if(!confirm(`Supprimer « ${p.titre} » ? (les fichiers restent dans assets/)`)) return;
        D.PROJETS.splice(sel, 1); sel = Math.max(0, sel - 1); touch(); render();
      }, 'btn danger'))
  ];
}

/* ---- Profil ---- */
function drawProfil(m){
  const P = D.PROFIL;
  const histoire = { v:(P.histoire || []).join('\n\n') };
  m.append(h('h2', { text:'Profil' }), h('p', { class:'lead', text:'Ta fiche de personnage.' }),
    panel('Identité', grid(
      text('Pseudo', P, 'pseudo'),
      text('Classe', P, 'classe'),
      text('Animal totem', P, 'compagnon'))),
    panel('Histoire', grid(
      text('Texte', histoire, 'v', { rows:8, wide:true, hint:'Laisse une ligne vide entre deux paragraphes.',
        on:v => { P.histoire = v.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean); } }),
      select('Langue du texte', P, 'histoireLangue', { fr:'Français', en:'Anglais' }))),
    panel('Listes', grid(
      tags('Origines', P.origines, { wide:true }),
      tags('Équipement (logiciels)', P.equipement, { wide:true }),
      tags('Traits', P.traits, { wide:true, hint:'Pas encore affichés sur le site.' }))));
}

/* ---- Compétences ---- */
function drawCompetences(m){
  m.append(h('h2', { text:'Compétences' }), h('p', { class:'lead', text:'Chaque carte de l’arbre de talents. Le nombre de projets est compté tout seul d’après la discipline.' }));
  const cards = h('div', { class:'cards' });
  D.COMPETENCES.forEach((c, i) => {
    if(!Array.isArray(c.items)) c.items = [];
    cards.append(h('div', { class:'panel' },
      h('div', { class:'chead' }, h('h3', { text:c.nom || 'Compétence' }), h('div', {},
        btn('▲', () => { if(move(D.COMPETENCES, i, -1)){ touch(); render(); } }, 'btn sm icon', { 'aria-label':'Monter' }),
        btn('▼', () => { if(move(D.COMPETENCES, i, 1)){ touch(); render(); } }, 'btn sm icon', { 'aria-label':'Descendre' }),
        btn('×', () => { if(confirm('Supprimer cette compétence ?')){ D.COMPETENCES.splice(i, 1); touch(); render(); } }, 'btn sm icon danger', { 'aria-label':'Supprimer' }))),
      select('Discipline', c, 'cat', D.DISCIPLINES),
      text('Nom', c, 'nom'),
      text('Outil principal', c, 'outil'),
      tags('Savoir-faire', c.items)));
  });
  m.append(cards, h('div', { class:'actions' }, btn('+ Ajouter une compétence', () => {
    D.COMPETENCES.push({ cat:'3D', nom:'', outil:'', items:[] }); touch(); render();
  }, 'btn primary')));
}

/* ---- Influences ---- */
function drawInfluences(m){
  m.append(h('h2', { text:'Influences' }), h('p', { class:'lead', text:'Un emplacement sans image s’affiche « à débloquer » sur le site.' }));
  const cards = h('div', { class:'cards' });
  D.INFLUENCES.forEach((it, i) => cards.append(h('div', { class:'panel' },
    h('div', { class:'chead' }, h('h3', { text:'Emplacement ' + (i + 1) }), h('div', {},
      btn('▲', () => { if(move(D.INFLUENCES, i, -1)){ touch(); render(); } }, 'btn sm icon', { 'aria-label':'Monter' }),
      btn('▼', () => { if(move(D.INFLUENCES, i, 1)){ touch(); render(); } }, 'btn sm icon', { 'aria-label':'Descendre' }),
      btn('×', () => { D.INFLUENCES.splice(i, 1); touch(); render(); }, 'btn sm icon danger', { 'aria-label':'Supprimer' }))),
    text('Titre', it, 'titre', { ph:'Film, artiste, jeu…' }),
    media('Image', it, 'img', 'image'))));
  m.append(cards, h('div', { class:'actions' }, btn('+ Ajouter un emplacement', () => {
    D.INFLUENCES.push({ titre:'', img:'' }); touch(); render();
  }, 'btn primary')));
}

/* ---- Cinématique ---- */
function drawCinematique(m){
  m.append(h('h2', { text:'Cinématique' }), h('p', { class:'lead', text:'Ton showreel. Sans vidéo, un aperçu 3D animé s’affiche à la place.' }),
    panel('', grid(
      media('Vidéo (.mp4)', D.SHOWREEL, 'video', 'video', { wide:true }),
      media('Image d’aperçu', D.SHOWREEL, 'poster', 'image', { wide:true }))));
}

/* ---- Liens ---- */
function drawLiens(m){
  const L = D.LIENS;
  m.append(h('h2', { text:'Liens' }), h('p', { class:'lead', text:'Utilisés sur la page Multijoueur (contact).' }),
    panel('', grid(
      text('ArtStation', L, 'artstation', { type:'url', wide:true }),
      text('LinkedIn', L, 'linkedin', { type:'url', wide:true }),
      text('Instagram', L, 'instagram', { type:'url', wide:true }),
      text('E-mail', L, 'email', { type:'email', wide:true }))));
}

/* =====================================================================
   DÉMARRAGE
   ===================================================================== */
$('saveBtn').onclick = save;
addEventListener('keydown', e => {
  if((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's'){ e.preventDefault(); if(dirty) save(); }
});
addEventListener('beforeunload', e => { if(dirty){ e.preventDefault(); e.returnValue = ''; } });
initGate();
