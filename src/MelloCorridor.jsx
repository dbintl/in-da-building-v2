import { useState } from 'react';
import MelloArtFloor from './MelloArtFloor.jsx';
const HERO = import.meta.env.BASE_URL + 'media/mello-corridor.jpg';
const GATE_HASH = 3514817527;
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h;}
const DOORS=[
 ["Mello's Studio","Her lead studio — easel, gallery wall, her rules.","#mello-art-floor"],
 ["Friends' Table","Invited friends only, parent-approved. Create side by side.","#mello-art-floor"],
 ["Gallery Wall","Finished pieces hang after a grown-up approves.","#mello-art-floor"],
 ["Art Classroom","Lessons for students ages 8–12: color, skyline, portraits, legacy pieces.","#mello-lessons"],
 ["Supply Closet","Brushes, colors, paper, courage.","#mello-art-floor"],
 ["Legacy Door","A message from Dad, waiting inside.","#mello-legacy-door"],
];
const LESSONS=[
 ['Color That Sings','Warm vs cool colors. Paint one skyline twice — sunset and night.'],
 ['Draw Your Building','Doors, windows, who lives inside. Sign and date it.'],
 ['Kind Portraits','Draw a friend by their light. Kind eyes only.'],
 ['Legacy Piece','One piece to hang forever. A grown-up helps you frame it.'],
];
export default function MelloCorridor(){
 const [unlocked,setUnlocked]=useState(()=>{try{return sessionStorage.getItem('idb-mello-corridor')==='open';}catch{return false;}});
 const [code,setCode]=useState(''); const [msg,setMsg]=useState(''); const [revealed,setRevealed]=useState(false);
 const tryCode=(e)=>{e.preventDefault(); const c=code.trim().toUpperCase();
   if(hash(c)===GATE_HASH){try{sessionStorage.setItem('idb-mello-corridor','open');}catch{} setUnlocked(true); setRevealed(true); setMsg('');}
   else setMsg('That code did not open the door. Check your gift card and try again, with a grown-up nearby.');};
 if(!unlocked) return (
  <section id="mello-corridor" className="section mello-corridor">
   <figure className="mello-hero"><img src={HERO} alt="A colorful art corridor with painted doors and Christmas lights" loading="lazy"/>
   <figcaption><p className="eyebrow mello-eyebrow">PRIVATE CORRIDOR · INVITE ONLY · AGES 8–12</p>
   <h2>MELLO'S CORRIDOR</h2><p className="mello-tag">A wrapped door, waiting for Mello.</p>
   <p className="muted">This corridor is only for Mello, her invited friends, and students in her age group. Enter the gift access code from your card, with a parent or guardian nearby.</p></figcaption></figure>
   <article className="card mello-card mello-gift">
    <div className="mello-wrapped-door" aria-hidden="true"><span>🎁</span></div>
    <h3>Your Christmas Gift Door</h3>
    <form onSubmit={tryCode} className="row wrap">
     <input className="mello-input" placeholder="Gift access code" value={code} onChange={e=>setCode(e.target.value)} aria-label="Gift access code" autoComplete="off"/>
     <button className="btn amber" type="submit">Open My Door</button>
    </form>
    {msg&&<p role="status">{msg}</p>}
    <p className="muted">Parent/guardian approval required. No strangers, no open chat, no DMs, no public posting. Art stays on this device. This gift gate keeps the corridor private for invited kids — it is a gift lock, not bank security, so keep your code like a house key.</p>
   </article>
  </section>);
 return (
  <section id="mello-corridor" className="section mello-corridor">
   <figure className="mello-hero"><img src={HERO} alt="Mello's art corridor, painted doors and gallery frames" loading="lazy"/>
   <figcaption><p className="eyebrow mello-eyebrow">MELLO'S CORRIDOR · FRIENDS & STUDENTS AGES 8–12 ONLY</p>
   <h2>{revealed?'Merry Christmas, Mello':'Welcome back, Mello'}</h2>
   <p className="mello-tag">Dad built you a floor.</p>
   <p className="muted">Every door on this corridor is yours to open — your studio, your friends' table, your classroom, your gallery. Paint loud. Sign your work. Rise floor by floor.</p></figcaption></figure>
   <div className="grid mello-doors">{DOORS.map(([n,d,h])=>(
     <article className="card mello-card mello-door" key={n}><h3>{n}</h3><p>{d}</p><a className="btn outline small" href={h}>Open Door</a></article>))}
   </div>
   <article id="mello-lessons" className="card mello-card"><h3>Art Classroom — Students Ages 8–12</h3>
    <div className="grid">{LESSONS.map(([n,d])=><article className="card mello-card" key={n}><h4>{n}</h4><p>{d}</p></article>)}</div>
    <p className="muted">Lessons are guided and moderated. Friends and classmates join by parent-approved invite only.</p></article>
   <article id="mello-legacy-door" className="card mello-card"><h3>The Legacy Door</h3>
    <p className="mello-dedication">For Mello — Rise Floor by Floor.</p>
    <p>[Dad's message goes here — Charles, write Mello's Christmas note and we will place it behind this door.]</p></article>
   <MelloArtFloor/>
   <p className="muted">Safe corridor rules: parent/guardian approval, invited friends and age-group students only, no strangers/open chat/DMs/public posting, moderated, art on-device.</p>
   <button className="btn outline small" onClick={()=>{try{sessionStorage.removeItem('idb-mello-corridor');}catch{} setUnlocked(false);}}>Lock the Corridor</button>
  </section>);
}
