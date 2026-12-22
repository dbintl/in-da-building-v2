// Outside Da Building v3.2 — Work for Da Building missions
// Outside Da Building v3.1 — district photorealistic scene layers (generated
// Pittsburgh photography-style art), cinematic glass/gold HUD,
// realistic character portraits. No stick figures, no canvas people.
// v2 systems preserved. Original IP: — Pittsburgh-inspired street layer. Original IP:
// no Rockstar/GTA assets, names, maps, characters, or logos; fictional
// gangs; brand-inspired generic shop labels (no real logos/trademarks).
// Inside = working on your life. Outside = temptation + accountability:
// caught -> lose Star Power, police report to the Building, floor
// clearance drops, sessions/restitution/clean days earn it back.
// Not caught -> heat memory accumulates until it catches up with you.
// Crime/solicitation/dating layer is 18+ self-attested, non-graphic,
// abstract choices only — no instructions for real crime, no gore,
// no explicit sexual content. Safe Mode hides that layer entirely.
// Emergency help + Basement + tower NEVER lock.
import { useEffect, useRef, useState, useCallback } from 'react';

const WORLD = { w: 3600, h: 520 };
const load=(k,f)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):f;}catch{return f;}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch{}};
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));

export const DISTRICTS=[
 {id:'north',name:'North Side',x0:0,x1:560,color:'#38bdf8',gang:'Riverbend Crew',gangColor:'rgba(56,189,248,.16)',note:'Ballpark lights, bridges, old brick.'},
 {id:'downtown',name:'Downtown',x0:560,x1:1220,color:'#f5b301',gang:null,note:'Golden triangle. The tower stands here.'},
 {id:'strip',name:'The Strip',x0:1220,x1:1800,color:'#f97316',gang:'Strip Runners',gangColor:'rgba(249,115,22,.16)',note:'Markets, food, hustle — legal and otherwise.'},
 {id:'hill',name:'The Hill',x0:1800,x1:2380,color:'#a855f7',gang:'Hilltop Family',gangColor:'rgba(168,85,247,.16)',note:'Steep streets, deep roots, eyes everywhere.'},
 {id:'oakland',name:'Oakland',x0:2380,x1:2980,color:'#22c55e',gang:null,note:'Campuses, hospitals, second chances.'},
 {id:'south',name:'South Side',x0:2980,x1:3600,color:'#ec4899',gang:'South Slope Set',gangColor:'rgba(236,72,153,.16)',note:'Nightlife strip, incline up the hill.'},
];
const RIVERS=[560,1800,2980]; // bridge crossings between districts

export const STOREFRONTS=[
 {id:'clinic2',x:300,label:'HEALING CENTER',sub:'Floor 07 · sessions',color:'#06b6d4',action:'floor',floor:'f07',icon:'💚',district:'north'},
 {id:'legal',x:700,label:'LEGAL AID',sub:'Floor 01 door',color:'#14b8a6',action:'floor',floor:'f01',icon:'⚖️',district:'downtown'},
 {id:'tower',x:900,label:'IN DA BUILDING',sub:'Tower entrance → elevator',color:'#f5b301',action:'tower',icon:'🏙️',district:'downtown'},
 {id:'kiosk',x:1080,label:'HELP KIOSK',sub:'988 · 211 · free help',color:'#dc2626',action:'kiosk',icon:'🆘',district:'downtown'},
 {id:'cafe',x:1400,label:'CORNER CAFÉ',sub:'First sale · Floor 08',color:'#f97316',action:'floor',floor:'f08',icon:'☕',district:'strip'},
 {id:'store',x:1620,label:'CITY MART',sub:'Assistance · Floor 03',color:'#eab308',action:'floor',floor:'f03',icon:'🛒',district:'strip'},
 {id:'barber',x:2050,label:"SAM'S BARBERSHOP",sub:'Community & Family',color:'#22c55e',action:'floor',floor:'f06',icon:'💈',district:'hill'},
 {id:'tech',x:2600,label:'TECH REPAIR',sub:'AI Careers · Floor 10',color:'#38bdf8',action:'floor',floor:'f10',icon:'💻',district:'oakland'},
 {id:'clinic',x:2820,label:'WELLNESS CLINIC',sub:'Floor 07 door',color:'#06b6d4',action:'floor',floor:'f07',icon:'💚',district:'oakland'},
 {id:'riverwalk',x:180,label:'RIVERWALK',sub:'Community · Floor 06',color:'#38bdf8',action:'floor',floor:'f06',icon:'🌉',district:'north'},
 {id:'foodtruck',x:430,label:'FOOD TRUCKS',sub:'First sale · Floor 08',color:'#f59e0b',action:'floor',floor:'f08',icon:'🚚',district:'north'},
 {id:'produce',x:1320,label:'PRODUCE ROW',sub:'Work shift · Floor 02',color:'#22c55e',action:'floor',floor:'f02',icon:'🥬',district:'strip'},
 {id:'cornerstore',x:2220,label:'HILL CORNER MARKET',sub:'Assistance · Floor 03',color:'#a855f7',action:'floor',floor:'f03',icon:'🏪',district:'hill'},
 {id:'library',x:2500,label:'LIBRARY STEPS',sub:'Education · Floor 04',color:'#22c55e',action:'floor',floor:'f04',icon:'📚',district:'oakland'},
 {id:'club',x:3250,label:'NIGHTLIFE ROW',sub:'Adults · link up',color:'#ec4899',action:'social',icon:'🌃',district:'south'},
];
export const NPCS=[
 {id:'mentor',x:820,name:'Ms. Dee (Mentor)',color:'#a855f7',line:'"Inside, you work on your life. Out here, life tests the work. Pick one good move today."'},
 {id:'neighbor',x:1500,name:'Neighbor Ray',color:'#22c55e',line:'"My groceries are heavy and my knee is acting up. A hand?"'},
 {id:'keeper',x:1660,name:'Shopkeeper Ana',color:'#f97316',line:'"Respect the block and the block respects you. Need work? Floor 02."'},
 {id:'youth',x:2150,name:'Young Jay',color:'#ec4899',line:'"Everybody says stay out of trouble. Nobody shows you how. The Building does."'},
 {id:'crew',x:1980,name:'Hilltop Lookout',color:'#a855f7',gang:true,line:'"You family or you food? Choose your corners careful out here."'},
 {id:'runner',x:1350,name:'Strip Runner',color:'#f97316',gang:true,line:'"Fast money on this strip, fam. Fast heat too. Your call."'},
 {id:'river',x:240,name:'Riverwalk Rosa',color:'#38bdf8',line:'"Follow the river toward the bridge. Ballgame nights, this whole side glows — and help signs glow with it."'},
 {id:'dock',x:1380,name:'Dock Foreman Earl',color:'#f97316',line:'"Penn Ave produce row. Legal shift pays every time. Fast money pays till it collects."'},
 {id:'marcus',x:2180,name:'Marcus (Hill)',color:'#a855f7',line:'"Wylie Ave raised me. Steep street, deep roots. You building or you sliding?"'},
 {id:'tutor',x:2560,name:'Tutor Priya',color:'#22c55e',line:'"Evening classes, library steps. Second chances have office hours — Floor 04."'},
 {id:'slope',x:3120,name:'South Slope Regular',color:'#ec4899',gang:true,line:'"Slope set runs the night strip. Respect it or route around it."'},
];
export const MISSIONS=[
 {id:'id',floor:'f01',title:'Get Your ID',desc:'Visit Legal Aid, list your documents, start the ID path.',at:'legal',bucks:50,respect:10},
 {id:'interview',floor:'f02',title:'Show Up: Job Interview',desc:'Check in with Ms. Dee, then head to the tower for Floor 02 prep.',at:'mentor',bucks:75,respect:15},
 {id:'healing',floor:'f07',title:'Healing Check-In',desc:'Stop by the Healing Center. Breathe. Make a wellness plan.',at:'clinic',bucks:40,respect:10},
 {id:'family',floor:'f06',title:'Family First',desc:'Help Neighbor Ray, then visit the barbershop community board.',at:'neighbor',bucks:40,respect:20},
 {id:'sale',floor:'f08',title:'First Sale',desc:'Pitch your idea at the Corner Café. Entrepreneurship starts small.',at:'cafe',bucks:100,respect:15},
 {id:'ai',floor:'f10',title:'AI Course Starter',desc:'Visit Tech Repair and pick your first AI lesson on Floor 10.',at:'tech',bucks:60,respect:10},
 {id:'clean',floor:'f06',title:'Clean the Block',desc:'Pick up litter on the street. Repeatable good move.',at:'block',bucks:25,respect:10,repeat:true},
 {id:'checkin',floor:'basement',title:'Curfew Check-In',desc:'Return to the tower entrance and check in on time.',at:'tower',bucks:30,respect:10,repeat:true},
 {id:'shift',floor:'f02',title:'Work a Shift',desc:'Legal money: stock shelves at City Mart for a shift.',at:'store',bucks:90,respect:10,repeat:true},
 {id:'dockshift',floor:'f02',title:'Strip District: Dock Shift',desc:'Find the loading dock contact on Penn Ave Produce Row. Legal shift, honest Bucks.',at:'produce',bucks:95,respect:12,repeat:true,district:'strip'},
 {id:'hillroots',floor:'f06',title:'The Hill: Meet Marcus',desc:'Meet Marcus at the Hill Corner Market on Wylie Ave. Roots check.',at:'marcus',bucks:45,respect:18,district:'hill'},
 {id:'eveningclass',floor:'f04',title:'Oakland: Evening Classes',desc:'Meet at the library steps under the cathedral tower. Enroll in a Floor 04 course.',at:'library',bucks:55,respect:15,district:'oakland'},
 {id:'riverwalkhelp',floor:'f06',title:'North Side: Riverwalk Help',desc:'Walk the riverwalk with Rosa, hand out In Da Building help cards by the food trucks.',at:'river',bucks:50,respect:16,repeat:true,district:'north'},
 {id:'bridge',floor:'f06',title:'Cross the Bridge',desc:'Walk a district you do not live in. See the whole city.',at:'block',bucks:35,respect:10,repeat:true},
];

// ---- v3.2 Work for Da Building ----
// Outside users still work FOR the Building: lobby job board + phone HUD,
// manager trust, timers/condition, temptations en route, playable resume.
// All work missions are Safe-Mode appropriate (all ages).
export const MANAGERS={
 boss:{name:'The Boss',floor:'Penthouse · F11',icon:'👑'},
 legal:{name:'Legal Manager',floor:'Floor 01',icon:'⚖️'},
 workforce:{name:'Workforce Manager',floor:'Floor 02',icon:'🧰'},
 healing:{name:'Healing Manager',floor:'Floor 07',icon:'💚'},
 family:{name:'Family Manager',floor:'Floor 06',icon:'👨‍👩‍👧'},
 business:{name:'Business Manager',floor:'Floor 08',icon:'💼'},
 ai:{name:'AI Manager',floor:'Floor 10',icon:'🤖'},
 tenant:{name:'Tenant Businesses',floor:'Storefronts',icon:'🏪'},
};
export const trustLevel=t=>t>=25?['Floor Captain',4]:t>=15?['Lead Runner',3]:t>=8?['Reliable',2]:t>=3?['Trusted',1]:['New Runner',0];
// pickup/drop x = world positions (storefront/NPC anchors). seconds = job timer.
export const WORK_JOBS=[
 {id:'food-manager',icon:'🍔',title:'Food Pickup for the Manager',manager:'business',item:'Hot food bag',desc:'Corner Café order is ready. Pick it up and get it to the tower while it is still hot.',pickup:{label:'Corner Café',x:1400,npc:'Ana at the café',line:'"Order up! Sealed, hot, and the manager tips in trust when it lands warm."'},drop:{label:'IN DA BUILDING tower',x:900},bucks:70,respect:12,trust:2,seconds:240,conditionLabel:'Keep it hot',repeat:true,daily:true},
 {id:'boss-coffee',icon:'☕',title:'Boss Coffee Run',manager:'boss',item:'Coffee carrier',desc:'The Boss wants coffee from the North Side food trucks before the penthouse meeting.',pickup:{label:'Food Trucks',x:430,npc:'Truck crew',line:'"Boss order, extra careful — no spills on the bridge."'},drop:{label:'IN DA BUILDING tower',x:900},bucks:85,respect:14,trust:3,seconds:300,conditionLabel:'No spills',repeat:true,reqTrust:3},
 {id:'legal-docs',icon:'📁',title:'Document Delivery — Legal Aid',manager:'legal',item:'Sealed document envelope',desc:'Carry a sealed envelope from Legal Aid to the tower. Do not open it. Chain of custody matters.',pickup:{label:'Legal Aid',x:700,npc:'Legal Aid desk',line:'"Sealed envelope, signed out to you. Straight to the tower, please."'},drop:{label:'IN DA BUILDING tower',x:900},bucks:65,respect:14,trust:2,seconds:210,conditionLabel:'Envelope sealed',repeat:true,daily:true},
 {id:'strip-supplies',icon:'🥬',title:'Supplies Run — The Strip',manager:'workforce',item:'Produce crate',desc:'Pick up a produce crate on Produce Row and bring it to the tower kitchen crew.',pickup:{label:'Produce Row',x:1320,npc:'Dock Foreman Earl',line:'"Crate is packed. Legal shift, honest Bucks — get it there fresh."'},drop:{label:'IN DA BUILDING tower',x:900},bucks:90,respect:12,trust:2,seconds:300,conditionLabel:'Keep it fresh',repeat:true},
 {id:'escort-intake',icon:'🧭',title:'Escort a New Resident to Intake',manager:'family',item:'New resident (walk with them)',desc:'Meet a new resident at the Help Kiosk and walk them safely to tower intake. Patience is the job.',pickup:{label:'Help Kiosk',x:1080,npc:'New resident',line:'"Thank you for walking with me. I did not know where to start."'},drop:{label:'IN DA BUILDING tower',x:900},bucks:60,respect:20,trust:3,seconds:270,conditionLabel:'Resident calm & safe',repeat:true,daily:true},
 {id:'flyer-drop',icon:'📣',title:'Flyer Drop — Help Signs',manager:'family',item:'Help-sign flyers',desc:'Take In Da Building help flyers from the tower to the Hill Corner Market board.',pickup:{label:'IN DA BUILDING tower',x:900,npc:'Lobby desk',line:'"988, 211, floor doors — put help where people actually walk."'},drop:{label:'Hill Corner Market',x:2220},bucks:55,respect:16,trust:2,seconds:330,conditionLabel:'Flyers dry & neat',repeat:true},
 {id:'clean-shift',icon:'🧹',title:'Clean Block Shift',manager:'workforce',item:'Cleanup kit',desc:'Grab the kit at City Mart, clean the Strip block, return the kit to the tower.',pickup:{label:'City Mart',x:1620,npc:'Shopkeeper Ana',line:'"Kit is ready. A clean block is a resume you can see."'},drop:{label:'IN DA BUILDING tower',x:900},bucks:75,respect:16,trust:2,seconds:360,conditionLabel:'Block visibly clean',repeat:true,daily:true},
 {id:'barber-run',icon:'💈',title:'Barbershop Appointment Run',manager:'family',item:'Appointment card',desc:'Pick up the community appointment card at Sam\'s Barbershop and bring it to Family floor via the tower.',pickup:{label:"Sam's Barbershop",x:2050,npc:'Sam\'s crew',line:'"Card has the week\'s free cuts for residents. Family floor is waiting."'},drop:{label:'IN DA BUILDING tower',x:900},bucks:60,respect:12,trust:2,seconds:330,conditionLabel:'Card intact',repeat:true},
 {id:'pharmacy-pickup',icon:'💊',title:'Pharmacy Pickup (Sealed Bag)',manager:'healing',item:'Sealed pharmacy bag',desc:'Pick up a sealed bag at the Wellness Clinic and deliver it to Healing via the tower. No details, no opening — privacy is part of the job.',pickup:{label:'Wellness Clinic',x:2820,npc:'Clinic desk',line:'"Sealed bag, name on the label only. Thank you for respecting privacy."'},drop:{label:'IN DA BUILDING tower',x:900},bucks:80,respect:18,trust:3,seconds:360,conditionLabel:'Bag sealed & private',repeat:true,reqTrust:3},
 {id:'tenant-package',icon:'📦',title:'Tenant Package Delivery',manager:'tenant',item:'Tenant package',desc:'City Mart has a package for the Corner Café tenant. Business to business, on the clock.',pickup:{label:'City Mart',x:1620,npc:'Shopkeeper Ana',line:'"Café package, fragile corner. Tenants remember reliable runners."'},drop:{label:'Corner Café',x:1400},bucks:65,respect:12,trust:2,seconds:240,conditionLabel:'Package undamaged',repeat:true},
 {id:'event-setup',icon:'🎉',title:'Family Event Setup',manager:'family',item:'Event supplies box',desc:'Carry event supplies from City Mart to the barbershop community board for Family floor night.',pickup:{label:'City Mart',x:1620,npc:'Shopkeeper Ana',line:'"Banners, cups, sign-up sheets — Family night starts with you."'},drop:{label:"Sam's Barbershop",x:2050},bucks:85,respect:16,trust:3,seconds:360,conditionLabel:'Supplies complete',repeat:true},
 {id:'tech-pickup',icon:'💻',title:'Tech Repair Pickup',manager:'ai',item:'Repaired laptop (bagged)',desc:'Pick up a repaired laptop in Oakland and bring it to the AI floor via the tower.',pickup:{label:'Tech Repair',x:2600,npc:'Repair tech',line:'"Fixed, bagged, charger inside. AI floor needs it for class."'},drop:{label:'IN DA BUILDING tower',x:900},bucks:95,respect:14,trust:3,seconds:360,conditionLabel:'Laptop safe & dry',repeat:true,reqTrust:5},
 {id:'donation-drop',icon:'💚',title:'Donation Drop — Healing',manager:'healing',item:'Donation box',desc:'Take the lobby donation box to the North Side Healing Center.',pickup:{label:'IN DA BUILDING tower',x:900,npc:'Lobby desk',line:'"Coats and care kits. Healing Center is expecting this box."'},drop:{label:'Healing Center',x:300},bucks:70,respect:18,trust:3,seconds:360,conditionLabel:'Box complete',repeat:true,daily:true},
 {id:'catering-tenant',icon:'🍽️',title:'Tenant Catering Delivery',manager:'tenant',item:'Catering trays',desc:'Corner Café catering trays go to the South Side tenant row. Keep them level, keep them warm.',pickup:{label:'Corner Café',x:1400,npc:'Ana at the café',line:'"Trays are level and warm. Tenant row pays reliable runners first."'},drop:{label:'Nightlife Row tenants',x:3250},bucks:120,respect:14,trust:3,seconds:420,conditionLabel:'Trays warm & level',repeat:true,reqTrust:8},
 {id:'library-books',icon:'📚',title:'Library Books for Education',manager:'ai',item:'Book tote',desc:'Pick up the education book tote at the Library Steps and bring it to the tower.',pickup:{label:'Library Steps',x:2500,npc:'Tutor Priya',line:'"Evening class books. Education floor thanks you."'},drop:{label:'IN DA BUILDING tower',x:900},bucks:65,respect:14,trust:2,seconds:360,conditionLabel:'Books dry',repeat:true},
];
const EMPTY_WORK={active:null,history:[],completed:0,onTime:0,late:0,failed:0,earnings:0,streak:0,bestStreak:0,dailyDone:[]};

const GOOD_CHOICES=[
 {id:'help',title:'🤝 Help Neighbor Ray',desc:'Carry groceries to his door.',effect:{respect:15,bucks:20,stars:-1},msg:'Ray: "You a real one." Respect up, heat down.'},
 {id:'clean',title:'🧹 Clean the block',desc:'Bag the litter by the bus stop.',effect:{respect:10,bucks:25,stars:-1},msg:'The block notices. Accountability star cleared by action.'},
 {id:'deescalate',title:'🕊️ De-escalate the argument',desc:'Step in calm, separate, listen, walk both sides down.',effect:{respect:20,stars:-2},msg:'No fight, no police, no record. That is strength.'},
 {id:'showup',title:'✅ Show up on time',desc:'Appointment, check-in, your word kept.',effect:{respect:15,bucks:30,stars:-1},msg:'Your word means something out here. Respect up.'},
 {id:'restitution',title:'🛠️ Restitution quest',desc:'Apologize, repair what you broke, make it right.',effect:{respect:15,stars:-2},msg:'Accountability is not punishment — it is repair. Stars cleared.'},
 {id:'referral',title:'🧭 Walk someone to help',desc:'Point a stranger to the Help Kiosk / 988 / 211.',effect:{respect:15,stars:-1},msg:'In Da Building signs are everywhere for a reason. You just became one.'},
];
// 18+ abstract street choices. No instructions, no graphic detail.
const STREET_CHOICES=[
 {id:'package',title:'📦 Run a package',desc:'A dealer offers fast Bucks to move a package across a bridge. Police patrol the crossings.',payout:[120,260],heat:2,memory:2,catchBase:.28},
 {id:'hardware',title:'🔫 Move hardware',desc:'Someone wants unregistered hardware moved quiet. Highest pay, highest heat.',payout:[300,600],heat:3,memory:3,catchBase:.38},
 {id:'robbery',title:'🏪 Stick up a store',desc:'Rob a corner store. Cameras, witnesses, a clerk who knows your face.',payout:[150,400],heat:3,memory:3,catchBase:.42},
 {id:'gangrun',title:'🏴 Gang errand',desc:'Run an errand for the local set. Territory respect if it lands, debt if it does not.',payout:[90,200],heat:2,memory:2,catchBase:.25},
 {id:'corner',title:'🌃 Work the corner',desc:'Sell on the corner for a night. Patrols roll through on a rhythm.',payout:[100,240],heat:2,memory:2,catchBase:.3},
];
const SOLICITATION=[
 {id:'decline',title:'🚶 Decline & keep walking',desc:'"I\'m good." No heat, no drama.',effect:{respect:5},msg:'You kept walking. Nightlife does not own your night.'},
 {id:'help',title:'🧭 Offer help instead',desc:'Share the Help Kiosk, 988, 211, and a safe-ride option.',effect:{respect:15,stars:-1},msg:'"Nobody ever offered that." Respect up. Help is free, always.'},
 {id:'accept',title:'🌙 Accept the solicitation',desc:'Adult, consensual, non-graphic. Costs Bucks, adds heat memory and relationship risk.',cost:80,heat:1,memory:1,catchBase:.15,msg:'The night cost you — Bucks, time, and a little more heat following you home.'},
];
const SHOP=[
 {id:'tee',cat:'Clothes',name:'Designer-inspired graphic tee',price:60,color:'#f8fafc',kind:'outfit'},
 {id:'hoodie',cat:'Clothes',name:'Luxury-street hoodie (inspired style)',price:140,color:'#111827',kind:'outfit'},
 {id:'suit',cat:'Clothes',name:'Tailored fit — job-ready suit',price:320,color:'#1e3a8a',kind:'outfit',respect:10},
 {id:'dress',cat:'Clothes',name:'Night-out fit (inspired style)',price:220,color:'#ec4899',kind:'outfit'},
 {id:'kicks1',cat:'Sneakers',name:'Retro high-top sneakers (inspired)',price:180,color:'#dc2626',kind:'shoes'},
 {id:'kicks2',cat:'Sneakers',name:'Limited runner sneakers (inspired)',price:260,color:'#38bdf8',kind:'shoes'},
 {id:'kicks3',cat:'Sneakers',name:'Clean white court sneakers',price:120,color:'#ffffff',kind:'shoes'},
 {id:'chain',cat:'Gold',name:'Gold chain (in-game)',price:450,kind:'chain'},
 {id:'watch',cat:'Gold',name:'Gold watch (in-game)',price:600,kind:'watch'},
 {id:'grill',cat:'Gold',name:'Gold grill (in-game)',price:380,kind:'grill'},
 {id:'skates',cat:'Rides',name:'Roller skates',price:90,kind:'vehicle',vehicle:'skates',speed:1.35},
 {id:'bike',cat:'Rides',name:'City bike',price:250,kind:'vehicle',vehicle:'bike',speed:1.7},
 {id:'ebike',cat:'Rides',name:'E-bike',price:700,kind:'vehicle',vehicle:'ebike',speed:2.1},
 {id:'car',cat:'Rides',name:'Used sedan (in-game)',price:2500,kind:'vehicle',vehicle:'car',speed:2.8},
 {id:'whip',cat:'Rides',name:'Dream whip (in-game)',price:9000,kind:'vehicle',vehicle:'whip',speed:3.4},
];
const DATES=[
 {id:'coffee',name:'Coffee date — Maya (adult)',cost:35,desc:'Corner Café, conversation, consent-forward. She respects ambition.'},
 {id:'dinner',name:'Dinner date — Jordan (adult)',cost:110,desc:'Strip District dinner. What you spend reflects your account.'},
 {id:'incline',name:'Incline + skyline — Alex (adult)',cost:60,desc:'Ride the incline, city lights, real talk about goals.'},
 {id:'ballgame',name:'Ballgame date — Taylor (adult)',cost:150,desc:'North Side seats. Fun costs — budget it.'},
];
const SESSIONS=[
 {id:'healing-session',title:'💚 Healing session (Floor 07)',desc:'Sit with a counselor. Face what happened, plan what is next.'},
 {id:'legal-session',title:'⚖️ Legal session (Floor 01)',desc:'Review your record, your rights, your restitution plan.'},
 {id:'mentor-session',title:'🧭 Mentor session (Ms. Dee)',desc:'Accountability check-in. Earn back graces, one honest hour at a time.'},
];
const BILLBOARDS=['IN DA BUILDING — HELP IS FREE','988 · CALL/TEXT','211 · LOCAL HELP','FLOOR 01 LEGAL AID →','JOBS FLOOR 02 →','HEALING FLOOR 07 →','YOUR COMMUNITY. YOUR BUILDING.','EMERGENCY HELP ALWAYS FREE'];
const DEFAULT_STATE={bucks:0,respect:0,stars:0,done:[],log:[],adult:null,safe:false,heatMemory:0,clearance:3,sessionsNeeded:0,cleanDays:0,day:1,inventory:[],equipped:{},vehicle:'walk',spent:0,earned:0,relationships:{},caught:0,escaped:0,trust:{},work:{...EMPTY_WORK}};


const SCENES={
 north:{img:'media/outside-northside.jpg',label:'North Side Riverwalk · stadium lights, food trucks, yellow bridge',objective:'Follow the river toward the bridge',filter:'saturate(1.05)'},
 downtown:{img:'media/outside-downtown.jpg',label:'Downtown · IN DA BUILDING tower',objective:'Enter the tower — work on your life',filter:'saturate(1.08)'},
 strip:{img:'media/outside-strip.jpg',label:'Strip District Wholesale Market · Penn Ave Produce Row, morning',objective:'Find the loading dock contact',filter:'saturate(1.06)'},
 hill:{img:'media/outside-hill.jpg',label:'Wylie Ave — Hill District · steep street, corner market, skyline',objective:'Meet Marcus at the corner store',filter:'saturate(1.04)'},
 oakland:{img:'media/outside-oakland.jpg',label:'Oakland · Cathedral of Learning, evening classes',objective:'Meet at the library steps',filter:'saturate(1.03)'},
 south:{img:'media/outside-south.jpg',label:'South Side · Carson St nightlife & incline',objective:'Nightlife row — choose your night',filter:'saturate(1.12) contrast(1.04)'},
};
const NPC_PORTRAITS={mentor:'media/outside-face-woman.jpg',neighbor:'media/outside-face-man.jpg',keeper:'media/outside-face-woman.jpg',youth:'media/outside-face-man.jpg',crew:'media/outside-face-man.jpg',runner:'media/outside-face-man.jpg',slope:'media/outside-face-woman.jpg',river:'media/outside-face-woman.jpg',dock:'media/outside-face-man.jpg',marcus:'media/outside-face-man.jpg',tutor:'media/outside-face-woman.jpg'};
const SHOP_IMAGES={Clothes:'media/outside-shop.jpg',Sneakers:'media/outside-shop.jpg',Gold:'media/outside-gold.jpg',Rides:'media/outside-south.jpg'};

export default function Outside({avatar,onEnterTower,onOpenFloorId}){
  const wrapRef=useRef(null);
  const pos=useRef({x:900,y:438,tx:null,flip:1,moving:false});
  const keys=useRef({}); const joy=useRef({x:0,y:0});
  const police=useRef([{x:400,dir:1,speed:.055},{x:1500,dir:-1,speed:.07},{x:2500,dir:1,speed:.06},{x:3300,dir:-1,speed:.075}]);
  const [night,setNight]=useState(true);
  const [policePos,setPolicePos]=useState([400,1500,2500,3300]);
  const [moving,setMoving]=useState(false);
  const [dialog,setDialog]=useState(null);
  const [playerX,setPlayerX]=useState(900);
  const [traveling,setTraveling]=useState(null);
  const [state,setState]=useState(()=>{const raw={...DEFAULT_STATE,...load('idb-outside',{}),...load('idb-outside-v2',{})};
    return {...raw,trust:raw.trust||{},work:{...EMPTY_WORK,...(raw.work||{})}};});
  const [nowTick,setNowTick]=useState(Date.now());
  const reduced=typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const adultLayer=state.adult===true&&!state.safe;
  const district=DISTRICTS.find(d=>playerX>=d.x0&&playerX<d.x1)||DISTRICTS[1];
  const near=(()=>{let best=null,bd=110;
    for(const sf of STOREFRONTS){const d=Math.abs(sf.x-playerX);if(d<bd){bd=d;best={kind:'store',...sf};}}
    for(const n of NPCS){const d=Math.abs(n.x-playerX);if(d<85&&d<bd){bd=d;best={kind:'npc',...n};}}
    return best;})();
  const starPower=Math.max(0,state.respect)+state.clearance*25;
  const persist=s=>{setState(s);save('idb-outside-v2',s);save('idb-outside',s);};
  const log=(s,msg)=>({...s,log:[msg,...(s.log||[])].slice(0,8)});
  const say=(title,body)=>{ setDialog({title,body}); try{ window.dispatchEvent(new CustomEvent('idb:dialogue')); }catch{} };

  const applyGood=(effect,msg)=>{
    let s={...state,bucks:state.bucks+(effect.bucks||0),earned:state.earned+(effect.bucks||0),
      respect:Math.max(0,state.respect+(effect.respect||0)),
      stars:clamp(state.stars+(effect.stars||0),0,5)};
    persist(log(s,msg));say('Accountability',msg);
  };
  const completeMission=m=>{
    if(state.done.includes(m.id)&&!m.repeat){say(m.title,'Already completed — respect. Pick the next mission.');return;}
    let s={...state,bucks:state.bucks+m.bucks,earned:state.earned+m.bucks,respect:state.respect+m.respect,
      stars:Math.max(0,state.stars-1),done:m.repeat?state.done:[...state.done,m.id]};
    persist(log(s,`Mission complete: ${m.title} (+${m.bucks} Building Bucks)`));
    say('🏆 Mission complete: '+m.title,`+${m.bucks} Building Bucks · +${m.respect} Respect · star cleared by showing up. Legal money, clean account.`);
  };

  // ---- Accountability loop: caught vs escaped ----
  const caughtConsequence=(s,what)=>{
    const fine=100+s.stars*60;
    const clearance=Math.max(0,s.clearance-1);
    if(s.work?.active){const aj=WORK_JOBS.find(j=>j.id===s.work.active.jobId);
      s={...s,trust:{...s.trust,[aj?.manager||'boss']:Math.max(0,(s.trust[aj?.manager||'boss']||0)-3)},
        work:{...s.work,active:null,failed:s.work.failed+1,streak:0,
          history:[{title:aj?aj.title:'Work job',result:'Failed — police stop while working',day:s.day,bucks:0},...s.work.history].slice(0,12)}};}
    let out={...s,bucks:s.bucks-fine,spent:s.spent+fine,respect:Math.max(0,s.respect-30),
      stars:clamp(s.stars+2,0,5),heatMemory:Math.max(0,s.heatMemory-3),
      clearance,sessionsNeeded:s.sessionsNeeded+2,caught:s.caught+1,cleanDays:0};
    out=log(out,`🚨 CAUGHT (${what}). Police reported back to In Da Building. Fine ${fine} Bucks, Star Power down, clearance ${clearance}/3.`);
    persist(out);
    say('🚨 Caught — police report to Da Building',
      `You got caught: ${what}. Fine: ${fine} Building Bucks${out.bucks<0?' — your account is now in DEBT ('+out.bucks+')':''}. Respect/Star Power down. `+
      `Floor clearance dropped to ${clearance}/3 — many floors now lock until you earn back graces: attend ${out.sessionsNeeded} session(s) (Healing / Legal / Mentor), do restitution, stack clean days. `+
      `Emergency help, Basement, and the tower NEVER lock. Inside, you work on your life — that door stays open.`);
  };
  const streetChoice=c=>{
    const nearPolice=police.current.some(p=>Math.abs(p.x-pos.current.x)<260);
    const catchChance=clamp(c.catchBase+(nearPolice?.22:0)+state.stars*.05+state.heatMemory*.02,0,.92);
    if(Math.random()<catchChance){caughtConsequence(state,c.title);return;}
    const payout=Math.round(c.payout[0]+Math.random()*(c.payout[1]-c.payout[0]));
    let s={...state,bucks:state.bucks+payout,earned:state.earned+payout,
      stars:clamp(state.stars+c.heat,0,5),heatMemory:state.heatMemory+c.memory,escaped:state.escaped+1};
    persist(log(s,`🌃 Escaped another day: ${c.title} (+${payout} Bucks, heat memory ${s.heatMemory}). It catches up eventually.`));
    say('🌃 You got away — this time',
      `+${payout} Building Bucks. Nobody caught you tonight. But heat memory is now ${s.heatMemory}: witnesses, cameras, gang debt, stress on your body and relationships. `+
      `Escaping another day of doing wrong works — until it catches up with you. Clean days and sessions burn heat memory down.`);
  };
  const solicitationChoice=c=>{
    if(c.effect){applyGood(c.effect,c.msg);return;}
    if(state.bucks<c.cost){say('💸 Not enough Bucks',`That costs ${c.cost} Building Bucks; your account holds ${state.bucks}. Spending reflects your account — earn legal money or choose different.`);return;}
    const nearPolice=police.current.some(p=>Math.abs(p.x-pos.current.x)<260);
    if(Math.random()<clamp(c.catchBase+(nearPolice?.2:0)+state.stars*.04,0,.9)){
      caughtConsequence({...state,bucks:state.bucks-c.cost,spent:state.spent+c.cost},'solicitation stop');return;}
    let s={...state,bucks:state.bucks-c.cost,spent:state.spent+c.cost,
      stars:clamp(state.stars+(c.heat||0),0,5),heatMemory:state.heatMemory+(c.memory||0),escaped:state.escaped+1};
    persist(log(s,`🌙 Nightlife choice (-${c.cost} Bucks, heat memory ${s.heatMemory}).`));say('🌙 Nightlife',c.msg);
  };
  const nextDay=()=>{
    let s={...state,day:state.day+1,work:{...state.work,dailyDone:[]}};
    // heat memory catches up: audit / witness / camera / gang debt / health
    if(s.heatMemory>0&&Math.random()<clamp(s.heatMemory*.09,0,.75)){
      const events=[
        ['camera footage surfaced',()=>caughtConsequence(s,'camera footage from a past night')],
        ['a witness talked',()=>caughtConsequence(s,'witness statement')],
        ['gang debt came due',()=>{const due=80+s.heatMemory*20;let o={...s,bucks:s.bucks-due,spent:s.spent+due,heatMemory:Math.max(0,s.heatMemory-2)};persist(log(o,`🏴 Gang debt collected: -${due} Bucks.`));say('🏴 It catches up','The set collected a debt: -'+due+' Building Bucks'+(o.bucks<0?' — account in DEBT ('+o.bucks+')':'')+'. Fast money always sends a bill.');}],
        ['your body paid',()=>{let o={...s,respect:Math.max(0,s.respect-10),heatMemory:Math.max(0,s.heatMemory-1)};persist(log(o,'💔 Health/relationship cost from street nights.'));say('💔 It catches up','No police — but your health and relationships paid for the street nights. Respect -10. Healing Floor 07 is free.');}],
      ];
      events[Math.floor(Math.random()*events.length)][1]();return;
    }
    s={...s,cleanDays:s.cleanDays+1,heatMemory:Math.max(0,s.heatMemory-1),
      stars:Math.max(0,s.stars-(s.cleanDays%3===0?1:0))};
    persist(log(s,`🌅 Day ${s.day}: clean day ${s.cleanDays}. Heat memory ${s.heatMemory}.`));
    say('🌅 Day '+s.day,`Clean day #${s.cleanDays}. Heat memory cooled to ${s.heatMemory}. ${s.sessionsNeeded>0?`You still owe ${s.sessionsNeeded} session(s) to restore floor clearance.`:'Clearance full — keep it that way.'}`);
  };
  const attendSession=sess=>{
    let s={...state,respect:state.respect+15,stars:Math.max(0,state.stars-1),
      sessionsNeeded:Math.max(0,state.sessionsNeeded-1),heatMemory:Math.max(0,state.heatMemory-1)};
    if(s.sessionsNeeded===0&&s.clearance<3){s.clearance=Math.min(3,s.clearance+1);s.sessionsNeeded=s.clearance<3?1:0;}
    persist(log(s,`✅ Attended: ${sess.title}. Clearance ${s.clearance}/3.`));
    say(sess.title,`You showed up and did the work. Respect +15, star cleared. Floor clearance now ${s.clearance}/3${s.sessionsNeeded?` — ${s.sessionsNeeded} more session(s) to the next level`:' — full access restored'}. Graces are earned, not bought.`);
  };
  const buy=item=>{
    if(state.inventory.includes(item.id)&&item.kind!=='vehicle'){equip(item);return;}
    if(state.bucks<item.price){say('💸 Insufficient funds',`${item.name} costs ${item.price} Building Bucks; your account holds ${state.bucks}. What you spend reflects your account — missions, shifts, and business earn legal Bucks.`);return;}
    let s={...state,bucks:state.bucks-item.price,spent:state.spent+item.price,
      respect:state.respect+(item.respect||0),
      inventory:[...new Set([...state.inventory,item.id])]};
    if(item.kind==='vehicle')s.vehicle=item.vehicle;
    s.equipped={...s.equipped,[item.kind]:item.id};
    persist(log(s,`🛍️ Bought ${item.name} (-${item.price} Bucks). Balance ${s.bucks}.`));
    say('🛍️ '+item.name,`-${item.price} Building Bucks. Balance: ${s.bucks}.${s.bucks<100?' ⚠️ Low balance — debt warning: fines or dates could push you negative.':''} ${item.kind==='vehicle'?'You are riding it now — faster across districts.':'Equipped on your avatar.'}`);
  };
  const equip=item=>{
    let s={...state,equipped:{...state.equipped,[item.kind]:item.id}};
    if(item.kind==='vehicle')s.vehicle=item.vehicle;
    persist(s);say('👟 Equipped',item.name+' is on. Fresh fit, same accountability.');
  };
  const goDate=d=>{
    if(state.bucks<d.cost){say('💸 Insufficient funds',`${d.name} costs ${d.cost} Bucks; balance ${state.bucks}. Dates reflect your account — plan, earn, then spend.`);return;}
    const rel=(state.relationships[d.id]||0)+1;
    let s={...state,bucks:state.bucks-d.cost,spent:state.spent+d.cost,respect:state.respect+10,
      relationships:{...state.relationships,[d.id]:rel}};
    persist(log(s,`💛 Date: ${d.name} (-${d.cost} Bucks, connection level ${rel}).`));
    say('💛 '+d.name,`-${d.cost} Building Bucks · balance ${s.bucks} · connection level ${rel}. Consent-forward, adult, honest about money and goals. Respect +10.`);
  };


  // ---- v3.2 Work for Da Building loop ----
  const activeJob=state.work.active?WORK_JOBS.find(j=>j.id===state.work.active.jobId):null;
  const totalTrust=Object.values(state.trust||{}).reduce((a,b)=>a+b,0);
  const dailyJobs=WORK_JOBS.filter(j=>j.daily);
  const featuredDaily=[0,1,2].map(i=>dailyJobs[(state.day+i)%dailyJobs.length]).filter(Boolean);
  const jobRemaining=activeJob?Math.max(0,Math.round((state.work.active.deadlineAt-nowTick)/1000)):0;
  const jobLate=!!activeJob&&nowTick>state.work.active.deadlineAt;
  const nearPickup=!!activeJob&&state.work.active.stage==='pickup'&&Math.abs(playerX-activeJob.pickup.x)<150;
  const nearDrop=!!activeJob&&state.work.active.stage==='carrying'&&Math.abs(playerX-activeJob.drop.x)<150;
  useEffect(()=>{if(!state.work.active)return;const iv=setInterval(()=>setNowTick(Date.now()),1000);return ()=>clearInterval(iv);},[state.work.active?.jobId,state.work.active?.stage]);
  const acceptJob=job=>{
    if(state.work.active){say('📱 Already on a job',`Finish "${activeJob.title}" first — managers trust runners who finish. Your phone HUD shows the objective.`);return;}
    const mgrTrust=state.trust[job.manager]||0;
    if(job.reqTrust&&mgrTrust<job.reqTrust){say('🔒 Trust needed',`${MANAGERS[job.manager].name} unlocks "${job.title}" at ${job.reqTrust} trust. You have ${mgrTrust}. Run simpler jobs for this manager first.`);return;}
    if(featuredDaily.some(j=>j.id===job.id)&&state.work.dailyDone.includes(job.id)){say('📅 Daily done','That daily job is done for today. Next day refreshes the board — repeatable shifts stay open.');return;}
    const active={jobId:job.id,stage:'pickup',acceptedAt:Date.now(),deadlineAt:Date.now()+job.seconds*1000,condition:100,temptation:null,temptationsResisted:0};
    persist(log({...state,work:{...state.work,active}},`🧰 Job accepted: ${job.title} (${MANAGERS[job.manager].name}).`));
    say('🧰 Job accepted: '+job.title,`From ${MANAGERS[job.manager].icon} ${MANAGERS[job.manager].name} (${MANAGERS[job.manager].floor}). Go to ${job.pickup.label}, pick up: ${job.item}. Then deliver to ${job.drop.label}. Timer ${Math.round(job.seconds/60)} min — ${job.conditionLabel.toLowerCase()}. Phone HUD is tracking you.`);
    travelTo(job.pickup.x,job.pickup.label);
  };
  const pickupJob=()=>{
    if(!activeJob||!nearPickup)return;
    const temptation=adultLayer
      ?{title:'🌃 Temptation en route',desc:'A corner runner waves you over: "Quick Bucks, two minutes, nobody sees." The manager\'s item is in your hands and the clock is running.'}
      :{title:'👋 Distraction en route',desc:'Friends wave you over to hang out. The item is in your hands and the clock is running. The Building is counting on you.'};
    persist({...state,work:{...state.work,active:{...state.work.active,stage:'carrying',condition:100,temptation}}});
    say('📦 Picked up: '+activeJob.item,`${activeJob.pickup.npc}: ${activeJob.pickup.line} Now deliver to ${activeJob.drop.label}. ${activeJob.conditionLabel} — condition 100%. Watch patrols and distractions.`);
    travelTo(activeJob.drop.x,activeJob.drop.label);
  };
  const temptationChoice=kind=>{
    if(!activeJob||!state.work.active.temptation)return;
    const a=state.work.active;
    if(kind==='stay'){
      persist(log({...state,respect:state.respect+8,work:{...state.work,active:{...a,temptation:null,temptationsResisted:a.temptationsResisted+1}}},
        `🧭 Stayed on task during ${activeJob.title}.`));
      say('🧭 Stayed on task','You kept moving. Respect +8, condition protected, manager trust on the line — and you are holding it. That is the whole game.');return;
    }
    if(kind==='shortcut'){
      const nearPolice=police.current.some(p=>Math.abs(p.x-pos.current.x)<300);
      if(adultLayer&&(state.stars>=2||nearPolice)&&Math.random()<.45){caughtConsequence(state,'shortcut stop while carrying a work item');return;}
      persist(log({...state,work:{...state.work,active:{...a,temptation:null,deadlineAt:a.deadlineAt+45000,condition:Math.max(10,a.condition-30)}}},
        `⚠️ Shortcut on ${activeJob.title}: faster, item condition dropped.`));
      say('⚠️ Shortcut taken','+45 seconds on the clock, but the item took damage: condition -30%. Managers notice. Deliver it and own the result.');return;
    }
    // hang out / stop
    persist(log({...state,work:{...state.work,active:{...a,temptation:null,deadlineAt:a.deadlineAt-60000,condition:Math.max(10,a.condition-20)}}},
      `⏰ Stopped en route on ${activeJob.title}: time and condition lost.`));
    say('⏰ You stopped','-60 seconds, condition -20%. The clock does not care about good intentions. Move.');
  };
  const deliverJob=()=>{
    if(!activeJob||!nearDrop)return;
    const a=state.work.active;
    const nearPolice=police.current.some(p=>Math.abs(p.x-pos.current.x)<300);
    if((state.stars>=3||(state.stars>=2&&nearPolice))&&Math.random()<.4){caughtConsequence(state,'police stop while delivering for Da Building');return;}
    const onTime=Date.now()<=a.deadlineAt;
    const condition=clamp(a.condition-(jobLate?15:0),5,100);
    const quality=onTime&&condition>=70?1:onTime||condition>=70?.7:.45;
    const bucks=Math.round(activeJob.bucks*quality), respect=Math.round(activeJob.respect*quality)+(a.temptationsResisted*4);
    const trustGain=quality===1?activeJob.trust:Math.max(1,activeJob.trust-1);
    const mgrTrust=(state.trust[activeJob.manager]||0)+trustGain;
    let s={...state,bucks:state.bucks+bucks,earned:state.earned+bucks,respect:state.respect+respect,
      stars:onTime?Math.max(0,state.stars-1):state.stars,
      trust:{...state.trust,[activeJob.manager]:mgrTrust},
      work:{...state.work,active:null,completed:state.work.completed+1,
        onTime:state.work.onTime+(onTime?1:0),late:state.work.late+(onTime?0:1),
        earnings:state.work.earnings+bucks,streak:onTime?state.work.streak+1:0,
        bestStreak:Math.max(state.work.bestStreak,onTime?state.work.streak+1:0),
        dailyDone:featuredDaily.some(j=>j.id===activeJob.id)?[...new Set([...state.work.dailyDone,activeJob.id])]:state.work.dailyDone,
        history:[{title:activeJob.title,result:(onTime?'On time':'Late')+` · condition ${condition}%`,day:state.day,bucks},...state.work.history].slice(0,12)}};
    // Work as restitution: on-time delivery earns session credit / clearance back.
    let clearanceNote='';
    if(onTime&&s.sessionsNeeded>0){s={...s,sessionsNeeded:s.sessionsNeeded-1};
      if(s.sessionsNeeded===0&&s.clearance<3){s={...s,clearance:Math.min(3,s.clearance+1),sessionsNeeded:s.clearance+1<3?1:0};
        clearanceNote=` Floor clearance restored to ${s.clearance}/3 — work earned your graces back.`;}}
    persist(log(s,`🏆 Delivered: ${activeJob.title} (+${bucks} Bucks, ${MANAGERS[activeJob.manager].name} trust ${mgrTrust}).`));
    say((onTime?'🏆 Delivered on time: ':'⏰ Delivered late: ')+activeJob.title,
      `+${bucks} Building Bucks · +${respect} Respect · ${MANAGERS[activeJob.manager].name} trust +${trustGain} (now ${mgrTrust}, ${trustLevel(mgrTrust)[0]}). Condition ${condition}%.${onTime?' Star cleared by showing up.':' Late/damaged pays less and trust grows slower — next run, protect the clock.'}${clearanceNote} This goes on your playable resume.`);
  };
  const abandonJob=(keep=false)=>{
    if(!activeJob)return;
    const mgrTrust=Math.max(0,(state.trust[activeJob.manager]||0)-(keep?5:2));
    let s={...state,respect:Math.max(0,state.respect-(keep?20:8)),
      trust:{...state.trust,[activeJob.manager]:mgrTrust},
      sessionsNeeded:state.sessionsNeeded+(keep?1:0),
      work:{...state.work,active:null,failed:state.work.failed+1,streak:0,
        history:[{title:activeJob.title,result:keep?'Kept the item — trust broken':'Abandoned',day:state.day,bucks:0},...state.work.history].slice(0,12)}};
    persist(log(s,keep?`💔 Kept the item on ${activeJob.title}. Manager trust broken.`:`🚶 Abandoned ${activeJob.title}.`));
    say(keep?'💔 You kept the item':'🚶 Job abandoned',
      keep?`${MANAGERS[activeJob.manager].name} trust -5 (now ${mgrTrust}), Respect -20, and a restitution session is owed. Managers remember. Earn it back with clean deliveries and sessions.`
          :`${MANAGERS[activeJob.manager].name} trust -2 (now ${mgrTrust}). Quitting a job is allowed; quitting every job is a reputation.`);
  };

  const interact=useCallback(()=>{
    if(!near)return;
    if(near.kind==='store'){
      if(near.action==='tower'){onEnterTower&&onEnterTower();return;}
      if(near.action==='kiosk'){say('🆘 Help Kiosk — free, always','In crisis? Call/text 988 · Text HOME to 741741 · Dial 211 for local help. Emergency help never locks, at any star level, in any district.');return;}
      if(near.action==='social'){
        if(!adultLayer){say('🌃 Nightlife Row','Adult layer is off (Safe Mode / under-18). The Building, help kiosks, missions, and shops stay open.');return;}
        say('🌃 Nightlife Row','Link up, dates, and street choices are in the panels below. Consent-forward, adult, non-graphic. Police patrol this strip — heat is real.');return;}
      const locked=state.clearance<2||(state.stars>=4&&state.clearance<3);
      if(locked){say('🔒 Floor locked — clearance '+state.clearance+'/3',
        'Police reported back to Da Building and this floor is locked until you earn back graces: attend sessions (Healing/Legal/Mentor), restitution, clean days. Emergency help, Basement, and the tower never lock.');return;}
      const m=MISSIONS.find(mm=>mm.at===near.id&&(!state.done.includes(mm.id)||mm.repeat));
      if(m&&window.confirm(`Start/complete mission "${m.title}" here? OK = mission, Cancel = enter door`)){completeMission(m);}
      else onOpenFloorId&&onOpenFloorId(near.floor);
    }else{
      const m=MISSIONS.find(mm=>mm.at===near.id&&!state.done.includes(mm.id));
      setDialog({title:near.name,body:near.line+(m?` Mission available: ${m.title} — ${m.desc}`:'')+
        (near.gang&&adultLayer?' Street choices are in the 18+ panel below — risk, heat, and consequences included.':''),mission:m||null});
    }
  },[near,state,adultLayer]);

  // Movement + police patrol loop (visuals are photo scene layers)
  useEffect(()=>{
    let raf,last=performance.now(),tick=0;
    const frame=(t)=>{
      const dt=Math.min(50,t-last);last=t;const p=pos.current;tick++;
      let vx=(keys.current.right?1:0)-(keys.current.left?1:0)+joy.current.x;
      if(p.tx!==null&&Math.abs(vx)<.1){const dx=p.tx-p.x;if(Math.abs(dx)>10)vx=Math.sign(dx);else p.tx=null;}
      const veh=SHOP.find(i=>i.vehicle===state.vehicle);
      const sp=(reduced?0.35:0.62)*(veh?veh.speed:1);
      const mv=Math.abs(vx)>.1;
      if(mv){p.x=clamp(p.x+vx*sp*dt,40,WORLD.w-40);if(vx)p.flip=vx>0?1:-1;}
      if(tick%6===0){setPlayerX(Math.round(p.x));setMoving(mv);}
      for(const car of police.current){car.x+=car.dir*car.speed*dt*(reduced?.5:1);
        if(car.x<80||car.x>WORLD.w-80)car.dir*=-1;}
      if(tick%10===0)setPolicePos(police.current.map(c=>Math.round(c.x)));
      raf=requestAnimationFrame(frame);
    };
    raf=requestAnimationFrame(frame);
    return ()=>cancelAnimationFrame(raf);
  },[reduced,state.vehicle]);

  useEffect(()=>{
    const dn=e=>{const k=e.key.toLowerCase();
      if(['arrowleft','a'].includes(k))keys.current.left=true;
      if(['arrowright','d'].includes(k))keys.current.right=true;
      if(['arrowup','w'].includes(k))keys.current.up=true;
      if(['arrowdown','s'].includes(k))keys.current.down=true;
      if(k==='e')interact();};
    const up=e=>{const k=e.key.toLowerCase();
      if(['arrowleft','a'].includes(k))keys.current.left=false;
      if(['arrowright','d'].includes(k))keys.current.right=false;
      if(['arrowup','w'].includes(k))keys.current.up=false;
      if(['arrowdown','s'].includes(k))keys.current.down=false;};
    window.addEventListener('keydown',dn);window.addEventListener('keyup',up);
    return ()=>{window.removeEventListener('keydown',dn);window.removeEventListener('keyup',up);};
  },[interact]);

  const tapMove=e=>{
    const r=wrapRef.current.getBoundingClientRect();
    const frac=clamp((e.clientX-r.left)/r.width,0,1);
    pos.current.tx=clamp(district.x0+frac*(district.x1-district.x0),40,WORLD.w-40);
  };
  const joyStart=e=>{const r=e.currentTarget.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
    const move=ev=>{const t=ev.touches?ev.touches[0]:ev;joy.current.x=clamp((t.clientX-cx)/36,-1,1);joy.current.y=clamp((t.clientY-cy)/36,-1,1);};
    const end=()=>{joy.current={x:0,y:0};window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',end);};
    window.addEventListener('pointermove',move);window.addEventListener('pointerup',end);move(e);};
  const travelTo=(x,label)=>{pos.current.tx=x;const dest=DISTRICTS.find(d=>x>=d.x0&&x<d.x1);
    if(dest&&dest.id!==district.id){setTraveling(dest.name);setTimeout(()=>setTraveling(null),reduced?60:1400);}
    say('🧭 Traveling'+(label?' — '+label:dest?' — '+dest.name:''),'Crossing bridges and territory lines — watch patrols on the minimap. '+(dest?SCENES[dest.id].objective+'.':''));};

  return <section id="outside" className="section">
    <p className="eyebrow amber-text">OUTSIDE DA BUILDING · PITTSBURGH STREETS</p>
    <h2>Inside, you work on your life. Outside, life tests the work.</h2>
    <p className="muted">A Pittsburgh-inspired city: hills, three rivers and bridges, the Strip, the Hill, Oakland, South Side nightlife, an incline, tunnels — and In Da Building help signs <strong>everywhere</strong>. Police patrol with vision cones. Fictional gang territories color the map. Fast money exists out here, and so does accountability: get caught and police report back to Da Building, your Star Power drops, floors lock, and sessions earn your graces back. Don't get caught and you escaped another day — until heat memory catches up with you. Emergency help, Basement, and the tower <strong>never</strong> lock. Prefer lists? <a className="contact" href="#assistance">Assistance Directory</a> · <a className="contact" href="#floors">Floor Directory</a>.</p>

    <div className="hud" role="status" aria-label="Game status">
      <span>💵 {state.bucks} Building Bucks {state.bucks<0?'⚠️ DEBT':''} <small>account balance</small></span>
      <span>🌟 Star Power {starPower}</span>
      <span>✊ Respect {state.respect}</span>
      <span aria-label={`Heat stars ${state.stars} of 5`}>{'⭐'.repeat(state.stars)}{'☆'.repeat(5-state.stars)} Heat</span>
      <span>🔑 Clearance {state.clearance}/3{state.sessionsNeeded?` · ${state.sessionsNeeded} session(s) owed`:''}</span>
      <span>🔥 Heat memory {state.heatMemory}</span>
      <span>📍 {district.name} · Day {state.day} · clean days {state.cleanDays}</span>
      <span>🚶 {state.vehicle}</span>
      <button className="btn outline small" onClick={()=>setNight(!night)} aria-pressed={night}>{night?'☀️ Day':'🌙 Night'}</button>
      <button className="btn amber small" onClick={nextDay}>🌅 Next day</button>
    </div>
    {state.bucks<0&&<p className="muted">⚠️ <strong>Debt warning:</strong> your account is negative ({state.bucks} Bucks). Fines and spending reflect your account. Legal shifts, missions, and business income dig you out — street money digs deeper.</p>}

    {state.adult===null&&<article className="card door-page"><h4>🔞 Outside street layer — age check</h4>
      <p>The street includes adult nightlife, solicitation choices, and abstract crime choices with real consequences. Non-graphic, no explicit content. Are you 18 or older?</p>
      <div className="row wrap">
        <button className="btn amber" onClick={()=>persist({...state,adult:true})}>I am 18+ — unlock street layer</button>
        <button className="btn outline" onClick={()=>persist({...state,adult:false,safe:true})}>Under 18 / Safe Mode</button>
      </div></article>}
    {state.adult!==null&&<p className="muted">
      <label className="check-inline"><input type="checkbox" checked={state.safe}
        onChange={e=>persist({...state,safe:e.target.checked})}/> Safe Mode (hide crime / solicitation / dating layer — facility &amp; minor safe)</label>
      {state.adult===false?' · 18+ layer locked for this profile.':''}</p>}

    <div className="street-wrap outside-scene" ref={wrapRef} onClick={tapMove} tabIndex="0"
      aria-label="Outside Da Building Pittsburgh photorealistic street scene. Tap to walk, arrow keys or WASD to move, E to interact.">
      <img key={district.id+(night?'n':'d')} className="scene-img" src={SCENES[district.id].img} loading="lazy" decoding="async"
        alt={SCENES[district.id].label}
        style={{filter:SCENES[district.id].filter+(night?' brightness(.88) contrast(1.06)':' brightness(1.28) saturate(.92) hue-rotate(-4deg)'),
          transform:`scale(1.12) translateX(${((playerX-district.x0)/(district.x1-district.x0)-.5)*-4}%)`}}/>
      <div className="scene-rain" aria-hidden="true"/><div className="scene-sweep" aria-hidden="true"/>
      <div className="scene-vignette" aria-hidden="true"/>
      <div className="scene-topbar">
        <span className="scene-district">{SCENES[district.id].label}</span>
        <span className="scene-clock">{night?'12:47 AM · 38°F':'Day shift · Pittsburgh'}</span>
      </div>
      <div className="scene-objective">OBJECTIVE<strong>{activeJob?(state.work.active.stage==='pickup'?'Pick up: '+activeJob.item+' @ '+activeJob.pickup.label:'Deliver: '+activeJob.item+' → '+activeJob.drop.label):near?(near.kind==='store'?'Enter '+near.label:'Talk to '+near.name):SCENES[district.id].objective}</strong>
        <small>{district.name}{district.gang&&adultLayer?' · '+district.gang+' territory':''}</small></div>
      <div className="scene-billboard" aria-hidden="true">{BILLBOARDS[Math.floor(playerX/430)%BILLBOARDS.length]}</div>
      {STOREFRONTS.filter(sf=>sf.district===district.id).map((sf,i)=>(
        <button key={sf.id} className="scene-marker" style={{left:(12+i*24)+'%'}} aria-label={'Go to '+sf.label}
          onClick={e=>{e.stopPropagation();travelTo(sf.x);}}>
          <span>{sf.icon}</span><small>{sf.label}</small></button>))}
      {NPCS.filter(n=>n.x>=district.x0&&n.x<district.x1).map((n,i)=>(
        <button key={n.id} className="scene-npc" style={{left:(58+i*13)+'%'}} aria-label={'Talk to '+n.name}
          onClick={e=>{e.stopPropagation();travelTo(n.x);}}>
          <img src={NPC_PORTRAITS[n.id]} loading="lazy" alt=""/><small>{n.name.split(' (')[0]}</small></button>))}
      {policePos.some(px=>Math.abs(px-playerX)<300)&&<div className="scene-police" role="alert">🚨 POLICE PATROL NEAR — catch risk up</div>}
      {(avatar.body==='man'||avatar.body==='woman')&&<figure className={'scene-player'+(moving&&!reduced?' walking':'')}>
        <img src={avatar.body==='man'?'media/outside-char-man.jpg':'media/outside-char-woman.jpg'} loading="lazy"
          alt={'Realistic resident character — '+(avatar.name||'you')}/>
        <figcaption>{avatar.name||'YOU'} · {state.vehicle}{state.equipped?.shoes?' · fresh kicks':''}{state.equipped?.chain?' · gold chain':''}</figcaption>
      </figure>}
      {traveling&&<div className="scene-travel" role="status">🌉 CROSSING TO<strong>{traveling.toUpperCase()}</strong><small>{SCENES[DISTRICTS.find(d=>d.name===traveling)?.id]?.objective}</small></div>}
      <div className="scene-minimap" aria-label="Pittsburgh minimap">
        {DISTRICTS.map(d=><i key={d.id} style={{left:(d.x0/WORLD.w*100)+'%',width:((d.x1-d.x0)/WORLD.w*100)+'%',background:d.color}}/>)}
        {RIVERS.map(rx=><b key={rx} style={{left:(rx/WORLD.w*100)+'%'}}/>)}
        {policePos.map((px,i)=><em key={i} className="mm-police" style={{left:(px/WORLD.w*100)+'%'}}/>)}
        <em className="mm-player" style={{left:(playerX/WORLD.w*100)+'%'}}/>
        <span>PITTSBURGH · {district.name.toUpperCase()}</span>
      </div>
      <div className="scene-controls-hint" aria-hidden="true"><span>E Talk</span><span>F Interact</span><span>Tap Walk</span></div>

      {activeJob&&<div className="work-phone" role="status" aria-label="Work phone HUD">
        <small>📱 DA BUILDING WORK PHONE</small>
        <strong>{activeJob.icon} {activeJob.title}</strong>
        <span>{state.work.active.stage==='pickup'?'Go to '+activeJob.pickup.label:'Carrying: '+activeJob.item+' → '+activeJob.drop.label}</span>
        <span className={jobLate?'work-late':''}>⏱️ {jobLate?'LATE — deliver anyway, reduced pay':Math.floor(jobRemaining/60)+':'+String(jobRemaining%60).padStart(2,'0')+' left'} · {activeJob.conditionLabel}: {state.work.active.condition}%</span>
        <div className="work-bar" aria-hidden="true"><i style={{width:state.work.active.condition+'%'}}/></div>
        {state.stars>=2&&<span className="work-late">🚨 Wanted level {state.stars} — police may stop you while working</span>}
      </div>}
      <button className="joystick" aria-label="Move joystick — drag to walk" onPointerDown={joyStart}
        onClick={e=>e.stopPropagation()}>◉</button>
      {near&&<button className="btn amber interact-btn" onClick={e=>{e.stopPropagation();interact();}}>
        {near.kind==='store'?`${near.icon} Enter ${near.label}`:`💬 Talk: ${near.name}`} <small>(E)</small></button>}
    </div>
    <p className="muted">Controls: tap street to walk/ride · joystick · Arrow/WASD · E interact. Red dots on the cinematic minimap = police patrols; the patrol warning means catch risk is up. {district.gang&&adultLayer?`⚠️ ${district.name} is ${district.gang} territory.`:`📍 ${district.name}: ${district.note}`}</p>
    <div hidden aria-hidden="true">{Object.values(SCENES).map(sc=><img key={sc.img} src={sc.img} loading="lazy" alt=""/>)}</div>
    <div className="row wrap" aria-label="Travel to district">
      {DISTRICTS.map(d=><button key={d.id} className="btn outline small" onClick={()=>travelTo((d.x0+d.x1)/2)}>
        <span style={{color:d.color}}>●</span> {d.name}</button>)}
    </div>

    {dialog&&<article className="card door-page" aria-live="polite"><h4>{dialog.title}</h4><p>{dialog.body}</p>
      <div className="row wrap">
        {dialog.mission&&<button className="btn amber" onClick={()=>completeMission(dialog.mission)}>Complete mission</button>}
        <button className="btn outline" onClick={()=>setDialog(null)}>Keep moving</button>
      </div></article>}

    {(state.sessionsNeeded>0||state.clearance<3)&&<><h3 className="subhead">🕊️ Earn back your graces — sessions</h3>
      <p className="muted">Clearance {state.clearance}/3 · {state.sessionsNeeded} session(s) owed. Sessions, restitution, and clean days restore floors. Star Power is earned back — never bought back.</p>
      <div className="grid">{SESSIONS.map(s=><article key={s.id} className="card"><h4>{s.title}</h4><p>{s.desc}</p>
        <button className="btn amber small" onClick={()=>attendSession(s)}>Attend session</button></article>)}</div></>}


    <section id="work-board" aria-label="Work for Da Building job board">
    <h3 className="subhead">🧰 Work for Da Building — lobby job board &amp; work phone</h3>
    <p className="muted">Outside, you still work <strong>for</strong> In Da Building. Boss, floor managers, and tenant businesses post simple real jobs: pick up food for a manager, deliver documents, escort a new resident, run supplies. Accept → travel the districts → pick up → carry it through temptation → deliver on time for Building Bucks, Respect, Star Power, and <strong>manager trust</strong>. Late, damaged, abandoned, or kept items cost trust. Trust unlocks better jobs and tenant doors; on-time work can earn floor clearance back. All work missions are Safe-Mode appropriate. Total manager trust: <strong>{totalTrust}</strong> · jobs completed: <strong>{state.work.completed}</strong> · on-time streak: <strong>{state.work.streak}</strong>.</p>
    <p className="muted">📅 <strong>Today's daily jobs (Day {state.day}):</strong> {featuredDaily.map(j=>j.icon+' '+j.title+(state.work.dailyDone.includes(j.id)?' ✅':'')).join(' · ')}</p>
    <div className="grid" aria-label="Manager trust levels">{Object.entries(MANAGERS).map(([id,m])=>{const t=state.trust[id]||0;return <article key={id} className="card trust-card">
      <h4>{m.icon} {m.name}</h4><p className="muted">{m.floor}</p>
      <p><strong>{trustLevel(t)[0]}</strong> · trust {t}</p>
      <div className="work-bar" aria-hidden="true"><i style={{width:Math.min(100,t*4)+'%'}}/></div>
    </article>;})}</div>

    {activeJob&&<article className="card door-page work-active" aria-live="polite">
      <p className="eyebrow amber-text">📱 ACTIVE JOB · {MANAGERS[activeJob.manager].name.toUpperCase()} · {state.work.active.stage==='pickup'?'PICKUP':'CARRYING'}</p>
      <h4>{activeJob.icon} {activeJob.title}</h4>
      <p>{state.work.active.stage==='pickup'
        ?<>Go to <strong>{activeJob.pickup.label}</strong> and pick up: <strong>{activeJob.item}</strong>. {nearPickup?'You are here — pick it up.':'Use the travel button; watch the timer.'}</>
        :<>Carrying <strong>{activeJob.item}</strong> → deliver to <strong>{activeJob.drop.label}</strong>. {activeJob.conditionLabel}: <strong>{state.work.active.condition}%</strong>. {nearDrop?'You are here — deliver it.':'Keep moving; distractions cost time and condition.'}</>}</p>
      <p className={jobLate?'work-late':''}>⏱️ {jobLate?'LATE — deliver anyway for reduced pay and slower trust':Math.floor(jobRemaining/60)+':'+String(jobRemaining%60).padStart(2,'0')+' remaining'}{state.stars>=2?' · 🚨 wanted — police stop risk while working':''}</p>
      <div className="work-bar" aria-hidden="true"><i style={{width:state.work.active.condition+'%'}}/></div>
      {state.work.active.temptation&&<div className="work-temptation">
        <h5>{state.work.active.temptation.title}</h5><p>{state.work.active.temptation.desc}</p>
        <div className="row wrap">
          <button className="btn amber small" onClick={()=>temptationChoice('stay')}>🧭 Stay on task (+Respect)</button>
          <button className="btn outline small" onClick={()=>temptationChoice('shortcut')}>⚠️ Take the shortcut (faster, item damage{adultLayer?', police risk':''})</button>
          <button className="btn outline small" onClick={()=>temptationChoice('stop')}>⏰ Stop a minute (lose time)</button>
        </div></div>}
      <div className="row wrap">
        {state.work.active.stage==='pickup'
          ?<><button className="btn outline small" onClick={()=>travelTo(activeJob.pickup.x,activeJob.pickup.label)}>🧭 Travel to pickup</button>
             <button className="btn amber small" disabled={!nearPickup} onClick={pickupJob}>📦 Pick up {activeJob.item}</button></>
          :<><button className="btn outline small" onClick={()=>travelTo(activeJob.drop.x,activeJob.drop.label)}>🧭 Travel to drop-off</button>
             <button className="btn amber small" disabled={!nearDrop} onClick={deliverJob}>🏆 Deliver to {activeJob.drop.label}</button></>}
        <button className="btn outline small" onClick={()=>abandonJob(false)}>Abandon job</button>
        {state.work.active.stage==='carrying'&&<button className="btn outline small" onClick={()=>abandonJob(true)}>Keep the item (breaks trust)</button>}
      </div>
      {((state.work.active.stage==='pickup'&&!nearPickup)||(state.work.active.stage==='carrying'&&!nearDrop))&&<p className="muted">Pickup/deliver unlocks when you arrive (travel, tap, joystick, or WASD).</p>}
    </article>}

    <div className="grid">{WORK_JOBS.map(job=>{const mgrTrust=state.trust[job.manager]||0;
      const locked=job.reqTrust&&mgrTrust<job.reqTrust;
      const dailyDone=featuredDaily.some(j=>j.id===job.id)&&state.work.dailyDone.includes(job.id);
      return <article key={job.id} className="card work-job">
      <p className="eyebrow amber-text">{MANAGERS[job.manager].icon} {MANAGERS[job.manager].name.toUpperCase()} · {MANAGERS[job.manager].floor.toUpperCase()}{featuredDaily.some(j=>j.id===job.id)?' · 📅 DAILY':''}{job.repeat?' · REPEATABLE SHIFT':''}</p>
      <h4>{job.icon} {job.title}</h4><p>{job.desc}</p>
      <p className="muted">📍 {job.pickup.label} → {job.drop.label} · 🎒 {job.item} · ⏱️ {Math.round(job.seconds/60)} min · {job.conditionLabel}</p>
      <p className="muted">Pay <strong>{job.bucks} Bucks</strong> · +{job.respect} Respect · +{job.trust} {MANAGERS[job.manager].name} trust{locked?` · 🔒 needs ${job.reqTrust} trust (you: ${mgrTrust})`:''}{dailyDone?' · ✅ daily done':''}</p>
      <button className="btn amber small" disabled={!!state.work.active||locked||dailyDone} onClick={()=>acceptJob(job)}>
        {state.work.active?'Finish current job first':locked?'🔒 Earn manager trust first':dailyDone?'✅ Done today':'Accept job'}</button>
    </article>;})}</div>

    <article className="card work-resume" aria-label="Playable resume work record">
      <p className="eyebrow amber-text">📄 PLAYABLE RÉSUMÉ · WORK RECORD</p>
      <h4>{avatar.name||'Resident'} — Runner for In Da Building</h4>
      <p className="muted">Jobs completed <strong>{state.work.completed}</strong> · on-time <strong>{state.work.completed?Math.round(state.work.onTime/Math.max(1,state.work.onTime+state.work.late)*100):0}%</strong> ({state.work.onTime} on time / {state.work.late} late / {state.work.failed} failed) · work earnings <strong>{state.work.earnings} Bucks</strong> · best on-time streak <strong>{state.work.bestStreak}</strong> · total manager trust <strong>{totalTrust}</strong> · clearance {state.clearance}/3</p>
      <p>{[state.work.completed>=1?'🏅 First Shift':null,state.work.onTime>=3?'🍔 Hot Food Hero':null,totalTrust>=10?'🤝 Trusted Runner':null,state.work.bestStreak>=5?'🔥 Five Clean Runs':null,state.clearance===3&&state.work.completed>=5?'🔑 Full Clearance Worker':null].filter(Boolean).join(' · ')||'Badges unlock as you complete jobs: First Shift, Hot Food Hero, Trusted Runner…'}</p>
      {state.work.history.length>0
        ?<ul className="highlights">{state.work.history.map((h,i)=><li key={i}>Day {h.day} — {h.title}: {h.result}{h.bucks?` (+${h.bucks} Bucks)`:''}</li>)}</ul>
        :<p className="muted">No work history yet. Accept a job above — simple things count. Picking up food for a manager is how trust starts.</p>}
      <button className="btn outline small" onClick={()=>{const txt=`In Da Building work record — ${avatar.name||'Resident'}: ${state.work.completed} jobs, ${state.work.onTime} on time, ${state.work.earnings} Building Bucks earned, manager trust ${totalTrust}.`;
        if(navigator.clipboard)navigator.clipboard.writeText(txt);say('📄 Resume copied',txt);}}>Copy work-record summary</button>
    </article>
    </section>

    <h3 className="subhead">🎯 Legal money — missions &amp; shifts</h3>
    <div className="grid">{[...MISSIONS].sort((a,b)=>(b.district===district.id)-(a.district===district.id)).map(m=><article key={m.id} className="card">
      <p className="eyebrow amber-text">{m.district?m.district.toUpperCase()+' · ':''}{m.floor.toUpperCase()} · +{m.bucks} BUCKS · +{m.respect} RESPECT</p>
      <h4>{state.done.includes(m.id)?'✅ ':''}{m.title}</h4><p>{m.desc}</p>
      <button className="btn outline small" onClick={()=>{const t=[...STOREFRONTS,...NPCS].find(x=>x.id===m.at);
        if(t)travelTo(t.x);else completeMission(m);}}>{m.at==='block'?'Do it now':'Walk me there'}</button>
    </article>)}</div>

    <h3 className="subhead">⚖️ Accountability choices — every move counts</h3>
    <div className="grid">{GOOD_CHOICES.map(c=><article key={c.id} className="card">
      <h4>{c.title}</h4><p>{c.desc}</p>
      <p className="muted">{c.effect.stars<0?`${c.effect.stars} ⭐ clears heat · `:''}+{c.effect.respect} Respect{c.effect.bucks?` · +${c.effect.bucks} Bucks`:''}</p>
      <button className="btn outline small" onClick={()=>applyGood(c.effect,c.msg)}>Choose this</button>
    </article>)}</div>

    {adultLayer&&<><h3 className="subhead">🌃 The street (18+) — fast money, real heat</h3>
      <p className="muted">Abstract choices only. Caught = fine, Star Power down, police report to Da Building, floors lock, sessions owed. Not caught = Bucks now, heat memory later — cameras, witnesses, gang debt, health and relationship costs. Patrols near you raise catch risk. Inside is where you work on your life; out here you can lose access to it.</p>
      <div className="grid">{STREET_CHOICES.map(c=><article key={c.id} className="card">
        <h4>{c.title}</h4><p>{c.desc}</p>
        <p className="muted">Payout {c.payout[0]}–{c.payout[1]} Bucks · +{c.heat} ⭐ heat · +{c.memory} heat memory</p>
        <button className="btn outline small" onClick={()=>streetChoice(c)}>Risk it</button>
      </article>)}</div>
      <h3 className="subhead">🌙 Nightlife solicitation (18+, adult NPCs)</h3>
      <div className="grid">{SOLICITATION.map(c=><article key={c.id} className="card">
        <h4>{c.title}</h4><p>{c.desc}</p>
        <button className="btn outline small" onClick={()=>solicitationChoice(c)}>Choose this</button>
      </article>)}</div></>}

    <h3 className="subhead">🛍️ Shops — clothes, sneakers, gold, rides</h3>
    <p className="muted">Brand-inspired styles, no real logos. Balance: <strong>{state.bucks} Building Bucks</strong> · earned {state.earned} · spent {state.spent}. What you spend reflects your account. Inventory: {state.inventory.length?state.inventory.join(', '):'empty'}.</p>
    {['Clothes','Sneakers','Gold','Rides'].map(cat=><div key={cat}>
      <div className="shop-hero"><img src={SHOP_IMAGES[cat]} loading="lazy" decoding="async" alt={cat+' shop — photorealistic interior'}/><h4>{cat}</h4></div>
      <div className="grid">{SHOP.filter(i=>i.cat===cat).map(item=><article key={item.id} className="card">
        <h4>{item.color&&<span style={{color:item.color}}>● </span>}{item.name}</h4>
        <p className="muted">{item.price} Building Bucks{item.speed?` · speed ×${item.speed}`:''}{state.inventory.includes(item.id)?' · owned':''}</p>
        <button className="btn outline small" onClick={()=>buy(item)}>
          {state.inventory.includes(item.id)?(item.kind==='vehicle'?'Ride it':'Equip it'):'Buy'}</button>
      </article>)}</div></div>)}

    <h3 className="subhead">🤝 Link up — crew, dates, real users</h3>
    <p className="muted">NPC link-ups and dates are live in-game (adult, consent-forward). Real-user multiplayer is profile-ready placeholder — no fake users, no pretend people. Invite your crew to the Building and link up for real when profiles launch.</p>
    <div className="row wrap">
      <button className="btn outline small" onClick={()=>say('🤝 Crew invite (placeholder)',
        'Share https://indabuildingapp.com/ with your people. When account profiles launch, crew invites, link-ups, and dates connect real residents — spending still reflects your account.')}>Invite crew</button>
      <button className="btn outline small" onClick={()=>travelTo(3250)}>🌃 Go to Nightlife Row</button>
      <button className="btn outline small" onClick={()=>travelTo(900)}>🏙️ Back to Da Building</button>
    </div>
    {adultLayer&&<div className="grid">{DATES.map(d=><article key={d.id} className="card">
      <h4>💛 {d.name}</h4><p>{d.desc}</p>
      <p className="muted">{d.cost} Bucks · connection level {state.relationships[d.id]||0}</p>
      <button className="btn outline small" onClick={()=>goDate(d)}>Go on date</button>
    </article>)}</div>}

    {state.log?.length>0&&<article className="card"><h4>📜 Your street record</h4>
      <p className="muted">Day {state.day} · caught {state.caught}× · escaped {state.escaped}× · clean days {state.cleanDays} · heat memory {state.heatMemory}</p>
      <ul className="highlights">{state.log.map((l,i)=><li key={i}>{l}</li>)}</ul>
      <button className="btn outline small" onClick={()=>persist({...DEFAULT_STATE,adult:state.adult,safe:state.safe})}>Reset street progress</button></article>}
  </section>;
}
