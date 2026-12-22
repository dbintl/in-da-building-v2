import { useEffect, useMemo, useState } from 'react';

// Memorials — every login, we remember. Erie first (founder hometown),
// then Lewiston (founder home), then Pittsburgh. Only names verified by
// reputable public sources are seeded (see MEMORIALS.md for citations).
// Families can request correction/removal; submissions are moderated.

const ERIE_IMG = import.meta.env.BASE_URL + 'media/erie-bayfront.jpg';
const MEMORIAL_IMG = import.meta.env.BASE_URL + 'media/memorial.jpg';
const BRAND_TOWER = import.meta.env.BASE_URL + 'media/brand-tower.jpg'; // Charles brand art
// Memorial pricing (Charles, 2026-12-22): plots, banners and street renames
// cost real money — OR are included free with Platinum (and Partner tiers).
// Building Bucks alone do NOT buy them. Candles/messages stay free.
// Card prices are Stripe-ready placeholders: NO live charge until Charles
// approves pricing/proceeds/legal setup and a Stripe payment link exists.
const PLATINUM_LINK = 'https://buy.stripe.com/3cI3cn5en3JTd2g7HPdUY03';
const MEMORIAL_INCLUDED_TIERS = ['platinum','community','strategic','civic','founding'];
function memorialEntitled(tierProp){
  // Entitlement placeholder: member state from App prop, saved tier, or
  // ?joined=<tier> Stripe success return. Server-side verification
  // (Stripe webhook + members table) replaces this before live sales.
  let tier = tierProp;
  if(!tier){ try{ tier = JSON.parse(localStorage.getItem('idb-tier')||'""'); }catch{ tier=''; } }
  if(!tier && typeof window!=='undefined'){ tier = new URLSearchParams(window.location.search).get('joined')||''; }
  return MEMORIAL_INCLUDED_TIERS.includes(tier);
}

export const MEMORIAL_PEOPLE = [
  // ERIE, PA
  { id:'chello', city:'erie', name:'Marchello “Chello” Woodard', age:43, date:'2025-07-02', note:'RIP Chello. Erie says his name. Father, loved, missed every day.', source:'Erie Times-News / GoErie', verified:true },
  { id:'armoni', city:'erie', name:'Armoni Cantu', age:17, date:'2024-12-17', note:'Taken after school in Erie. A young life, remembered.', source:'Erie Times-News / GoErie', verified:true },
  { id:'michelle-stone', city:'erie', name:'Michelle Stone', age:44, date:'2026-10-09', note:'Perry Street, Erie. We remember her life.', source:'Benedictine Sisters of Erie vigil', verified:true },
  { id:'angelina-stone', city:'erie', name:'Angelina Stone', age:24, date:'2026-10-09', note:'Perry Street, Erie. Mother, daughter, remembered.', source:'Benedictine Sisters of Erie vigil', verified:true },
  { id:'jonathan-stone', city:'erie', name:'Jonathan Stone', age:19, date:'2026-10-09', note:'Perry Street, Erie. We remember his life.', source:'Benedictine Sisters of Erie vigil', verified:true },
  { id:'matthew-stone-jr', city:'erie', name:'Matthew Stone Jr.', age:21, date:'2026-10-09', note:'Perry Street, Erie. We remember his life.', source:'Benedictine Sisters of Erie vigil', verified:true },
  { id:'lora-roberts', city:'erie', name:'Lora Roberts', age:37, date:'2026-10-09', note:'Perry Street, Erie. Mother of five, remembered.', source:'Benedictine Sisters of Erie vigil', verified:true },
  { id:'twila-tanner', city:'erie', name:'Twila Tanner', age:51, date:'2026-10-09', note:'Perry Street, Erie. Family friend, remembered.', source:'Benedictine Sisters of Erie vigil', verified:true },
  { id:'isiah-stone', city:'erie', name:'Isiah', age:5, date:'2026-10-09', note:'Perry Street, Erie. A child. We remember him.', source:'Benedictine Sisters of Erie vigil', verified:true },
  { id:'amarianna', city:'erie', name:'Amari’anna', age:1, date:'2026-10-09', note:'Perry Street, Erie. A baby girl. We remember her.', source:'Benedictine Sisters of Erie vigil', verified:true },
  { id:'kyrie', city:'erie', name:'Kyrie', age:null, date:'2026-10-09', note:'Perry Street, Erie. Unborn son, named by family vigil. We remember him.', source:'Benedictine Sisters of Erie vigil', verified:true },
  { id:'michael-webb', city:'erie', name:'Michael A. Webb Mendralla Jr.', age:null, date:'2025-12-02', note:'Take Back the Site vigil, W. 9th Street, Erie.', source:'Benedictines for Peace', verified:true },
  // PITTSBURGH, PA
  { id:'antwon-rose', city:'pittsburgh', name:'Antwon Rose II', age:17, date:'2018-06-19', note:'East Pittsburgh. Poet, student, son. Say his name.', source:'WESA Pittsburgh', verified:true },
  ...['Joyce Fienberg','Richard Gottfried','Rose Mallinger','Jerry Rabinowitz','Cecil Rosenthal','David Rosenthal','Bernice Simon','Sylvan Simon','Daniel Stein','Irving Younger','Melvin Wax'].map((name,i)=>({
    id:'tol-'+i, city:'pittsburgh', name, age:null, date:'2018-10-27',
    note:'Tree of Life, Squirrel Hill. May their memory be a blessing.',
    source:'Congressional Record / Pittsburgh Magazine', verified:true })),
];

const CITIES = [
  { id:'erie', label:'🕯️ Erie, PA', sub:'Founder hometown — we start here' },
  { id:'lewiston', label:'🕯️ Lewiston, ME', sub:'Founder home — community submissions open' },
  { id:'pittsburgh', label:'🕯️ Pittsburgh, PA', sub:'Outside Da Building city' },
];

const ERIE_STORES = [
  { name:'Xclusive Wear by Lee Lee', tag:'RECRUITING — invite pending', desc:'Erie clothing store, W. 18th Street. Door reserved for Lee Lee — no partnership claimed until he agrees. Share showcase with him after Netlify deploy.', icon:'👕' },
  { name:'Erie Corner Store', tag:'RECRUITING', desc:'Local tenant door — groceries, essentials, jobs board.', icon:'🏪' },
  { name:'Erie Barbershop Row', tag:'RECRUITING', desc:'Barbers, braiders, beauty — tenant doors for Erie creators.', icon:'💈' },
  { name:'Bayfront Eats', tag:'RECRUITING', desc:'Erie restaurants — order, catering, work missions.', icon:'🍽️' },
];

function load(k,f){ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):f; }catch{ return f; } }
function save(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch{} }
function fmtDate(d){ if(!d) return ''; const x=new Date(d+'T12:00:00'); return isNaN(x)?d:x.toLocaleDateString(undefined,{month:'long',day:'numeric',year:'numeric'}); }

export function MemorialMoment({ onClose, onEnter }){
  const [city,setCity]=useState('erie');
  const people=MEMORIAL_PEOPLE.filter(p=>p.city===city).slice(0,6);
  return (
    <div className="modal-backdrop memorial-moment" role="dialog" aria-modal="true" aria-label="Memorial moment">
      <div className="modal memorial-modal">
        <img className="banner-img" src={city==='erie'?ERIE_IMG:MEMORIAL_IMG} alt={city==='erie'?'Erie bayfront at dusk with memorial candles':'Memorial candles'} loading="lazy"/>
        <figure className="memorial-brand"><img src={BRAND_TOWER} alt="IN DA BUILDING tower glowing floor by floor at night" loading="lazy"/><figcaption>Every floor lit in their honor · Brand art provided by Charles</figcaption></figure>
        <p className="eyebrow amber-text">BEFORE WE BUILD · WE REMEMBER</p>
        <h2>🕯️ For the ones the streets took</h2>
        <p className="muted">Every login, every entry — we say their names first. No gameplay here. Just memory, then purpose.</p>
        <div className="row wrap">{CITIES.map(c=>(
          <button key={c.id} className={city===c.id?'pill active':'pill'} aria-pressed={city===c.id} onClick={()=>setCity(c.id)}>{c.label}</button>))}
        </div>
        {people.length? <ul className="memorial-names">{people.map(p=>(
          <li key={p.id}><span>🕯️</span> <strong>{p.name}</strong>{p.age?` · ${p.age}`:''} <small>{fmtDate(p.date)}</small></li>))}
        </ul> : <p className="muted">Lewiston names are added only with family/community verification — submit below in the Memorial Sanctuary.</p>}
        <p className="muted">Grief support: call/text <a className="contact" href="tel:988">988</a> · Text HOME to <a className="contact" href="sms:741741">741741</a> · Dial <a className="contact" href="tel:211">211</a></p>
        <div className="row wrap">
          <button className="btn amber big" onClick={onEnter}>Enter with purpose 🏙️</button>
          <a className="btn outline" href="#memorials" onClick={onClose}>Visit Memorial Sanctuary</a>
          <button className="btn outline" onClick={onClose}>Skip for now</button>
        </div>
        <label className="check-inline"><input type="checkbox" onChange={e=>save('idb-memorial-optout',e.target.checked)}/> Don’t show this at login (you can still visit anytime)</label>
      </div>
    </div>
  );
}

export default function Memorials({ tier }={}){
  const included = memorialEntitled(tier);
  const [city,setCity]=useState('erie');
  const [query,setQuery]=useState('');
  const [candles,setCandles]=useState(()=>load('idb-memorial-candles',{}));
  const [messages,setMessages]=useState(()=>load('idb-memorial-messages',{}));
  const [draft,setDraft]=useState({});
  const [remind,setRemind]=useState(()=>load('idb-memorial-remind',{}));
  const [submit,setSubmit]=useState({name:'',city:'erie',date:'',note:'',relation:'',consent:false});
  const [submitMsg,setSubmitMsg]=useState('');
  const [plot,setPlot]=useState({name:'',city:'erie',tier:'candle',street:'',banner:'',pay:'card'});
  const [plotMsg,setPlotMsg]=useState('');
  const [owned,setOwned]=useState(()=>load('idb-memorial-plots',[]));

  useEffect(()=>save('idb-memorial-candles',candles),[candles]);
  useEffect(()=>save('idb-memorial-messages',messages),[messages]);
  useEffect(()=>save('idb-memorial-remind',remind),[remind]);
  useEffect(()=>save('idb-memorial-plots',owned),[owned]);

  const people=useMemo(()=>MEMORIAL_PEOPLE.filter(p=>p.city===city &&
    p.name.toLowerCase().includes(query.toLowerCase())),[city,query]);
  const today=new Date(); const anniversaries=MEMORIAL_PEOPLE.filter(p=>{
    if(!p.date) return false; const d=new Date(p.date+'T12:00:00');
    return d.getMonth()===today.getMonth() && d.getDate()===today.getDate(); });

  const tiers={ candle:{label:'Memorial Plot',usd:'$9.99'}, banner:{label:'Banner',usd:'$29.99'}, street:{label:'Street Rename (in-game)',usd:'$99.99'} };

  function submitName(e){ e.preventDefault();
    if(!submit.consent){ setSubmitMsg('Please confirm you are family or have family permission, or this name is already publicly memorialized.'); return; }
    const list=load('idb-memorial-submissions',[]); save('idb-memorial-submissions',[...list,{...submit,at:new Date().toISOString(),status:'pending-moderation'}]);
    setSubmitMsg('Received for moderation — thank you. Names publish only after verification and family-consent check. Families may request correction or removal anytime.');
    setSubmit({name:'',city:submit.city,date:'',note:'',relation:'',consent:false});
  }
  function buyPlot(e){ e.preventDefault();
    if(!plot.name.trim()){ setPlotMsg('Enter the name to honor.'); return; }
    if(included){
      const entry={...plot,pay:'platinum-included',tierLabel:tiers[plot.tier].label,price:'Included with Platinum',at:new Date().toISOString(),status:'pending-moderation'};
      setOwned(o=>[entry,...o]);
      setPlotMsg('👑 Reserved — included free with your Platinum/Partner membership, pending moderation. Street renames apply to fictional in-game streets only.');
      return;
    }
    setPlotMsg(`Memorial plots, banners and street renames cost ${tiers[plot.tier].usd} — or are included free with Platinum membership. Card checkout is Stripe-ready but not live yet (no charge today): Charles must approve pricing, proceeds split, and legal/fiscal setup first. Building Bucks alone cannot buy plots/banners/renames; candles and messages stay free.`);
  }

  return (
    <section id="memorials" className="section memorials" data-audio-quiet="memorial-sanctuary">
      <p className="eyebrow amber-text">MEMORIAL SANCTUARY</p>
      <h2>🕯️ Say their names.</h2>
      <p className="muted">For people who fell victim to the streets — gun violence, loss, and lives cut short. Erie first, because that’s home. Then Lewiston. Then Pittsburgh. Every user who logs in meets this wall before the game. <strong>No crime gameplay near memorials. Ever.</strong></p>
      {anniversaries.length>0 && <article className="card anniversary" role="status"><h3>🕯️ Anniversary today</h3>
        {anniversaries.map(p=><p key={p.id}><strong>{p.name}</strong> — {fmtDate(p.date)} · {p.city==='erie'?'Erie, PA':'Pittsburgh, PA'}</p>)}</article>}

      <div className="row wrap" role="tablist" aria-label="Memorial city">
        {CITIES.map(c=><button key={c.id} role="tab" aria-selected={city===c.id} className={city===c.id?'pill active':'pill'} onClick={()=>setCity(c.id)}>{c.label}</button>)}
      </div>
      <p className="muted">{CITIES.find(c=>c.id===city).sub}</p>
      <img className="banner-img" src={city==='erie'?ERIE_IMG:MEMORIAL_IMG} alt={city==='erie'?'Erie Pennsylvania bayfront at dusk, memorial candle wall, State Street storefronts':'Memorial sanctuary candles'} loading="lazy"/>

      {city==='erie' && <>
        <h3 className="subhead">🌊 Erie Showcase — like Lewiston, for home</h3>
        <p className="muted">Bayfront, State Street, W. 18th — Erie doors inside Da Building. Stores below are recruiting/invite-pending; no partnership is claimed until owners agree.</p>
        <div className="grid">{ERIE_STORES.map(s=>(
          <article key={s.name} className="card"><p className="eyebrow amber-text">{s.icon} {s.tag}</p><h3>{s.name}</h3><p>{s.desc}</p></article>))}
        </div>
      </>}

      <label className="memorial-search">Search names<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search this city’s wall…"/></label>
      <div className="grid">
        {people.map(p=>(
          <article key={p.id} className="card tribute memorial-card">
            <div className="candle-flame" aria-hidden="true">🕯️</div>
            <h3>{p.name}</h3>
            <p className="muted">{p.age?`Age ${p.age} · `:''}{fmtDate(p.date)} · {p.city==='erie'?'Erie, PA':'Pittsburgh, PA'}</p>
            <p>{p.note}</p>
            <p className="muted"><small>Verified source: {p.source}. Family correction/removal honored — contact the building.</small></p>
            <div className="row wrap">
              <button className="btn outline" onClick={()=>setCandles(c=>({...c,[p.id]:(c[p.id]||0)+1}))}>🕯️ Light a candle ({candles[p.id]||0})</button>
              <label className="check-inline"><input type="checkbox" checked={!!remind[p.id]} onChange={e=>setRemind(r=>({...r,[p.id]:e.target.checked}))}/> Anniversary reminder</label>
            </div>
            {(messages[p.id]||[]).map((m,i)=><p key={i} className="memorial-msg">💬 {m}</p>)}
            <form onSubmit={e=>{e.preventDefault(); const t=(draft[p.id]||'').trim(); if(!t) return;
              setMessages(m=>({...m,[p.id]:[...(m[p.id]||[]),t+' (pending moderation)']})); setDraft(d=>({...d,[p.id]:''}));}}>
              <label>Leave a message (moderated)<input value={draft[p.id]||''} onChange={e=>setDraft(d=>({...d,[p.id]:e.target.value}))} placeholder="Rest in peace…"/></label>
              <button className="btn outline">Leave message</button>
            </form>
          </article>))}
        {people.length===0 && <article className="card"><h3>No verified names on this wall yet</h3>
          <p className="muted">{city==='lewiston'?'Lewiston names publish only with family/community verification. Submit a name below — moderation and consent first, always.':'Try another search, or submit a name for verification below.'}</p></article>}
      </div>

      <div className="grid two">
        <form className="card form" onSubmit={submitName}>
          <h3>Submit a name for the wall</h3>
          <label>Name<input required value={submit.name} onChange={e=>setSubmit({...submit,name:e.target.value})}/></label>
          <label>City<select value={submit.city} onChange={e=>setSubmit({...submit,city:e.target.value})}>
            <option value="erie">Erie, PA</option><option value="lewiston">Lewiston, ME</option><option value="pittsburgh">Pittsburgh, PA</option><option value="other">Other community</option></select></label>
          <label>Date of passing<input type="date" value={submit.date} onChange={e=>setSubmit({...submit,date:e.target.value})}/></label>
          <label>Your relationship<input value={submit.relation} onChange={e=>setSubmit({...submit,relation:e.target.value})} placeholder="Family, friend, community…"/></label>
          <label>Message / who they were<input value={submit.note} onChange={e=>setSubmit({...submit,note:e.target.value})}/></label>
          <label className="check-inline"><input type="checkbox" checked={submit.consent} onChange={e=>setSubmit({...submit,consent:e.target.checked})}/> I am family, have family permission, or this name is already publicly memorialized. I understand moderation + verification apply.</label>
          <button className="btn amber">Submit for moderation</button>
          {submitMsg && <p className="success" role="status">{submitMsg}</p>}
          <p className="muted">Families: correction or removal requests are honored — no questions, no fee.</p>
        </form>

        <form className="card form" onSubmit={buyPlot}>
          <h3>Memorial plots, banners &amp; street names</h3>
          <p><span className="badge platinum-badge">👑 PLATINUM INCLUDED</span></p>
          <p className="muted">Honor them big: a memorial plot on the wall, a banner over the block, or rename a fictional in-game street. <strong>Plots, banners and street renames cost real money — unless you have Platinum membership, where they are included free</strong> (Partner tiers included too). Building Bucks alone do not buy them. Lighting candles and leaving messages stay free for everyone. All moderated. Proceeds transparency: before real-money sales go live, Charles will publish the split for families/community fund vs building operations, with legal/fiscal review — grief is never just revenue.</p>
          {included
            ? <p className="success" role="status">👑 Your Platinum/Partner membership includes memorial plots, banners and street renames — reserve below at no extra charge.</p>
            : <p className="muted">Not Platinum yet? <a className="contact" href={PLATINUM_LINK} target="_blank" rel="noreferrer">Upgrade to Platinum ($99.99/month)</a> to include plots, banners and renames — or pay per item by card once checkout goes live.</p>}
          <label>Name to honor<input required value={plot.name} onChange={e=>setPlot({...plot,name:e.target.value})} placeholder="RIP …"/></label>
          <label>City<select value={plot.city} onChange={e=>setPlot({...plot,city:e.target.value})}>
            <option value="erie">Erie, PA</option><option value="lewiston">Lewiston, ME</option><option value="pittsburgh">Pittsburgh, PA</option></select></label>
          <label>Plot tier<select value={plot.tier} onChange={e=>setPlot({...plot,tier:e.target.value})}>
            {Object.entries(tiers).map(([k,t])=><option key={k} value={k}>{t.label} — {included?'Included with Platinum 👑':t.usd+' (card checkout not live yet)'}</option>)}</select></label>
          {plot.tier==='street' && <label>New in-game street name<input value={plot.street} onChange={e=>setPlot({...plot,street:e.target.value})} placeholder="Chello Way"/></label>}
          {plot.tier==='banner' && <label>Banner text<input value={plot.banner} onChange={e=>setPlot({...plot,banner:e.target.value})} placeholder="FOREVER IN OUR HEARTS"/></label>}
          <label>Pay with<select value={included?'platinum':plot.pay} disabled={included} onChange={e=>setPlot({...plot,pay:e.target.value})}>
            {included
              ? <option value="platinum">👑 Included with Platinum — $0</option>
              : <option value="card">Card via Stripe — {tiers[plot.tier].usd} (checkout not live yet, no charge today)</option>}
          </select></label>
          {!included && <p className="muted">Or skip per-item pricing: <a className="contact" href={PLATINUM_LINK} target="_blank" rel="noreferrer">Platinum includes plots, banners &amp; street renames</a>.</p>}
          <button className="btn amber">{included?'Reserve — included with Platinum 👑':'Reserve memorial plot'}</button>
          {plotMsg && <p className="success" role="status">{plotMsg}</p>}
          {owned.length>0 && <><h4>Your reservations (this device)</h4>
            {owned.map((o,i)=><p key={i}>🕯️ {o.name} — {o.tierLabel} · {o.city} · {o.price||''} · {o.status}{o.street?` · “${o.street}”`:''}{o.banner?` · “${o.banner}”`:''}</p>)}</>}
        </form>
      </div>
      <article className="card">
        <h3>Grief-safe, always</h3>
        <p>Skip anytime. Opt out of the login moment. Safe Mode keeps memorials and removes street crime. Support: <a className="contact" href="tel:988">988</a> · Text HOME to <a className="contact" href="sms:741741">741741</a> · <a className="contact" href="tel:211">211</a> · Erie Safe Harbor crisis <a className="contact" href="tel:+18144562014">814-456-2014</a>.</p>
      </article>
    </section>
  );
}
