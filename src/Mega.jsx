// MEGA VISION (2026-12-22, local build — NOT deployed)
// Charles: seasons/weather change the game, automatic holiday themes,
// every vendor on the planet in da building, super attorney, recovery
// pickup, grants/housing board, police station + city hall + doctors,
// Edovo-like learning library with real teachers, global cities.
// HONESTY RULE: no claimed partnerships. Mercedes-class / Pizza Hut-class /
// Uber-class / Edovo-like are CATEGORIES with invite doors marked
// RECRUITING until a real vendor signs. Forms save on-device (demo dispatch /
// intake) until backend + partner agreements go live; emergencies always
// route to real 911 / 988 / SAMHSA numbers.
import { useMemo, useState } from 'react';

const BASE = import.meta.env.BASE_URL;
function load(k,f){ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):f; }catch{ return f; } }
function save(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch{} }
function useSaved(key,init){ const [v,setV]=useState(()=>load(key,init)); const set=(n)=>{ const val=typeof n==='function'?n(v):n; setV(val); save(key,val); }; return [v,set]; }

/* ---------------- 1. Seasons, weather, holidays ---------------- */
const SEASONS={
  spring:{icon:'🌸',label:'Spring',filter:'saturate(1.15) hue-rotate(8deg) brightness(1.05)',fx:'petals',
    circumstances:['Rain showers roll through the districts — umbrellas up, deliveries take longer.','Community garden plots open on the Rooftop.','Spring-cleaning shifts pay double Respect.'],
    missions:[['🌱 Garden Crew','Plant the rooftop garden with Ms. Dee',40],['🧹 Spring Clean Block','Clear winter debris from the Hill steps',35],['☔ Rain Runner','Deliver dry clothes to intake during a shower',45]]},
  summer:{icon:'☀️',label:'Summer',filter:'saturate(1.25) brightness(1.12) contrast(1.03)',fx:'heat',
    circumstances:['Heat advisory: cooling centers open in the lobby and Healing floor.','Block parties, cookouts, and late sunsets on the Rooftop.','Hydration stations at every district marker.'],
    missions:[['🧊 Cooling Center Shift','Staff the lobby cooling center',40],['💧 Water Run','Bring water to elders on the Hill',45],['🎉 Block Party Crew','Set up the South Side cookout',50]]},
  fall:{icon:'🍂',label:'Fall',filter:'sepia(.28) saturate(1.2) hue-rotate(-12deg)',fx:'leaves',
    circumstances:['Leaves on the incline steps — watch your footing, earn on cleanup.','School-year courses and evening classes fill the Library.','Harvest donations drive at City Mart.'],
    missions:[['🍁 Leaf Crew','Clear the Oakland library steps',35],['🎒 Back-to-School Run','Deliver school supplies to Family floor',45],['🥫 Harvest Drive','Sort donations at the Strip dock',40]]},
  winter:{icon:'❄️',label:'Winter',filter:'saturate(.82) brightness(1.06) hue-rotate(10deg)',fx:'snow',
    circumstances:['Snow over Pittsburgh, Erie, and Lewiston — shovel jobs everywhere.','Warming center open all night in the lobby. Nobody turned away.','Holiday lights on every floor; memorial candles burn brighter.'],
    missions:[['⛄ Snow Shovel Shift','Shovel elders’ steps on the Hill',55],['🧣 Warming Center Host','Welcome guests, serve cocoa, keep the log',45],['🎁 Gift Run','Deliver donated gifts to Family floor',50]]},
};
function seasonFor(date,state){
  const m=date.getMonth();
  const south=['FL','TX','AZ','GA','AL','MS','LA','SC','HI','PR'].includes(state);
  if(south && (m===11||m<=1)) return 'fall'; // mild southern winter reads as fall in-game
  return m>=2&&m<=4?'spring':m>=5&&m<=7?'summer':m>=8&&m<=10?'fall':'winter';
}
function weatherFor(date,city,season){
  const seed=[...(`${date.toDateString()}${city||''}`)].reduce((a,c)=>a+c.charCodeAt(0),0);
  const table={spring:['🌦️ Passing showers','⛅ Mild & breezy','🌧️ Steady rain','🌤️ Clearing skies'],
    summer:['🥵 Heat advisory','☀️ Hot & sunny','⛈️ Afternoon storm cell','🌤️ Warm evening'],
    fall:['🍂 Crisp & windy','🌧️ Cold rain','⛅ Golden afternoon','🌫️ River fog'],
    winter:['🌨️ Snow showers','🥶 Bitter cold','❄️ Fresh snowfall','⛅ Cold & clear']};
  return table[season][seed%4];
}
function easter(year){ const a=year%19,b=Math.floor(year/100),c=year%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1; return new Date(year,mo-1,da); }
function nthWeekday(year,month,weekday,n){ const d=new Date(year,month,1); d.setDate(1+((weekday-d.getDay()+7)%7)+(n-1)*7); return d; }
function lastWeekday(year,month,weekday){ const d=new Date(year,month+1,0); d.setDate(d.getDate()-((d.getDay()-weekday+7)%7)); return d; }
// Approximate Ramadan/Eid + Hanukkah windows (moon sighting / calendar confirm).
const LUNAR={2026:{ramadan:['2026-02-18','2026-03-20'],eid:'2026-03-20',hanukkah:['2026-12-04','2026-12-12']},
             2027:{ramadan:['2027-02-08','2027-03-09'],eid:'2027-03-10',hanukkah:['2027-12-24','2028-01-01']},
             2028:{ramadan:['2028-01-28','2028-02-26'],eid:'2028-02-27',hanukkah:['2028-12-12','2028-12-20']}};
function holidaysFor(date){
  const y=date.getFullYear(), out=[];
  const add=(name,icon,start,end,theme,mission)=>out.push({name,icon,start,end,theme,mission});
  const D=(yy,mm,dd)=>new Date(yy,mm,dd);
  add('New Year','🎆',D(y,0,1),D(y,0,2),'Gold confetti, fresh-start goals wall in the lobby','Set a floor goal with your mentor');
  add('Martin Luther King Jr. Day','✊🏾',nthWeekday(y,0,1,3),nthWeekday(y,0,1,3),'Service Day — volunteer missions pay double Respect','Day of Service: clean-block crew');
  add('Black History Month','🖤',D(y,1,1),D(y,1,28),'Heritage floor spotlight, daily history readings in the Library','Read one heritage chapter, teach it back');
  add("Valentine's Day",'💘',D(y,1,14),D(y,1,14),'Rooftop date night, flower vendors in the Mall','Deliver flowers for a tenant');
  const L=LUNAR[y];
  if(L){ add('Ramadan','🌙',new Date(L.ramadan[0]),new Date(L.ramadan[1]),'Respectful quiet hours, iftar community meal at sunset (approx. dates — moon sighting confirms)','Help set the community iftar table');
    add('Eid al-Fitr','🌙',new Date(L.eid),new Date(L.eid),'Eid celebration on the Rooftop, sweets in the Food Court','Deliver Eid gift boxes');
    add('Hanukkah','🕎',new Date(L.hanukkah[0]),new Date(L.hanukkah[1]),'Menorah lighting in the lobby each night (approx. window)','Light a candle of remembrance'); }
  const e=easter(y); add('Easter','🐣',e,e,'Spring egg hunt for Family floor kids, sunrise service on the Rooftop','Hide eggs for the Family floor hunt');
  add('Juneteenth','❤️🖤💚',D(y,5,19),D(y,5,19),'Freedom Day festival — heritage, music, red foods in the Food Court','Staff the Juneteenth welcome table');
  add('Independence Day','🎇',D(y,6,4),D(y,6,4),'Fireworks over the rivers, rooftop viewing','Rooftop fireworks safety crew');
  add('Labor Day','🦺',nthWeekday(y,8,1,1),nthWeekday(y,8,1,1),'Workers honored — Workforce floor job fair','Help a resident polish a résumé');
  add('Halloween','🎃',D(y,9,31),D(y,9,31),'Safe trick-or-treat through the floors, costume contest','Hand out candy at the Family floor');
  add('Thanksgiving','🦃',nthWeekday(y,10,4,4),nthWeekday(y,10,4,4),'Community feast — nobody eats alone in Da Building','Serve the community feast');
  add('Christmas','🎄',D(y,11,24),D(y,11,25),'Tree in the lobby, gift drive, carols on the Rooftop','Deliver donated gifts');
  add('Kwanzaa','🕯️',D(y,11,26),D(y,11,31),'Kinara lighting, seven principles readings in the Library','Read one Kwanzaa principle aloud');
  return out;
}
function activeHoliday(date){
  const t=new Date(date.getFullYear(),date.getMonth(),date.getDate());
  return holidaysFor(date).find(h=>t>=new Date(h.start.getFullYear(),h.start.getMonth(),h.start.getDate())&&t<=new Date(h.end.getFullYear(),h.end.getMonth(),h.end.getDate()))||null;
}

export function Seasons({community}){
  const state=community?.current?.state||'', city=community?.current?.city||'your city';
  const [preview,setPreview]=useSaved('idb-season-preview','auto');
  const [optOut,setOptOut]=useSaved('idb-holiday-optout',false);
  const [done,setDone]=useSaved('idb-season-missions',[]);
  const now=new Date();
  const season=preview==='auto'?seasonFor(now,state):preview;
  const S=SEASONS[season];
  const holiday=optOut?null:activeHoliday(now);
  const upcoming=holidaysFor(now).filter(h=>h.end>=now).slice(0,4);
  return <section id="seasons" className="section mega-seasons">
    <p className="eyebrow amber-text">SEASONS & HOLIDAYS · LIVING WORLD</p>
    <h2>{S.icon} {S.label} in {city} — {weatherFor(now,city,season)}</h2>
    <p className="muted">The game breathes with the real calendar and your community’s climate. Weather changes circumstances, jobs, and dangers outside; holidays theme the building automatically — respectfully, with an opt-out.</p>
    <div className={`season-scene fx-${S.fx}`} role="img" aria-label={`${S.label} scene over the tower`}>
      <img src={BASE+'media/brand-tower.jpg'} alt="" loading="lazy" style={{filter:S.filter}}/>
      <div className="season-fx" aria-hidden="true">{Array.from({length:26}).map((_,i)=><i key={i} style={{left:(i*37)%100+'%',animationDelay:(i%9)*0.7+'s'}}/>)}</div>
      <div className="season-caption"><strong>{S.icon} {S.label}</strong><span>{weatherFor(now,city,season)}</span>
      {holiday&&<span className="holiday-chip">{holiday.icon} {holiday.name}: {holiday.theme}</span>}</div>
    </div>
    <div className="row wrap" role="group" aria-label="Preview a season">
      {['auto','spring','summer','fall','winter'].map(s=><button key={s} className={preview===s?'pill active':'pill'} aria-pressed={preview===s} onClick={()=>setPreview(s)}>{s==='auto'?'📅 Real date':SEASONS[s].icon+' '+SEASONS[s].label}</button>)}
      <label className="check-inline"><input type="checkbox" checked={optOut} onChange={e=>setOptOut(e.target.checked)}/> Holiday themes off (respectful opt-out)</label>
    </div>
    <div className="grid two">
      <article className="card"><h3>🌦️ Circumstances this season</h3><ul className="highlights">{S.circumstances.map(c=><li key={c}>{c}</li>)}</ul>
        <h4>Coming holidays</h4><ul className="highlights">{upcoming.map(h=><li key={h.name}>{h.icon} <strong>{h.name}</strong> — {h.theme}</li>)}</ul></article>
      <article className="card"><h3>🧭 Seasonal work & missions</h3>
        {S.missions.map(([t,d,pay])=>{ const id=season+t; const isDone=done.includes(id);
          return <div className="mega-row" key={t}><div><strong>{t}</strong><br/><span className="muted">{d} · +{pay} Respect</span></div>
          <button className="btn outline small" disabled={isDone} onClick={()=>setDone([...done,id])}>{isDone?'✅ Done':'Accept & do it'}</button></div>; })}
        {holiday&&<p className="success">{holiday.icon} Holiday mission: {holiday.mission}</p>}
      </article>
    </div>
  </section>;
}

/* ---------------- 2. Global Vendor Mall ---------------- */
const MALL=[
 {cat:'🚗 Auto Row',doors:[
   ['Luxury Auto Gallery','Mercedes-class luxury showroom — test drives, financing desk','Invite target'],
   ['Everyday Motors','Affordable cars, first-car program, trade-ins','Recruiting'],
   ['Bikes, Skates & E-Rides','Bikes, e-bikes, skates, scooters + repair','Recruiting']]},
 {cat:'🍕 Food Court',doors:[
   ['Pizza & Wings Counter','Pizza Hut-class pizza, wings, family deals','Invite target'],
   ['Local Eats Row','Lewiston / Erie / Pittsburgh local restaurants','Recruiting'],
   ['Grocery & Corner Store','Fresh food, SNAP-friendly staples','Recruiting']]},
 {cat:'🚕 Rides & Delivery',doors:[
   ['Rides Desk','Uber-class rides to work, court, doctor, intake','Invite target'],
   ['Delivery Runners','Food & package delivery jobs for residents','Recruiting'],
   ['Moving & Hauling','Move-in help for voucher lease-ups','Recruiting']]},
 {cat:'🥇 Gold & Jewelry',doors:[
   ['Gold Direct Counter','Buy gold directly from licensed dealers — spot-price board','Recruiting'],
   ['Jewelry & Repair','Chains, watches, grills, repairs, layaway','Recruiting'],
   ['Pawn & Buy-Back (Fair)','Transparent buy-back, no predatory terms','Recruiting']]},
 {cat:'👟 Sneakers & Clothes',doors:[
   ['Sneaker Vault','Popular sneakers, release calendar, layaway','Recruiting'],
   ['Xclusive Wear by Lee Lee','Erie showcase door — invite pending with Lee Lee','Invite pending'],
   ['Workwear & Uniforms','Boots, scrubs, interview outfits','Recruiting']]},
 {cat:'💊 Pharmacy & Care',doors:[
   ['Pharmacy Counter','Prescriptions, OTC, delivery to your floor','Recruiting'],
   ['Barber & Beauty Row','Cuts, braids, nails — book in the building','Recruiting'],
   ['Electronics & Phones','Phones, tablets, repair, lifeline help','Recruiting']]},
];
function MegaForm({title,fields,button,note,storageKey}){
  const [form,setForm]=useState({}); const [msg,setMsg]=useState('');
  const submit=e=>{ e.preventDefault(); const all=load(storageKey,[]); save(storageKey,[...all,{...form,at:new Date().toISOString(),status:'pending'}]);
    setMsg('Received and saved on this device for the building team. A real partner/staff follow-up activates when that door is staffed — nothing here is a confirmed appointment, order, or dispatch yet.'); setForm({}); };
  return <form className="card form" onSubmit={submit}><h3>{title}</h3>
    {fields.map(f=>f.type==='select'
      ? <label key={f.k}>{f.label}<select required={f.req} value={form[f.k]||''} onChange={e=>setForm({...form,[f.k]:e.target.value})}><option value="">Select…</option>{f.options.map(o=><option key={o}>{o}</option>)}</select></label>
      : f.type==='textarea'
      ? <label key={f.k}>{f.label}<textarea rows="3" required={f.req} value={form[f.k]||''} onChange={e=>setForm({...form,[f.k]:e.target.value})} placeholder={f.ph||''}/></label>
      : <label key={f.k}>{f.label}<input type={f.type||'text'} required={f.req} value={form[f.k]||''} onChange={e=>setForm({...form,[f.k]:e.target.value})} placeholder={f.ph||''}/></label>)}
    <button className="btn amber">{button}</button>
    {note&&<p className="muted">{note}</p>}
    {msg&&<p className="success" role="status">{msg}</p>}
  </form>;
}
export function VendorMall(){
  const [cat,setCat]=useState(MALL[0].cat); const [door,setDoor]=useState(null);
  const group=MALL.find(g=>g.cat===cat);
  return <section id="mall" className="section">
    <p className="eyebrow amber-text">GLOBAL VENDOR MALL · EVERY VENDOR ON THE PLANET</p>
    <h2>🛍️ Shop from Da Building.</h2>
    <p className="muted">Mercedes-class cars, pizza, rides, gold direct from dealers, sneakers, groceries — every category gets a door. <strong>Honest status:</strong> doors marked Recruiting / Invite target are not partners yet. No brand is claimed until they sign; residents never pay a door that isn’t real.</p>
    <div className="row wrap">{MALL.map(g=><button key={g.cat} className={cat===g.cat?'pill active':'pill'} aria-pressed={cat===g.cat} onClick={()=>{setCat(g.cat);setDoor(null);}}>{g.cat}</button>)}</div>
    <div className="grid">{group.doors.map(([name,desc,status])=>
      <article className="card vendor-door" key={name}><span className="badge">{status}</span><h3>{name}</h3><p className="muted">{desc}</p>
      <div className="row wrap"><button className="btn outline small" onClick={()=>setDoor(name)}>🚪 Knock on this door</button>
      <a className="btn outline small" href="#vendor-onboarding">Tenant onboarding</a></div></article>)}
    </div>
    {door&&<MegaForm key={door} storageKey="idb-vendor-inquiries" title={`🚪 ${door} — inquiry / order request`} button="Send inquiry"
      note="Door template: inquiry, order request, tap-to-call and website activate with the signed tenant’s real phone/link. Commission model: tenant keeps their checkout; building earns referral rent/commission — tenant money never runs through a resident’s account."
      fields={[{k:'name',label:'Your name',req:1},{k:'contact',label:'Phone or email',req:1},{k:'want',label:'What do you want?',type:'textarea',req:1,ph:'Item, service, budget, delivery to which floor/city…'}]}/>}
    <div id="vendor-onboarding" className="grid two">
      <article className="card"><h3>🏪 Tenant onboarding</h3><ul className="highlights">
        <li>Door rent tiers: micro-door → Community → Strategic → Anchor (see Partnerships)</li>
        <li>Your checkout, your phone, your orders — building sends foot traffic</li>
        <li>Resident jobs board: hire runners, staff, promoters from the building</li>
        <li>Local first: Lewiston, Erie, Pittsburgh businesses get founding doors</li></ul></article>
      <MegaForm storageKey="idb-vendor-onboarding" title="Apply for a vendor door" button="Apply for a door"
        fields={[{k:'biz',label:'Business name',req:1},{k:'cat',label:'Category',type:'select',req:1,options:MALL.map(g=>g.cat)},{k:'city',label:'City / cities served',req:1},{k:'contact',label:'Owner email/phone',req:1},{k:'offer',label:'What will you sell/do in Da Building?',type:'textarea',req:1}]}/>
    </div>
  </section>;
}

/* ---------------- 3+4. Legal + Recovery ---------------- */
export function LegalRecovery({community}){
  const place=community?.current?.city?`${community.current.city}, ${community.current.state}`:'your community';
  return <section id="legal-recovery" className="section" data-audio-quiet="legal-recovery-crisis">
    <p className="eyebrow amber-text">SUPER ATTORNEY · RECOVERY PICKUP</p>
    <h2>⚖️ Legal battles & 🆘 recovery — help that comes to you.</h2>
    <div className="grid two">
      <div>
        <article className="card"><h3>⚖️ Super Attorney Legal Center</h3>
        <p className="muted">Confidential intake for legal battles: housing/eviction, criminal defense referrals, record clearing, family, benefits appeals, civil rights, personal injury, immigration referrals. Legal-aid doors stay free; private attorneys join as contracted marketplace doors.</p>
        <p className="muted"><strong>Disclaimer:</strong> In Da Building is not a law firm and this is not legal advice. No attorney-client relationship until a licensed attorney accepts your case.</p></article>
        <MegaForm storageKey="idb-legal-intakes" title="Confidential legal intake" button="Submit confidential intake"
          note="Saved on this device in this demo build. Do not enter case numbers, SSNs, or documents until secure intake is live."
          fields={[{k:'name',label:'Name (or “confidential”)',req:1},{k:'contact',label:'Safe phone/email',req:1},
            {k:'type',label:'Case type',type:'select',req:1,options:['Housing / eviction','Criminal / reentry','Record clearing','Family / custody','Benefits appeal','Civil rights','Personal injury','Immigration referral','Other']},
            {k:'urgency',label:'Urgency',type:'select',req:1,options:['Court date within 7 days','Within 30 days','No date yet']},
            {k:'story',label:'What happened? (brief)',type:'textarea',req:1}]}/>
        <MegaForm storageKey="idb-attorney-signups" title="Attorneys: contract with Da Building" button="Apply as contract attorney"
          fields={[{k:'name',label:'Attorney / firm',req:1},{k:'bar',label:'Bar state(s)',req:1},{k:'areas',label:'Practice areas',req:1},{k:'contact',label:'Email/phone',req:1},
            {k:'model',label:'Model',type:'select',options:['Legal-aid partner','Reduced-fee panel','Private marketplace door','Pro bono clinics']}]}/>
      </div>
      <div>
        <article className="card emergency-card"><h3>🆘 Recovery Pickup — {place}</h3>
        <p>Ready for rehab? One tap starts help. Real help first:</p>
        <ul className="highlights">
          <li><strong>Overdose / danger:</strong> <a className="contact" href="tel:911">Call 911</a> · Naloxone if available</li>
          <li><strong>SAMHSA National Helpline (24/7, free, confidential):</strong> <a className="contact" href="tel:+18006624357">1-800-662-4357</a></li>
          <li><strong>Crisis:</strong> <a className="contact" href="tel:988">Call/text 988</a> · Text HOME to <a className="contact" href="sms:741741">741741</a></li>
          <li><strong>Local treatment & beds:</strong> dial <a className="contact" href="tel:211">211</a> in {place}</li>
        </ul>
        <p className="muted">Recovery-center doors (detox, residential, outpatient, peer coaches) are Recruiting — pickup dispatch below is a simulated request until a center signs and staffs it. Never wait on the app in an emergency.</p></article>
        <MegaForm storageKey="idb-recovery-pickups" title="Request a recovery pickup (simulated dispatch)" button="Request pickup"
          note="Demo dispatch: request saves on this device with a status timeline. For real pickup today call SAMHSA / 211 above."
          fields={[{k:'name',label:'First name or nickname',req:1},{k:'contact',label:'Safe callback number',req:1},
            {k:'where',label:'Pickup area (neighborhood, not exact address)',req:1},
            {k:'need',label:'What do you need?',type:'select',req:1,options:['Detox','Residential rehab','Outpatient','Peer recovery coach','Meeting tonight','Not sure — talk to me']},
            {k:'when',label:'When?',type:'select',options:['Right now','Today','Tomorrow','This week']}]}/>
        <MegaForm storageKey="idb-recovery-partners" title="Recovery centers & peer coaches: open a door" button="Open a recovery door"
          fields={[{k:'org',label:'Center / coach name',req:1},{k:'city',label:'City served',req:1},{k:'contact',label:'Intake phone/email',req:1},
            {k:'services',label:'Services',type:'textarea',req:1,ph:'Detox, beds, outpatient, peer support, transport…'}]}/>
      </div>
    </div>
  </section>;
}

/* ---------------- 5+6. Grants/Housing + Civic ---------------- */
const OPEN_BOARD=[
 ['Lewiston Business Opportunity Grant','Lewiston, ME','Up to $40k reimbursable / $15k new-business track — staff-first fit check','Workshop Jan 12, 2027 · deadlines Jan 13–Apr 7 (verify)','Sole proprietors / small business','https://www.lewistonmaine.gov'],
 ['Maine Community Foundation — Community Building','Maine','Up to $10k','Feb 16 cycle (verify year)','Nonprofit / fiscal sponsor required','https://www.mainecf.org'],
 ['Lewiston CDBG','Lewiston, ME','Community development grants','Mandatory sessions Jan 6–7, 2027 (verify)','Nonprofit / public lead','https://www.lewistonmaine.gov'],
 ['NVME Marketing Mini-Grant','Maine','Up to $1k','Jan 15, noon (verify)','Small business with recent sales','https://www.newventuresmaine.org'],
 ['Grants.gov — federal opportunities','Nationwide','Search all federal grants','Rolling','Varies by program','https://www.grants.gov'],
 ['Benefits.gov — benefit finder','Nationwide','SNAP, housing, energy, disability screening','Always open','Individuals / families','https://www.benefits.gov'],
 ['HUD Housing Choice Voucher / public housing','Nationwide','Voucher + public housing locators','Waitlists vary','Income-eligible households','https://www.hud.gov'],
 ['MaineHousing programs','Maine','Rental, homebuyer, energy assistance','Rolling','Maine residents','https://www.mainehousing.org'],
 ['Housing Authority of the City of Erie','Erie, PA','Public housing + vouchers','Waitlists vary','Erie residents','https://www.hace.org'],
 ['Housing Authority of the City of Pittsburgh','Pittsburgh, PA','Public housing + vouchers','Waitlists vary','Pittsburgh residents','https://hacp.org'],
];
export function GrantsCivic(){
  const [who,setWho]=useState(''); const [where,setWhere]=useState('');
  const rows=OPEN_BOARD.filter(r=>(!where||r[1].toLowerCase().includes(where.toLowerCase())||r[1]==='Nationwide'));
  return <section id="grants-civic" className="section">
    <p className="eyebrow amber-text">OPEN BOARD · CIVIC DISTRICT</p>
    <h2>💰 See what’s open. 🏛️ Walk into City Hall.</h2>
    <div className="grid two">
      <article className="card"><h3>📋 Grants & Housing — Open Board</h3>
        <p className="muted">Seeded verified programs for Lewiston, Erie, Pittsburgh, and nationwide. Always verify deadline/eligibility on the official page before applying — dates move.</p>
        <div className="row wrap">
          <label>I am a…<select value={who} onChange={e=>setWho(e.target.value)}><option value="">Anyone</option>{['Individual','Sole proprietor','Nonprofit','Small business'].map(o=><option key={o}>{o}</option>)}</select></label>
          <label>Where<select value={where} onChange={e=>setWhere(e.target.value)}><option value="">Everywhere</option>{['Lewiston','Maine','Erie','Pittsburgh','Nationwide'].map(o=><option key={o}>{o}</option>)}</select></label>
        </div>
        {rows.map(r=><div className="mega-row" key={r[0]}><div><strong>{r[0]}</strong> <span className="badge">{r[1]}</span><br/>
          <span className="muted">{r[2]} · {r[3]} · {r[4]}{who&&!r[4].toLowerCase().includes(who.toLowerCase().split(' ')[0])?' · check fit':''}</span></div>
          <a className="btn outline small" href={r[5]} target="_blank" rel="noreferrer">Official page</a></div>)}
        <p className="muted">Housing listings board: verified landlord/tenant doors are Recruiting — until then use HUD + your housing authority above, and never pay a deposit to an unverified listing.</p>
      </article>
      <div>
        <article className="card"><h3>🚔 Police Station — confidential report</h3>
        <p className="muted">Walk in (in-game) and report confidentially, or anonymously. <strong>Emergency or crime in progress: call 911.</strong> This form is a demo intake saved on this device — it does not reach a real police department yet. For real non-emergency reports, call your city police non-emergency line or dial 311 where available.</p></article>
        <MegaForm storageKey="idb-civic-reports" title="Confidential crime / safety report" button="Submit confidential report"
          fields={[{k:'anon',label:'Identity',type:'select',req:1,options:['Anonymous','Confidential (name for follow-up only)','On the record']},
            {k:'city',label:'City / neighborhood',req:1},{k:'type',label:'Type',type:'select',req:1,options:['Theft','Violence / threat','Drug activity','Property damage','Suspicious activity','Quality of life','Other']},
            {k:'what',label:'What happened?',type:'textarea',req:1},{k:'contact',label:'Safe contact (optional)'}]}/>
        <MegaForm storageKey="idb-civic-appointments" title="City Hall + Doctor / PCP / Specialist appointments" button="Request appointment"
          note="Appointment requests save on this device until city/clinic doors sign. For real care, call your clinic or 211 for community health centers."
          fields={[{k:'name',label:'Your name',req:1},{k:'contact',label:'Phone/email',req:1},
            {k:'where',label:'Where?',type:'select',req:1,options:['City Hall — permits','City Hall — benefits office','Doctor / PCP visit','Specialist referral','Dentist','Mental health','Benefits / SNAP / MaineCare help']},
            {k:'when',label:'Preferred time',ph:'e.g. weekday mornings'},
            {k:'need',label:'What do you need?',type:'textarea'}]}/>
      </div>
    </div>
  </section>;
}

/* ---------------- 7. Learning Library (Edovo-like, original) ---------------- */
const BOOKS=[
 ['Narrative of the Life of Frederick Douglass','Frederick Douglass · 1845 · Public domain','Freedom through literacy: “Once you learn to read, you will be forever free.”','douglass'],
 ['The Souls of Black Folk','W. E. B. Du Bois · 1903 · Public domain','Double-consciousness, education, and the souls of a people.','dubois'],
 ['Up from Slavery','Booker T. Washington · 1901 · Public domain','Building Tuskegee brick by brick — work, dignity, enterprise.','washington'],
 ['Meditations','Marcus Aurelius · Public domain translation','Stoic discipline for hard days and accountability.','aurelius'],
 ['Building Basics Workbook','In Da Building Press · Original','Money, ID, housing, work readiness — plain-language worksheets.','workbook'],
 ['Reentry Ready Guide','In Da Building Press · Original','First 30/60/90 days home: documents, work, family, health.','reentry'],
];
const COURSES=[
 ['📖 Reading & Writing Foundations','Literacy, GED prep, essay skills','Teacher-led cohorts + self-paced'],
 ['🧮 Math for Work & Money','Budgeting, paychecks, business math','Teacher-led + worksheets'],
 ['💻 Digital Skills & AI Basics','Phones, email, AI tools, online safety','Self-paced + live labs'],
 ['🦺 Work Readiness Certificate','Résumé, interviews, workplace rights','Employer-reviewed'],
 ['🚀 Small Business Launch','Plan, license, price, sell in Da Building','Mentor-led'],
 ['💚 Recovery & Wellness','Coping skills, peer support, relapse prevention','Facilitator-led'],
 ['⚖️ Know Your Rights','Housing, police encounters, record clearing','Attorney-reviewed'],
 ['🎓 College Bridge','FAFSA, credits, Pell for eligible programs','Advisor-led'],
];
export function Library(){
  const [progress,setProgress]=useSaved('idb-library-progress',[]);
  const [reading,setReading]=useState(null);
  const toggle=id=>setProgress(progress.includes(id)?progress.filter(x=>x!==id):[...progress,id]);
  const cert=()=>{ const text=`IN DA BUILDING — LEARNING CERTIFICATE\nResident progress: ${progress.length} lessons/books completed\n${progress.join('\n')}\nRise Floor by Floor — ${new Date().toLocaleDateString()}`;
    const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'})); a.download='in-da-building-certificate.txt'; a.click(); };
  return <section id="library" className="section">
    <p className="eyebrow amber-text">LEARNING LIBRARY · TABLET-READY</p>
    <h2>📚 Books, downloads & courses — real teachers welcome.</h2>
    <p className="muted">An Edovo-like learning floor, built original: public-domain book readings, downloadable materials, courses facilitated by real teachers who sign up or contract with Da Building. Offline/tablet mode: downloads save to the device; inside-facility access and credits only where a facility/college approves them — never promised otherwise.</p>
    <div className="grid">{BOOKS.map(([title,meta,desc,file])=>
      <article className="card" key={file}><h3>📖 {title}</h3><p className="muted">{meta}</p><p>{desc}</p>
      <div className="row wrap">
        <button className="btn outline small" onClick={()=>setReading(reading===file?null:file)}>{reading===file?'Close reading':'Read excerpt'}</button>
        <a className="btn outline small" href={`${BASE}library/${file}.txt`} download>⬇️ TXT</a>
        <a className="btn outline small" href={`${BASE}library/${file}.pdf`} download>⬇️ PDF</a>
        <button className="btn outline small" aria-pressed={progress.includes('book:'+file)} onClick={()=>toggle('book:'+file)}>{progress.includes('book:'+file)?'✅ Read':'Mark read'}</button>
      </div>
      {reading===file&&<p className="mega-excerpt">Opening excerpt + study questions are in the download. Read a little every day — literacy is a floor you carry with you. Discussion circles meet on the Rooftop and in Family floor.</p>}
      </article>)}
    </div>
    <h3 className="mega-subhead">🎓 Courses ready to be taken</h3>
    <div className="grid">{COURSES.map(([t,d,mode])=>
      <article className="card" key={t}><h3>{t}</h3><p className="muted">{d}</p><p><span className="badge">{mode}</span> <span className="badge">Recruiting teachers</span></p>
      <button className="btn amber small" aria-pressed={progress.includes('course:'+t)} onClick={()=>toggle('course:'+t)}>{progress.includes('course:'+t)?'✅ Enrolled / done':'Enroll free'}</button></article>)}
    </div>
    <div className="grid two">
      <article className="card"><h3>🏅 Your learning record</h3>
        <p>{progress.length} books/courses completed or enrolled. Certificates download instantly; verified certificates activate with teacher sign-off.</p>
        <button className="btn amber" onClick={cert} disabled={!progress.length}>Download certificate</button></article>
      <MegaForm storageKey="idb-teacher-signups" title="Teachers: sign up / contract with Da Building" button="Apply to teach"
        note="Real teachers, tutors, tradespeople, artists, and facilitators — paid contract doors as funding/tenants sign. Background checks where youth/facility work requires them."
        fields={[{k:'name',label:'Your name',req:1},{k:'contact',label:'Email/phone',req:1},
          {k:'teach',label:'What will you teach?',type:'select',req:1,options:COURSES.map(c=>c[0])},
          {k:'cred',label:'Experience / credentials',type:'textarea',req:1},
          {k:'mode',label:'Mode',type:'select',options:['Live online','In-person (Lewiston/Erie/Pittsburgh)','Recorded + live Q&A','Facility-tablet approved']}]}/>
    </div>
  </section>;
}

/* ---------------- 8. Global rain ---------------- */
const CITIES=[['Lewiston, ME','🏠 Founder home · live'],['Erie, PA','🏠 Hometown · memorials + showcase'],['Pittsburgh, PA','🌉 Outside streets · live'],
 ['Philadelphia, PA','Recruiting'],['New York, NY','Recruiting'],['Atlanta, GA','Recruiting'],['Chicago, IL','Recruiting'],['Detroit, MI','Recruiting'],
 ['Houston, TX','Recruiting'],['Los Angeles, CA','Recruiting'],['Toronto, CA','Global roadmap'],['London, UK','Global roadmap'],
 ['Lagos, NG','Global roadmap'],['Accra, GH','Global roadmap'],['Kingston, JM','Global roadmap'],['Manila, PH','Global roadmap']];
export function GlobalRain(){
  const [unlocked,setUnlocked]=useSaved('idb-global-cities',['Lewiston, ME','Erie, PA','Pittsburgh, PA']);
  const [lang,setLang]=useSaved('idb-language','English'); const [cur,setCur]=useSaved('idb-currency','USD');
  return <section id="global" className="section">
    <p className="eyebrow amber-text">MAKE IT RAIN ON THE GLOBE</p>
    <h2>🌍 One building. Every city. Teamwork makes the dream work.</h2>
    <p className="muted">Cities unlock as tenants, teachers, attorneys, recovery centers, and residents seed their doors. Language/currency are roadmap placeholders — emergency help and memorials stay free in every city, forever.</p>
    <div className="row wrap">
      <label>Language<select value={lang} onChange={e=>setLang(e.target.value)}>{['English','Español','Français','Português','العربية','中文','Tagalog','Kreyòl'].map(l=><option key={l}>{l}</option>)}</select></label>
      <label>Currency<select value={cur} onChange={e=>setCur(e.target.value)}>{['USD','CAD','GBP','EUR','NGN','GHS','JMD','PHP'].map(c=><option key={c}>{c}</option>)}</select></label>
      <span className="badge">{unlocked.length}/{CITIES.length} cities lit</span>
    </div>
    <div className="grid">{CITIES.map(([city,status])=>{ const on=unlocked.includes(city);
      return <article className={`card city-card ${on?'lit':''}`} key={city}><h3>{on?'🌟':'🌑'} {city}</h3><p className="muted">{status}</p>
      <button className="btn outline small" disabled={on} onClick={()=>setUnlocked([...unlocked,city])}>{on?'Lit up':'Seed this city'}</button></article>; })}
    </div>
  </section>;
}

export default function Mega({community}){
  return <>
    <Seasons community={community}/>
    <VendorMall/>
    <LegalRecovery community={community}/>
    <GrantsCivic/>
    <Library/>
    <GlobalRain/>
  </>;
}
