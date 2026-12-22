import {useEffect,useState} from 'react';
const IMG=import.meta.env.BASE_URL+'media/legacy-rooms.jpg';
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const ROOMS=[
 {id:'momma',name:"Momma's Room",line:'Her recipes, her prayers, her voice on Sunday morning.',lesson:'Feed people first. Forgive fast. Keep the door open.'},
 {id:'brother',name:"Brother's Legacy",line:'His laugh, his lessons, the road he cleared for us.',lesson:'Protect your people. Finish what you start.'},
 {id:'auntie',name:"Auntie's Corner",line:'Her stories, her wisdom, her chair by the window.',lesson:'Tell the truth with love. Remember where you came from.'}];
export default function LegacyRooms(){
 const [room,setRoom]=useState('momma');
 const [profiles,setProfiles]=useState(()=>load('idb-legacy-profiles',[]));
 const [form,setForm]=useState({name:'',relation:'',memory:'',lesson:'',privacy:'family'});
 const [flame,setFlame]=useState(()=>load('idb-eternal-flame',false));
 const [msg,setMsg]=useState('');
 useEffect(()=>save('idb-legacy-profiles',profiles),[profiles]);
 useEffect(()=>save('idb-eternal-flame',flame),[flame]);
 const active=ROOMS.find(r=>r.id===room);
 function add(e){e.preventDefault();if(!form.name.trim())return;setProfiles(p=>[{...form,id:Date.now()},...p]);setForm({name:'',relation:'',memory:'',lesson:'',privacy:'family'});setMsg('Legacy profile saved privately on this device. Family-only by default — nothing published, nothing uploaded.');}
 return <section id="legacy-rooms" className="section legacy-rooms">
  <figure className="legacy-hero"><img src={IMG} alt="A real family of three generations standing before a candlelit memorial wall with framed photographs and an eternal flame" loading="lazy"/>
   <figcaption><p className="eyebrow amber-text">MEMORIAL LEGACY FLOOR</p><h2>LEGACY ROOMS</h2><p className="legacy-tag">Building the Future While Honoring the Past.</p>
   <p>Private rooms for the people who built us — their photos, voices, messages, memories, lessons, and values, kept for family. Your Floor. Your Legacy.</p></figcaption></figure>

  <div className="mc-tabs" role="tablist">{ROOMS.map(r=><button key={r.id} role="tab" aria-selected={room===r.id} className={room===r.id?'pill active':'pill'} onClick={()=>setRoom(r.id)}>{r.name}</button>)}</div>
  <article className="card legacy-card">
   <h3>{active.name}</h3><p>{active.line}</p>
   <p><strong>Lesson carried forward:</strong> {active.lesson}</p>
   <div className="grid">
    <div className="legacy-slot"><strong>Photos</strong><p className="muted">Family photo wall — upload opens with accounts &amp; family consent. Placeholder today, no fake photos of real people.</p></div>
    <div className="legacy-slot"><strong>Voice &amp; Audio</strong><p className="muted">Voicemails, songs, and spoken lessons — private playback placeholder. Nothing records or uploads here.</p></div>
    <div className="legacy-slot"><strong>Messages</strong><p className="muted">Letters to them, and words they left for you — family-only, moderated before any sharing.</p></div>
   </div>
   <p className="muted">Example room only. Real rooms belong to real families, with consent and removal honored.</p>
  </article>

  <article className="card legacy-flame">
   <div className={flame?'flame lit':'flame'} aria-hidden="true"><i/></div>
   <div><h3>The Eternal Flame</h3><p>One flame for everybody we lost — and everybody still rising because of them. Light it here; it stays lit on this device.</p>
   <button className="btn amber" onClick={()=>setFlame(!flame)}>{flame?'Flame lit — tap to rest it':'Light the Eternal Flame'}</button></div>
  </article>

  <article className="card">
   <h3>Create a private legacy profile</h3>
   <p className="muted">Saved only on this device today. Family-only is the default. Publishing, photo/audio upload, and family invites come with accounts and consent — never automatic.</p>
   <form onSubmit={add} className="legacy-form">
    <label>Name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Their name"/></label>
    <label>Relation<input value={form.relation} onChange={e=>setForm({...form,relation:e.target.value})} placeholder="Mother, brother, auntie…"/></label>
    <label>A memory<textarea rows="3" value={form.memory} onChange={e=>setForm({...form,memory:e.target.value})} placeholder="A moment you never want to lose…"/></label>
    <label>A lesson / value they left<textarea rows="2" value={form.lesson} onChange={e=>setForm({...form,lesson:e.target.value})} placeholder="What they taught you…"/></label>
    <label>Privacy<select value={form.privacy} onChange={e=>setForm({...form,privacy:e.target.value})}><option value="family">Family only (private)</option><option value="me">Only me</option><option value="public-request">Request public memorial (reviewed, consent required)</option></select></label>
    <button className="btn amber" type="submit">Save Legacy Profile</button>
   </form>
   {msg&&<p role="status">{msg}</p>}
   {profiles.length>0&&<div className="grid">{profiles.map(p=><article key={p.id} className="card legacy-profile"><h4>{p.name}</h4>{p.relation&&<p className="muted">{p.relation} · {p.privacy==='family'?'Family only':p.privacy==='me'?'Only me':'Public request — pending review'}</p>}{p.memory&&<p>{p.memory}</p>}{p.lesson&&<p><strong>Lesson:</strong> {p.lesson}</p>}<button className="btn outline" onClick={()=>setProfiles(x=>x.filter(y=>y.id!==p.id))}>Remove</button></article>)}</div>}
  </article>
  <p className="muted">Grief support: call or text 988 · Crisis Text Line HOME to 741741 · 211 for local help. Emergency help in this building is always free.</p>
 </section>}
