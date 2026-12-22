import {useEffect,useMemo,useState} from 'react';
const IMG=import.meta.env.BASE_URL+'media/xp-ladder.jpg';
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const today=()=>new Date().toISOString().slice(0,10);
const weekKey=()=>{const d=new Date();const one=new Date(d.getFullYear(),0,1);return d.getFullYear()+'-W'+Math.ceil((((d-one)/864e5)+one.getDay()+1)/7)};
// Charles's original XP ladder (ChatGPT MVP, Sep 2025) — floors unlock by XP, help is never locked.
const LADDER=[
 {xp:0,floor:'Lobby',unlock:'Profile, chat, intake, emergency help — always open to everyone',href:'#building'},
 {xp:100,floor:'Creative Studio',unlock:'Portfolio door, MC Studio sessions, showcase wall',href:'#mc-studio'},
 {xp:250,floor:'Music Room',unlock:'Upload & collaborate, Beat Lab challenges, battle entry when live',href:'#mc-studio'},
 {xp:500,floor:'Business Lounge',unlock:'Networking, pitch nights, tenant introductions',href:'#suites'},
 {xp:750,floor:'Education Hub',unlock:'Courses, mentorship matching, Learning Library certificates',href:'#library'},
 {xp:1000,floor:'Health & Wellness',unlock:'Fitness & mental-health programs, healing circles',href:'#legal-recovery'},
 {xp:1500,floor:'Game Room',unlock:'Tournaments, Outside Da Building ranked seasons when live',href:'#outside'},
 {xp:2500,floor:'Rooftop Terrace',unlock:'Exclusive events, Community Night hosting, candle vigils',href:'#rooftop'},
 {xp:5000,floor:'Penthouse VIP',unlock:'VIP & investor access, Founding circle, legacy naming',href:'#join'}];
const DAILY=[
 {id:'checkin',label:'Daily check-in at the Lobby',xp:10,bucks:5},
 {id:'help',label:'Save or share one help resource for your community',xp:15,bucks:5},
 {id:'learn',label:'Read one Learning Library chapter or course lesson',xp:20,bucks:10},
 {id:'create',label:'Write 4 bars in MC Studio or one legacy memory',xp:20,bucks:10},
 {id:'work',label:'Complete one Work for Da Building job Outside',xp:30,bucks:15}];
const WEEKLY=[
 {id:'mentor',label:'Mentor move: encourage or teach somebody this week',xp:75,bucks:25},
 {id:'tenant',label:'Visit three tenant / recruiting doors and leave an inquiry',xp:75,bucks:25},
 {id:'community',label:'Community clean-up, event, or family night participation',xp:100,bucks:40}];
const BADGES=[
 {id:'first',label:'First Step',need:s=>s.xp>=10,desc:'Earn your first XP'},
 {id:'creative',label:'Creative Key',need:s=>s.xp>=100,desc:'Reach Creative Studio (100 XP)'},
 {id:'streak3',label:'Three-Day Rise',need:s=>s.streak>=3,desc:'Check in 3 days in a row'},
 {id:'streak7',label:'Full Week Standing',need:s=>s.streak>=7,desc:'Check in 7 days in a row'},
 {id:'business',label:'Business Lounge',need:s=>s.xp>=500,desc:'Reach 500 XP'},
 {id:'rooftop',label:'Rooftop Ready',need:s=>s.xp>=2500,desc:'Reach 2,500 XP'},
 {id:'penthouse',label:'Penthouse VIP',need:s=>s.xp>=5000,desc:'Reach 5,000 XP'}];
const DECOR=[
 {id:'poster',label:'Neon tower poster',cost:50},{id:'plant',label:'Lobby plant',cost:75},
 {id:'goldlamp',label:'Gold floor lamp',cost:150},{id:'sofa',label:'Rooftop sofa set',cost:300},
 {id:'mural',label:'Heritage mural wall',cost:500}];
export default function XPLadder(){
 const [state,setState]=useState(()=>load('idb-xp',{xp:0,bucks:0,streak:0,lastDay:'',daily:{},weekly:{},decor:[]}));
 const [msg,setMsg]=useState('');
 useEffect(()=>save('idb-xp',state),[state]);
 const cur=[...LADDER].reverse().find(l=>state.xp>=l.xp)||LADDER[0];
 const next=LADDER.find(l=>state.xp<l.xp);
 const pct=next?Math.min(100,Math.round(((state.xp-cur.xp)/(next.xp-cur.xp))*100)):100;
 const badges=useMemo(()=>BADGES.map(b=>({...b,earned:b.need(state)})),[state]);
 function claim(kind,q){
  const key=kind==='daily'?today():weekKey();
  const bucket=state[kind][key]||[];
  if(bucket.includes(q.id))return;
  setState(s=>{const b=s[kind][key]||[];if(b.includes(q.id))return s;
   let streak=s.streak,lastDay=s.lastDay;
   if(kind==='daily'&&q.id==='checkin'&&lastDay!==today()){
     const y=new Date(Date.now()-864e5).toISOString().slice(0,10);
     streak=lastDay===y?streak+1:1;lastDay=today();}
   return {...s,xp:s.xp+q.xp,bucks:s.bucks+q.bucks,streak,lastDay,[kind]:{...s[kind],[key]:[...b,q.id]}}});
  setMsg(`+${q.xp} XP · +${q.bucks} Building Bucks — ${q.label}`);}
 function buy(d){if(state.decor.includes(d.id)||state.bucks<d.cost)return;
  setState(s=>({...s,bucks:s.bucks-d.cost,decor:[...s.decor,d.id]}));setMsg(`${d.label} added to your room.`);}
 const questList=(kind,list)=><div className="grid">{list.map(q=>{const key=kind==='daily'?today():weekKey();const done=(state[kind][key]||[]).includes(q.id);
  return <article key={q.id} className="card xp-quest"><h4>{q.label}</h4><p className="muted">+{q.xp} XP · +{q.bucks} Building Bucks</p>
  <button className="btn amber" disabled={done} onClick={()=>claim(kind,q)}>{done?'Done — see you '+(kind==='daily'?'tomorrow':'next week'):'Claim'}</button></article>})}</div>;
 return <section id="xp-ladder" className="section xp-ladder">
  <figure className="xp-hero"><img src={IMG} alt="Real people climbing a grand illuminated staircase inside a glass tower, each landing glowing a different color floor by floor toward the rooftop" loading="lazy"/>
   <figcaption><p className="eyebrow amber-text">RISE FLOOR BY FLOOR</p><h2>XP LADDER</h2>
   <p className="xp-tag">Your Floor. Your Legacy. Earn your way up.</p>
   <p>Experience points unlock floors, doors, and honors. Emergency help, the Lobby, and crisis resources are never locked behind XP — everybody gets help first, then we climb together.</p></figcaption></figure>

  <article className="card xp-status">
   <div className="xp-stats"><span><strong>{state.xp.toLocaleString()}</strong> XP</span><span><strong>{state.bucks.toLocaleString()}</strong> Building Bucks</span><span><strong>{state.streak}</strong> day streak</span><span>Current floor: <strong>{cur.floor}</strong></span></div>
   <div className="bar xp-bar" role="progressbar" aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100"><i style={{width:pct+'%'}}/></div>
   <p className="muted">{next?`${(next.xp-state.xp).toLocaleString()} XP to ${next.floor} (${next.xp.toLocaleString()} XP)`:'Penthouse reached. You built this.'} · Saved on this device; account sync comes with profiles.</p>
   {msg&&<p role="status">{msg}</p>}
  </article>

  <h3>The Ladder</h3>
  <div className="xp-rungs">{LADDER.map(l=>{const open=state.xp>=l.xp;return <article key={l.floor} className={'card xp-rung'+(open?' open':' locked')}>
   <span className="xp-num">{l.xp.toLocaleString()} XP</span><h4>{l.floor}</h4><p>{l.unlock}</p>
   <a className="btn outline" href={l.href}>{open?'Enter':'Preview door'}</a>{!open&&<p className="muted">Locked — {(l.xp-state.xp).toLocaleString()} XP to go. Help floors stay open regardless.</p>}</article>})}</div>

  <h3>Daily Quests</h3>{questList('daily',DAILY)}
  <h3>Weekly Challenges</h3>{questList('weekly',WEEKLY)}

  <article className="card"><h3>Monthly Tournaments</h3>
   <p>Coming with real residents — MC battles, Outside work seasons, creative showcases. No fake brackets, no fake prizes, no entry money until rules and payouts are published and approved. Your XP and badges carry in when they open.</p></article>

  <h3>Badges</h3>
  <div className="grid">{badges.map(b=><article key={b.id} className={'card xp-badge'+(b.earned?' earned':'')}><h4>{b.label}</h4><p className="muted">{b.desc}</p><strong>{b.earned?'Earned':'Locked'}</strong></article>)}</div>

  <article className="card"><h3>Leaderboard</h3>
   <p>Local only today — this device, no invented names. When accounts sync, boards will rank XP, creativity, collaboration, and mentorship among real residents who opt in.</p>
   <ol className="xp-board"><li>You — {state.xp.toLocaleString()} XP · {cur.floor} · {badges.filter(b=>b.earned).length} badges</li></ol></article>

  <h3>Room Decoration — Building Bucks</h3>
  <p className="muted">Bucks earned from quests and Outside work. Decoration only — Bucks never buy memorial plots, banners, or help. Balance: {state.bucks.toLocaleString()} Bucks.</p>
  <div className="grid">{DECOR.map(d=>{const owned=state.decor.includes(d.id);return <article key={d.id} className="card"><h4>{d.label}</h4><p className="muted">{d.cost} Building Bucks</p>
   <button className="btn amber" disabled={owned||state.bucks<d.cost} onClick={()=>buy(d)}>{owned?'In your room':state.bucks<d.cost?'Need more Bucks':'Add to room'}</button></article>})}</div>

  <div className="row wrap xp-links">
   <a className="btn outline big" href="#building">Customize Your Avatar</a>
   <a className="btn outline big" href="#seasons">Seasonal Events</a>
   <a className="btn outline big" href="#outside">Earn Outside Da Building</a>
   <a className="btn outline big" href="#rooftop">Rooftop Events</a>
  </div>
 </section>}
