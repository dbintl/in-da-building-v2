import { useEffect, useMemo, useState } from 'react';
import { supabase, supabaseConfigured } from './supabaseClient.js';
import { HERO_IMAGE } from './heroImage.js';
import { HERO_VIDEO } from './heroVideo.js';
import { BG_IMAGE, LEGAL_IMAGE, MEDIA_IMAGE, HEALING_IMAGE } from './aiGraphics.js';
import { BASEMENT_IMAGE, WORKFORCE_IMAGE, CIVIC_IMAGE, EDUCATION_IMAGE } from './aiGraphics2.js';
import { FAMILY_IMAGE, BIZ_IMAGE, SPACE_IMAGE, AI_IMAGE } from './aiGraphics3.js';
import { PENTHOUSE_IMAGE, HERITAGE_IMAGE, MEMORIAL_IMAGE, SUITES_IMAGE } from './aiGraphics4.js';
const FLOOR_IMAGES = { basement: BASEMENT_IMAGE, f01: LEGAL_IMAGE, f02: WORKFORCE_IMAGE, f03: CIVIC_IMAGE, f04: EDUCATION_IMAGE, f05: MEDIA_IMAGE, f06: FAMILY_IMAGE, f07: HEALING_IMAGE, f08: BIZ_IMAGE, f09: SPACE_IMAGE, f10: AI_IMAGE, f11: PENTHOUSE_IMAGE };
import { FLOORS, FILTERS, NAV, RESOURCES, REGIONS, RCATS, HERITAGE, SCENARIOS, SUITES, SUITE_BENEFITS, MEMBERSHIPS, PARTNERSHIPS } from './data.js';

function load(key, fallback){ try{ const v=localStorage.getItem(key); return v?JSON.parse(v):fallback; }catch{ return fallback; } }
function save(key, value){ try{ localStorage.setItem(key, JSON.stringify(value)); }catch{} }

function Tower({ onPick, progress }){
  return (
    <div className="tower" aria-label="Live tower radar">
      <div className="tower-head"><span className="live-dot"/> LIVE TOWER RADAR <span className="muted">Basement + 11 levels</span></div>
      <div className="tower-body">
        {[...FLOORS].reverse().map(f=>(
          <button key={f.id} className="tower-floor" style={{'--c':f.color}} onClick={()=>onPick(f)}>
            <span className="tf-num">{f.num}</span>
            <span className="tf-windows">{Array.from({length:8}).map((_,i)=><i key={i} className={(progress[f.id]||[]).length>i%5?'on':''}/>)}</span>
            <span className="tf-name">{f.title.split('—')[0]}</span>
          </button>
        ))}
        <div className="tower-base">🏙️ IN DA BUILDING</div>
      </div>
    </div>
  );
}

function FloorModal({ floor, progress, toggle, onClose, onWaitlist }){
  const [tab,setTab]=useState('Overview');
  if(!floor) return null;
  const done = progress[floor.id]||[];
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" style={{'--c':floor.color}} onClick={e=>e.stopPropagation()}>
        <button className="x" onClick={onClose} aria-label="Close">✕</button>
        <p className="eyebrow" style={{color:floor.color}}>{floor.label} · {floor.cat}</p>
        <h3>{floor.icon} {floor.title}</h3>
        <div className="tabs">
          {['Overview','Key Services','Virtual Suites'].map(t=>(
            <button key={t} className={tab===t?'pill active':'pill'} onClick={()=>setTab(t)}>{t}</button>
          ))}
        </div>
        {tab==='Overview' && <>
          <p>{floor.overview}</p>
          <h4>Starter checklist</h4>
          <ul className="checklist">
            {floor.actions.map((a,i)=>(
              <li key={a}><label><input type="checkbox" checked={done.includes(i)} onChange={()=>toggle(floor.id,i)}/> {a}</label></li>
            ))}
          </ul>
        </>}
        {tab==='Key Services' && <ul className="highlights">{floor.services.map(s=><li key={s}>✦ {s}</li>)}</ul>}
        {tab==='Virtual Suites' && <ul className="highlights">{floor.suites.map(s=><li key={s}>🏢 {s} <span className="badge">VIP READY</span></li>)}</ul>}
        <button className="btn amber" onClick={onWaitlist}>Get VIP Floor Access</button>
      </div>
    </div>
  );
}

function IntakeModal({ open, onClose, user, onDone }){
  const [step,setStep]=useState(1);
  const [form,setForm]=useState(()=>load('idb-intake',{name:'',city:'',status:'Community member',goal:FLOORS[0].id,skin:'🟤',hair:'Short',outfit:'Hoodie',accent:'#f5b301'}));
  if(!open) return null;
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  const floor=FLOORS.find(f=>f.id===form.goal)||FLOORS[0];
  const finish=()=>{ save('idb-intake',form); save('idb-avatar',{emoji:form.skin,name:form.name}); onDone(form); onClose(); setStep(1); };
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <button className="x" onClick={onClose} aria-label="Close">✕</button>
        <p className="eyebrow amber-text">INTAKE · STEP {step} OF 3</p>
        {step===1 && <>
          <h3>Tell Your Story</h3>
          <label>Name or alias<input value={form.name} onChange={e=>set('name',e.target.value)} placeholder="What should we call you?"/></label>
          <label>City / State<input value={form.city} onChange={e=>set('city',e.target.value)} placeholder="Lewiston, ME"/></label>
          <label>I am joining as
            <select value={form.status} onChange={e=>set('status',e.target.value)}>
              {['Community member','Returning citizen','On a facility tablet','Family member','Mentor','Employer / Partner','Student'].map(s=><option key={s}>{s}</option>)}
            </select></label>
          <label>My first goal / floor
            <select value={form.goal} onChange={e=>set('goal',e.target.value)}>
              {FLOORS.map(f=><option key={f.id} value={f.id}>{f.label} — {f.title}</option>)}
            </select></label>
          <button className="btn amber" onClick={()=>setStep(2)}>Continue to Avatar →</button>
        </>}
        {step===2 && <>
          <h3>Avatar Builder</h3>
          <div className="avatar-preview" style={{borderColor:form.accent, boxShadow:`0 0 32px ${form.accent}55`}}>
            <span className="avatar-emoji">{form.skin}</span>
            <strong>{form.name||'Your avatar'}</strong><span className="muted">{form.hair} · {form.outfit}</span>
          </div>
          <label>Skin tone</label>
          <div className="row">{['🟡','🟠','🟤','⚫','🟣','🔵'].map(s=><button key={s} className={form.skin===s?'chip active':'chip'} onClick={()=>set('skin',s)}>{s}</button>)}</div>
          <label>Hair style</label>
          <div className="row">{['Short','Braids','Locs','Bald','Curly','Covered'].map(s=><button key={s} className={form.hair===s?'chip active':'chip'} onClick={()=>set('hair',s)}>{s}</button>)}</div>
          <label>Outfit</label>
          <div className="row">{['Hoodie','Suit','Workwear','Athletic','Creative'].map(s=><button key={s} className={form.outfit===s?'chip active':'chip'} onClick={()=>set('outfit',s)}>{s}</button>)}</div>
          <label>Accent color</label>
          <div className="row">{['#f5b301','#14b8a6','#ec4899','#3b82f6','#22c55e','#a855f7'].map(c=><button key={c} className="swatch" style={{background:c}} onClick={()=>set('accent',c)} aria-label={c}/>)}</div>
          <div className="row"><button className="btn outline" onClick={()=>setStep(1)}>← Back</button>
          <button className="btn amber" onClick={()=>setStep(3)}>Review →</button></div>
        </>}
        {step===3 && <>
          <h3>Review &amp; Routing</h3>
          <ul className="highlights">
            <li>👤 {form.name||'Resident'} — {form.status}</li>
            <li>📍 {form.city||'Location not set'}</li>
            <li>{floor.icon} First stop: {floor.label} — {floor.title}</li>
            <li>🎨 Avatar: {form.hair}, {form.outfit}</li>
          </ul>
          <p className="muted">{user?`Signed in as ${user.email} — your profile can be saved to your account.`:'Saved on this device. Create an account below to keep your profile everywhere.'}</p>
          <div className="row"><button className="btn outline" onClick={()=>setStep(2)}>← Back</button>
          <button className="btn amber" onClick={finish}>Enter the Building 🏙️</button></div>
        </>}
      </div>
    </div>
  );
}

export default function App(){
  const [menu,setMenu]=useState(false);
  const [filter,setFilter]=useState('All 12 Levels');
  const [selected,setSelected]=useState(null);
  const [intake,setIntake]=useState(false);
  const [progress,setProgress]=useState(()=>load('idb-progress',{}));
  const [avatar,setAvatar]=useState(()=>load('idb-avatar',{emoji:'🟤',name:''}));
  const [user,setUser]=useState(null);
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const [authMsg,setAuthMsg]=useState('');
  const [query,setQuery]=useState(''); const [region,setRegion]=useState('All'); const [rcat,setRcat]=useState('All');
  const [heritage,setHeritage]=useState(HERITAGE[0]);
  const [scenario,setScenario]=useState(SCENARIOS[0]);
  const [candles,setCandles]=useState(()=>load('idb-candles',{}));
  const [tributes,setTributes]=useState(()=>load('idb-tributes',[
    {name:'For the ones we lost too soon', note:'Your light stays in this building.'},
    {name:'For every returning citizen', note:'Welcome home. There is a floor for you.'},
  ]));
  const [honor,setHonor]=useState({name:'',note:''});
  const [wait,setWait]=useState({first:'',last:'',email:'',as:'Resident',floor:FLOORS[0].id});
  const [waitMsg,setWaitMsg]=useState('');

  useEffect(()=>{ save('idb-progress',progress); },[progress]);
  useEffect(()=>{ save('idb-candles',candles); },[candles]);
  useEffect(()=>{ save('idb-tributes',tributes); },[tributes]);
  useEffect(()=>{
    if(!supabase) return;
    supabase.auth.getSession().then(({data})=>setUser(data.session?.user||null));
    const {data:sub}=supabase.auth.onAuthStateChange((_e,s)=>setUser(s?.user||null));
    return ()=>sub.subscription.unsubscribe();
  },[]);

  const total=FLOORS.reduce((n,f)=>n+f.actions.length,0);
  const doneCount=Object.values(progress).reduce((n,a)=>n+a.length,0);
  const pct=Math.round(doneCount/total*100);
  const toggle=(id,i)=>setProgress(p=>{ const cur=p[id]||[]; return {...p,[id]:cur.includes(i)?cur.filter(x=>x!==i):[...cur,i]}; });
  const floors=filter==='All 12 Levels'?FLOORS:FLOORS.filter(f=>f.cat===filter);
  const resources=RESOURCES.filter(r=>(region==='All'||r.region===region)&&(rcat==='All'||r.cat===rcat)&&(r.name+r.desc+r.cat).toLowerCase().includes(query.toLowerCase()));
  const goWaitlist=()=>{ setSelected(null); document.getElementById('waitlist')?.scrollIntoView({behavior:'smooth'}); };

  async function auth(mode){
    if(!supabase){ setAuthMsg('Demo mode — Supabase keys aren\u2019t set yet, so sign-in is disabled.'); return; }
    const fn=mode==='up'?supabase.auth.signUp.bind(supabase.auth):supabase.auth.signInWithPassword.bind(supabase.auth);
    const {error}=await fn({email,password});
    setAuthMsg(error?error.message:(mode==='up'?'Check your email to confirm your account.':'Welcome back to the building!'));
  }
  async function joinWaitlist(e){
    e.preventDefault();
    const entry={...wait, created_at:new Date().toISOString()};
    const local=load('idb-waitlist',[]); save('idb-waitlist',[...local,entry]);
    if(supabase){
      const {error}=await supabase.from('waitlist').insert([{first_name:wait.first,last_name:wait.last,email:wait.email,joining_as:wait.as,floor_interest:wait.floor}]);
      setWaitMsg(error?'You\u2019re on the list (saved on this device — we\u2019ll sync when the waitlist table is live).':'You\u2019re on the VIP waitlist. Welcome to the building! 🏙️');
    } else setWaitMsg('You\u2019re on the list (saved on this device).');
  }

  return (
  <div className="page" style={{backgroundImage:`linear-gradient(rgba(5,5,8,.86),rgba(5,5,8,.94) 55%,rgba(5,5,8,.98)),url(${BG_IMAGE})`}}>
    <header className="header">
      <a className="brand" href="#top"><span className="brand-icon">🏙️</span>
        <span><strong>IN DA BUILDING</strong><small>VIRTUAL SKYSCRAPER</small></span></a>
      <div className="header-actions">
        <button className="btn amber small" onClick={()=>setIntake(true)}>INTAKE</button>
        <button className="burger" aria-label="Menu" onClick={()=>setMenu(!menu)}>☰</button>
      </div>
      {menu && <nav className="menu">
        {NAV.map(([label,href])=><a key={href} href={href} onClick={()=>setMenu(false)}>{label}</a>)}
        <button className="btn amber" onClick={()=>{setMenu(false);setIntake(true);}}>JOIN THE BUILDING</button>
      </nav>}
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow amber-text">WELCOME TO</p>
          <h1>IN DA<br/>BUILDING</h1>
          <p className="lede">A digital skyscraper of opportunities for everyone, everywhere — rooted in Lewiston, Maine, open nationwide, including reentry and facility tablets.</p>
          <div className="badges"><span>🌎 Universal nationwide access</span><span>🏢 12 interactive floors</span></div>
          <div className="row">
            <button className="btn amber big" onClick={()=>setIntake(true)}>START INTAKE &amp; AVATAR</button>
            <a className="btn outline big" href="#waitlist">JOIN VIP WAITLIST</a>
          </div>
          <div className="climb"><span>Your climb: {doneCount}/{total} steps · {pct}%</span>
            <div className="bar"><i style={{width:pct+'%'}}/></div></div>
          {avatar.name && <p className="muted">{avatar.emoji} Welcome, {avatar.name}</p>}
        </div>
        <div className="hero-visual">
          <video className="hero-img" src={HERO_VIDEO} poster={HERO_IMAGE} autoPlay muted loop playsInline aria-label="In Da Building tower at night, each floor glowing a different color with people inside"/>
          <Tower onPick={setSelected} progress={progress}/>
        </div>
      </section>

      <section id="vision" className="section mission">
        <p className="eyebrow amber-text">OUR MISSION</p>
        <h2>Everybody has a place.<br/>Every floor an opportunity.</h2>
        <p>From Lewiston, Maine to every corner of the nation — one ecosystem connecting legal aid, work, education, healing, creativity, and enterprise under one virtual roof.</p>
        <div className="stats">
          <div><strong>12</strong><span>Floors</span></div>
          <div><strong>1</strong><span>Ecosystem</span></div>
          <div><strong>∞</strong><span>Possibilities</span></div>
        </div>
      </section>

      <section id="floors" className="section">
        <p className="eyebrow amber-text">FLOOR DIRECTORY</p>
        <h2>EVERY FLOOR. A NEW OPPORTUNITY.</h2>
        <div className="row wrap">{FILTERS.map(f=><button key={f} className={filter===f?'pill active':'pill'} onClick={()=>setFilter(f)}>{f}</button>)}</div>
        <div className="grid">
          {floors.map(f=>(
            <article key={f.id} className="card floor-card" style={{'--c':f.color}}>
              {FLOOR_IMAGES[f.id] && <img className="floor-img" src={FLOOR_IMAGES[f.id]} alt={f.title+" inside the building"} loading="lazy"/>}
              <div className="floor-top"><span className="floor-num">{f.num}</span><span className="badge">VIP READY</span></div>
              <p className="eyebrow" style={{color:f.color}}>{f.cat}</p>
              <h3>{f.icon} {f.title}</h3>
              <p>{f.line}</p>
              <p className="muted">{(progress[f.id]||[]).length}/{f.actions.length} starter steps done</p>
              <button className="btn outline" onClick={()=>setSelected(f)}>View Floor Details</button>
            </article>
          ))}
        </div>
      </section>


      <section id="membership" className="section">
        <p className="eyebrow amber-text">MEMBERSHIP</p>
        <h2>Emergency help is free. Membership builds the future.</h2>
        <p className="muted">Crisis and emergency assistance never requires a membership. Paid tiers unlock deeper access, tools, and visibility inside the tower.</p>
        <div className="grid">
          {MEMBERSHIPS.map(m=>(
            <article key={m.name} className="card floor-card" style={{'--c':m.color}}>
              <p className="eyebrow" style={{color:m.color}}>{m.icon} {m.name}</p>
              <p className="price">{m.price}<span>{m.per}</span></p>
              <p>{m.desc}</p>
              <ul className="highlights">{m.features.map(f=><li key={f}>✦ {f}</li>)}</ul>
              <a className="btn amber" href="#waitlist">{m.price==='FREE'?'Get Emergency Help':'Join '+m.name}</a>
            </article>
          ))}
        </div>
        <h3 className="subhead">🤝 Strategic Partnership Deals</h3>
        <div className="grid">
          {PARTNERSHIPS.map(p=>(
            <article key={p.name} className="card">
              <h3>{p.name}</h3>
              <p className="price">{p.price}<span>{p.per}</span></p>
              <p>{p.desc}</p>
              <ul className="highlights">{p.features.map(f=><li key={f}>✦ {f}</li>)}</ul>
              <a className="btn outline" href="#waitlist">Start Partnership</a>
            </article>
          ))}
        </div>
      </section>

      <section id="suites" className="section">
        <p className="eyebrow amber-text">BUSINESS SUITES</p>
        <h2>Your virtual suite in the tower.</h2>
        <img className="banner-img" src={SUITES_IMAGE} alt="Business suites inside the tower" loading="lazy"/>
        <ul className="highlights cols">{SUITE_BENEFITS.map(b=><li key={b}>✦ {b}</li>)}</ul>
        <div className="grid">
          {SUITES.map(s=><article key={s.name} className="card"><h3>🏢 {s.name}</h3><p>{s.desc}</p></article>)}
        </div>
        <p className="muted">Suite and partnership pricing is listed above. Interested in a suite or partnership?</p>
        <a className="btn amber" href="#waitlist">Request a Suite Invitation</a>
      </section>

      <section id="assistance" className="section">
        <p className="eyebrow amber-text">ASSISTANCE DIRECTORY</p>
        <h2>Help, organized by floor and region.</h2>
        <input className="search" placeholder="Search resources…" value={query} onChange={e=>setQuery(e.target.value)}/>
        <div className="row wrap">{REGIONS.map(r=><button key={r} className={region===r?'pill active':'pill'} onClick={()=>setRegion(r)}>{r}</button>)}</div>
        <div className="row wrap">{RCATS.map(c=><button key={c} className={rcat===c?'pill active':'pill'} onClick={()=>setRcat(c)}>{c}</button>)}</div>
        <div className="grid">
          {resources.map(r=><article key={r.name} className="card">
            <p className="eyebrow amber-text">{r.cat} · {r.region}</p><h3>{r.name}</h3><p>{r.desc}</p><p className="contact">{r.contact}</p>
          </article>)}
          {resources.length===0 && <p className="muted">No resources match — try another search or region.</p>}
        </div>
      </section>

      <section id="heritage" className="section">
        <p className="eyebrow amber-text">HERITAGE</p>
        <h2>Rooted in Maine. Built for everywhere.</h2>
        <div className="row wrap">{HERITAGE.map(h=><button key={h.id} className={heritage.id===h.id?'pill active':'pill'} onClick={()=>setHeritage(h)}>{h.tab}</button>)}</div>
        <img className="banner-img" src={HERITAGE_IMAGE} alt="Lewiston Maine mills and canal at golden hour" loading="lazy"/>
        <article className="card heritage"><h3>🏛️ {heritage.title}</h3><p>{heritage.body}</p></article>
      </section>

      <section id="accountability" className="section">
        <p className="eyebrow amber-text">ACCOUNTABILITY</p>
        <h2>OUTSIDEDABUILDING</h2>
        <p className="muted">A street accountability simulator — see the heat, choose the building.</p>
        <div className="row wrap">{SCENARIOS.map(s=><button key={s.id} className={scenario.id===s.id?'pill active':'pill'} onClick={()=>setScenario(s)}>{s.label}</button>)}</div>
        <article className="card">
          <p className="heat">{'⭐'.repeat(scenario.heat)}{'☆'.repeat(5-scenario.heat)} <span>Heat {scenario.heat}/5</span></p>
          <p>{scenario.text}</p>
          <button className="btn amber" onClick={()=>setIntake(true)}>Choose the Building</button>
        </article>

        <h3 className="subhead">🕯️ Memorial Sanctuary</h3>
        <img className="banner-img" src={MEMORIAL_IMAGE} alt="Memorial sanctuary candles" loading="lazy"/>
        <div className="grid">
          {tributes.map((t,i)=>(
            <article key={i} className="card tribute"><h4>{t.name}</h4><p>{t.note}</p>
              <button className="btn outline" onClick={()=>setCandles(c=>({...c,[i]:(c[i]||0)+1}))}>🕯️ Light a candle ({candles[i]||0})</button>
            </article>
          ))}
        </div>
        <form className="card form" onSubmit={e=>{e.preventDefault(); if(honor.name.trim()){ setTributes(t=>[...t,honor]); setHonor({name:'',note:''}); }}}>
          <h4>Honor someone</h4>
          <label>Name / dedication<input value={honor.name} onChange={e=>setHonor({...honor,name:e.target.value})} required/></label>
          <label>Message<input value={honor.note} onChange={e=>setHonor({...honor,note:e.target.value})}/></label>
          <button className="btn outline">Add Tribute</button>
          <p className="muted">Tributes are saved on this device for now.</p>
        </form>
      </section>

      <section className="section">
        <p className="eyebrow amber-text">UNIVERSAL ACCESS</p>
        <h2>OPEN TO EVERYONE. WHEREVER YOU ARE.</h2>
        <div className="grid">
          <article className="card"><h3>📱 Any Device</h3><p>Phone, tablet, or computer — the building fits in your pocket.</p></article>
          <article className="card"><h3>🏛️ Facility Tablets</h3><p>Designed for reentry access, including inside facilities.</p></article>
          <article className="card"><h3>🌎 Nationwide</h3><p>Rooted in Lewiston, Maine — open to every state and every story.</p></article>
        </div>
      </section>

      <section className="section account">
        <p className="eyebrow amber-text">YOUR ACCOUNT</p>
        <h2>🔐 Resident Login</h2>
        {!supabaseConfigured && <p className="muted">Demo mode — Supabase keys aren\u2019t set yet, so sign-in is disabled.</p>}
        {user ? <>
          <p>Signed in as <strong>{user.email}</strong> {avatar.emoji}</p>
          <label>Display name<input value={avatar.name} onChange={e=>{const a={...avatar,name:e.target.value}; setAvatar(a); save('idb-avatar',a);}}/></label>
          <button className="btn outline" onClick={()=>supabase.auth.signOut()}>Sign out</button>
        </> : <>
          <label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/></label>
          <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password"/></label>
          <div className="row"><button className="btn amber" onClick={()=>auth('in')}>Sign in</button>
          <button className="btn outline" onClick={()=>auth('up')}>Create account</button></div>
        </>}
        {authMsg && <p className="muted">{authMsg}</p>}
      </section>

      <section id="waitlist" className="section">
        <p className="eyebrow amber-text">VIP WAITLIST</p>
        <h2>Be first through the doors.</h2>
        <div className="grid two">
          <form className="card form" onSubmit={joinWaitlist}>
            <label>First name<input required value={wait.first} onChange={e=>setWait({...wait,first:e.target.value})}/></label>
            <label>Last name<input required value={wait.last} onChange={e=>setWait({...wait,last:e.target.value})}/></label>
            <label>Email<input type="email" required value={wait.email} onChange={e=>setWait({...wait,email:e.target.value})}/></label>
            <label>Joining as
              <select value={wait.as} onChange={e=>setWait({...wait,as:e.target.value})}>
                {['Resident','Returning citizen','Family member','Mentor','Employer','Partner / Sponsor','Agency / Nonprofit'].map(s=><option key={s}>{s}</option>)}
              </select></label>
            <label>Floor interest
              <select value={wait.floor} onChange={e=>setWait({...wait,floor:e.target.value})}>
                {FLOORS.map(f=><option key={f.id} value={f.id}>{f.label} — {f.title}</option>)}
              </select></label>
            <button className="btn amber big">JOIN VIP WAITLIST</button>
            {waitMsg && <p className="success">{waitMsg}</p>}
          </form>
          <article className="card partner">
            <h3>🤝 Partner With the Building</h3>
            <p>Employers, agencies, sponsors, and mentors: claim a Business Suite, fund a floor, or bring your services to residents nationwide — including facility tablets.</p>
            <a className="btn outline" href="#suites">Explore Business Suites</a>
          </article>
        </div>
      </section>
    </main>

    <footer className="footer">
      <p className="brand-foot">🏙️ IN DA BUILDING</p>
      <p>Founded by <strong>Charles Jose Mitchell</strong></p>
      <p className="muted">Everybody has a place. Every floor an opportunity.</p>
      <nav className="row wrap center">{NAV.map(([label,href])=><a key={href} href={href}>{label}</a>)}</nav>
      <p className="muted">© 2026 In Da Building · Lewiston, Maine · Nationwide</p>
    </footer>

    <FloorModal floor={selected} progress={progress} toggle={toggle} onClose={()=>setSelected(null)} onWaitlist={goWaitlist}/>
    <IntakeModal open={intake} onClose={()=>setIntake(false)} user={user} onDone={f=>setAvatar({emoji:f.skin,name:f.name})}/>
  </div>
  );
}
