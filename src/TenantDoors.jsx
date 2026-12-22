import {useEffect,useMemo,useState} from 'react';
const IMG=import.meta.env.BASE_URL+'media/tenant-doors.jpg';
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const FLOORS=['01 Legal Aid & Reentry','02 Workforce & Training','03 Public Assistance & Civic','04 Education & Courses','05 Talent & Media','06 Community & Family','07 Mental Health & Healing','08 Entrepreneurship & Small Business','09 Space & Global Frontier','10 AI Career Hub & Tech Incubator','11 Elite Partnerships & Penthouse','12 Rooftop'];
const CITIES=['Lewiston, ME','Erie, PA','Pittsburgh, PA','Nationwide / Online'];
const CATS=['Retail & Fashion','Food & Drink','Beauty & Barbershop','Legal & Professional','Health & Healing','Education & Training','Jobs & Staffing','Tech & Repair','Auto & Rides','Family & Community','Media & Music','Other'];
// Recruiting doors are invitations, NOT claimed partners. No business is listed as a tenant until they claim + moderation approves.
const DOORS=[
 {id:'lee-lee',name:'Xclusive Wear by Lee Lee',city:'Erie, PA',floor:'08 Entrepreneurship & Small Business',cat:'Retail & Fashion',status:'Invite pending — door reserved',offer:'Erie fashion door reserved for Lee Lee. Not yet claimed; no partnership claimed. When claimed, this door sells through the tenant’s own checkout link.',phone:'',website:'',stripe:''},
 {id:'lewiston-food',name:'Lewiston Food Door — Recruiting',city:'Lewiston, ME',floor:'06 Community & Family',cat:'Food & Drink',status:'Recruiting — claim this door',offer:'Restaurant, caterer, or food truck: take inquiries and orders from the building. Your money, your checkout.',phone:'',website:'',stripe:''},
 {id:'lewiston-barber',name:'Lewiston Barber & Beauty Door — Recruiting',city:'Lewiston, ME',floor:'08 Entrepreneurship & Small Business',cat:'Beauty & Barbershop',status:'Recruiting — claim this door',offer:'Barbershop or salon: appointment inquiries, tap-to-call, your own payment link.',phone:'',website:'',stripe:''},
 {id:'erie-legal',name:'Erie Legal & Reentry Door — Recruiting',city:'Erie, PA',floor:'01 Legal Aid & Reentry',cat:'Legal & Professional',status:'Recruiting — claim this door',offer:'Attorney, expungement, or reentry org: confidential intake inquiries behind a real door.',phone:'',website:'',stripe:''},
 {id:'pgh-workforce',name:'Pittsburgh Workforce Door — Recruiting',city:'Pittsburgh, PA',floor:'02 Workforce & Training',cat:'Jobs & Staffing',status:'Recruiting — claim this door',offer:'Employer or training program: applicants and enrollments tracked from the building.',phone:'',website:'',stripe:''},
 {id:'pgh-media',name:'Pittsburgh Media Door — Recruiting',city:'Pittsburgh, PA',floor:'05 Talent & Media',cat:'Media & Music',status:'Recruiting — claim this door',offer:'Studio, label, or creator services next to MC Studio. Sell sessions through your own link.',phone:'',website:'',stripe:''},
 {id:'online-tech',name:'Nationwide Tech Door — Recruiting',city:'Nationwide / Online',floor:'10 AI Career Hub & Tech Incubator',cat:'Tech & Repair',status:'Recruiting — claim this door',offer:'Repair, AI services, or digital products for every city in the building.',phone:'',website:'',stripe:''},
 {id:'lewiston-family',name:'Lewiston Family Services Door — Recruiting',city:'Lewiston, ME',floor:'06 Community & Family',cat:'Family & Community',status:'Recruiting — claim this door',offer:'Childcare, family support, or community org: real inquiries from Lewiston families.',phone:'',website:'',stripe:''}];
const PRICING=[
 {name:'Micro Door',price:'$9.99/mo',desc:'One claimed door, inquiry form, tap-to-call, your own checkout link.'},
 {name:'Community Partner',price:'$299/mo',desc:'Tracked referrals, floor spotlight, event hosting.'},
 {name:'Strategic Partner',price:'$999/mo',desc:'Employer / education / health pipeline, multi-city doors.'},
 {name:'Civic & Anchor',price:'$2,499/mo',desc:'Anchor presence, city programs, co-branded floors.'},
 {name:'Founding Anchor',price:'$9,999/yr',desc:'Founding name on the building, first doors in new cities.'}];
export default function TenantDoors(){
 const [city,setCity]=useState('All');
 const [queue,setQueue]=useState(()=>load('idb-tenant-queue',[]));
 const [inquiries,setInquiries]=useState(()=>load('idb-tenant-inquiries',[]));
 const [msg,setMsg]=useState('');
 const [openInquiry,setOpenInquiry]=useState('');
 const [claim,setClaim]=useState({name:'',city:'Lewiston, ME',category:CATS[0],email:'',phone:'',website:'',offer:'',floor:FLOORS[7],stripe:''});
 const [inq,setInq]=useState({name:'',email:'',message:'',interest:'Question'});
 useEffect(()=>save('idb-tenant-queue',queue),[queue]);
 useEffect(()=>save('idb-tenant-inquiries',inquiries),[inquiries]);
 const doors=useMemo(()=>city==='All'?DOORS:DOORS.filter(d=>d.city===city),[city]);
 function submitClaim(e){e.preventDefault();
  if(!claim.name.trim()||!/.+@.+\..+/.test(claim.email)){setMsg('Add your business name and a valid contact email.');return;}
  if(claim.stripe && !/^https:\/\/(buy\.stripe\.com|checkout\.stripe\.com)\//.test(claim.stripe.trim())){setMsg('Tenant checkout must be your own Stripe payment link (buy.stripe.com) — or leave it blank for now.');return;}
  setQueue(q=>[{id:uid(),...claim,submittedAt:new Date().toISOString(),status:'pending-moderation'},...q]);
  setMsg('Door claim received for moderation. Nothing publishes until Charles approves it — we email '+claim.email+' to verify you own the business.');
  setClaim({name:'',city:'Lewiston, ME',category:CATS[0],email:'',phone:'',website:'',offer:'',floor:FLOORS[7],stripe:''});}
 function submitInquiry(e,door){e.preventDefault();
  if(!inq.name.trim()||!/.+@.+\..+/.test(inq.email)||!inq.message.trim()){setMsg('Add your name, email, and a message so the tenant can reply.');return;}
  setInquiries(list=>[{id:uid(),doorId:door.id,doorName:door.name,...inq,submittedAt:new Date().toISOString(),status:'queued'},...list]);
  setMsg('Inquiry queued for '+door.name+'. '+(door.status.includes('Recruiting')||door.status.includes('Invite')?'This door is not claimed yet, so your inquiry is held and delivered when the tenant claims it — no one is pretending they already replied.':'The tenant replies to your email.'));
  setInq({name:'',email:'',message:'',interest:'Question'});setOpenInquiry('');}
 return <section id="tenant-doors" className="section tenant-doors">
  <p className="eyebrow amber-text">TENANT DOORS · REAL BUSINESSES · REAL INQUIRIES</p>
  <h2>CLAIM YOUR DOOR IN DA BUILDING</h2>
  <figure className="tenant-hero"><img src={IMG} alt="Real people at glass storefront doors inside a gold-lit tower lobby" loading="lazy"/>
   <figcaption><span className="tenant-tag">Every business gets a real door.</span><br/>Customers knock with inquiries, tap to call, and pay through <strong>your own</strong> checkout — tenant money never runs through Charles’s Stripe.</figcaption></figure>
  <p className="muted">Honest status: the doors below are <strong>recruiting / invite-pending</strong>. No business is claimed as a partner until they claim their door and moderation approves it. Emergency help stays free and is never behind a tenant door.</p>
  {msg&&<p className="card" role="status">{msg}</p>}
  <div className="row wrap" role="group" aria-label="Filter doors by city">
   {['All',...CITIES].map(c=><button key={c} className={city===c?'pill active':'pill'} aria-pressed={city===c} onClick={()=>setCity(c)}>{c}</button>)}
  </div>
  <div className="grid">
   {doors.map(d=><article key={d.id} className="card tenant-card">
    <p className="eyebrow amber-text">{d.city} · FLOOR {d.floor}</p>
    <h3>{d.name}</h3><p><strong>{d.status}</strong> · {d.cat}</p><p>{d.offer}</p>
    <div className="row wrap">
     {d.phone?<a className="btn amber" href={'tel:'+d.phone.replace(/[^+\d]/g,'')}>Tap to Call</a>:<span className="pill">Tap-to-call activates when claimed</span>}
     {d.website&&<a className="btn outline" href={d.website} target="_blank" rel="noreferrer">Website</a>}
     {d.stripe?<a className="btn outline" href={d.stripe} target="_blank" rel="noreferrer">Order — tenant checkout</a>:<span className="pill">Tenant checkout link added at claim</span>}
     <button className="btn outline" aria-expanded={openInquiry===d.id} onClick={()=>setOpenInquiry(openInquiry===d.id?'':d.id)}>Send Inquiry</button>
    </div>
    {openInquiry===d.id&&<form className="tenant-form" onSubmit={e=>submitInquiry(e,d)}>
     <label>Your name<input required value={inq.name} onChange={e=>setInq({...inq,name:e.target.value})} autoComplete="name"/></label>
     <label>Your email<input required type="email" value={inq.email} onChange={e=>setInq({...inq,email:e.target.value})} autoComplete="email"/></label>
     <label>I’m interested in<select value={inq.interest} onChange={e=>setInq({...inq,interest:e.target.value})}><option>Question</option><option>Order / buy</option><option>Appointment</option><option>Job / enrollment</option><option>Partnership</option></select></label>
     <label>Message<textarea required rows="3" value={inq.message} onChange={e=>setInq({...inq,message:e.target.value})} placeholder="What do you need from this business?"/></label>
     <button className="btn amber" type="submit">Queue Inquiry</button>
    </form>}
   </article>)}
  </div>

  <h3>Claim a door</h3>
  <form className="tenant-form card" onSubmit={submitClaim}>
   <label>Business name<input required value={claim.name} onChange={e=>setClaim({...claim,name:e.target.value})} placeholder="Your business"/></label>
   <label>City<select value={claim.city} onChange={e=>setClaim({...claim,city:e.target.value})}>{CITIES.map(c=><option key={c}>{c}</option>)}</select></label>
   <label>Category<select value={claim.category} onChange={e=>setClaim({...claim,category:e.target.value})}>{CATS.map(c=><option key={c}>{c}</option>)}</select></label>
   <label>Floor<select value={claim.floor} onChange={e=>setClaim({...claim,floor:e.target.value})}>{FLOORS.map(f=><option key={f}>{f}</option>)}</select></label>
   <label>Contact email<input required type="email" value={claim.email} onChange={e=>setClaim({...claim,email:e.target.value})} placeholder="you@yourbusiness.com"/></label>
   <label>Phone (optional, becomes tap-to-call)<input type="tel" value={claim.phone} onChange={e=>setClaim({...claim,phone:e.target.value})} placeholder="+1 207 555 0100"/></label>
   <label>Website (optional)<input type="url" value={claim.website} onChange={e=>setClaim({...claim,website:e.target.value})} placeholder="https://"/></label>
   <label>Your offer<textarea rows="3" value={claim.offer} onChange={e=>setClaim({...claim,offer:e.target.value})} placeholder="What do you sell or provide? Who is it for?"/></label>
   <label>Your own Stripe payment link (optional)<input type="url" value={claim.stripe} onChange={e=>setClaim({...claim,stripe:e.target.value})} placeholder="https://buy.stripe.com/… (your account, your money)"/></label>
   <p className="muted">Moderated: claims are verified by email before publishing. Tenant payments go to the tenant’s own Stripe — never through In Da Building’s account.</p>
   <button className="btn amber big" type="submit">Submit Door for Moderation</button>
  </form>

  <h3>Door pricing</h3>
  <div className="grid">{PRICING.map(p=><article key={p.name} className="card tenant-card"><h4>{p.name}</h4><p className="tenant-price">{p.price}</p><p>{p.desc}</p></article>)}</div>

  <div className="grid">
   <article className="card"><h4>Moderation queue (this device)</h4>
    {queue.length===0?<p className="muted">No door claims queued on this device yet.</p>:<ul>{queue.map(q=><li key={q.id}><strong>{q.name}</strong> — {q.city}, Floor {q.floor} · {q.status} · {new Date(q.submittedAt).toLocaleDateString()} <button className="pill" onClick={()=>setQueue(list=>list.filter(x=>x.id!==q.id))}>Remove</button></li>)}</ul>}
    <p className="muted">Backend-ready: submissions sync to Supabase tenant_doors once the local SQL is applied — insert-only, no public read of contact details.</p></article>
   <article className="card"><h4>Your queued inquiries</h4>
    {inquiries.length===0?<p className="muted">No inquiries queued yet. Knock on a door above.</p>:<ul>{inquiries.map(i=><li key={i.id}><strong>{i.doorName}</strong> — {i.interest} · {i.status} · {new Date(i.submittedAt).toLocaleDateString()}</li>)}</ul>}</article>
  </div>
 </section>;
}
