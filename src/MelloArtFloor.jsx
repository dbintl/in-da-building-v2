import { useEffect, useRef, useState } from 'react';

const HERO = import.meta.env.BASE_URL + 'media/mello-art.jpg';
const COLORS = ['#111111','#f5b301','#ec4899','#22d3ee','#7c3aed','#22c55e','#f97316','#ef4444','#ffffff'];
const CHALLENGES = [
  ['Paint Your City', 'Lewiston, Erie, Pittsburgh — or the city in your heart. One skyline, your colors.'],
  ['Leaking With Art', 'Fill the whole page. No empty corners. Let the colors drip and run.'],
  ['Draw Your Building', 'Your floor, your door, your window view. Who is inside with you?'],
  ['Friend Portrait Swap', 'Draw a friend the way you see their light — kind eyes only, parent-approved sharing.'],
  ['Legacy Piece', 'One piece you would hang forever. Sign it. Date it. It goes on the gallery wall.'],
];
const ROOMS = [
  ["Mello's Studio", 'The lead studio. Her easel, her wall, her rules — friends create here by invite.'],
  ["Friends' Table", 'Shared sketch table for invited friends. Parent-approved invites only.'],
  ['Gallery Wall', 'Finished pieces hang here after a grown-up approves them. Nothing posts itself.'],
  ['Supply Closet', 'Brushes, colors, paper, courage. Take what you need, leave a kind word.'],
];
function load(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }

export default function MelloArtFloor() {
  const canvasRef = useRef(null);
  const drawing = useRef(false);
  const last = useRef(null);
  const [color, setColor] = useState('#ec4899');
  const [brush, setBrush] = useState(6);
  const [gallery, setGallery] = useState(() => typeof localStorage !== 'undefined' ? load('idb-mello-gallery', []) : []);
  const [title, setTitle] = useState('');
  const [done, setDone] = useState(() => typeof localStorage !== 'undefined' ? load('idb-mello-challenges', []) : []);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const c = canvasRef.current; if (!c) return;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fffdf5'; ctx.fillRect(0, 0, c.width, c.height);
  }, []);
  useEffect(() => { try { localStorage.setItem('idb-mello-gallery', JSON.stringify(gallery.slice(0, 12))); } catch {} }, [gallery]);
  useEffect(() => { try { localStorage.setItem('idb-mello-challenges', JSON.stringify(done)); } catch {} }, [done]);

  const pos = (e) => {
    const r = canvasRef.current.getBoundingClientRect();
    const t = e.touches ? e.touches[0] : e;
    return { x: (t.clientX - r.left) * (canvasRef.current.width / r.width), y: (t.clientY - r.top) * (canvasRef.current.height / r.height) };
  };
  const start = (e) => { drawing.current = true; last.current = pos(e); };
  const move = (e) => {
    if (!drawing.current) return; e.preventDefault?.();
    const p = pos(e), ctx = canvasRef.current.getContext('2d');
    ctx.strokeStyle = color; ctx.lineWidth = brush; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(last.current.x, last.current.y); ctx.lineTo(p.x, p.y); ctx.stroke();
    last.current = p;
  };
  const end = () => { drawing.current = false; };
  const clear = () => { const c = canvasRef.current, ctx = c.getContext('2d'); ctx.fillStyle = '#fffdf5'; ctx.fillRect(0, 0, c.width, c.height); };
  const savePNG = () => {
    const a = document.createElement('a');
    a.download = (title.trim() || 'mello-art') + '.png';
    a.href = canvasRef.current.toDataURL('image/png'); a.click();
    setMsg('Saved to your device. Show a grown-up before sharing anywhere.');
  };
  const hang = () => {
    const img = canvasRef.current.toDataURL('image/png');
    setGallery(g => [{ title: title.trim() || 'Untitled piece', img, at: new Date().toLocaleDateString() }, ...g].slice(0, 12));
    setTitle(''); setMsg('Hung on your gallery wall on this device. A grown-up approves before it ever goes public.');
  };

  return (
    <section id="mello-art-floor" className="section mello-art">
      <figure className="mello-hero">
        <img src={HERO} alt="Young artists painting together in a colorful studio gallery above the city at sunset" loading="lazy" />
        <figcaption>
          <p className="eyebrow mello-eyebrow">THE ART FLOOR · LEAKING WITH ART</p>
          <h2>MELLO'S ART FLOOR</h2>
          <p className="mello-tag">For Mello — Rise Floor by Floor.</p>
          <p className="muted">A whole floor of color, built for a young artist to operate out of — her studio, her gallery wall, her friends at the table. Paint loud. Sign your work. This floor is yours.</p>
        </figcaption>
      </figure>

      <div className="grid">
        {ROOMS.map(([n, d]) => (
          <article className="card mello-card" key={n}><h3>{n}</h3><p>{d}</p>
            <p className="muted">Invite-only · parent-approved · moderated</p></article>
        ))}
      </div>

      <article className="card mello-card">
        <h3>The Drawing Table</h3>
        <p className="muted">Draw right here. Your art stays on this device until a grown-up helps you share it.</p>
        <div className="mello-tools" role="toolbar" aria-label="Drawing tools">
          {COLORS.map(c => (
            <button key={c} aria-label={'Color ' + c} onClick={() => setColor(c)}
              className={'mello-swatch' + (color === c ? ' on' : '')} style={{ background: c }} />
          ))}
          <label>Brush <input type="range" min="2" max="24" value={brush} onChange={e => setBrush(+e.target.value)} /></label>
        </div>
        <canvas ref={canvasRef} width="900" height="560" className="mello-canvas"
          onMouseDown={start} onMouseMove={move} onMouseUp={end} onMouseLeave={end}
          onTouchStart={start} onTouchMove={move} onTouchEnd={end} aria-label="Drawing canvas" />
        <div className="row wrap">
          <input className="mello-input" placeholder="Name your piece…" value={title} onChange={e => setTitle(e.target.value)} aria-label="Artwork title" />
          <button className="btn amber" onClick={hang}>Hang on Gallery Wall</button>
          <button className="btn outline" onClick={savePNG}>Save PNG</button>
          <button className="btn outline" onClick={clear}>Fresh Page</button>
        </div>
        {msg && <p role="status">{msg}</p>}
      </article>

      <h3>Gallery Wall</h3>
      {gallery.length === 0
        ? <p className="muted">The wall is waiting for its first piece. Draw above and hang it here.</p>
        : <div className="grid">{gallery.map((g, i) => (
            <article className="card mello-card" key={i}>
              <img src={g.img} alt={g.title} className="mello-piece" />
              <h4>{g.title}</h4><p className="muted">{g.at} · on this device · grown-up approval before public</p>
              <button className="btn outline small" onClick={() => setGallery(x => x.filter((_, j) => j !== i))}>Take Down</button>
            </article>))}</div>}

      <h3>Art Challenges</h3>
      <div className="grid">
        {CHALLENGES.map(([n, d]) => (
          <article className="card mello-card" key={n}><h4>{n}</h4><p>{d}</p>
            <button className="btn outline small" disabled={done.includes(n)}
              onClick={() => setDone(x => [...x, n])}>{done.includes(n) ? 'Done — signed and dated' : 'Mark Done'}</button>
          </article>
        ))}
      </div>

      <div className="grid">
        <article className="card mello-card"><h3>Sell Your Art — With a Grown-Up</h3>
          <p>Prints, commissions, and gallery shows come later, only with guardian approval and a guardian-run payment account. No prices, no buyers, and no messages reach a young artist directly — ever.</p>
          <p className="muted">Coming soon · guardian approval required</p></article>
        <article className="card mello-card"><h3>Safe Studio Rules</h3>
          <ul className="mello-list">
            <li>Friends join by parent-approved invite only — no strangers, no open chat.</li>
            <li>Nothing a minor makes posts publicly without a grown-up approving it first.</li>
            <li>Kind words only. Moderators can remove anything, anytime.</li>
            <li>Art stays on your device until a grown-up helps you share it.</li>
          </ul></article>
      </div>
      <p className="mello-dedication">For Mello — Rise Floor by Floor. Every color on this floor is proof somebody believed in you before the world caught up.</p>
    </section>
  );
}
