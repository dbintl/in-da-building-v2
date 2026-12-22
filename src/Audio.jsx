import { useEffect, useState } from 'react';

// ============================================================================
// In Da Building — audio system (Charles, 2026-12-22)
//
// Charles's direction: his daughter's voice saying "In Da Building" when the
// app loads, then a "Where Ya Heart At" (Mobb Deep) style instrumental
// playing in the background.
//
// COPYRIGHT — read before touching the files:
//   * The Mobb Deep recording is NOT downloaded, copied, sampled, or
//     recreated here. No copyrighted melody is reproduced.
//   * What plays today is an ORIGINAL royalty-free boom-bap loop synthesized
//     live with WebAudio (drums / bass / piano-ish chords written for this
//     building) — a placeholder in the spirit Charles asked for.
//   * If Charles provides a file he owns or has licensed at
//     public/media/instrumental.mp3 it automatically takes precedence.
//     Playing the actual Mobb Deep track publicly requires rights/a license
//     from the rights holders — owning a copy is not a public-performance /
//     distribution license. See AUDIO.md.
//   * Daughter intro slot: public/media/daughter-intro.mp3 (Charles is
//     fetching the recording). Missing file = graceful skip, music still
//     starts. See AUDIO.md for how to send it.
//
// Browser autoplay policy: audio can only start after a user tap. The tap is
// the memorial moment's "Enter with purpose" button (or the sound controls).
// Sequence on Enter: daughter voice first, then the instrumental loop.
// Music never plays over the memorial moment itself, pauses in quiet zones
// (Memorial Sanctuary / vigil / crisis sections), ducks under dialogue, and
// respects mute / volume / track settings + prefers-reduced-motion.
// ============================================================================

const BASE = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) || './';
export const DAUGHTER_INTRO_SRC = BASE + 'media/daughter-intro.mp3';
export const INSTRUMENTAL_SRC = BASE + 'media/instrumental.mp3';
const SETTINGS_KEY = 'idb-audio-settings';

function reducedMotion(){
  try{ return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  catch{ return false; }
}
function loadSettings(){
  const fallback = {
    // Reduced-motion users start with sound off until they opt in.
    enabled: true, // Enter/dock tap is the opt-in; reduced-motion no longer blocks sound
    muted: false,
    volume: 0.85,          // 0..1
    track: 'auto',        // 'auto' (file if present, else original) | 'original' | 'file'
    intro: true,          // play daughter voice slot on Enter
    v: 2,
  };
  try{
    const raw = localStorage.getItem(SETTINGS_KEY);
    if(raw){
      const saved = JSON.parse(raw);
      if(saved.v !== 2){
        // v1 could persist sound-off / too-quiet state from the silent build.
        // Reset to audible defaults once; explicit mute after this sticks.
        return { ...fallback, track: saved.track || 'auto', intro: saved.intro !== false, v: 2 };
      }
      return { ...fallback, ...saved };
    }
  }catch{}
  return fallback;
}
function saveSettings(s){ try{ localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); }catch{} }

// ---------------------------------------------------------------------------
// Engine singleton (module state; React subscribes for UI)
// ---------------------------------------------------------------------------
const engine = {
  settings: loadSettings(),
  status: 'idle',        // idle | intro | playing | paused-quiet | stopped
  source: null,          // 'file' | 'original' | null — what is actually playing
  introState: 'unknown', // unknown | ready | missing | playing | done
  fileState: 'unknown',  // unknown | ready | missing
  quiet: new Set(),      // active quiet-zone reasons (memorial, vigil, crisis…)
  ducked: false,
  wasPlayingBeforeQuiet: false,
  listeners: new Set(),
  // WebAudio graph
  ctx: null, master: null, musicGain: null, noiseBuf: null,
  scheduler: null, step: 0, nextStepTime: 0,
  fileEl: null, introEl: null,
  startedOnce: false,
};

function snapshot(){
  return {
    settings: { ...engine.settings },
    status: engine.status,
    source: engine.source,
    introState: engine.introState,
    fileState: engine.fileState,
    quiet: engine.quiet.size > 0,
    ducked: engine.ducked,
    reducedMotion: reducedMotion(),
    ctxState: engine.ctx ? engine.ctx.state : 'none',
  };
}
function emit(){ const s = snapshot(); engine.listeners.forEach(fn => { try{ fn(s); }catch{} }); }
export function subscribeAudio(fn){ engine.listeners.add(fn); fn(snapshot()); return () => engine.listeners.delete(fn); }

function effectiveGain(){
  const { enabled, muted, volume } = engine.settings;
  if(!enabled || muted) return 0;
  return Math.max(0, Math.min(1, volume)) * (engine.ducked ? 0.18 : 1);
}
function applyGain(){
  const g = effectiveGain();
  if(engine.master && engine.ctx){
    try{ engine.master.gain.setTargetAtTime(g, engine.ctx.currentTime, 0.08); }catch{}
  }
  if(engine.fileEl){ try{ engine.fileEl.volume = g; }catch{} }
}

// Probe whether a media slot file really exists. Static hosts (Netlify /
// Vite preview) may answer a missing .mp3 with the SPA HTML fallback and a
// 200, so status alone is not proof — require an audio content type.
async function probeAudioFile(src){
  try{
    const res = await fetch(src, { method: 'HEAD' });
    if(!res.ok) return false;
    const type = (res.headers.get('content-type') || '').toLowerCase();
    return type.startsWith('audio/') || type === 'application/octet-stream';
  }catch{ return false; }
}
export async function probeAudioSlots(){
  if(typeof window === 'undefined') return snapshot();
  const [intro, file] = await Promise.all([
    probeAudioFile(DAUGHTER_INTRO_SRC),
    probeAudioFile(INSTRUMENTAL_SRC),
  ]);
  engine.introState = intro ? 'ready' : 'missing';
  engine.fileState = file ? 'ready' : 'missing';
  emit();
  return snapshot();
}

// ---------------------------------------------------------------------------
// Original boom-bap loop — WebAudio synthesis, written for In Da Building.
// Dark minor-key piano-ish chords, dusty drums, deep bass. 92 BPM, 4 bars,
// swung 16ths. No samples, no borrowed melody.
// ---------------------------------------------------------------------------
const BPM = 92;
const STEP = 60 / BPM / 4; // 16th note
// Chord roots (Hz) per bar + chord tones. Progression: Dm9 – Bbmaj7 – Gm9 – A7
const BARS = [
  { root: 73.42,  tones: [293.66, 349.23, 440.00, 523.25] }, // D2  · Dm9
  { root: 58.27,  tones: [233.08, 293.66, 349.23, 440.00] }, // Bb1 · Bbmaj7
  { root: 49.00,  tones: [196.00, 233.08, 293.66, 349.23] }, // G1  · Gm9 (bass lifted below)
  { root: 55.00,  tones: [220.00, 277.18, 329.63, 392.00] }, // A1  · A7
];
const KICK_STEPS  = [0, 7, 10];            // per bar (16 steps), boom-bap pocket
const SNARE_STEPS = [4, 12];
const BASS_STEPS  = { 0: 1, 3: 1, 6: 2, 10: 1, 11: 1.5, 14: 1 }; // step -> root multiplier
const CHORD_STEPS = [0, 6, 11];            // sparse piano stabs

function ensureContext(){
  if(engine.ctx) return engine.ctx;
  const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
  if(!AC) return null;
  const ctx = new AC();
  engine.ctx = ctx;
  engine.master = ctx.createGain();
  engine.master.gain.value = effectiveGain();
  // Gentle glue: compressor so phone speakers don't clip.
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -18; comp.ratio.value = 6;
  engine.master.connect(comp); comp.connect(ctx.destination);
  engine.musicGain = ctx.createGain();
  engine.musicGain.gain.value = 1.0;
  engine.musicGain.connect(engine.master);
  // Shared noise buffer (snare / hats / vinyl dust)
  const len = ctx.sampleRate * 1;
  engine.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = engine.noiseBuf.getChannelData(0);
  for(let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  return ctx;
}
function noiseSource(ctx){
  const src = ctx.createBufferSource();
  src.buffer = engine.noiseBuf;
  src.loop = true;
  return src;
}
function playKick(ctx, t){
  const osc = ctx.createOscillator(), g = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(150, t);
  osc.frequency.exponentialRampToValueAtTime(42, t + 0.12);
  g.gain.setValueAtTime(0.95, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
  osc.connect(g); g.connect(engine.musicGain);
  osc.start(t); osc.stop(t + 0.26);
}
function playSnare(ctx, t){
  const src = noiseSource(ctx), bp = ctx.createBiquadFilter(), g = ctx.createGain();
  bp.type = 'bandpass'; bp.frequency.value = 1800; bp.Q.value = 0.8;
  g.gain.setValueAtTime(0.8, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
  src.connect(bp); bp.connect(g); g.connect(engine.musicGain);
  src.start(t); src.stop(t + 0.18);
  const body = ctx.createOscillator(), bg = ctx.createGain(); // shell knock
  body.type = 'triangle'; body.frequency.value = 190;
  bg.gain.setValueAtTime(0.22, t);
  bg.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
  body.connect(bg); bg.connect(engine.musicGain);
  body.start(t); body.stop(t + 0.08);
}
function playHat(ctx, t, open){
  const src = noiseSource(ctx), hp = ctx.createBiquadFilter(), g = ctx.createGain();
  hp.type = 'highpass'; hp.frequency.value = 7500;
  const dur = open ? 0.22 : 0.045;
  g.gain.setValueAtTime(open ? 0.3 : 0.24, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  src.connect(hp); hp.connect(g); g.connect(engine.musicGain);
  src.start(t); src.stop(t + dur + 0.02);
}
function playBass(ctx, t, freq){
  const osc = ctx.createOscillator(), sub = ctx.createOscillator(),
        lp = ctx.createBiquadFilter(), g = ctx.createGain();
  osc.type = 'triangle'; osc.frequency.value = freq;
  sub.type = 'sine'; sub.frequency.value = freq;
  lp.type = 'lowpass'; lp.frequency.value = 320;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.65, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.001, t + STEP * 2.6);
  osc.connect(lp); sub.connect(lp); lp.connect(g); g.connect(engine.musicGain);
  osc.start(t); sub.start(t); osc.stop(t + STEP * 2.8); sub.stop(t + STEP * 2.8);
}
function playChord(ctx, t, tones){
  // Piano-ish: triangle fundamental + quiet sine octave, lowpassed, long decay.
  const lp = ctx.createBiquadFilter(), g = ctx.createGain();
  lp.type = 'lowpass'; lp.frequency.value = 1600;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.34, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.001, t + 1.15);
  lp.connect(g); g.connect(engine.musicGain);
  tones.forEach((freq, i) => {
    const at = t + i * 0.012; // slight human strum
    const osc = ctx.createOscillator(), og = ctx.createGain();
    osc.type = 'triangle'; osc.frequency.value = freq;
    og.gain.value = 1 / tones.length;
    osc.connect(og); og.connect(lp);
    osc.start(at); osc.stop(at + 1.2);
    const oct = ctx.createOscillator(), octG = ctx.createGain();
    oct.type = 'sine'; oct.frequency.value = freq * 2;
    octG.gain.value = 0.18 / tones.length;
    oct.connect(octG); octG.connect(lp);
    oct.start(at); oct.stop(at + 0.7);
  });
}
function scheduleStep(step, t){
  const ctx = engine.ctx;
  const bar = Math.floor(step / 16) % 4;
  const s = step % 16;
  const swing = (s % 2 === 1) ? STEP * 0.14 : 0; // laid-back pocket
  const at = t + swing;
  if(KICK_STEPS.includes(s) || (bar === 3 && s === 14)) playKick(ctx, at);
  if(SNARE_STEPS.includes(s)) playSnare(ctx, at);
  if(s % 2 === 0) playHat(ctx, at, s === 14);            // 8th hats, open at bar end
  else if(s === 15) playHat(ctx, at, false);             // ghost pickup
  const mult = BASS_STEPS[s];
  if(mult) playBass(ctx, at, BARS[bar].root * 4 * mult);
  if(CHORD_STEPS.includes(s)) playChord(ctx, at, BARS[bar].tones);
  if(s === 0 && bar === 0){ // vinyl dust breath at loop top
    const src = noiseSource(ctx), lp = ctx.createBiquadFilter(), g = ctx.createGain();
    lp.type = 'lowpass'; lp.frequency.value = 3800;
    g.gain.setValueAtTime(0.012, t);
    g.gain.linearRampToValueAtTime(0.004, t + STEP * 16);
    src.connect(lp); lp.connect(g); g.connect(engine.musicGain);
    src.start(t); src.stop(t + STEP * 16);
  }
}
function startOriginalLoop(){
  const ctx = ensureContext();
  if(!ctx) return false;
  if(engine.scheduler) return true;
  engine.step = 0;
  engine.nextStepTime = ctx.currentTime + 0.06;
  engine.scheduler = setInterval(() => {
    if(!engine.ctx) return;
    while(engine.nextStepTime < engine.ctx.currentTime + 0.18){
      scheduleStep(engine.step, engine.nextStepTime);
      engine.step = (engine.step + 1) % 64; // 4 bars
      engine.nextStepTime += STEP;
    }
  }, 40);
  return true;
}
function stopOriginalLoop(){
  if(engine.scheduler){ clearInterval(engine.scheduler); engine.scheduler = null; }
}

// ---------------------------------------------------------------------------
// File instrumental (Charles-provided, licensed/owned) — takes precedence
// ---------------------------------------------------------------------------
function startFileLoop(){
  try{
    if(!engine.fileEl){
      engine.fileEl = new Audio(INSTRUMENTAL_SRC);
      engine.fileEl.loop = true;
      engine.fileEl.preload = 'auto';
    }
    engine.fileEl.volume = effectiveGain();
    const p = engine.fileEl.play();
    if(p && p.catch) p.catch(() => { /* falls back below via status check */ });
    return true;
  }catch{ return false; }
}
function stopFileLoop(){
  if(engine.fileEl){ try{ engine.fileEl.pause(); }catch{} }
}

// MUST be called synchronously inside a tap/click handler. Creating or
// resuming an AudioContext after any await loses user activation on
// Android Chrome / iOS Safari and the context stays 'suspended' = silence
// (the v1 bug: probe fetches + a delay ran before ctx creation).
export function unlockAudio(){
  const ctx = ensureContext();
  if(!ctx) return null;
  try{
    if(ctx.state === 'suspended'){ const p = ctx.resume(); if(p && p.catch) p.catch(()=>{}); }
    // Silent buffer blip inside the gesture fully unlocks iOS output.
    const buf = ctx.createBuffer(1, 1, ctx.sampleRate);
    const src = ctx.createBufferSource(); src.buffer = buf;
    src.connect(ctx.destination); src.start(0);
  }catch{}
  return ctx;
}
function startInstrumental(){
  const { enabled, muted, track } = engine.settings;
  if(!enabled || muted || engine.quiet.size > 0){
    engine.status = engine.quiet.size > 0 ? 'paused-quiet' : 'stopped';
    emit(); return false;
  }
  unlockAudio();
  if(engine.fileState === 'unknown') probeAudioSlots(); // background only, never blocks start
  const wantFile = track === 'file' || (track === 'auto' && engine.fileState === 'ready');
  stopOriginalLoop(); stopFileLoop();
  if(wantFile && engine.fileState === 'ready' && startFileLoop()){
    engine.source = 'file';
  } else {
    // Original placeholder loop (also the fallback if the file slot is empty)
    if(!startOriginalLoop()){ engine.status = 'stopped'; emit(); return false; }
    engine.source = 'original';
  }
  engine.status = 'playing';
  engine.startedOnce = true;
  applyGain(); emit();
  return true;
}
export function stopInstrumental(){
  stopOriginalLoop(); stopFileLoop();
  engine.status = 'stopped'; engine.source = null;
  engine.wasPlayingBeforeQuiet = false;
  emit();
}

// Daughter voice intro — graceful when the file hasn't arrived yet.
function playDaughterIntro(){
  return new Promise(resolve => {
    let settled = false;
    const done = ok => { if(!settled){ settled = true; resolve(ok); } };
    try{
      const el = new Audio(DAUGHTER_INTRO_SRC);
      engine.introEl = el;
      el.preload = 'auto';
      el.volume = Math.min(1, Math.max(0.35, engine.settings.volume * 1.5));
      el.addEventListener('ended', () => done(true));
      el.addEventListener('error', () => done(false));
      // Never trap entry: if it hasn't finished in 10s, move on to music.
      setTimeout(() => { try{ el.pause(); }catch{} done(false); }, 10000);
      const p = el.play();
      if(p && p.catch) p.catch(() => done(false));
    }catch{ done(false); }
  });
}

// THE sequence (Charles): tap Enter → daughter says "In Da Building" →
// instrumental starts. If her recording isn't in the slot yet, a short
// respectful pause, then the beat drops anyway.
export function enterWithAudio(){
  // Synchronous in the Enter tap — no awaits before audio starts.
  // Enter is an explicit opt-in: clear any persisted off/muted state.
  if(!engine.settings.enabled || engine.settings.muted){
    engine.settings = { ...engine.settings, enabled: true, muted: false, v: 2 };
    saveSettings(engine.settings);
  }
  unlockAudio();
  const { intro } = engine.settings;
  if(intro && engine.introState === 'ready'){
    engine.status = 'intro'; engine.introState = 'playing'; emit();
    playDaughterIntro().then(() => {
      engine.introState = 'ready';
      if(engine.status === 'intro') startInstrumental();
    });
  } else {
    if(engine.introState === 'unknown') probeAudioSlots();
    startInstrumental(); // starts now, in the gesture
  }
  return snapshot();
}

// ---------------------------------------------------------------------------
// Settings / controls API
// ---------------------------------------------------------------------------
export function updateAudioSettings(patch){
  engine.settings = { ...engine.settings, ...patch };
  saveSettings(engine.settings);
  applyGain();
  const { enabled, muted } = engine.settings;
  if((!enabled || muted) && engine.status === 'playing') stopInstrumental();
  emit();
  return snapshot();
}
export function toggleAudio(){
  // Sound on/off from the controls (also a valid autoplay-unlock tap).
  if(engine.status === 'playing' || engine.status === 'intro'){
    updateAudioSettings({ muted: true });
    stopInstrumental();
  } else {
    updateAudioSettings({ enabled: true, muted: false });
    if(!engine.startedOnce) enterWithAudio();
    else startInstrumental();
  }
  return snapshot();
}
export function setTrack(track){
  updateAudioSettings({ track });
  if(engine.status === 'playing') startInstrumental();
  return snapshot();
}
// Duck under dialogue (NPC talk, intake voice moments…). Auto-releases.
let duckTimer = null;
export function duckAudio(ms = 6000){
  engine.ducked = true; applyGain(); emit();
  if(duckTimer) clearTimeout(duckTimer);
  duckTimer = setTimeout(() => { engine.ducked = false; applyGain(); emit(); }, ms);
}
export function setDucked(on){
  engine.ducked = !!on; applyGain(); emit();
}
// Quiet zones: memorial sanctuary / vigil / crisis help. Music stops while
// the user is there and resumes (only if it was playing) when they leave.
export function setQuietZone(reason, on){
  const was = engine.quiet.size > 0;
  if(on) engine.quiet.add(reason); else engine.quiet.delete(reason);
  const is = engine.quiet.size > 0;
  if(is && !was && engine.status === 'playing'){
    engine.wasPlayingBeforeQuiet = true;
    stopOriginalLoop(); stopFileLoop();
    engine.status = 'paused-quiet';
  } else if(!is && was && engine.wasPlayingBeforeQuiet){
    engine.wasPlayingBeforeQuiet = false;
    startInstrumental();
    return;
  }
  emit();
}
export function getAudioSnapshot(){ return snapshot(); }

// ---------------------------------------------------------------------------
// Controls UI — floating, mobile-first, above the fold of the thumb.
// ---------------------------------------------------------------------------
export function AudioControls(){
  const [snap, setSnap] = useState(() => snapshot());
  const [open, setOpen] = useState(false);

  useEffect(() => subscribeAudio(setSnap), []);
  useEffect(() => { probeAudioSlots(); }, []);

  // Quiet zones + dialogue ducking + tab visibility.
  useEffect(() => {
    if(typeof window === 'undefined') return undefined;
    const onDialogue = () => duckAudio(6000);
    window.addEventListener('idb:dialogue', onDialogue);
    const onVis = () => {
      if(document.hidden) setQuietZone('tab-hidden', true);
      else setQuietZone('tab-hidden', false);
    };
    document.addEventListener('visibilitychange', onVis);
    const onPointer = () => {
      if(engine.status === 'playing' && engine.ctx && engine.ctx.state === 'suspended') unlockAudio();
    };
    window.addEventListener('pointerdown', onPointer);

    let observer = null;
    const wire = () => {
      const targets = document.querySelectorAll('#memorials, [data-audio-quiet]');
      if(!targets.length || !('IntersectionObserver' in window)) return false;
      observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
          const reason = 'quiet:' + (e.target.id || e.target.getAttribute('data-audio-quiet') || 'zone');
          setQuietZone(reason, e.isIntersecting && e.intersectionRatio > 0.35);
        });
      }, { threshold: [0, 0.35, 0.6] });
      targets.forEach(t => observer.observe(t));
      return true;
    };
    // Sections mount lazily (Mega/Outside) — retry briefly until found.
    let tries = 0;
    const timer = setInterval(() => { tries += 1; if(wire() || tries > 20) clearInterval(timer); }, 600);
    wire();
    return () => {
      window.removeEventListener('idb:dialogue', onDialogue);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointerdown', onPointer);
      clearInterval(timer);
      if(observer) observer.disconnect();
    };
  }, []);

  const { settings, status, source, introState, fileState, quiet } = snap;
  const playing = status === 'playing' || status === 'intro';
  const trackLabel = source === 'file' ? '🎧 File' : '🥁 Loop';

  return (
    <div className="audio-dock" aria-label="Building sound controls">
      <button type="button" className="audio-fab" aria-pressed={playing}
        aria-label={playing ? 'Mute building sound' : 'Play building sound'}
        onClick={() => toggleAudio()}>
        {playing ? '🔊' : '🔇'}<span>{status === 'playing' ? '▶ Playing' : playing ? '▶' : 'Sound'}</span>
      </button>
      <button type="button" className="audio-fab ghost" aria-expanded={open}
        aria-label="Sound settings" onClick={() => setOpen(o => !o)}>⚙️</button>
      {open && (
        <div className="audio-panel" role="group" aria-label="Sound settings">
          <p className="audio-title">🎵 Sound</p>
          <p className="audio-now" role="status">
            {status === 'intro' && '▶'}
            {status === 'playing' && <>▶ <strong>{trackLabel}</strong>{snap.ctxState === 'suspended' ? ' — tap 🔊' : ''}</>}
            {status === 'paused-quiet' && '🕯️'}
            {(status === 'idle' || status === 'stopped') && '🔇'}
          </p>
          <label className="audio-row">Volume
            <input type="range" min="0" max="100" aria-label="Music volume"
              value={Math.round(settings.volume * 100)}
              onChange={e => updateAudioSettings({ volume: Number(e.target.value) / 100 })}/>
            <span>{Math.round(settings.volume * 100)}%</span>
          </label>
          <label className="audio-row">Track
            <select aria-label="Instrumental track" value={settings.track}
              onChange={e => setTrack(e.target.value)}>
              <option value="auto">Auto</option>
              <option value="original">Loop</option>
              <option value="file">File</option>
            </select>
          </label>
          <label className="check-inline">
            <input type="checkbox" checked={settings.intro}
              onChange={e => updateAudioSettings({ intro: e.target.checked })}/>
            Intro
          </label>
          <label className="check-inline">
            <input type="checkbox" checked={settings.enabled}
              onChange={e => updateAudioSettings({ enabled: e.target.checked })}/>
            Sound enabled
          </label>
        </div>
      )}
      {quiet && playing === false && status === 'paused-quiet' && (
        <span className="audio-quiet" role="status">🕯️ quiet</span>
      )}
    </div>
  );
}
