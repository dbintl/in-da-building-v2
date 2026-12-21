import { useEffect, useState } from 'react';
import { supabase, supabaseConfigured } from './supabaseClient.js';

export const FLOORS = [
  { n:1, name:'Resources & Essentials', icon:'🧭', inferred:true, purpose:'Find the essentials first — housing, food, benefits, documents, and local help — so every other floor has a stable foundation.', actions:['List your top 3 essential needs','Save one local resource for each need','Check benefits you may qualify for','Put key documents in one safe place'] },
  { n:2, name:'Talent Development', icon:'🎤', inferred:true, purpose:'Discover and develop your gifts — music, creative skills, trades, and strengths — with practice plans and showcases.', actions:['Name your strongest talent','Set a 30-day practice goal','Record or save one sample of your work','Find one class, mentor, or open mic'] },
  { n:3, name:'Wellness', icon:'🌿', inferred:true, purpose:'Care for mind and body: rest, movement, nutrition, and support, so you can keep climbing.', actions:['Pick a daily movement habit','Set a regular sleep time','Plan one nourishing meal','Save a support contact you trust'] },
  { n:4, name:'Financial Readiness & Stability', icon:'💰', purpose:'Achieve short- and medium-term financial stability: cash-flow management, emergency savings, understanding debt and credit, and plans for taxes, benefits, insurance, and major purchases.', actions:['Write a simple monthly cash-flow list','Set an emergency-fund target','List debts smallest to largest','Automate one small savings transfer'] },
  { n:5, name:'Entrepreneurship & Ownership', icon:'🏢', purpose:'Evaluate, launch, and scale ownership ventures — small businesses, side projects, creator enterprises, and community initiatives — with idea validation, an MVP, and a go-to-market plan.', actions:['Write your idea in one sentence','Talk to 3 potential customers','Define the smallest sellable version','Draft a one-page business plan'] },
  { n:6, name:'Operations & Execution', icon:'⚙️', purpose:'Turn plans into reliable, repeatable operations: workflows, role clarity, documentation, monitoring, and continuous improvement.', actions:['Map one key workflow step by step','Write a starter checklist/SOP','Assign an owner to each task','Review what worked this week'] },
  { n:7, name:'Growth, Distribution & Exposure', icon:'📣', purpose:'Design responsible go-to-market strategies that increase visibility and sustainable audience growth, with ethical promotion and brand integrity.', actions:['Define your ideal audience','Pick 2 channels to start','Draft your core message','Plan a 2-week content calendar'] },
  { n:8, name:'Community & Mentorship', icon:'🤝', inferred:true, purpose:'Connect artists, mentors, and fans. Find guidance, give guidance, and build secure collaboration in the music community.', actions:['Complete your community profile','Find one mentor or peer','Offer help to one person','Join one community event'] },
  { n:9, name:'Creative Studio', icon:'🎧', inferred:true, purpose:'Your virtual creative floor: make music and media, share works in progress, and get feedback before release.', actions:['Upload or link one track/project','Ask for feedback from 2 people','Plan your next release','Back up your project files'] },
  { n:10, name:'Storefront & Legacy', icon:'🏆', inferred:true, purpose:'The penthouse: sell through your community storefront, build ownership, and plan the legacy you want to leave.', actions:['List one product or service to sell','Set your price and payment method','Share your storefront link','Write your 1-year legacy goal'] },
];

const AVATARS = ['🦁','🎤','🎧','👑','🔥','🌟','🎸','🧢','💎','🚀'];
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };

export default function App() {
  const [floor, setFloor] = useState(FLOORS[0]);
  const [done, setDone] = useState(() => load('idb-progress', {}));
  const [avatar, setAvatar] = useState(() => load('idb-avatar', '🎤'));
  const [name, setName] = useState(() => load('idb-name', ''));
  const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [user, setUser] = useState(null); const [msg, setMsg] = useState('');

  useEffect(() => { localStorage.setItem('idb-progress', JSON.stringify(done)); }, [done]);
  useEffect(() => { localStorage.setItem('idb-avatar', JSON.stringify(avatar)); }, [avatar]);
  useEffect(() => { localStorage.setItem('idb-name', JSON.stringify(name)); }, [name]);
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);

  const total = FLOORS.reduce((a, f) => a + f.actions.length, 0);
  const completed = Object.values(done).filter(Boolean).length;

  async function auth(mode) {
    if (!supabase) { setMsg('Demo mode: add Supabase keys to .env.local to enable real accounts.'); return; }
    const fn = mode === 'up' ? supabase.auth.signUp({ email, password }) : supabase.auth.signInWithPassword({ email, password });
    const { error } = await fn;
    setMsg(error ? error.message : mode === 'up' ? 'Check your email to confirm your account.' : 'Welcome back — you are in da building!');
  }

  return (
    <main>
      <header className="hero">
        <div className="hero-text">
          <p className="eyebrow">INDABUILDINGAPP</p>
          <h1>🏙️ In Da Building</h1>
          <p>A 10-floor virtual skyscraper for real life — resources, talent, wellness, money, business, music, and community. Pick a floor and start climbing.</p>
          <p className="progress">Your climb: {completed}/{total} starter actions done</p>
          <div className="bar"><span style={{ width: `${total ? (completed / total) * 100 : 0}%` }} /></div>
          <div className="avatar-box">
            <span className="avatar">{avatar}</span>
            <input placeholder="Your display name" value={name} onChange={e => setName(e.target.value)} />
            <div>{AVATARS.map(a => <button key={a} className={a === avatar ? 'pick on' : 'pick'} onClick={() => setAvatar(a)}>{a}</button>)}</div>
          </div>
        </div>
        <div className="building" aria-label="10 floors">
          {[...FLOORS].reverse().map(f => (
            <button key={f.n} className={floor.n === f.n ? 'floor on' : 'floor'} onClick={() => setFloor(f)}>
              <span>{f.icon}</span><b>Floor {f.n}</b><small>{f.name}</small>
            </button>
          ))}
          <div className="lobby">🚪 Lobby — everybody starts somewhere</div>
        </div>
      </header>

      <section className="card">
        <h2>{floor.icon} Floor {floor.n} — {floor.name}</h2>
        <p>{floor.purpose}</p>
        <h3>Starter checklist</h3>
        {floor.actions.map((a, i) => {
          const key = `${floor.n}-${i}`;
          return <label key={key} className="check"><input type="checkbox" checked={!!done[key]} onChange={() => setDone({ ...done, [key]: !done[key] })} /> {a}</label>;
        })}
        <p className="note">Progress is saved on this device. Account sync comes next.</p>
      </section>

      <section className="grid">
        <div className="card">
          <h2>🔐 Your account</h2>
          {!supabaseConfigured && <p className="note">Demo mode — Supabase keys aren't set yet, so sign-in is disabled. Everything else works. Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> (see README) to turn on real accounts.</p>}
          {user ? <>
            <p>Signed in as <b>{user.email}</b></p>
            <button onClick={() => supabase.auth.signOut()}>Sign out</button>
          </> : <>
            <input placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
            <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
            <div className="row"><button onClick={() => auth('in')}>Sign in</button><button onClick={() => auth('up')}>Create account</button></div>
          </>}
          {msg && <p className="note">{msg}</p>}
        </div>
        <div className="card"><h2>🤝 Community</h2><p>Artists, mentors, and fans — profiles, floor meetups, and collaboration requests are coming in v2. For now, claim your avatar and display name above.</p></div>
        <div className="card"><h2>🛍️ Storefront</h2><p>Community empowerment storefront placeholder: members will list music, merch, and services here. Floor 10 is where you prepare your first listing.</p></div>
      </section>
      <footer>Built by DBIntl · In Da Building v1 · You own this code.</footer>
    </main>
  );
}
