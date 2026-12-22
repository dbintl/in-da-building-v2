# In Da Building — Audio System

Charles's direction (2026-12-22): his daughter's voice saying **"In Da Building"**
when the app loads, then a *"Where Ya Heart At"* (Mobb Deep) style instrumental
playing in the background. While Charles fetches her recording, the system below
is built and waiting for the two files.

**Status: built locally, NOT deployed.** Nothing copyrighted was downloaded,
copied, sampled, or recreated.

## What happens on Enter

Browsers block sound until the user taps something (autoplay policy), so the
tap is the memorial moment's **"Enter with purpose 🏙️"** button:

1. **Daughter voice first** — `public/media/daughter-intro.mp3` plays.
2. **Then the instrumental loop starts** and plays in the background.
3. If her recording isn't in the slot yet, there's a short respectful pause,
   then the beat drops anyway — entry is never trapped waiting on a file.
4. No music plays over the memorial moment itself. "Skip for now" and
   "Visit Memorial Sanctuary" stay silent.
5. If the memorial moment is opted out, the floating **🔊 Sound** button
   (bottom corner) starts the same sequence.

## The instrumental — original placeholder, file takes precedence

What plays today is an **original, royalty-free boom-bap loop synthesized live
in the browser** (WebAudio, `src/Audio.jsx`): dark minor-key piano-ish chords,
dusty swung drums, deep bass, vinyl dust — 92 BPM, 4 bars, written for this
building. It is a placeholder in the spirit Charles asked for. It does **not**
sample or reproduce the Mobb Deep recording or its melody.

**To replace it:** drop a file Charles owns or has licensed at

```
public/media/instrumental.mp3
```

It is detected automatically (content-type probe, so the SPA fallback can't
fake it) and **takes precedence** in the default *Auto* track setting. The
settings panel (⚙️ next to the sound button) can force *Original loop* or
*Your instrumental file only*.

### Licensing note — the actual Mobb Deep track

Wanting *"Where Ya Heart At"* itself in the app is a rights question, not a
file question:

- The recording and composition belong to their rights holders (label /
  publishers / estate). **Owning a copy (CD, download, stream) is not a
  license** to play it inside a public app — that's public performance +
  distribution/reproduction, which needs permission/license from the rights
  holders, typically paid, and often refused for apps/games.
- Safe routes: (1) keep the original loop, (2) commission/license a
  sound-alike-free original beat from a producer with a written license,
  (3) use a royalty-free instrumental with a license that covers apps,
  (4) formally request a sync/master license for the Mobb Deep track.
- Until one of those is in hand, do not drop the Mobb Deep file into
  `instrumental.mp3` for a public deploy. Charles decides; this doc flags it
  so the building never risks a takedown over its own theme.

## Daughter voice slot — how Charles sends it

Slot: **`public/media/daughter-intro.mp3`** (graceful missing-file handling:
missing = skipped, music still starts; settings show "waiting for her
recording" until it lands, then "recording loaded").

To send it, Charles can do any of these:

1. **Attach the voice file right in chat** (voice note / audio file) and say
   "that's her" — it gets trimmed/normalized, saved to the slot, rebuilt.
2. Send a phone recording (`.m4a`, `.mp3`, `.wav`, `.ogg` all fine — it will
   be converted to mp3). A quiet room, phone ~a foot away, just her saying
   **"In Da Building"** — one clean take is perfect, 1–3 seconds.
3. If it's inside a longer video/audio, send the whole file and note roughly
   where she says it; it can be cut out.

Consent note: it's Charles's daughter and his recording to share — he decides
where it plays. The intro can be turned off per-device in sound settings
("Daughter voice intro on Enter").

## Controls & respect rules

Floating dock, bottom corner, thumb-reachable on mobile:

- **🔊 / 🔇** mute-unmute (also starts the sequence if never started)
- **⚙️ settings:** volume slider, track toggle (Auto / Original / File only),
  daughter-intro on/off, sound enabled on/off
- Settings **persist per device** (`idb-audio-settings` in localStorage)
- **Reduced motion:** `prefers-reduced-motion` devices start with sound
  disabled until the user opts in
- **Quiet zones:** music pauses in the Memorial Sanctuary, memorial vigil
  contexts, and Legal & Recovery / crisis sections, and when the tab is
  hidden; it resumes only if it was playing before
- **Ducking:** volume drops to ~18% for ~6 seconds under dialogue (Rooftop
  tap-to-talk, Outside Da Building conversations), then eases back
- Crisis help (988 / 741741 / 211) is never covered by the dock and never
  has music over the memorial moment

## Files

- `src/Audio.jsx` — engine (WebAudio loop, file slots, quiet zones, ducking)
  + `AudioControls` dock UI
- `src/App.jsx` — Enter tap calls `enterWithAudio()`; dock mounted
- `src/Memorials.jsx` — Enter copy + Sanctuary quiet zone
- `src/Mega.jsx` — Legal & Recovery quiet zone
- `src/Rooftop.jsx`, `src/Outside.jsx` — dialogue ducking events
- `public/media/daughter-intro.mp3` — **waiting for Charles's recording**
- `public/media/instrumental.mp3` — optional licensed/owned file, auto-wins

## Verification

Production build passes; rendered SSR proof includes the sound dock, Enter
copy, and quiet-zone attributes; preview server returns the app and correctly
reports both audio slots missing (no fake files). Actual sound quality needs
Charles's ears on his phone after deploy approval — and her voice, when he
fetches it. 💜
