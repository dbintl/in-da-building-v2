import { useEffect, useRef, useState } from 'react';

// Rooftop — Floor 12, above the Penthouse (Charles, 2026-12-22).
// Scene + people mirror Charles's rooftop brand art: "Changing Lives,
// Floor by Floor" — a diverse community gathered under the moon with the
// neon tower behind them. Brand art provided by Charles.
const ROOFTOP_IMG = import.meta.env.BASE_URL + 'media/rooftop.jpg';
const LOGO_IMG = import.meta.env.BASE_URL + 'media/brand-logo.png';

function load(k, f){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : f; }catch{ return f; } }
function save(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch{} }

// The rooftop community — mirroring the people in Charles's photo:
// mentors, elders, youth, families, workers, returning citizens.
export const ROOFTOP_PEOPLE = [
  { id:'ms-dee', name:'Ms. Dee', role:'Mentor · Floor 07 Healing', icon:'🌙', spot:'By the ledge, watching the city', line:'“You made it up here. That means the floors below did their job. Now look out — that whole city is somebody’s community.”' },
  { id:'elder-james', name:'Elder James', role:'Elder · Heritage keeper', icon:'🧓🏾', spot:'Near the stairwell door', line:'“I remember when this skyline was just a dream somebody said out loud. Keep saying it. Buildings listen.”' },
  { id:'marcus', name:'Marcus', role:'Returning citizen · Floor 01', icon:'🧢', spot:'Hoodie up, city behind him', line:'“Inside, I work on my life. Up here, I remember why. My daughter’s gonna see this view with me.”' },
  { id:'tasha', name:'Tasha', role:'Mother · Floor 06 Family', icon:'💜', spot:'With her daughter by the railing', line:'“We came for the candle vigil. My baby asked why the tower glows different colors. I told her: every floor is a chance.”' },
  { id:'jay', name:'Young Jay', role:'Youth · Floor 04 Education', icon:'🎒', spot:'Backpack on, notebook out', line:'“I’m writing my goals where I can see the whole city. Tutor Priya says goals hit different at altitude.”' },
  { id:'priya', name:'Tutor Priya', role:'Tutor · Floor 04 / Oakland', icon:'📚', spot:'Holding evening-class notes', line:'“Graduation celebration is Friday. Bring somebody who doubted you — politely. Let the view do the talking.”' },
  { id:'ana', name:'Shopkeeper Ana', role:'Tenant · Corner Café', icon:'☕', spot:'Coffee in hand, apron off', line:'“Tenant mixer tonight. I met my catering partner on this roof. Doors downstairs, deals up here.”' },
  { id:'ray', name:'Neighbor Ray', role:'Neighbor · Clean Block crew', icon:'🧹', spot:'Arms crossed, proud', line:'“We cleaned three blocks this week. From up here you can actually see the difference. That’s the paycheck before the paycheck.”' },
  { id:'rosa', name:'Riverwalk Rosa', role:'Community host · North Side', icon:'🌉', spot:'Pointing toward the bridge', line:'“Community night, every week. Music low, food hot, nobody turned away. That’s the rule of the roof.”' },
  { id:'keisha', name:'Keisha', role:'Artist · Floor 05 Talent & Media', icon:'🎤', spot:'Phone out, framing the moon', line:'“Photo mode up here goes crazy. Neon tower, full moon, your people. Post that and tell them where you live now — In Da Building.”' },
  { id:'dre', name:'Dre', role:'Barber · Tenant door', icon:'💈', spot:'Fresh cut, fresh start', line:'“I cut hair downstairs, I build here. First chair was a dream, now it’s a door with my name on it.”' },
  { id:'hope', name:'Hope', role:'Resident · wheelchair user, Floor 02', icon:'♿', spot:'Center roof, best view in the house', line:'“Elevator goes all the way up — everybody eats, everybody sees. Accessibility isn’t a feature here, it’s the foundation.”' },
];

export const ROOFTOP_EVENTS = [
  { id:'community-night', icon:'🌃', name:'Community Night', when:'Weekly · sundown', desc:'Music low, food hot, neighbors meet neighbors. New residents get introduced by name — nobody is a stranger twice.', mission:'Introduce yourself to 3 people on the roof' },
  { id:'candle-vigil', icon:'🕯️', name:'Memorial Candle Vigil', when:'Monthly · Erie · Lewiston · Pittsburgh', desc:'We say their names under the moon, then we build in their honor. Grief support always present; crisis help 988 / 741741 / 211.', mission:'Light a candle and say one name out loud' },
  { id:'tenant-mixer', icon:'🤝', name:'Tenant Mixer', when:'Monthly · Floor 08 hosts', desc:'Tenant businesses, employers, and residents meet face to face. Doors downstairs become deals up here.', mission:'Meet one tenant and ask what door they run' },
  { id:'graduation', icon:'🎓', name:'Graduation Celebration', when:'As cohorts finish · Floor 04', desc:'HiSET, certificates, courses, clean-time milestones — celebrated at altitude with family invited.', mission:'Congratulate a graduate and ask what floor is next' },
];

export default function Rooftop({ avatar }){
  const [person, setPerson] = useState(ROOFTOP_PEOPLE[0]);
  const [joined, setJoined] = useState(() => load('idb-rooftop-joined', false));
  const [rsvp, setRsvp] = useState(() => load('idb-rooftop-rsvp', {}));
  const [done, setDone] = useState(() => load('idb-rooftop-missions', {}));
  const [photoMode, setPhotoMode] = useState(false);
  const [caption, setCaption] = useState('Changing Lives, Floor by Floor');
  const [photoMsg, setPhotoMsg] = useState('');
  const canvasRef = useRef(null);
  const name = (avatar && avatar.name) || 'Resident';

  useEffect(() => save('idb-rooftop-joined', joined), [joined]);
  useEffect(() => save('idb-rooftop-rsvp', rsvp), [rsvp]);
  useEffect(() => save('idb-rooftop-missions', done), [done]);

  function takePhoto(){
    // Photo mode: compose the rooftop scene + caption into a downloadable
    // snapshot card. Placeholder for full avatar photo mode (camera angles,
    // poses, group shots) — honest label, real download.
    const img = new Image();
    img.onload = () => {
      const c = canvasRef.current; if(!c) return;
      const W = 900, H = 1200; c.width = W; c.height = H;
      const x = c.getContext('2d');
      x.fillStyle = '#070708'; x.fillRect(0, 0, W, H);
      const s = Math.max(W / img.width, H / img.height);
      x.drawImage(img, (W - img.width * s) / 2, (H - img.height * s) / 2, img.width * s, img.height * s);
      const g = x.createLinearGradient(0, H - 320, 0, H);
      g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.88)');
      x.fillStyle = g; x.fillRect(0, H - 320, W, 320);
      x.textAlign = 'center';
      x.fillStyle = '#ffcf3f'; x.font = '900 54px system-ui, sans-serif';
      x.fillText(caption || 'Changing Lives, Floor by Floor', W / 2, H - 150, W - 80);
      x.fillStyle = '#ffffff'; x.font = '700 34px system-ui, sans-serif';
      x.fillText(`${name} · Rooftop · IN DA BUILDING`, W / 2, H - 92, W - 80);
      x.fillStyle = '#f5b301'; x.font = '800 26px system-ui, sans-serif';
      x.fillText('RISE FLOOR BY FLOOR', W / 2, H - 48);
      const a = document.createElement('a');
      a.download = 'in-da-building-rooftop.png';
      a.href = c.toDataURL('image/png');
      a.click();
      setPhotoMsg('📸 Rooftop snapshot saved. Full photo mode (poses, angles, group shots with your avatar) is on the roadmap.');
    };
    img.onerror = () => setPhotoMsg('Photo mode could not load the rooftop scene on this device — try again after a refresh.');
    img.src = ROOFTOP_IMG;
  }

  return (
    <section id="rooftop" className="section rooftop" aria-label="Rooftop, Floor 12">
      <p className="eyebrow amber-text">FLOOR 12 · ABOVE THE PENTHOUSE</p>
      <h2>🌙 The Rooftop — Changing Lives, Floor by Floor</h2>
      <p className="muted">The elevator goes all the way up. This is where the building breathes: community nights, candle vigils, tenant mixers, and graduations under the moon — with the neon tower behind your people. Everybody eats, everybody sees.</p>

      <figure className="rooftop-scene">
        <img src={ROOFTOP_IMG} alt="Rooftop at night: a diverse community gathered under a full moon, neon IN DA BUILDING tower and city skyline behind them — Changing Lives, Floor by Floor" loading="lazy"/>
        <figcaption>
          <img className="rooftop-logo" src={LOGO_IMG} alt="In Da Building neon logo — Rise Floor by Floor" loading="lazy"/>
          <span>{joined ? `✊ ${name}, you’re on the roof with your people.` : 'Your people are already up here. Come join the group.'}</span>
          <small>Brand art provided by Charles</small>
        </figcaption>
      </figure>

      <div className="row wrap">
        <button className="btn amber big" aria-pressed={joined} onClick={() => setJoined(!joined)}>
          {joined ? '🌙 You’re on the roof — step back inside' : '🛗 Ride to the Rooftop & Join the Group'}
        </button>
        <button className="btn outline big" aria-pressed={photoMode} onClick={() => setPhotoMode(!photoMode)}>📸 Photo Mode</button>
        <a className="btn outline big" href="#memorials">🕯️ Memorial Sanctuary</a>
      </div>

      {photoMode && (
        <article className="card rooftop-photo" aria-label="Rooftop photo mode">
          <h3>📸 Rooftop Photo Mode</h3>
          <p className="muted">Frame the moon, the neon tower, and your name. Snapshot card downloads now; full photo mode — avatar poses, camera angles, group shots with the rooftop community — is on the roadmap.</p>
          <label>Caption<input value={caption} onChange={e => setCaption(e.target.value)} maxLength={60}/></label>
          <div className="row wrap">
            <button className="btn amber" onClick={takePhoto}>Take Rooftop Snapshot</button>
          </div>
          <canvas ref={canvasRef} className="rooftop-canvas" aria-hidden="true"/>
          {photoMsg && <p className="success" role="status">{photoMsg}</p>}
        </article>
      )}

      <h3 className="subhead">👥 Your people on the roof</h3>
      <p className="muted">Mentors, elders, youth, families, workers, returning citizens — mirroring the community in Charles’s rooftop art. Tap somebody and talk.</p>
      <div className="rooftop-people" role="list" aria-label="Rooftop community">
        {ROOFTOP_PEOPLE.map(p => (
          <button key={p.id} role="listitem" aria-pressed={person.id === p.id}
            className={person.id === p.id ? 'rooftop-person active' : 'rooftop-person'}
            onClick={() => { setPerson(p); try{ window.dispatchEvent(new CustomEvent('idb:dialogue')); }catch{} }}>
            <span aria-hidden="true">{p.icon}</span>
            <strong>{p.name}</strong>
            <small>{p.role}</small>
          </button>
        ))}
        <div className={'rooftop-person you' + (joined ? ' active' : '')} aria-label="You on the rooftop">
          <span aria-hidden="true">🏙️</span>
          <strong>{name} (you)</strong>
          <small>{joined ? 'On the roof ✊' : 'Ride up and join'}</small>
        </div>
      </div>
      <article className="card rooftop-talk" aria-live="polite">
        <h4>{person.icon} {person.name} <span className="muted">· {person.role} · {person.spot}</span></h4>
        <p className="rooftop-line">{person.line}</p>
      </article>

      <h3 className="subhead">🎉 Rooftop events &amp; missions</h3>
      <div className="grid">
        {ROOFTOP_EVENTS.map(ev => (
          <article key={ev.id} className="card floor-card rooftop-event">
            <p className="eyebrow amber-text">{ev.icon} {ev.when}</p>
            <h3>{ev.name}</h3>
            <p>{ev.desc}</p>
            <label className="check-inline">
              <input type="checkbox" checked={!!done[ev.id]}
                onChange={e => setDone(d => ({ ...d, [ev.id]: e.target.checked }))}/>
              Mission: {ev.mission}
            </label>
            <div className="row wrap">
              <button className={rsvp[ev.id] ? 'btn amber small' : 'btn outline small'} aria-pressed={!!rsvp[ev.id]}
                onClick={() => setRsvp(r => ({ ...r, [ev.id]: !r[ev.id] }))}>
                {rsvp[ev.id] ? '✅ You’re coming' : 'RSVP — Save my spot'}
              </button>
            </div>
          </article>
        ))}
      </div>
      <p className="muted">Rooftop rule: nobody turned away, no gameplay on the memorial vigil, crisis help always one tap away — call/text <a className="contact" href="tel:988">988</a> · text HOME to <a className="contact" href="sms:741741">741741</a> · dial <a className="contact" href="tel:211">211</a>.</p>
    </section>
  );
}
