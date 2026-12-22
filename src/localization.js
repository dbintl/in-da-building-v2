// Community localization (2026-12-21) — Charles: "emergency data pops up for
// their own communities not Maine... track users and allow their own community
// stuff to pop up." Founder home communities: Lewiston, ME (current) and
// Erie, PA (hometown). They are labeled examples, never presented as local
// to everyone. Unknown location => nationwide first.
export const STATES = [
  {code:'AL',name:'Alabama'},
  {code:'AK',name:'Alaska'},
  {code:'AZ',name:'Arizona'},
  {code:'AR',name:'Arkansas'},
  {code:'CA',name:'California'},
  {code:'CO',name:'Colorado'},
  {code:'CT',name:'Connecticut'},
  {code:'DE',name:'Delaware'},
  {code:'DC',name:'District of Columbia'},
  {code:'FL',name:'Florida'},
  {code:'GA',name:'Georgia'},
  {code:'HI',name:'Hawaii'},
  {code:'ID',name:'Idaho'},
  {code:'IL',name:'Illinois'},
  {code:'IN',name:'Indiana'},
  {code:'IA',name:'Iowa'},
  {code:'KS',name:'Kansas'},
  {code:'KY',name:'Kentucky'},
  {code:'LA',name:'Louisiana'},
  {code:'ME',name:'Maine'},
  {code:'MD',name:'Maryland'},
  {code:'MA',name:'Massachusetts'},
  {code:'MI',name:'Michigan'},
  {code:'MN',name:'Minnesota'},
  {code:'MS',name:'Mississippi'},
  {code:'MO',name:'Missouri'},
  {code:'MT',name:'Montana'},
  {code:'NE',name:'Nebraska'},
  {code:'NV',name:'Nevada'},
  {code:'NH',name:'New Hampshire'},
  {code:'NJ',name:'New Jersey'},
  {code:'NM',name:'New Mexico'},
  {code:'NY',name:'New York'},
  {code:'NC',name:'North Carolina'},
  {code:'ND',name:'North Dakota'},
  {code:'OH',name:'Ohio'},
  {code:'OK',name:'Oklahoma'},
  {code:'OR',name:'Oregon'},
  {code:'PA',name:'Pennsylvania'},
  {code:'PR',name:'Puerto Rico'},
  {code:'RI',name:'Rhode Island'},
  {code:'SC',name:'South Carolina'},
  {code:'SD',name:'South Dakota'},
  {code:'TN',name:'Tennessee'},
  {code:'TX',name:'Texas'},
  {code:'UT',name:'Utah'},
  {code:'VT',name:'Vermont'},
  {code:'VA',name:'Virginia'},
  {code:'WA',name:'Washington'},
  {code:'WV',name:'West Virginia'},
  {code:'WI',name:'Wisconsin'},
  {code:'WY',name:'Wyoming'}
];
export const stateName = code => (STATES.find(s=>s.code===code)||{}).name || code || '';

// Nationwide always-on emergency help. Sources verified 2026-12-21:
// 988lifeline.org / SAMHSA, crisistextline.org, samhsa.gov/find-help/helplines,
// 211.org (dial 211; text ZIP to 898-211 where local 211 supports texting).
export const NATIONWIDE_EMERGENCY = [
  {name:'Emergency', contact:'Call 911', tel:'911', desc:'Immediate danger to life or safety.'},
  {name:'988 Suicide & Crisis Lifeline', contact:'Call or text 988', tel:'988', url:'https://988lifeline.org/', desc:'Free, confidential, 24/7. Veterans press 1 or text 838255. Spanish press 2.'},
  {name:'Crisis Text Line', contact:'Text HOME to 741741', tel:'sms:741741', url:'https://www.crisistextline.org/', desc:'24/7 text support with a live crisis counselor.'},
  {name:'SAMHSA National Helpline', contact:'1-800-662-4357', tel:'+18006624357', url:'https://www.samhsa.gov/find-help/helplines', desc:'Free, confidential, 24/7 treatment referral (English/Spanish).'},
  {name:'211 — Local Help by ZIP', contact:'Dial 211 · Text ZIP to 898-211 where supported', tel:'211', url:'https://www.211.org/', desc:'Local food, housing, utilities, health and crisis referrals for your community.'},
  {name:'National Domestic Violence Hotline', contact:'1-800-799-7233 · Text START to 88788', tel:'+18007997233', url:'https://www.thehotline.org/', desc:'Free, confidential, 24/7.'},
];

// State crisis lines: only numbers verified from state/NAMI/SAMHSA sources are
// listed with a phone. Every other state routes through 988 (which answers
// in-state) + 211 — we never invent a number. See LOCALIZATION-REPORT.md.
export const STATE_CRISIS = {
  AK: {name:"Careline Alaska", phone:"1-877-266-4357", tel:"+18772664357", text:"988", fallback988:false, desc:"", url:"https://health.alaska.gov/en/education/next-move/mental-health/", verified:'2026-12-21'},
  AL: {name:"Alabama 988 / Crisis System of Care", phone:"988", tel:"988", text:"988", fallback988:true, desc:"", url:"https://mh.alabama.gov/contact-988/", verified:'2026-12-21'},
  AR: {name:"Arkansas Lifeline Call Center (988)", phone:"988", tel:"988", text:"988", fallback988:true, desc:"", url:"https://healthy.arkansas.gov/programs-services/prevention-healthy-living/substance-misuse-injury-prevention/injury-violence-prevention/suicide-prevention", verified:'2026-12-21'},
  AZ: {name:"Arizona Statewide Crisis Hotline", phone:"1-844-534-4673", tel:"+18445344673", text:"HOPE to 44673", fallback988:false, desc:"", url:"https://azahcccs.gov/behavioralhealth/crisis.html", verified:'2026-12-21'},
  CA: {name:"California 988 Suicide & Crisis Lifeline", phone:"988", tel:"988", text:"988", fallback988:true, desc:"CalHOPE 833-317-4673 is a peer warmline. CA Youth Crisis Line ages 12-24: 800-843-5200.", url:"https://www.chhs.ca.gov/youthresources/", verified:'2026-12-21'},
  CO: {name:"988 Colorado Mental Health Line", phone:"988", tel:"988", text:"988", fallback988:true, desc:"Former Colorado Crisis Services number now connects to 988 Colorado.", url:"https://bha.colorado.gov/988", verified:'2026-12-21'},
  CT: {name:"Connecticut 988", phone:"988", tel:"988", text:"988", fallback988:true, desc:"Call 211 press 1 for mobile crisis.", url:"https://portal.ct.gov/DMHAS/Programs-and-Services/Finding-Services/Suicide-Resources", verified:'2026-12-21'},
  DC: {name:"DC Access HelpLine", phone:"1-888-793-4357", tel:"+18887934357", text:"", fallback988:false, desc:"24/7; can activate mobile crisis.", url:"https://dc.gov/service/access-helpline", verified:'2026-12-21'},
  DE: {name:"Delaware Hope Line", phone:"833-946-7333", tel:"+18339467333", text:"", fallback988:false, desc:"Northern DE Mobile Crisis 1-800-652-2929; Southern 1-800-345-6785; Youth 1-800-969-4357.", url:"https://dhss.delaware.gov/dsamh/division-of-substance-abuse-and-mental-health/crisis-intervention/", verified:'2026-12-21'},
  FL: {name:"988 Florida Lifeline", phone:"988", tel:"988", text:"988", fallback988:true, desc:"", url:"https://orange.floridahealth.gov/programs-and-services/wellness-programs/suicide-prevention-mental-health/", verified:'2026-12-21'},
  GA: {name:"Georgia Crisis & Access Line (GCAL)", phone:"1-800-715-4225", tel:"+18007154225", text:"", fallback988:false, desc:"", url:"https://dbhdd.georgia.gov/crisis-system-georgia", verified:'2026-12-21'},
  HI: {name:"Hawai'i CARES 988", phone:"800-753-6879", tel:"+18007536879", text:"988", fallback988:false, desc:"Direct line 808-832-3100.", url:"https://hicares.hawaii.gov/get-help/", verified:'2026-12-21'},
  IA: {name:"Your Life Iowa", phone:"855-581-8111", tel:"+18555818111", text:"855-895-8398", fallback988:false, desc:"", url:"https://dps.iowa.gov/bureaus-iowa-department-public-safety/iowa-office-drug-control-policy/get-help", verified:'2026-12-21'},
  ID: {name:"Idaho Crisis and Suicide Hotline (988)", phone:"988", tel:"988", text:"988", fallback988:true, desc:"", url:"https://healthandwelfare.idaho.gov/services-programs/behavioral-health/about-suicide-prevention", verified:'2026-12-21'},
  IL: {name:"Illinois CARES Hotline", phone:"1-800-345-9049", tel:"+18003459049", text:"", fallback988:false, desc:"Scoped: children/youth, families, mobile-crisis dispatch. To talk, call/text 988.", url:"https://hfs.illinois.gov/medicalclients/behavioral/crisisservices.html", verified:'2026-12-21'},
  IN: {name:"Indiana 988", phone:"988", tel:"988", text:"988", fallback988:true, desc:"Be Well via 211 or 866-211-9966.", url:"https://www.in.gov/counties/floyd/health-department/be-well-crisis-helpline", verified:'2026-12-21'},
  KS: {name:"Kansas 988 Suicide & Crisis Lifeline", phone:"988", tel:"988", text:"988", fallback988:true, desc:"Youth/family mobile crisis: 1-833-441-2240.", url:"https://www.kdads.ks.gov/services-programs/behavioral-health/988-suicide-crisis-lifeline", verified:'2026-12-21'},
  KY: {name:"Kentucky 988", phone:"988", tel:"988", text:"988", fallback988:true, desc:"", url:"https://988.ky.gov/", verified:'2026-12-21'},
  LA: {name:"Louisiana 988 Helpline", phone:"988", tel:"988", text:"988", fallback988:true, desc:"", url:"https://ldh.la.gov/office-of-behavioral-health/about-louisiana-988", verified:'2026-12-21'},
  MA: {name:"Massachusetts Behavioral Health Help Line", phone:"833-773-2445", tel:"+18337732445", text:"833-773-2445", fallback988:false, desc:"", url:"https://www.mass.gov/emergencycrisis-services", verified:'2026-12-21'},
  MD: {name:"Maryland's Helpline / Maryland Crisis Hotline", phone:"211, press 1", tel:"211", text:"ZIP code to 898-211", fallback988:false, desc:"Also call/text 988.", url:"https://msde.maryland.gov/youth-suicide-prevention-school-program", verified:'2026-12-21'},
  ME: {name:"Maine Crisis Line", phone:"1-888-568-1112", tel:"+18885681112", text:"", fallback988:false, desc:"Founder's current-home state line. Call/text 988 also works.", url:"https://www.maine.gov/dhhs/about/contact/hotlines", verified:'2026-12-21'},
  MI: {name:"Michigan Crisis and Access Line (MiCAL)", phone:"988", tel:"988", text:"988", fallback988:true, desc:"", url:"https://www.michigan.gov/mdhhs/keep-mi-healthy/mentalhealth/crisis-and-access-line", verified:'2026-12-21'},
  MN: {name:"Minnesota 988", phone:"988", tel:"988", text:"MN to 741741", fallback988:true, desc:"County mobile-crisis numbers vary.", url:"https://mss.mn.gov/MSS/res", verified:'2026-12-21'},
  MO: {name:"Missouri 988", phone:"988", tel:"988", text:"988", fallback988:true, desc:"", url:"https://dmh.mo.gov/behavioral-health/988-suicide-and-crisis-lifeline", verified:'2026-12-21'},
  MS: {name:"Mississippi 988", phone:"988", tel:"988", text:"988", fallback988:true, desc:"MS DMH Helpline 1-877-210-8513 is information/referral.", url:"https://www.dmh.ms.gov/", verified:'2026-12-21'},
  MT: {name:"Montana 988", phone:"988", tel:"988", text:"MT to 741741", fallback988:true, desc:"", url:"https://dphhs.mt.gov/suicideprevention/988", verified:'2026-12-21'},
  NC: {name:"North Carolina 988", phone:"988", tel:"988", text:"988", fallback988:true, desc:"", url:"https://www.ncdhhs.gov/divisions/child-and-family-well-being/whole-child-health-section/child-behavioral-health/resources", verified:'2026-12-21'},
  ND: {name:"North Dakota 988 / FirstLink", phone:"988", tel:"988", text:"988", fallback988:true, desc:"Text ZIP to 898-211 for 211.", url:"https://www.hhs.nd.gov/mental-healthcrisis-intervention", verified:'2026-12-21'},
  NE: {name:"Nebraska Family Helpline", phone:"1-888-866-8660", tel:"+18888668660", text:"", fallback988:false, desc:"Scoped: families/youth. General crisis: call/text 988.", url:"https://fcro.nebraska.gov/for-families/foster-care-resources/", verified:'2026-12-21'},
  NH: {name:"NH Rapid Response Access Point", phone:"1-833-710-6477", tel:"+18337106477", text:"1-833-710-6477", fallback988:false, desc:"", url:"https://www.dhhs.nh.gov/programs-services/health-care/crisis-services", verified:'2026-12-21'},
  NJ: {name:"NJ Hopeline", phone:"1-855-654-6735", tel:"+18556546735", text:"", fallback988:false, desc:"", url:"https://nj4s.nj.gov/NJ4S/s/emergency-crisis-services", verified:'2026-12-21'},
  NM: {name:"New Mexico Crisis and Access Line", phone:"1-855-662-7474", tel:"+18556627474", text:"", fallback988:false, desc:"", url:"https://www.hca.nm.gov/get-help/programs-services-reforms-initiatives/behavioral-health-programs-services/behavioral-health-crisis-services", verified:'2026-12-21'},
  NV: {name:"Nevada 988", phone:"988", tel:"988", text:"988", fallback988:true, desc:"", url:"https://www.nvha.nv.gov/siteassets/content/community/office-of-analytics/veteran-suicide-report-2025.pdf", verified:'2026-12-21'},
  NY: {name:"New York 988", phone:"988", tel:"988", text:"988", fallback988:true, desc:"OASAS HOPEline addiction/gambling: 1-877-846-7369, text HOPENY to 467369.", url:"https://omh.ny.gov/omhweb/bootstrap/crisis.html", verified:'2026-12-21'},
  OH: {name:"Ohio CareLine", phone:"1-800-720-9616", tel:"+18007209616", text:"4HOPE to 741741", fallback988:false, desc:"", url:"https://dam.assets.ohio.gov/image/upload/recoveryohio.gov/Action_Guide_Booklet_WEB.pdf", verified:'2026-12-21'},
  OK: {name:"Oklahoma 988 Mental Health Lifeline", phone:"988", tel:"988", text:"988", fallback988:true, desc:"", url:"https://oklahoma.gov/odmhsas/treatment/comprehensive-crisis-response.html", verified:'2026-12-21'},
  OR: {name:"988 Oregon", phone:"988", tel:"988", text:"988", fallback988:true, desc:"", url:"https://www.oregon.gov/oha/bh/lifespan/pages/using-988.aspx", verified:'2026-12-21'},
  PA: {name:"Pennsylvania 988", phone:"988", tel:"988", text:"PA to 741741", fallback988:true, desc:"Founder's hometown state. Erie County crisis: Safe Harbor 814-456-2014 / 1-800-300-9558.", url:"https://www.pa.gov/agencies/dhs/resources/mental-health-substance-use-disorder/crisis-intervention", verified:'2026-12-21'},
  PR: {name:"L\u00ednea PAS (ASSMCA)", phone:"1-800-981-0023", tel:"+18009810023", text:"", fallback988:false, desc:"Also 988; TDD 1-888-672-7622.", url:"https://www.prfaa.pr.gov/recent-press-releases/governor-gonzalez-colon-announces-government-and-private-sector-preparedness-efforts-ahead-of-the-2026-hurricane-season", verified:'2026-12-21'},
  RI: {name:"BH Link (adults 18+)", phone:"401-414-5465", tel:"+14014145465", text:"988", fallback988:false, desc:"Kids' Link RI under 18: 855-543-5465. Display 988 alongside.", url:"https://employeebenefits.ri.gov/sites/g/files/xkgbur816/files/2026-02/IER-1333300_2026-SORI-Benefits-Brochure-FA-digital.pdf", verified:'2026-12-21'},
  SC: {name:"SC Mobile Crisis", phone:"833-364-2274", tel:"+18333642274", text:"HOPE4SC to 741741", fallback988:false, desc:"", url:"https://bhdd.sc.gov/office-mental-health/resources/crisis-resources", verified:'2026-12-21'},
  SD: {name:"South Dakota 988 / Helpline Center", phone:"988", tel:"988", text:"988", fallback988:true, desc:"Text ZIP to 898211 for 211.", url:"https://doh.sd.gov/topics/maternal-child-health/adolescent-health/adolescent-well-visits/", verified:'2026-12-21'},
  TN: {name:"Tennessee Statewide Crisis Line", phone:"855-274-7471", tel:"+18552747471", text:"TN to 741741", fallback988:false, desc:"855-CRISIS-1. Re-check tn.gov before launch.", url:"https://preprodtnagmuseum.tn.gov/behavioral-health/need-help/crisis-services/tn-statewide-crisis-phone-line.html", verified:'2026-12-21'},
  TX: {name:"Texas 988", phone:"988", tel:"988", text:"TX to 741741", fallback988:true, desc:"County crisis lines vary.", url:"https://www.hhs.texas.gov/services/mental-health-substance-use/mental-health-crisis-services", verified:'2026-12-21'},
  UT: {name:"Utah 988", phone:"988", tel:"988", text:"988", fallback988:true, desc:"SafeUT is student-scoped.", url:"https://sumh.utah.gov/suicide-prevention-2/suicide-prevention-resources", verified:'2026-12-21'},
  VA: {name:"Virginia 988", phone:"988", tel:"988", text:"988", fallback988:true, desc:"CSB crisis numbers vary by county.", url:"https://dbhdsdev.virginia.gov/contact/need-help/", verified:'2026-12-21'},
  VT: {name:"Vermont 988", phone:"988", tel:"988", text:"VT to 741741", fallback988:true, desc:"", url:"https://MENTALHEALTH.VERMONT.GOV/programs-services/crisis-services", verified:'2026-12-21'},
  WA: {name:"Washington 988", phone:"988", tel:"988", text:"988", fallback988:true, desc:"WA Recovery Help Line 1-866-789-1511 referral.", url:"https://www.hca.wa.gov/about-hca/contact-hca", verified:'2026-12-21'},
  WI: {name:"988 Wisconsin Lifeline", phone:"988", tel:"988", text:"HOPELINE to 741741", fallback988:true, desc:"County crisis lines also exist.", url:"https://www.dhs.wisconsin.gov/crisis/talk.htm", verified:'2026-12-21'},
  WV: {name:"Help4WV", phone:"1-844-435-7498", tel:"+18444357498", text:"1-844-435-7498", fallback988:false, desc:"Also call/text 988.", url:"https://bbh.wv.gov/programs-and-resources", verified:'2026-12-21'},
  WY: {name:"Wyoming 988", phone:"988", tel:"988", text:"WYO to 741741", fallback988:true, desc:"", url:"https://health.wyo.gov/publichealth/prevention/wivpp/suicide-prevention/other-helplines/", verified:'2026-12-21'}
};

export const HOME_COMMUNITIES = [
  {city:'Lewiston', state:'ME', label:"Founder's current home — Lewiston, Maine"},
  {city:'Erie', state:'PA', label:"Founder's hometown — Erie, Pennsylvania"},
];

export function normalizeCommunity(raw={}){
  const one=(v={})=>({city:String(v.city||'').trim().slice(0,80), state:String(v.state||'').trim().toUpperCase().slice(0,2), zip:String(v.zip||'').replace(/[^0-9]/g,'').slice(0,5)});
  // Backward compat: old flat {city,state,zip} becomes current.
  const current=one(raw.current||raw);
  const hometown=one(raw.hometown||{});
  return {current, hometown, show:['current','hometown','both'].includes(raw.show)?raw.show:'current',
    facility:!!raw.facility, source:raw.source||'manual'};
}
export const activePlaces = c => {
  const n=normalizeCommunity(c);
  if(n.show==='hometown' && (n.hometown.state||n.hometown.city)) return [n.hometown];
  if(n.show==='both') return [n.current,n.hometown].filter(p=>p.state||p.city);
  return (n.current.state||n.current.city)?[n.current]:[];
};
export const communityLabel = c => {
  const places=activePlaces(c);
  if(!places.length) return 'Nationwide (set your community)';
  return places.map(p=>[p.city,p.state].filter(Boolean).join(', ')).join(' + ');
};
const normCity=s=>String(s||'').trim().toLowerCase();
export function scoreResource(r, community){
  const places=activePlaces(community);
  if(r.serviceArea==='nationwide' || r.state==='US') return places.length?50:60;
  let best=10;
  for(const p of places){
    if(p.state && r.state===p.state){
      best=Math.max(best, r.serviceArea==='local'?80:70);
      if(p.city && normCity(r.city)===normCity(p.city)) best=Math.max(best,100);
      if(p.zip && r.zip && p.zip.slice(0,3)===String(r.zip).slice(0,3)) best=Math.max(best,90);
    }
  }
  // Founder home examples: visible, labeled, never above user's own/nationwide.
  if(!places.length && HOME_COMMUNITIES.some(h=>h.state===r.state)) best=Math.max(best,25);
  else if(places.length && HOME_COMMUNITIES.some(h=>h.state===r.state && normCity(h.city)===normCity(r.city))) best=Math.max(best,40);
  return best;
}
export const sortResources=(list,community)=>[...list].sort((a,b)=>scoreResource(b,community)-scoreResource(a,community)||a.name.localeCompare(b.name));
export function resourceBadge(r, community){
  const places=activePlaces(community);
  if(r.serviceArea==='nationwide'||r.state==='US') return 'NATIONWIDE';
  for(const p of places) if(p.state===r.state) return normCity(r.city)===normCity(p.city)&&p.city?'YOUR COMMUNITY':`YOUR STATE · ${r.state}`;
  if(HOME_COMMUNITIES.some(h=>h.state===r.state&&normCity(h.city)===normCity(r.city))) return "FOUNDER'S HOME EXAMPLE";
  return r.state||'';
}
export function crisisFor(community){
  const places=activePlaces(community);
  const state=places[0]?.state||'';
  const entry=STATE_CRISIS[state]||null;
  return {state, stateName:stateName(state), entry, line:(entry&&!entry.fallback988)?entry:null};
}
