import { useEffect, useMemo, useRef, useState, lazy, Suspense } from 'react';
const Outside = lazy(()=>import('./Outside.jsx'));
const Mega = lazy(()=>import('./Mega.jsx'));
const MCStudio = lazy(()=>import('./MCStudio.jsx'));
const LegacyRooms = lazy(()=>import('./LegacyRooms.jsx'));
const XPLadder = lazy(()=>import('./XPLadder.jsx'));
const TenantDoors = lazy(()=>import('./TenantDoors.jsx'));
const MelloCorridor = lazy(()=>import('./MelloCorridor.jsx'));
import Memorials, { MemorialMoment } from './Memorials.jsx';
import Rooftop from './Rooftop.jsx';
import { AudioControls, enterWithAudio } from './Audio.jsx';
// Charles brand art (2026-12-22): neon logo, photorealistic tower poster, rooftop.
const BRAND_LOGO = import.meta.env.BASE_URL + 'media/brand-logo.png';
const BRAND_TOWER = import.meta.env.BASE_URL + 'media/brand-tower.jpg';
import { supabase, supabaseConfigured } from './supabaseClient.js';
import { HERO_IMAGE } from './heroImage.js';
import { HERO_VIDEO } from './heroVideo.js';
import { BG_IMAGE, LEGAL_IMAGE, MEDIA_IMAGE, HEALING_IMAGE } from './aiGraphics.js';
import { BASEMENT_IMAGE, WORKFORCE_IMAGE, CIVIC_IMAGE, EDUCATION_IMAGE } from './aiGraphics2.js';
import { FAMILY_IMAGE, BIZ_IMAGE, SPACE_IMAGE, AI_IMAGE } from './aiGraphics3.js';
import { PENTHOUSE_IMAGE, HERITAGE_IMAGE, MEMORIAL_IMAGE, SUITES_IMAGE } from './aiGraphics4.js';
const FLOOR_IMAGES = { basement: BASEMENT_IMAGE, f01: LEGAL_IMAGE, f02: WORKFORCE_IMAGE, f03: CIVIC_IMAGE, f04: EDUCATION_IMAGE, f05: MEDIA_IMAGE, f06: FAMILY_IMAGE, f07: HEALING_IMAGE, f08: BIZ_IMAGE, f09: SPACE_IMAGE, f10: AI_IMAGE, f11: PENTHOUSE_IMAGE };
import { FLOORS, FILTERS, NAV, RESOURCES, EXTRA_RESOURCES, NATIONWIDE_RESOURCES, ERIE_RESOURCES, FLOOR_SEED, REGIONS, RCATS, HERITAGE, SCENARIOS, SUITES, SUITE_BENEFITS, MEMBERSHIPS, PARTNERSHIPS } from './data.js';
import { STATES, NATIONWIDE_EMERGENCY, activePlaces, normalizeCommunity, communityLabel, sortResources, resourceBadge, crisisFor, stateName } from './localization.js';
import { track, getConsent, setConsent, dntEnabled } from './analytics.js';

const ALL_RESOURCES = [...RESOURCES, ...EXTRA_RESOURCES, ...NATIONWIDE_RESOURCES, ...ERIE_RESOURCES];
const TIER_RANK = { free:0, standard:1, copper:2, gold:3, platinum:4, community:5, strategic:5, civic:5, founding:5 };
const TIER_LABEL = { free:'Free / Emergency', standard:'Standard', copper:'Copper', gold:'Gold', platinum:'Platinum', community:'Community Partner', strategic:'Strategic Partner', civic:'Civic & Anchor Partner', founding:'Founding Partner' };

function load(key, fallback){ try{ const v=localStorage.getItem(key); return v?JSON.parse(v):fallback; }catch{ return fallback; } }
function save(key, value){ try{ localStorage.setItem(key, JSON.stringify(value)); }catch{} }
function telHref(r){
  if(r.tel) return r.tel.startsWith('sms:') ? r.tel : 'tel:'+r.tel;
  const m=(r.contact||'').match(/(\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}/);
  return m ? 'tel:+1'+m[0].replace(/\D/g,'').slice(-10) : null;
}

// ---- 2D layered avatar (illustrated likeness, no photo/biometrics) ----
export const DEFAULT_AVATAR = { body:'woman', skin:'#8d5524', hair:'braids', hairColor:'#1a1a1a', outfit:'#f5b301', accent:'#14b8a6', mobility:'none', glasses:false, name:'' };
function AvatarSVG({ a, size=120, walking=false }){
  const av={...DEFAULT_AVATAR,...a};
  const kid = av.body==='girl'||av.body==='boy';
  const h = kid?0.78:1, dress = av.body==='woman'||av.body==='girl';
  return (
    <svg className={walking?'avatar-svg walking':'avatar-svg'} width={size} height={size*1.5} viewBox="0 0 100 150" role="img" aria-label={`Avatar of ${av.name||'resident'}`}>
      <g transform={`translate(50,150) scale(${h}) translate(-50,-150)`}>
        {av.mobility==='wheelchair' && <g stroke="#9ca3af" strokeWidth="3" fill="none"><circle cx="38" cy="128" r="16"/><circle cx="66" cy="136" r="8"/><path d="M38 128 L58 108 L72 108"/></g>}
        {av.mobility==='cane' && <path d="M72 92 L78 142" stroke="#d6d3d1" strokeWidth="4" strokeLinecap="round"/>}
        {/* legs / dress */}
        {dress
          ? <path d="M50 62 L34 118 L66 118 Z" fill={av.outfit}/>
          : <g fill={av.outfit}><rect x="38" y="88" width="10" height="46" rx="4"/><rect x="53" y="88" width="10" height="46" rx="4"/></g>}
        {/* torso */}
        <rect x="36" y="58" width="28" height="36" rx="10" fill={av.outfit}/>
        <rect x="36" y="82" width="28" height="6" fill={av.accent}/>
        {/* arms */}
        <g stroke={av.skin} strokeWidth="8" strokeLinecap="round"><path d="M38 64 L26 92"/><path d="M62 64 L74 92"/></g>
        {/* head */}
        <circle cx="50" cy="40" r="17" fill={av.skin}/>
        {/* hair */}
        {av.hair==='braids' && <g stroke={av.hairColor} strokeWidth="5" strokeLinecap="round"><path d="M36 34 L32 66"/><path d="M64 34 L68 66"/><path d="M34 32 Q50 16 66 32" fill="none"/></g>}
        {av.hair==='locs' && <g stroke={av.hairColor} strokeWidth="6" strokeLinecap="round"><path d="M35 30 L33 60"/><path d="M43 24 L42 56"/><path d="M57 24 L58 56"/><path d="M65 30 L67 60"/></g>}
        {av.hair==='short' && <path d="M33 40 Q34 20 50 20 Q66 20 67 40 Q58 30 50 30 Q42 30 33 40Z" fill={av.hairColor}/>}
        {av.hair==='curly' && <g fill={av.hairColor}><circle cx="38" cy="28" r="9"/><circle cx="50" cy="23" r="10"/><circle cx="62" cy="28" r="9"/></g>}
        {av.hair==='covered' && <path d="M32 46 Q30 18 50 18 Q70 18 68 46 L64 72 L36 72Z" fill={av.accent} opacity="0.92"/>}
        {av.hair==='hat' && <g fill={av.accent}><rect x="30" y="30" width="40" height="6" rx="3"/><rect x="38" y="16" width="24" height="16" rx="4"/></g>}
        {/* face */}
        <circle cx="44" cy="42" r="2" fill="#111"/><circle cx="56" cy="42" r="2" fill="#111"/>
        <path d="M45 50 Q50 54 55 50" stroke="#111" strokeWidth="2" fill="none" strokeLinecap="round"/>
        {av.glasses && <g stroke="#111" strokeWidth="2" fill="none"><circle cx="44" cy="42" r="6"/><circle cx="56" cy="42" r="6"/><path d="M50 42 L50 42"/></g>}
        {/* shoes */}
        <ellipse cx="42" cy="140" rx="8" ry="4" fill="#111"/><ellipse cx="59" cy="140" rx="8" ry="4" fill="#111"/>
      </g>
    </svg>
  );
}

function useEscape(onClose){
  useEffect(()=>{ const h=e=>{ if(e.key==='Escape') onClose(); }; window.addEventListener('keydown',h); return ()=>window.removeEventListener('keydown',h); },[onClose]);
}

function Tower({ onPick, progress }){
  return (
    <div className="tower" aria-label="Live tower radar">
      <div className="tower-head"><span className="live-dot"/> LIVE TOWER RADAR <span className="muted">Basement + 11 levels</span></div>
      <div className="tower-body">
        <a className="tower-floor tower-rooftop" href="#rooftop" aria-label="Open the Rooftop, Floor 12">
          <span className="tf-num">R</span>
          <span className="tf-windows" aria-hidden="true">{Array.from({length:8}).map((_,i)=><i key={i} className="on"/>)}</span>
          <span className="tf-name">🌙 Rooftop — Changing Lives</span>
        </a>
        {[...FLOORS].reverse().map(f=>(
          <button key={f.id} className="tower-floor" style={{'--c':f.color}} onClick={()=>onPick(f)} aria-label={`Open ${f.label} ${f.title}`}>
            <span className="tf-num">{f.num}</span>
            <span className="tf-windows" aria-hidden="true">{Array.from({length:8}).map((_,i)=><i key={i} className={(progress[f.id]||[]).length>i%5?'on':''}/>)}</span>
            <span className="tf-name">{f.title.split('—')[0]}</span>
          </button>
        ))}
        <div className="tower-base"><img className="tower-logo" src={BRAND_LOGO} alt="In Da Building — Rise Floor by Floor" loading="lazy"/></div>
      </div>
    </div>
  );
}


// ---- Community localization: your community pops up, not Maine (2026-12-21) ----
function PlaceFields({label,value,onChange}){
  const set=(k,v)=>onChange({...value,[k]:v});
  return <fieldset className="place-fields"><legend>{label}</legend>
    <label>City<input value={value.city} onChange={e=>set('city',e.target.value)} placeholder="Your city" autoComplete="address-level2"/></label>
    <label>State<select value={value.state} onChange={e=>set('state',e.target.value)} aria-label={`${label} state`}>
      <option value="">Select state…</option>{STATES.map(st=><option key={st.code} value={st.code}>{st.name}</option>)}
    </select></label>
    <label>ZIP<input value={value.zip} onChange={e=>set('zip',e.target.value.replace(/[^0-9]/g,'').slice(0,5))} placeholder="ZIP" inputMode="numeric" autoComplete="postal-code"/></label>
  </fieldset>;
}
function CommunityPicker({community,setCommunity,compact=false}){
  const [draft,setDraft]=useState(()=>normalizeCommunity(community));
  const [msg,setMsg]=useState('');
  useEffect(()=>setDraft(normalizeCommunity(community)),[community]);
  const apply=(next)=>{ const n=normalizeCommunity(next); setCommunity(n); save('idb-community',n);
    setMsg(`Showing help for ${communityLabel(n)} first. Emergency help is free and local to you.`);
    track('community_set',{floor:'basement'}); };
  const useGeolocation=()=>{
    // Explicit consent only. Coordinates are used transiently to confirm the
    // browser can locate the device, then discarded — never stored or sent.
    // We do not reverse-geocode through a third party; user confirms city/state.
    if(!navigator.geolocation){ setMsg('Geolocation is not available here — enter city/state/ZIP manually.'); return; }
    setMsg('Asking your browser for location permission…');
    navigator.geolocation.getCurrentPosition(
      ()=>setMsg('Location permission granted. For privacy we do not store GPS — please confirm your city/state/ZIP below and tap Save my community.'),
      ()=>setMsg('Location not shared — that is fine. Enter city/state/ZIP manually.'),
      {timeout:8000, maximumAge:600000});
  };
  return <article className="card community-picker">
    <h3>📍 Your community, your building</h3>
    <p className="muted">Emergency and resource doors pop up for <strong>your</strong> community first — not Maine. Founder Charles lives in Lewiston, ME and is from Erie, PA; those doors are labeled home examples. Manual entry is primary; nothing is located silently.</p>
    <PlaceFields label="Where you live now" value={draft.current} onChange={v=>setDraft(d=>({...d,current:v,source:'manual'}))}/>
    <PlaceFields label="Hometown (optional)" value={draft.hometown} onChange={v=>setDraft(d=>({...d,hometown:v}))}/>
    <label>Show help for
      <select value={draft.show} onChange={e=>setDraft(d=>({...d,show:e.target.value}))}>
        <option value="current">Where I live now</option>
        <option value="hometown">My hometown</option>
        <option value="both">Both communities</option>
      </select></label>
    <label className="check-inline"><input type="checkbox" checked={draft.facility} onChange={e=>setDraft(d=>({...d,facility:e.target.checked}))}/> I’m on a facility tablet / choosing for a facility community (pick location manually — GPS may be unavailable or wrong inside)</label>
    <div className="row wrap">
      <button className="btn amber" onClick={()=>apply(draft)}>Save my community</button>
      <button className="btn outline" onClick={useGeolocation}>Use my location (ask first)</button>
      <button className="btn outline" onClick={()=>apply({current:{city:'Lewiston',state:'ME',zip:'04240'},hometown:{city:'Erie',state:'PA',zip:'16501'},show:'both',source:'founder-home'})}>Founder’s homes: Lewiston + Erie</button>
    </div>
    {msg && <p className="success" role="status">{msg}</p>}
    <p className="muted">Saved on this device{compact?'':' and profile-ready when signed in'}. Coarse city/state only — never precise GPS.</p>
  </article>;
}
function EmergencyCard({community}){
  const {state,line,entry}=crisisFor(community);
  return <article className="card emergency-card" aria-label="Emergency help local to you">
    <h3>🆘 Emergency help is free and local to you{state?` — ${stateName(state)}`:''}</h3>
    {!state && <p className="muted">Set your community above and your state crisis line pops up here. Until then, nationwide lines work everywhere — Maine numbers are not shown as if they were yours.</p>}
    <ul className="highlights">
      {NATIONWIDE_EMERGENCY.map(e=><li key={e.name}><strong>{e.name}</strong><br/><span className="muted">{e.desc}</span><br/>
        <a className="contact" href={e.tel.startsWith('sms:')?e.tel:'tel:'+e.tel}>📞 {e.contact}</a>
        {e.url && <> · <a className="contact" href={e.url} target="_blank" rel="noreferrer">Website</a></>}</li>)}
      {state && (line
        ? <li><strong>{line.name} ({state})</strong><br/><span className="muted">{line.desc||'Your state crisis line.'}</span><br/>
            <a className="contact" href={'tel:'+line.tel}>📞 {line.phone}</a>
            {line.text && <> · <span className="contact">{line.text}</span></>}
            {line.url && <> · <a className="contact" href={line.url} target="_blank" rel="noreferrer">Website</a></>}</li>
        : <li><strong>{entry?entry.name:stateName(state)+' crisis help'}</strong><br/><span className="muted">Your state routes crisis calls through 988 (answered in-state) — call/text <a className="contact" href="tel:988">988</a>{entry&&entry.text?<> · Text {entry.text}</>:''}, or dial <a className="contact" href="tel:211">211</a> for local mobile crisis and services in {stateName(state)}.{entry&&entry.desc?' '+entry.desc:''}</span></li>)}
    </ul>
    {activePlaces(community).some(p=>p.state==='PA'&&p.city.toLowerCase()==='erie') &&
      <p><strong>Erie County Crisis (Safe Harbor):</strong> <a className="contact" href="tel:+18144562014">814-456-2014</a> · <a className="contact" href="tel:+18003009558">1-800-300-9558</a> (24/7)</p>}
    {activePlaces(community).some(p=>p.state==='ME') &&
      <p className="muted">Maine Crisis Line is shown because Maine is your selected community — it is not presented as local to other states.</p>}
    <p className="muted">Verify hours/eligibility with the provider. In immediate danger call 911. Facility tablets: use the facility’s approved emergency process first.</p>
  </article>;
}
function ConsentBanner(){
  const [consent,setLocal]=useState(()=>getConsent());
  if(consent.decided) return null;
  const choose=(a)=>{ setLocal(setConsent(a)); };
  return <div className="consent-banner" role="region" aria-label="Privacy choices">
    <p><strong>Privacy choices.</strong> Essential storage keeps your avatar/community on this device. Optional anonymous analytics counts floor views, resource clicks and join clicks by coarse city/state only — no GPS, no fingerprinting, no third-party trackers, never sold. {dntEnabled()?'Your browser sends Do Not Track, so analytics stays off.':''}</p>
    <div className="row wrap">
      <button className="btn amber small" onClick={()=>choose(true)} disabled={dntEnabled()}>Allow anonymous analytics</button>
      <button className="btn outline small" onClick={()=>choose(false)}>Essential only</button>
      <a className="contact" href="#privacy">Privacy Policy</a>
    </div>
  </div>;
}
function ResourceSubmitForm({community}){
  const [form,setForm]=useState({name:'',kind:'Community resource',floor:'f03',city:'',state:'',zip:'',phone:'',url:'',desc:'',email:''});
  const [msg,setMsg]=useState('');
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  async function submit(e){
    e.preventDefault();
    const entry={...form,status:'pending_moderation',created_at:new Date().toISOString()};
    const local=load('idb-community-submissions',[]); save('idb-community-submissions',[...local,entry]);
    let sent=false;
    if(supabase){
      const {error}=await supabase.from('community_submissions').insert([{name:form.name,kind:form.kind,floor:form.floor,city:form.city,state:form.state,zip:form.zip,phone:form.phone,url:form.url,description:form.desc,submitter_email:form.email}]);
      sent=!error;
    }
    track('resource_submit',{floor:form.floor});
    setMsg(sent?'Submitted for review. Nothing auto-publishes — we verify before your door goes live.':'Saved on this device for review. Nothing auto-publishes — we verify before your door goes live.');
  }
  return <form className="card form" onSubmit={submit}>
    <h3>🏠 Add your community resource / business</h3>
    <p className="muted">Every community can seed its own doors. Submissions are moderated and verified — nothing auto-publishes, and emergency listings are checked before they appear.</p>
    <label>Name<input required value={form.name} onChange={e=>set('name',e.target.value)}/></label>
    <label>Type<select value={form.kind} onChange={e=>set('kind',e.target.value)}>{['Community resource','Local business','Nonprofit / Agency','Employer','Mentor / Guru'].map(k=><option key={k}>{k}</option>)}</select></label>
    <label>Floor<select value={form.floor} onChange={e=>set('floor',e.target.value)}>{FLOORS.map(f=><option key={f.id} value={f.id}>{f.label} — {f.title}</option>)}</select></label>
    <PlaceFields label="Community served" value={form} onChange={v=>setForm(f=>({...f,...v}))}/>
    <label>Phone<input value={form.phone} onChange={e=>set('phone',e.target.value)} placeholder="Public phone residents can call"/></label>
    <label>Website / order link<input value={form.url} onChange={e=>set('url',e.target.value)} placeholder="https://…"/></label>
    <label>What do you offer?<textarea required rows="3" value={form.desc} onChange={e=>set('desc',e.target.value)}/></label>
    <label>Your email (for verification, not published)<input type="email" required value={form.email} onChange={e=>set('email',e.target.value)}/></label>
    <button className="btn amber">Submit for review</button>
    {msg && <p className="success" role="status">{msg}</p>}
  </form>;
}

function FloorModal({ floor, progress, toggle, onClose, onJoin, community }){
  const [tab,setTab]=useState('Overview');
  useEscape(onClose);
  if(!floor) return null;
  const done = progress[floor.id]||[];
  const seed = FLOOR_SEED[floor.id]||{};
  const res = sortResources(ALL_RESOURCES.filter(r=>r.floor===floor.id), community);
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={`${floor.label} ${floor.title}`} style={{'--c':floor.color}} onClick={e=>e.stopPropagation()}>
        <button className="x" onClick={onClose} aria-label="Close floor details" autoFocus>✕</button>
        <p className="eyebrow" style={{color:floor.color}}>{floor.label} · {floor.cat}</p>
        <h3>{floor.icon} {floor.title}</h3>
        <div className="tabs" role="tablist" aria-label="Floor sections">
          {['Overview','Key Services','Virtual Suites'].map(t=>(
            <button key={t} role="tab" aria-selected={tab===t} className={tab===t?'pill active':'pill'} onClick={()=>setTab(t)}>{t}</button>
          ))}
        </div>
        {tab==='Overview' && <>
          <p>{floor.overview}</p>
          {floor.id==='f01' && <p className="muted">General information only — not legal advice. For advice about your case, contact a legal aid organization or attorney.</p>}
          {floor.id==='f07' && <p className="muted">Not therapy or emergency care. In crisis call/text <a className="contact" href="tel:988">988</a> or text HOME to <a className="contact" href="sms:741741">741741</a>.</p>}
          {seed.dayOne && <p><strong>Day one:</strong> {seed.dayOne}</p>}
          {seed.event && <p className="muted">First event: {seed.event}</p>}
          <h4>Starter checklist</h4>
          <ul className="checklist">
            {floor.actions.map((a,i)=>(
              <li key={a}><label><input type="checkbox" checked={done.includes(i)} onChange={()=>toggle(floor.id,i)}/> {a}</label></li>
            ))}
          </ul>
          {res.length>0 && <><h4>Real resources on this floor</h4>
            <ul className="highlights">{res.map(r=>{ const tel=telHref(r); return <li key={r.name}><strong>{r.name}</strong><br/><span className="muted">{r.desc}</span><br/>{tel?<a className="contact" href={tel}>📞 {r.contact}</a>:<span className="contact">{r.contact}</span>}{r.url && <> · <a className="contact" href={r.url} target="_blank" rel="noreferrer">Website</a></>}</li>; })}</ul></>}
        </>}
        {tab==='Key Services' && <ul className="highlights">{floor.services.map(s=><li key={s}>✦ {s}</li>)}</ul>}
        {tab==='Virtual Suites' && <>
          <ul className="highlights">{floor.suites.map(s=><li key={s}>🏢 {s} <span className="badge">RECRUITING TENANT</span></li>)}</ul>
          {seed.recruit && <p className="muted">Now recruiting: {seed.recruit.join(' · ')}. Suites are listed as recruiting until a real business/organization signs on — we never claim partners we don’t have.</p>}
        </>}
        <div className="row wrap">
          <a className="btn amber" href="#building" onClick={onClose}>🛗 Ride the Elevator</a>
          <button className="btn outline" onClick={onJoin}>Get Started</button>
        </div>
      </div>
    </div>
  );
}

// ---- Avatar creator + elevator + hallway doors ----
function AvatarCreator({ avatar, setAvatar }){
  const set=(k,v)=>{ const a={...avatar,[k]:v}; setAvatar(a); save('idb-avatar2',a); };
  const Group=({label,children})=>(<div><label>{label}</label><div className="row wrap">{children}</div></div>);
  const Chip=({k,v,label})=>(<button type="button" aria-pressed={avatar[k]===v} className={avatar[k]===v?'chip active':'chip'} onClick={()=>set(k,v)}>{label}</button>);
  return (
    <div className="avatar-creator">
      <div className="avatar-preview"><AvatarSVG a={avatar} size={110}/><strong>{avatar.name||'Your resident'}</strong><span className="muted">Illustrated likeness — no photo, no biometric scan. Saved on this device; account sync comes with profiles.</span></div>
      <label>Display name<input value={avatar.name||''} onChange={e=>set('name',e.target.value)} placeholder="What should we call you?"/></label>
      <Group label="Body"><Chip k="body" v="woman" label="Woman"/><Chip k="body" v="man" label="Man"/><Chip k="body" v="girl" label="Girl"/><Chip k="body" v="boy" label="Boy"/></Group>
      <Group label="Skin tone">{['#f1c27d','#e0ac69','#c68642','#8d5524','#5c3a21','#3b2416'].map(c=><button key={c} type="button" aria-label={`Skin tone ${c}`} aria-pressed={avatar.skin===c} className="swatch" style={{background:c,outline:avatar.skin===c?'3px solid var(--amber)':'none'}} onClick={()=>set('skin',c)}/>)}</Group>
      <Group label="Hair"><Chip k="hair" v="braids" label="Braids"/><Chip k="hair" v="locs" label="Locs"/><Chip k="hair" v="short" label="Short"/><Chip k="hair" v="curly" label="Curly"/><Chip k="hair" v="covered" label="Covered"/><Chip k="hair" v="hat" label="Hat"/><Chip k="hair" v="bald" label="Bald"/></Group>
      <Group label="Hair color">{['#1a1a1a','#4a2c14','#8a5a2b','#c0c0c0','#7c3aed','#dc2626'].map(c=><button key={c} type="button" aria-label={`Hair color ${c}`} className="swatch" style={{background:c,outline:avatar.hairColor===c?'3px solid var(--amber)':'none'}} onClick={()=>set('hairColor',c)}/>)}</Group>
      <Group label="Outfit color">{['#f5b301','#14b8a6','#ec4899','#3b82f6','#22c55e','#a855f7','#ef4444','#f8fafc'].map(c=><button key={c} type="button" aria-label={`Outfit color ${c}`} className="swatch" style={{background:c,outline:avatar.outfit===c?'3px solid var(--amber)':'none'}} onClick={()=>set('outfit',c)}/>)}</Group>
      <Group label="Mobility"><Chip k="mobility" v="none" label="None"/><Chip k="mobility" v="wheelchair" label="Wheelchair"/><Chip k="mobility" v="cane" label="Cane"/></Group>
      <label className="check-inline"><input type="checkbox" checked={!!avatar.glasses} onChange={e=>set('glasses',e.target.checked)}/> Glasses</label>
    </div>
  );
}

function Building({ avatar, tier, onOpenFloor, community }){
  const [floorId,setFloorId]=useState('basement');
  const [riding,setRiding]=useState(false);
  const [door,setDoor]=useState(null);
  const [inq,setInq]=useState({name:'',email:'',message:''});
  const [inqMsg,setInqMsg]=useState('');
  const floor=FLOORS.find(f=>f.id===floorId)||FLOORS[0];
  const rank=TIER_RANK[tier]??0;
  const res=sortResources(ALL_RESOURCES.filter(r=>r.floor===floorId), community);
  const suiteRank = floorId==='f11' ? 4 : 1; // suites: Standard+; Penthouse suites Platinum/Partner
  const ride=(id)=>{ if(id===floorId) return; track('floor_view',{floor:id}); setRiding(true); setDoor(null);
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(()=>{ setFloorId(id); setRiding(false); }, reduced?50:900); };
  async function sendInquiry(e){
    e.preventDefault();
    const entry={door:door.name,floor:floorId,...inq,created_at:new Date().toISOString()};
    const local=load('idb-inquiries',[]); save('idb-inquiries',[...local,entry]);
    if(supabase){ const {error}=await supabase.from('inquiries').insert([{business_name:door.name,floor:floorId,sender_name:inq.name,sender_email:inq.email,message:inq.message}]);
      setInqMsg(error?'Saved on this device — inquiry inbox goes live with the tenant launch. For urgent help, tap-to-call above.':'Inquiry sent. The business/resource team will follow up by email.'); }
    else setInqMsg('Saved on this device — inquiry inbox goes live with the tenant launch. For urgent help, tap-to-call above.');
  }
  return (
    <section id="building" className="section">
      <p className="eyebrow amber-text">WALK THE BUILDING</p>
      <h2>Press the elevator. Enter real doors.</h2>
      <p className="muted">Your clearance: <strong>{TIER_LABEL[tier]||'Free'}</strong>. Emergency help and real resource doors are always free. Suite doors open with membership as real tenants move in — locked doors show the tier needed, never a dead end. Prefer a list? Use the Floor Directory and Assistance Directory below.</p>
      <div className="building-grid">
        <div className="elevator" aria-label="Elevator panel">
          <div className="elevator-display" aria-live="polite">{riding?'🛗 Riding…':`${floor.label} — ${floor.title.split('—')[0]}`}</div>
          <div className="elevator-buttons">
            <a className="lift-btn lift-rooftop" href="#rooftop" aria-label="Ride elevator to the Rooftop, Floor 12" title="Rooftop — Floor 12">R</a>
            {[...FLOORS].reverse().map(f=>(
              <button key={f.id} className={f.id===floorId?'lift-btn active':'lift-btn'} style={{'--c':f.color}}
                aria-label={`Ride elevator to ${f.label}, ${f.title}`} aria-pressed={f.id===floorId} onClick={()=>ride(f.id)}>{f.num}</button>
            ))}
          </div>
          <div className="elevator-avatar"><AvatarSVG a={avatar} size={64} walking={riding}/></div>
        </div>
        <div className="hallway" style={{'--c':floor.color}}>
          <h3>{floor.icon} {floor.label} hallway</h3>
          <p className="muted">{floor.line}</p>
          <div className="doors">
            {res.map(r=>(
              <button key={r.name} className="door open" onClick={()=>{track('resource_click',{floor:floorId,resource:r.name});setDoor({...r,kind:'resource'});setInqMsg('');}} aria-label={`Enter ${r.name}`}>
                <span className="door-sign">🚪 {r.name}</span><span className="badge">{resourceBadge(r,community)} · FREE</span>
              </button>
            ))}
            {floor.suites.map(s=>{
              const locked=rank<suiteRank;
              return <button key={s} className={locked?'door locked':'door'} aria-label={locked?`${s}, locked, needs ${suiteRank>=4?'Platinum or Partner':'Standard membership'}`:`Enter ${s}`}
                onClick={()=>{setDoor({name:s,kind:'suite',locked,desc:locked?`This suite is recruiting its real tenant. ${suiteRank>=4?'Platinum/Partner':'Standard'} clearance opens suite doors as tenants move in.`:'Suite door open — tenant onboarding in progress. Send an inquiry and we will route it.'});setInqMsg('');}}>
                <span className="door-sign">{locked?'🔒':'🚪'} {s}</span><span className="badge">{locked?(suiteRank>=4?'PLATINUM+':'STANDARD+'):'RECRUITING'}</span>
              </button>;
            })}
          </div>
          <button className="btn outline" onClick={()=>onOpenFloor(floor)}>Floor details & checklist</button>
          {(()=>{const w=load('idb-outside-v2',{});const work=w.work||{};const trust=Object.values(w.trust||{}).reduce((a,b)=>a+b,0);
            return <article className="card lobby-board" aria-label="Tower lobby job board">
              <p className="eyebrow amber-text">🧰 TOWER LOBBY · JOB BOARD</p>
              <h4>Work for Da Building</h4>
              <p className="muted">Boss, floor managers, and tenant businesses post simple jobs outside: pick up food for a manager, deliver documents, escort a new resident, run supplies. Earn Building Bucks, Respect, Star Power, and manager trust — your playable resume grows with every clean delivery.</p>
              <p className="muted">{work.active?'📱 Active job on your work phone — finish it outside.':`Jobs completed: ${work.completed||0} · manager trust: ${trust} · on-time streak: ${work.streak||0}`}</p>
              <a className="btn amber" href="#work-board">Open the job board</a>
            </article>;})()}
          {door && <article className="card door-page" aria-live="polite">
            <h4>{door.kind==='resource'?'🏢':'🚪'} {door.name}</h4>
            {door.desc && <p>{door.desc}</p>}
            {door.contact && (telHref(door)
              ? <p><a className="btn amber" href={telHref(door)}>📞 Call {door.contact}</a></p>
              : <p className="contact">{door.contact}</p>)}
            <div className="row wrap">
              {door.url && <a className="btn outline" href={door.url} target="_blank" rel="noreferrer">Visit website / order</a>}
              {door.locked && <a className="btn amber" href="#membership">Unlock with membership</a>}
            </div>
            <form className="form" onSubmit={sendInquiry}>
              <h5>Send an inquiry</h5>
              <label>Your name<input required value={inq.name} onChange={e=>setInq({...inq,name:e.target.value})}/></label>
              <label>Email<input type="email" required value={inq.email} onChange={e=>setInq({...inq,email:e.target.value})}/></label>
              <label>Message<textarea required rows="3" value={inq.message} onChange={e=>setInq({...inq,message:e.target.value})} placeholder="What do you need? No sensitive medical/legal details here."/></label>
              <button className="btn amber">Send inquiry</button>
              {inqMsg && <p className="success">{inqMsg}</p>}
              <p className="muted">Inquiries are not monitored for emergencies. In crisis call/text <a className="contact" href="tel:988">988</a>.</p>
            </form>
          </article>}
        </div>
      </div>
    </section>
  );
}

function IntakeModal({ open, onClose, user, avatar, setAvatar, onDone, community, setCommunity }){
  const [step,setStep]=useState(1);
  const [form,setForm]=useState(()=>load('idb-intake',{name:'',city:'',status:'Community member',goal:FLOORS[0].id}));
  useEscape(onClose);
  if(!open) return null;
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  const floor=FLOORS.find(f=>f.id===form.goal)||FLOORS[0];
  const finish=()=>{ track('intake_complete',{floor:form.goal}); save('idb-intake',form); const a={...avatar,name:form.name||avatar.name}; setAvatar(a); save('idb-avatar2',a); onDone(form); onClose(); setStep(1); };
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label="Resident intake" onClick={e=>e.stopPropagation()}>
        <button className="x" onClick={onClose} aria-label="Close intake" autoFocus>✕</button>
        <img className="intake-logo" src={BRAND_LOGO} alt="In Da Building — Rise Floor by Floor"/>
        <p className="eyebrow amber-text">INTAKE · STEP {step} OF 3</p>
        {step===1 && <>
          <h3>Tell Your Story</h3>
          <label>Name or alias<input value={form.name} onChange={e=>set('name',e.target.value)} placeholder="What should we call you?"/></label>
          <p className="muted">Your community decides which emergency/resource doors pop up first. Founder Charles lives in Lewiston, ME and is from Erie, PA — set yours, hometown vs current is your choice.</p>
          <CommunityPicker community={community} setCommunity={setCommunity} compact/>
          <label>I am joining as
            <select value={form.status} onChange={e=>set('status',e.target.value)}>
              {['Community member','Returning citizen','On a facility tablet','Family member','Mentor','Employer / Partner','Student'].map(s=><option key={s}>{s}</option>)}
            </select></label>
          <label>My first goal / floor
            <select value={form.goal} onChange={e=>set('goal',e.target.value)}>
              {FLOORS.map(f=><option key={f.id} value={f.id}>{f.label} — {f.title}</option>)}
            </select></label>
          <p className="muted">Intake is saved on this device today. Account sync (profiles) is built and awaiting activation — we will say so plainly until it is live. Never enter SSN, DOB, or bank details here.</p>
          <button className="btn amber" onClick={()=>setStep(2)}>Continue to Avatar →</button>
        </>}
        {step===2 && <>
          <h3>Build Your Resident</h3>
          <AvatarCreator avatar={avatar} setAvatar={setAvatar}/>
          <div className="row"><button className="btn outline" onClick={()=>setStep(1)}>← Back</button>
          <button className="btn amber" onClick={()=>setStep(3)}>Review →</button></div>
        </>}
        {step===3 && <>
          <h3>Review &amp; Routing</h3>
          <div className="avatar-preview"><AvatarSVG a={avatar} size={90}/></div>
          <ul className="highlights">
            <li>👤 {form.name||avatar.name||'Resident'} — {form.status}</li>
            <li>📍 {communityLabel(community)}</li>
            <li>{floor.icon} First stop: {floor.label} — {floor.title}</li>
          </ul>
          <p className="muted">{user?`Signed in as ${user.email}. Profile sync to your account activates with the profiles launch; until then this device holds your intake/avatar.`:'Saved on this device. Create an account below so we can sync your profile when account profiles launch.'}</p>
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
  const [avatar,setAvatar]=useState(()=>load('idb-avatar2',DEFAULT_AVATAR));
  const [tier,setTier]=useState(()=>load('idb-tier','free'));
  const [joined,setJoined]=useState('');
  const [user,setUser]=useState(null);
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const [authMsg,setAuthMsg]=useState('');
  const [query,setQuery]=useState(''); const [region,setRegion]=useState('Near me first'); const [rcat,setRcat]=useState('All');
  const [community,setCommunity]=useState(()=>normalizeCommunity(load('idb-community',{})));
  const [heritage,setHeritage]=useState(HERITAGE[0]);
  const [scenario,setScenario]=useState(SCENARIOS[0]);
  const [candles,setCandles]=useState(()=>load('idb-candles',{}));
  const [tributes,setTributes]=useState(()=>load('idb-tributes',[
    {name:'For the ones we lost too soon', note:'Your light stays in this building.'},
    {name:'For every returning citizen', note:'Welcome home. There is a floor for you.'},
  ]));
  const [honor,setHonor]=useState({name:'',note:''});
  const [memorialMoment,setMemorialMoment]=useState(false);
  const [wait,setWait]=useState({first:'',last:'',email:'',as:'Resident',floor:FLOORS[0].id,consent:false});
  const [waitMsg,setWaitMsg]=useState('');
  const reducedMotion = typeof window!=='undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(()=>{ track('page_view',{});
    try{ if(!load('idb-memorial-optout',false) && !sessionStorage.getItem('idb-memorial-seen')){
      sessionStorage.setItem('idb-memorial-seen','1'); setMemorialMoment(true); } }catch{}
  },[]);
  useEffect(()=>{ save('idb-progress',progress); },[progress]);
  useEffect(()=>{ save('idb-candles',candles); },[candles]);
  useEffect(()=>{ save('idb-tributes',tributes); },[tributes]);
  useEffect(()=>{
    // Stripe payment-link success return: ?joined=standard|copper|gold|platinum|community|strategic|civic|founding
    // NOTE: each Stripe payment link's after-payment redirect must be set to this URL + ?joined=<tier> (see BUILD-REPORT).
    const j=new URLSearchParams(window.location.search).get('joined');
    if(j && TIER_RANK[j]!==undefined && j!=='free'){ setTier(j); save('idb-tier',j); setJoined(j); }
  },[]);
  useEffect(()=>{
    if(!supabase) return;
    supabase.auth.getSession().then(({data})=>setUser(data.session?.user||null));
    const {data:sub}=supabase.auth.onAuthStateChange((e,s)=>{ setUser(s?.user||null);
      if(e==='SIGNED_IN' && !load('idb-memorial-optout',false)) setMemorialMoment(true); });
    return ()=>sub.subscription.unsubscribe();
  },[]);

  const total=FLOORS.reduce((n,f)=>n+f.actions.length,0);
  const doneCount=Object.values(progress).reduce((n,a)=>n+a.length,0);
  const pct=Math.round(doneCount/total*100);
  const toggle=(id,i)=>setProgress(p=>{ const cur=p[id]||[]; return {...p,[id]:cur.includes(i)?cur.filter(x=>x!==i):[...cur,i]}; });
  const floors=filter==='All 12 Levels'?FLOORS:FLOORS.filter(f=>f.cat===filter);
  const resources=sortResources(ALL_RESOURCES.filter(r=>{
    const scopeOk = region==='All communities' ? true
      : region==='Nationwide' ? (r.serviceArea==='nationwide'||r.state==='US')
      : true; // Near me first: show all, sorted local>state>nationwide>home examples>other
    return scopeOk&&(rcat==='All'||r.cat===rcat)&&(r.name+r.desc+r.cat+(r.city||'')+(r.state||'')).toLowerCase().includes(query.toLowerCase());
  }), community);
  const goJoin=()=>{ setSelected(null); document.getElementById('join')?.scrollIntoView({behavior:reducedMotion?'auto':'smooth'}); };

  async function auth(mode){
    if(!supabase){ setAuthMsg('Sign-in is not configured on this copy of the site yet.'); return; }
    if(mode==='reset'){
      if(!email){ setAuthMsg('Enter your email first, then tap Forgot password.'); return; }
      const {error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:window.location.origin+window.location.pathname});
      setAuthMsg(error?'Could not send reset email. Check the address and try again.':'Password reset email sent — check your inbox (and spam).');
      return;
    }
    const fn=mode==='up'?supabase.auth.signUp.bind(supabase.auth):supabase.auth.signInWithPassword.bind(supabase.auth);
    const {error}=await fn({email,password});
    setAuthMsg(error?(mode==='in'?'Sign-in failed. Check email/password, or use Forgot password.':'Could not create account. Try a different email or a stronger password.'):(mode==='up'?'Check your email to confirm your account, then sign in.':'Welcome back to the building!'));
  }
  async function joinList(e){
    e.preventDefault();
    if(!wait.consent){ setWaitMsg('Please check the consent box so we may email you building updates.'); return; }
    const entry={...wait, created_at:new Date().toISOString()};
    const local=load('idb-waitlist',[]); save('idb-waitlist',[...local,entry]);
    if(supabase){
      const {error}=await supabase.from('waitlist').insert([{first_name:wait.first,last_name:wait.last,email:wait.email,joining_as:wait.as,floor_interest:wait.floor}]);
      setWaitMsg(error?'You’re on the founding list (saved on this device — sync pending).':'You’re on the founding list. Welcome to the building! 🏙️');
    } else setWaitMsg('You’re on the founding list (saved on this device).');
  }

  return (
  <div className="page" style={{backgroundImage:`linear-gradient(rgba(5,5,8,.86),rgba(5,5,8,.94) 55%,rgba(5,5,8,.98)),url(${BG_IMAGE})`}}>
    <div className="crisis-banner" role="region" aria-label="Crisis help">
      🆘 In crisis? Call/text <a href="tel:988">988</a> · Text HOME to <a href="sms:741741">741741</a> · Dial <a href="tel:211">211</a> for local help{crisisFor(community).line?<> · {crisisFor(community).line.name} <a href={'tel:'+crisisFor(community).line.tel}>{crisisFor(community).line.phone}</a></>:''} · Emergency help is free and local to you.
    </div>
    {memorialMoment && <MemorialMoment onClose={()=>setMemorialMoment(false)} onEnter={()=>{setMemorialMoment(false); enterWithAudio();}}/>}
    <AudioControls/>
    <header className="header">
      <a className="brand" href="#top" aria-label="In Da Building — Rise Floor by Floor, home">
        <img className="brand-logo" src={BRAND_LOGO} alt="In Da Building neon logo — Rise Floor by Floor"/>
        <span className="brand-text"><strong>IN DA BUILDING</strong><small>RISE FLOOR BY FLOOR</small></span></a>
      <div className="header-actions">
        <button className="btn amber small" onClick={()=>setIntake(true)}>INTAKE</button>
        <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>☰</button>
      </div>
      {menu && <nav className="menu" aria-label="Site">
        {NAV.map(([label,href])=><a key={href} href={href} onClick={()=>setMenu(false)}>{label}</a>)}
        <a href="#building" onClick={()=>setMenu(false)}>Walk the Building</a>
        <a href="#outside" onClick={()=>setMenu(false)}>Outside Da Building</a>
        <a href="#rooftop" onClick={()=>setMenu(false)}>🌙 Rooftop — Floor 12</a>
        <a href="#mc-studio" onClick={()=>setMenu(false)}>MC Studio — Floor 05</a>
        <a href="#memorials" onClick={()=>setMenu(false)}>Memorial Sanctuary</a>
        <a href="#legacy-rooms" onClick={()=>setMenu(false)}>Legacy Rooms</a>
        <a href="#xp-ladder" onClick={()=>setMenu(false)}>XP Ladder</a>
        <a href="#tenant-doors" onClick={()=>setMenu(false)}>Tenant Doors — Claim Yours</a>
        <a href="#mello-corridor" onClick={()=>setMenu(false)}>Mello's Corridor</a>
        <a href="#seasons" onClick={()=>setMenu(false)}>🌦️ Seasons & Holidays</a>
        <a href="#mall" onClick={()=>setMenu(false)}>🛍️ Global Vendor Mall</a>
        <a href="#legal-recovery" onClick={()=>setMenu(false)}>⚖️ Legal & Recovery</a>
        <a href="#grants-civic" onClick={()=>setMenu(false)}>🏛️ Grants, Housing & Civic</a>
        <a href="#library" onClick={()=>setMenu(false)}>📚 Learning Library</a>
        <a href="#global" onClick={()=>setMenu(false)}>🌍 Global Cities</a>
        <button className="btn amber" onClick={()=>{setMenu(false);setIntake(true);}}>JOIN THE BUILDING</button>
      </nav>}
    </header>

    <main id="top">
      {joined && <section className="section"><article className="card success-card" role="status">
        <h2>🎉 Welcome to the building, {TIER_LABEL[joined]} member!</h2>
        <p>Your clearance is set on this device. Create/sign in to your account below with the same email you paid with so we can match your membership. Receipts and billing come from Stripe — see <a className="contact" href="#refund">how to manage or cancel</a>.</p>
        <a className="btn amber" href="#building">🛗 Ride the Elevator</a>
      </article></section>}
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow amber-text">WELCOME TO</p>
          <h1>IN DA<br/>BUILDING</h1>
          <p className="lede">A digital skyscraper of opportunities for everyone, everywhere — rooted in Lewiston, Maine, open nationwide, including reentry and facility tablets.</p>
          <div className="badges"><span>🌎 Universal nationwide access</span><span>🏢 12 interactive floors</span><span>🆘 Emergency help free</span></div>
          <div className="row wrap">
            <button className="btn amber big" onClick={()=>setIntake(true)}>START INTAKE &amp; AVATAR</button>
            <a className="btn outline big" href="#building">🛗 WALK THE BUILDING</a>
            <a className="btn outline big" href="#outside">🌃 OUTSIDE DA BUILDING</a>
            <a className="btn outline big" href="#rooftop">🌙 THE ROOFTOP</a>
            <a className="btn outline big" href="#mall">🛍️ VENDOR MALL</a>
            <a className="btn outline big" href="#library">📚 LEARNING LIBRARY</a>
            <a className="btn outline big" href="#mc-studio">MC STUDIO</a>
            <a className="btn outline big" href="#legacy-rooms">LEGACY ROOMS</a>
            <a className="btn outline big" href="#xp-ladder">XP LADDER</a>
            <a className="btn outline big" href="#tenant-doors">TENANT DOORS</a>
            <a className="btn outline big" href="#mello-corridor">MELLO'S CORRIDOR</a>
            <a className="btn outline big" href="#join">GET STARTED — FREE LIST</a>
          </div>
          <div className="climb"><span>Your climb: {doneCount}/{total} steps · {pct}% · Clearance: {TIER_LABEL[tier]}</span>
            <div className="bar"><i style={{width:pct+'%'}}/></div></div>
          {avatar.name && <p className="muted">Welcome, {avatar.name}</p>}
        </div>
        <div className="hero-visual">
          <video className="hero-img" src={HERO_VIDEO} poster={HERO_IMAGE} autoPlay={!reducedMotion} muted loop playsInline preload="metadata" aria-label="In Da Building tower at night, each floor glowing a different color with people inside"/>
          <figure className="realism-lobby"><img src={import.meta.env.BASE_URL+'media/realism-lobby.jpg'} alt="Real people inside the In Da Building lobby — glass elevators, gold light, every door open" loading="lazy"/><figcaption>Real people. Real doors. Rise floor by floor.</figcaption></figure>
          <Tower onPick={setSelected} progress={progress}/>
        </div>
      </section>

      <section id="brand" className="section brand-poster" aria-label="In Da Building brand poster">
        <div className="brand-poster-grid">
          <figure className="brand-poster-art">
            <img src={BRAND_TOWER} alt="Photorealistic IN DA BUILDING tower at night, each floor glowing a different color with people inside" loading="lazy"/>
            <figcaption>Brand art provided by Charles</figcaption>
          </figure>
          <div>
            <img className="brand-poster-logo" src={BRAND_LOGO} alt="In Da Building neon logo — Rise Floor by Floor" loading="lazy"/>
            <p className="eyebrow amber-text">THE TOWER · THE PEOPLE · THE PURPOSE</p>
            <h2>Every floor lit.<br/>Everybody has a place.</h2>
            <p>Legal aid, work, education, healing, family, enterprise, AI — and a rooftop above it all where the community gathers under the moon. Inside, you work on your life. Outside, accountability answers to the building. On the roof, you remember why.</p>
            <div className="row wrap">
              <button className="btn amber" onClick={()=>setIntake(true)}>START INTAKE</button>
              <a className="btn outline" href="#rooftop">🌙 Visit the Rooftop</a>
              <a className="btn outline" href="#memorials">🕯️ Say Their Names</a>
            </div>
          </div>
        </div>
      </section>

      <section id="vision" className="section mission">
        <p className="eyebrow amber-text">OUR MISSION</p>
        <h2>Everybody has a place.<br/>Every floor an opportunity.</h2>
        <p>From Lewiston, Maine to every corner of the nation — one ecosystem connecting legal aid, work, education, healing, creativity, and enterprise under one virtual roof. Behind every door, a real business or resource you can call, message, or order from.</p>
        <div className="stats">
          <div><strong>12</strong><span>Floors</span></div>
          <div><strong>1</strong><span>Ecosystem</span></div>
          <div><strong>∞</strong><span>Possibilities</span></div>
        </div>
      </section>

      <section id="community" className="section">
        <p className="eyebrow amber-text">YOUR COMMUNITY</p>
        <h2>Help pops up for your community.</h2>
        <p className="muted">Showing <strong>{communityLabel(community)}</strong> first. Set where you live now and/or your hometown — hometown vs current location is your choice. Lewiston, ME and Erie, PA are founder home examples, labeled honestly.</p>
        <div className="grid two">
          <CommunityPicker community={community} setCommunity={setCommunity}/>
          <EmergencyCard community={community}/>
        </div>
      </section>

      <Building avatar={avatar} tier={tier} onOpenFloor={setSelected} community={community}/>

      <Suspense fallback={<section id="outside" className="section"><h2>🌃 Outside Da Building</h2><p className="muted">Loading the block… The <a className="contact" href="#assistance">Assistance Directory</a> works right now.</p></section>}>
        <Outside avatar={avatar}
          onEnterTower={()=>document.getElementById('building')?.scrollIntoView({behavior:reducedMotion?'auto':'smooth'})}
          onOpenFloorId={(id)=>setSelected(FLOORS.find(f=>f.id===id)||null)}/>
      </Suspense>

      <section id="floors" className="section">
        <p className="eyebrow amber-text">FLOOR DIRECTORY</p>
        <h2>EVERY FLOOR. A NEW OPPORTUNITY.</h2>
        <div className="row wrap">{FILTERS.map(f=><button key={f} aria-pressed={filter===f} className={filter===f?'pill active':'pill'} onClick={()=>setFilter(f)}>{f}</button>)}</div>
        <div className="grid">
          {floors.map(f=>(
            <article key={f.id} className="card floor-card" style={{'--c':f.color}}>
              {FLOOR_IMAGES[f.id] && <img className="floor-img" src={FLOOR_IMAGES[f.id]} alt={f.title+" inside the building"} loading="lazy"/>}
              <div className="floor-top"><span className="floor-num">{f.num}</span><span className="badge">SEEDED · RECRUITING TENANTS</span></div>
              <p className="eyebrow" style={{color:f.color}}>{f.cat}</p>
              <h3>{f.icon} {f.title}</h3>
              <p>{f.line}</p>
              <p className="muted">{(progress[f.id]||[]).length}/{f.actions.length} starter steps done · {ALL_RESOURCES.filter(r=>r.floor===f.id).length} real resources</p>
              <button className="btn outline" onClick={()=>setSelected(f)}>View Floor Details</button>
            </article>
          ))}
        </div>
      </section>

      <section id="membership" className="section">
        <p className="eyebrow amber-text">MEMBERSHIP</p>
        <h2>Emergency help is free. Membership builds the future.</h2>
        <p className="muted">Founding membership: you get the seeded building today — avatar, elevator, checklists, verified directory — and founding status as real tenants, events, and tools launch. Benefits marked “as … launch/onboard” are not live yet; we label them honestly. Cancel anytime — see <a className="contact" href="#refund">Refund &amp; Cancellation</a>.</p>
        <div className="grid">
          {MEMBERSHIPS.map(m=>(
            <article key={m.name} className="card floor-card" style={{'--c':m.color}}>
              <p className="eyebrow" style={{color:m.color}}>{m.icon} {m.name}</p>
              <p className="price">{m.price}<span>{m.per}</span></p>
              <p>{m.desc}</p>
              <ul className="highlights">{m.features.map(f=><li key={f}>✦ {f}</li>)}</ul>
              <a className="btn amber" href={m.link||'#assistance'} onClick={()=>track('join_click',{tier:m.tier})}>{m.price==='FREE'?'Get Emergency Help':'Join '+m.name}</a>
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
              <a className="btn outline" href={p.link||'#join'} onClick={()=>track('join_click',{tier:p.tier})}>Start Partnership</a>
            </article>
          ))}
        </div>
        <p className="muted">Payments are processed by Stripe. In Da Building never sees or stores your full card number. Tenant orders are paid to the tenant’s own Stripe link, labeled at checkout.</p>
      </section>

      <section id="suites" className="section">
        <p className="eyebrow amber-text">BUSINESS SUITES</p>
        <h2>Your virtual suite in the tower.</h2>
        <img className="banner-img" src={SUITES_IMAGE} alt="Business suites inside the tower" loading="lazy"/>
        <ul className="highlights cols">{SUITE_BENEFITS.map(b=><li key={b}>✦ {b}</li>)}</ul>
        <div className="grid">
          {SUITES.map(s=><article key={s.name} className="card"><h3>🏢 {s.name}</h3><p>{s.desc}</p><span className="badge">RECRUITING</span></article>)}
        </div>
        <p className="muted">Local business? Claim a door: residents enter your office, send inquiries, place orders through your own payment link, or tap-to-call and step into the real world.</p>
        <a className="btn amber" href="#join">Claim Your Door — Talk to Us</a>
      </section>

      <section id="assistance" className="section">
        <p className="eyebrow amber-text">ASSISTANCE DIRECTORY</p>
        <h2>Help, organized by floor and your community.</h2>
        <p className="muted">Sorted for <strong>{communityLabel(community)}</strong>: your community/state first, then nationwide locators, then founder home examples (Lewiston/Erie) labeled as examples. Verified 2026-12-21; verify hours/eligibility. If a number fails, dial <a className="contact" href="tel:211">211</a>.</p>
        <input className="search" placeholder="Search resources…" aria-label="Search resources" value={query} onChange={e=>setQuery(e.target.value)}/>
        <div className="row wrap">{REGIONS.map(r=><button key={r} aria-pressed={region===r} className={region===r?'pill active':'pill'} onClick={()=>setRegion(r)}>{r}</button>)}</div>
        <div className="row wrap">{RCATS.map(c=><button key={c} aria-pressed={rcat===c} className={rcat===c?'pill active':'pill'} onClick={()=>setRcat(c)}>{c}</button>)}</div>
        <div className="grid">
          {resources.map(r=>{ const tel=telHref(r); const fl=FLOORS.find(f=>f.id===r.floor); return <article key={r.name} className="card">
            <p className="eyebrow amber-text">{r.cat} · {resourceBadge(r,community)}{r.city?` · ${r.city}, ${r.state}`:r.state&&r.state!=='US'?` · ${r.state}`:''}{fl?` · ${fl.label}`:''}</p><h3>{r.name}</h3><p>{r.desc}</p>
            {tel?<p><a className="contact" href={tel}>📞 {r.contact}</a></p>:<p className="contact">{r.contact}</p>}
            {r.url && <p><a className="contact" href={r.url} target="_blank" rel="noreferrer" onClick={()=>track('resource_click',{floor:r.floor,resource:r.name})}>Website ↗</a></p>}
          </article>; })}
          {resources.length===0 && <p className="muted">No resources match — try another search, or dial <a className="contact" href="tel:211">211</a> for local help.</p>}
        </div>
      </section>

      <section className="section"><div className="grid two">
        <ResourceSubmitForm community={community}/>
        <EmergencyCard community={community}/>
      </div></section>

      <section id="heritage" className="section">
        <p className="eyebrow amber-text">HERITAGE</p>
        <h2>Rooted in Maine. Built for everywhere.</h2>
        <div className="row wrap">{HERITAGE.map(h=><button key={h.id} aria-pressed={heritage.id===h.id} className={heritage.id===h.id?'pill active':'pill'} onClick={()=>setHeritage(h)}>{h.tab}</button>)}</div>
        <img className="banner-img" src={HERITAGE_IMAGE} alt="Lewiston Maine mills and canal at golden hour" loading="lazy"/>
        <article className="card heritage"><h3>🏛️ {heritage.title}</h3><p>{heritage.body}</p></article>
      </section>

      <section id="accountability" className="section">
        <p className="eyebrow amber-text">ACCOUNTABILITY</p>
        <h2>OUTSIDEDABUILDING</h2>
        <p className="muted">A street accountability simulator — see the heat, choose the building.</p>
        <div className="row wrap">{SCENARIOS.map(s=><button key={s.id} aria-pressed={scenario.id===s.id} className={scenario.id===s.id?'pill active':'pill'} onClick={()=>setScenario(s)}>{s.label}</button>)}</div>
        <article className="card">
          <p className="heat" aria-label={`Heat ${scenario.heat} of 5`}>{'⭐'.repeat(scenario.heat)}{'☆'.repeat(5-scenario.heat)} <span>Heat {scenario.heat}/5</span></p>
          <p>{scenario.text}</p>
          <button className="btn amber" onClick={()=>setIntake(true)}>Choose the Building</button>
        </article>

      </section>

      <Suspense fallback={<section id="mc-studio" className="section"><h2>MC Studio</h2><p className="muted">Loading the studio…</p></section>}><MCStudio/></Suspense>

      <Memorials tier={tier}/>

      <Suspense fallback={<section id="legacy-rooms" className="section"><h2>Legacy Rooms</h2><p className="muted">Opening the rooms…</p></section>}><LegacyRooms/></Suspense>

      <Suspense fallback={<section id="xp-ladder" className="section"><h2>XP Ladder</h2><p className="muted">Raising the ladder…</p></section>}><XPLadder/></Suspense>

      <Suspense fallback={<section id="mello-art-floor" className="section"><h2>Mello's Corridor</h2><p className="muted">Opening her corridor…</p></section>}><MelloCorridor/></Suspense>

      <Suspense fallback={<section id="tenant-doors" className="section"><h2>Tenant Doors</h2><p className="muted">Opening the doors…</p></section>}><TenantDoors/></Suspense>

      <Rooftop avatar={avatar}/>

      <Suspense fallback={<section id="seasons" className="section"><h2>🌦️ Seasons, Mall, Legal, Recovery, Civic, Library…</h2><p className="muted">Loading the mega floors… Emergency help above works right now: 988 · 211 · SAMHSA 1-800-662-4357.</p></section>}>
        <Mega community={community}/>
      </Suspense>

      <section className="section">
        <p className="eyebrow amber-text">UNIVERSAL ACCESS</p>
        <h2>OPEN TO EVERYONE. WHEREVER YOU ARE.</h2>
        <div className="grid">
          <article className="card"><h3>📱 Any Device</h3><p>Phone, tablet, or computer — the building fits in your pocket.</p></article>
          <article className="card"><h3>🏛️ Reentry &amp; Facility Tablets</h3><p>Built for reentry navigation and course pathways. Inside-facility access depends on each facility’s approved tablet program — we never promise access or credits a facility/college has not approved.</p></article>
          <article className="card"><h3>🌎 Nationwide</h3><p>Rooted in Lewiston, Maine — open to every state and every story.</p></article>
        </div>
      </section>

      <section className="section account" id="account">
        <p className="eyebrow amber-text">YOUR ACCOUNT</p>
        <h2>🔐 Resident Login</h2>
        {!supabaseConfigured && <p className="muted">Sign-in is not configured on this copy of the site yet.</p>}
        {user ? <>
          <p>Signed in as <strong>{user.email}</strong> · Clearance: {TIER_LABEL[tier]}</p>
          <AvatarCreator avatar={avatar} setAvatar={setAvatar}/>
          <div className="row wrap">
            <button className="btn outline" onClick={()=>supabase.auth.signOut()}>Sign out</button>
            <a className="btn outline" href="#refund">Manage / cancel membership</a>
          </div>
        </> : <>
          <label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/></label>
          <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password"/></label>
          <div className="row wrap"><button className="btn amber" onClick={()=>auth('in')}>Sign in</button>
          <button className="btn outline" onClick={()=>auth('up')}>Create account</button>
          <button className="btn outline" onClick={()=>auth('reset')}>Forgot password</button></div>
          <p className="muted">Use the same email you paid with so we can match your membership. Intake/avatar/checklists currently save on this device; account profile sync activates with the profiles launch.</p>
        </>}
        {authMsg && <p className="muted" role="status">{authMsg}</p>}
      </section>

      <section id="join" className="section">
        <span id="waitlist" aria-hidden="true"></span>
        <p className="eyebrow amber-text">GET STARTED</p>
        <h2>Membership is live. Join the founding list free.</h2>
        <p className="muted">Paid membership is open above. This free list gets building updates, event invites, tenant openings, and founding offers. No spam; unsubscribe anytime by replying to any email.</p>
        <div className="grid two">
          <form className="card form" onSubmit={joinList}>
            <label>First name<input required value={wait.first} onChange={e=>setWait({...wait,first:e.target.value})}/></label>
            <label>Last name<input required value={wait.last} onChange={e=>setWait({...wait,last:e.target.value})}/></label>
            <label>Email<input type="email" required value={wait.email} onChange={e=>setWait({...wait,email:e.target.value})}/></label>
            <label>Joining as
              <select value={wait.as} onChange={e=>setWait({...wait,as:e.target.value})}>
                {['Resident','Returning citizen','Family member','Mentor','Employer','Local business / Tenant','Partner / Sponsor','Agency / Nonprofit'].map(s=><option key={s}>{s}</option>)}
              </select></label>
            <label>Floor interest
              <select value={wait.floor} onChange={e=>setWait({...wait,floor:e.target.value})}>
                {FLOORS.map(f=><option key={f.id} value={f.id}>{f.label} — {f.title}</option>)}
              </select></label>
            <label className="check-inline"><input type="checkbox" checked={wait.consent} onChange={e=>setWait({...wait,consent:e.target.checked})}/> Email me building updates and event invites. I can unsubscribe anytime.</label>
            <button className="btn amber big">JOIN THE FOUNDING LIST — FREE</button>
            {waitMsg && <p className="success" role="status">{waitMsg}</p>}
          </form>
          <article className="card partner">
            <h3>🤝 Partner With the Building</h3>
            <p>Employers, agencies, sponsors, mentors, and local businesses: claim a door, fund a floor, or bring your services to residents nationwide — including reentry communities.</p>
            <div className="row wrap"><a className="btn outline" href="#suites">Explore Business Suites</a>
            <a className="btn outline" href="#membership">Partnership Tiers</a></div>
          </article>
        </div>
      </section>

      <section id="privacy" className="section legal">
        <p className="eyebrow amber-text">LEGAL</p>
        <h2>Privacy Policy</h2>
        <article className="card">
          <p><strong>In Da Building</strong> is operated by <strong>Charles Jose Mitchell, sole proprietor, doing business as In Da Building</strong>, Lewiston, Maine. This plain-language policy explains what we collect. It is not legal advice.</p>
          <h4>What we collect</h4>
          <ul className="highlights">
            <li>Account email and password (password handled by our auth provider, Supabase — we never see it).</li>
            <li>Founding-list name, email, joining-as, and floor interest, with your consent.</li>
            <li>Intake, avatar, checklist progress, candles/tributes, and inquiries — currently saved on your device; when account profiles launch, saved to your account so they follow you.</li>
            <li>Payment is processed by Stripe. We do not receive or store full card numbers.</li>
            <li>Your community (city/state/ZIP you enter, current and/or hometown) so emergency/resource doors pop up for your community first. Manual entry is primary; optional geolocation asks permission first and precise GPS is never stored or sent.</li>
            <li>Community resource/business submissions you send for moderation (not published until verified).</li>
          </ul>
          <h4>Anonymous analytics (opt-in only)</h4>
          <p>Only if you tap “Allow anonymous analytics” do we count aggregate events — page/floor views, resource clicks, join clicks, community set — with coarse city/state you entered, floor/tier, and a random per-session ID. No precise GPS, no fingerprinting, no third-party trackers or ad pixels, and analytics data is never sold. Do Not Track / Global Privacy Control keeps analytics off. Choose “Essential only” or clear site data to opt out; essential storage (avatar, community, progress on your device) still works.</p>
          <h4>What we do not do</h4>
          <p>We do not sell personal information or analytics data. We do not show Maine (or any state) emergency numbers as if they were local to everyone — your state line pops up for your community, nationwide 988/211 work everywhere. We do not collect SSN, date of birth, or bank details in this app — never enter them here. Avatar creation uses no photo and no biometric scan. Children should use the building with a parent/guardian; we do not knowingly collect personal information from children under 13.</p>
          <h4>Sharing</h4>
          <p>When you send an inquiry to a business/resource door, your name, email, and message are shared with that business/resource so they can reply. Service providers (hosting, database/auth, payments) process data only to run the building.</p>
          <h4>Your choices</h4>
          <p>Unsubscribe from emails anytime. To access or delete your account/list information, email us at <a className="contact" href="mailto:charles@indabuildingapp.com">charles@indabuildingapp.com</a> and we will honor verified requests.</p>
          <p className="muted">Last updated December 21, 2026. We will post changes here.</p>
        </article>
      </section>

      <section id="terms" className="section legal">
        <p className="eyebrow amber-text">LEGAL</p>
        <h2>Terms of Use</h2>
        <article className="card">
          <p>By using In Da Building (Charles Jose Mitchell, sole proprietor dba In Da Building, Lewiston, Maine) you agree to these terms. Plain language; not legal advice.</p>
          <ul className="highlights">
            <li><strong>Emergency help is free</strong> and never requires membership. This app is not emergency, medical, mental-health, or legal care. In crisis call/text 988; in an emergency call 911.</li>
            <li><strong>Information, not advice.</strong> Floor content and directory listings are general information and referrals, verified on the date shown. Confirm eligibility, hours, and numbers with the provider.</li>
            <li><strong>Real tenants, honest labels.</strong> Doors marked “recruiting” do not yet have a tenant. We never claim partners, credits, degrees, jobs, or outcomes that have not been agreed or earned. College credit/degrees come only from accredited colleges; facility-tablet access only from approved facility programs.</li>
            <li><strong>Membership</strong> is a founding subscription billed by Stripe until canceled. Features marked “as … launch/onboard” are planned, not guaranteed on a date. See Refund &amp; Cancellation.</li>
            <li><strong>Conduct.</strong> No harassment, impersonation, fraud, or misuse of inquiries. Businesses must be who they say they are. We may remove listings/accounts that break these rules.</li>
            <li><strong>Your content</strong> (tributes, inquiries, profile) stays yours; you give us permission to display/route it to run the building.</li>
          </ul>
          <p className="muted">Last updated December 21, 2026.</p>
        </article>
      </section>

      <section id="refund" className="section legal">
        <p className="eyebrow amber-text">LEGAL</p>
        <h2>Refund &amp; Cancellation</h2>
        <article className="card">
          <h4>Cancel anytime</h4>
          <p>Memberships and partnerships are subscriptions billed by Stripe. To cancel: (1) open your Stripe receipt/billing email and use its manage-subscription link, or (2) email <a className="contact" href="mailto:charles@indabuildingapp.com">charles@indabuildingapp.com</a> from the email you paid with and ask us to cancel — we will cancel and confirm by email. Cancellation stops future billing; access continues to the end of the paid period unless you ask us to end it sooner.</p>
          <h4>Refunds</h4>
          <p>If you were charged in error, charged after canceling, or joined by mistake and have not used member benefits, email <a className="contact" href="mailto:charles@indabuildingapp.com">charles@indabuildingapp.com</a> within 14 days of the charge from your payment email and we will refund that charge to your original payment method. Founding/annual partnership refunds are reviewed case-by-case for unused time. Tenant orders are refunded by the tenant business under its own policy — contact the business first; tell us if they do not respond.</p>
          <h4>Free help stays free</h4>
          <p>Canceling never removes emergency help, crisis lines, or the public directory.</p>
          <p className="muted">Charles to confirm final refund window/terms before the public campaign. Last updated December 21, 2026.</p>
        </article>
      </section>
    </main>

    <footer className="footer">
      <img className="footer-logo" src={BRAND_LOGO} alt="In Da Building neon logo — Rise Floor by Floor" loading="lazy"/>
      <p className="brand-foot">IN DA BUILDING</p>
      <p className="muted">Brand art provided by Charles · Rise Floor by Floor · Changing Lives, Floor by Floor</p>
      <p>Founded by <strong>Charles Jose Mitchell</strong> · Sole proprietor dba In Da Building · Lewiston, Maine</p>
      <p className="muted">Everybody has a place. Every floor an opportunity.</p>
      <p><a className="contact" href="https://indabuildingapp.com/">indabuildingapp.com</a> · <a className="contact" href="mailto:charles@indabuildingapp.com">charles@indabuildingapp.com</a></p>
      <nav className="row wrap center" aria-label="Footer">{NAV.map(([label,href])=><a key={href} href={href}>{label}</a>)}</nav>
      <nav className="row wrap center" aria-label="Legal">
        <a href="#rooftop">Rooftop</a><a href="#privacy">Privacy</a><a href="#terms">Terms</a><a href="#refund">Refund &amp; Cancellation</a><a href="#account">Account</a>
      </nav>
      <p className="muted">In crisis call/text <a className="contact" href="tel:988">988</a> · Not legal/medical advice · © 2026 In Da Building · Lewiston, Maine · Nationwide</p>
    </footer>

    <ConsentBanner/>
    <FloorModal floor={selected} progress={progress} toggle={toggle} onClose={()=>setSelected(null)} onJoin={goJoin} community={community}/>
    <IntakeModal open={intake} onClose={()=>setIntake(false)} user={user} avatar={avatar} setAvatar={setAvatar} onDone={()=>{}} community={community} setCommunity={setCommunity}/>
  </div>
  );
}
