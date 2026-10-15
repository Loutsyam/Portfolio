/* =====================================================================
   MUSIQUE DE FOND : « Le Seuil » (composition originale, libre de droits)
   Petite pièce orchestrale d'intrigue en ré mineur, jouée en direct par le
   navigateur (Web Audio) : harpe en vedette, cordes, violoncelles, flûte.
   Elle suit le bouton son du HUD et reprend au même endroit d'une page à l'autre.
   ===================================================================== */
import { audio, soundOn, setMusic } from './core.js';
setMusic((function(){
  const BPM = 72, BEAT = 60 / BPM, BAR = BEAT * 4, BARS = 16, LOOP = BAR * BARS;
  const VOLUME = .5;
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  /* ---- La partition ----
     Accords : [classe de hauteur de la fondamentale (0 = do), type].
     A : exposition calme et intrigante. B : la harpe chante la mélodie. */
  const TYPES = { m:[0, 3, 7], M:[0, 4, 7], sus:[0, 5, 7] };
  const D = 2, E = 4, F = 5, G = 7, A = 9, Bb = 10, C = 0, Eb = 3;
  const CHORDS = [
    [D,'m'], [Bb,'M'], [F,'M'], [C,'M'], [D,'m'], [G,'m'], [Bb,'M'], [A,'sus'],
    [Bb,'M'], [C,'M'], [A,'m'], [D,'m'], [G,'m'], [Eb,'M'], [Bb,'M'], [A,'M']
  ];
  // Mélodie : [mesure, temps de départ, durée en temps, note MIDI]
  const HARP_MELODY = [
    [8,0,2,74], [8,2,1,77], [8,3,1,76],
    [9,0,3,79], [9,3,1,76],
    [10,0,2,76], [10,2,2,72],
    [11,0,4,74],
    [12,0,2,70], [12,2,1,74], [12,3,1,79],
    [13,0,2,79], [13,2,2,75],
    [14,0,2,74], [14,2,2,77],
    [15,0,3,73], [15,3,1,76]
  ];
  const FLUTE_MELODY = [
    [4,0,2,69], [4,2,2,72],
    [5,0,4,70],
    [6,0,2,69], [6,2,2,65],
    [7,0,2,64], [7,2,2,61]
  ];

  let ctx = null, out = null, reverb = null, timer = null, nextBar = 0, nextTime = 0, playing = false;
  const harpCache = new Map();

  /* ---- Instruments ---- */
  // Harpe : corde pincée (Karplus-Strong), calculée une fois par note puis mise en cache
  function harpBuffer(midi){
    if(harpCache.has(midi)) return harpCache.get(midi);
    const sr = ctx.sampleRate, f = mtof(midi), N = Math.max(2, Math.round(sr / f));
    const dur = midi < 60 ? 4.5 : 3.2, len = Math.floor(sr * dur);
    const buf = ctx.createBuffer(1, len, sr), y = buf.getChannelData(0);
    const t60 = midi < 60 ? 4 : 2.6, g = Math.pow(10, -3 * (N / sr) / t60);
    let prev = 0;
    for(let i = 0; i < N; i++){ const n = Math.random() * 2 - 1; y[i] = (n + prev) * .5; prev = n; }   // bruit adouci : attaque moins métallique
    for(let i = N; i < len; i++) y[i] = g * .5 * (y[i - N] + y[i - N - 1 < 0 ? 0 : i - N - 1]);
    const entry = { buf, rate: f / (sr / (N + .5)) };          // corrige l'accord (la boucle ajoute ½ échantillon de retard)
    harpCache.set(midi, entry); return entry;
  }
  function harp(t, midi, vel = .5){
    const { buf, rate } = harpBuffer(midi);
    const s = ctx.createBufferSource(); s.buffer = buf; s.playbackRate.value = rate;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 4200;
    const pan = ctx.createStereoPanner(); pan.pan.value = Math.max(-.6, Math.min(.6, (midi - 62) / 30));   // graves à gauche, aigus à droite
    s.connect(lp).connect(pan); send(pan, vel * 1.7, .4); s.start(t);
  }
  // Cordes : trois scies légèrement désaccordées, filtrées, attaque lente
  function strings(t, midi, dur, vel = .1){
    const g = ctx.createGain(), lp = ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 850; lp.Q.value = .5;
    [-7, 0, 6].forEach(cents => {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(midi); o.detune.value = cents;
      o.connect(lp); o.start(t); o.stop(t + dur + 2);
    });
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + 1.1);
    g.gain.setValueAtTime(vel, t + dur - .2); g.gain.linearRampToValueAtTime(0, t + dur + 1.6);
    lp.connect(g); send(g, 1, .6);
  }
  // Violoncelles / contrebasses : fondamentale grave, douce
  function bass(t, midi, dur, vel = .16){
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
    o.type = 'triangle'; o2.type = 'sawtooth'; o.frequency.value = o2.frequency.value = mtof(midi); o2.detune.value = 4;
    lp.type = 'lowpass'; lp.frequency.value = 420;
    const g2 = ctx.createGain(); g2.gain.value = .35; o2.connect(g2).connect(lp); o.connect(lp);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + .6);
    g.gain.setValueAtTime(vel, t + dur - .3); g.gain.linearRampToValueAtTime(0, t + dur + .8);
    lp.connect(g); send(g, 1, .3);
    [o, o2].forEach(x => { x.start(t); x.stop(t + dur + 1); });
  }
  // Flûte : sinus + vibrato qui arrive après l'attaque
  function flute(t, midi, dur, vel = .13){
    const o = ctx.createOscillator(), g = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
    o.type = 'sine'; o.frequency.value = mtof(midi);
    lfo.frequency.value = 5; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(mtof(midi) * .006, t + .5);
    lfo.connect(lg).connect(o.frequency);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + .18);
    g.gain.setValueAtTime(vel * .85, t + dur - .15); g.gain.linearRampToValueAtTime(0, t + dur + .4);
    o.connect(g); send(g, 1, .7);
    [o, lfo].forEach(x => { x.start(t); x.stop(t + dur + .6); });
  }
  // Timbale : coup sourd au début de chaque phrase
  function timpani(t, midi, vel = .22){
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(mtof(midi) * 1.4, t); o.frequency.exponentialRampToValueAtTime(mtof(midi), t + .08);
    g.gain.setValueAtTime(vel, t); g.gain.exponentialRampToValueAtTime(.0001, t + 1.6);
    o.connect(g); send(g, 1, .5); o.start(t); o.stop(t + 1.7);
  }
  // Envoie un son vers la sortie, avec une part de réverbération
  function send(node, vel, wet){
    const g = ctx.createGain(); g.gain.value = vel;
    node.connect(g); g.connect(out);
    const w = ctx.createGain(); w.gain.value = wet; g.connect(w).connect(reverb);
  }

  /* ---- Une mesure de la partition ---- */
  function playBar(i, t){
    const [root, type] = CHORDS[i], tones = TYPES[type], B = i >= 8;
    const low = 48 + root;                                      // fondamentale entre do3 et si3
    const chord = [0, 1, 2].map(k => low + tones[k]);
    const arp = [chord[0], chord[2], chord[0] + 12, chord[1] + 12, chord[2] + 12, chord[1] + 12, chord[0] + 12, chord[2]];
    // Harpe : arpège en croches (plus discret quand elle chante la mélodie)
    arp.forEach((m, k) => harp(t + k * BEAT / 2, m, (B ? .28 : .42) * (k === 0 ? 1.25 : 1) * (.9 + .2 * ((i * 7 + k * 3) % 5) / 4)));
    if(i === 7) harp(t + BEAT * 3.5, low + 12 + 4, .3);       // la sus4 se résout vers l'accord majeur
    // Cordes : nappe sur toute la mesure, plus pleine dans la seconde moitié de chaque section
    const full = i % 8 >= 4;
    chord.forEach(m => strings(t, m + 12, BAR, full ? .03 : .02));
    if(full) strings(t, chord[1] + 24, BAR, .012);
    bass(t, low - 12, BAR, .1);
    if(i % 4 === 0) timpani(t, 36 + root, i === 0 ? .26 : .16);
    HARP_MELODY.filter(n => n[0] === i).forEach(([, b, d, m]) => { harp(t + b * BEAT, m, .62); if(d >= 3) harp(t + b * BEAT + .02, m - 12, .25); });
    FLUTE_MELODY.filter(n => n[0] === i).forEach(([, b, d, m]) => flute(t + b * BEAT, m, d * BEAT));
  }

  /* ---- Lecture : la position suit une horloge commune à toutes les pages ---- */
  function songStart(){
    let t0 = 0; try{ t0 = +sessionStorage.getItem('lsp-music-t0'); }catch(e){}
    if(!t0){ t0 = Date.now(); try{ sessionStorage.setItem('lsp-music-t0', String(t0)); }catch(e){} }
    return t0;
  }
  function tick(){
    while(nextTime < ctx.currentTime + .8){ playBar(nextBar % BARS, nextTime); nextBar++; nextTime += BAR; }
  }
  function impulse(sec){
    const sr = ctx.sampleRate, len = sr * sec, b = ctx.createBuffer(2, len, sr);
    for(let c = 0; c < 2; c++){ const d = b.getChannelData(c); for(let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
    return b;
  }
  function start(){
    if(playing) return;
    ctx = audio(); if(!ctx) return;
    if(ctx.state === 'suspended') ctx.resume();
    playing = true;
    // Nouvelle « session » : les notes encore programmées d'une session arrêtée restent muettes
    const master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    out = ctx.createGain(); out.connect(master);
    reverb = ctx.createConvolver(); reverb.buffer = impulse(3.4); reverb.connect(out);
    master.gain.setValueAtTime(0, ctx.currentTime); master.gain.linearRampToValueAtTime(VOLUME, ctx.currentTime + 3);
    start.master = master;
    // Reprend là où en est la musique (même si on vient de changer de page)
    const pos = ((Date.now() - songStart()) / 1000) % LOOP, bar = Math.ceil(pos / BAR - .001);
    nextBar = bar; nextTime = ctx.currentTime + (bar * BAR - pos) + .05;
    const cur = (bar - 1 + BARS) % BARS, left = nextTime - ctx.currentTime;
    if(left > 1){                                               // nappe de la mesure en cours, pour ne pas commencer dans le silence
      const [root, type] = CHORDS[cur], low = 48 + root;
      TYPES[type].forEach(iv => strings(ctx.currentTime, low + iv + 12, left, .02));
      bass(ctx.currentTime, low - 12, left, .08);
    }
    tick(); timer = setInterval(tick, 200);
  }
  function stop(fade = .8){
    if(!playing) return;
    playing = false; clearInterval(timer);
    const m = start.master, now = ctx.currentTime;
    m.gain.cancelScheduledValues(now); m.gain.setValueAtTime(m.gain.value, now); m.gain.linearRampToValueAtTime(0, now + fade);
    setTimeout(() => m.disconnect(), fade * 1000 + 100);
  }

  /* ---- Démarrage automatique ----
     Le son est actif par défaut, mais les navigateurs le bloquent tant que le visiteur n'a ni cliqué
     ni appuyé sur une touche du site. La musique part donc tout de suite si c'est déjà fait (en
     arrivant d'une autre page du site, par exemple), sinon au tout premier geste, quel qu'il soit. */
  const GESTURES = ['pointerdown', 'pointerup', 'touchend', 'keydown'];   // pointerup / touchend : écrans tactiles
  let blocked = false;
  const wake = () => { audio().resume().catch(() => {}); };
  function unlock(e){ if(soundOn && !e.target.closest?.('#soundBtn')) wake(); }   // le bouton son gère son propre clic (core.js)
  function autoStart(){
    const c = audio(); if(!c || document.hidden) return;
    if(c.state === 'running') return start();
    if(blocked) return;
    blocked = true;
    GESTURES.forEach(ev => addEventListener(ev, unlock, true));
    c.addEventListener('statechange', function ready(){
      if(c.state !== 'running') return;
      blocked = false; c.removeEventListener('statechange', ready);
      GESTURES.forEach(ev => removeEventListener(ev, unlock, true));
      if(soundOn && !document.hidden) start();
    });
  }
  if(soundOn) autoStart();
  document.addEventListener('visibilitychange', () => {
    if(document.hidden) stop(.3); else if(soundOn) autoStart();
  });

  return {
    get blocked(){ return blocked; },
    set: on => on ? (blocked ? wake() : start()) : stop()
  };
})());
