// In Da Building v2 data — original code recreating the look/structure
// Charles liked on Wegic. No Wegic assets/images are used anywhere.

export const FLOORS = [
  { id:'basement', num:'B', label:'Basement', cat:'Core & Civic', color:'#f5b301', icon:'⚙️',
    title:'System Core — Onboarding & AI Orientation',
    line:'Start here: intake, avatar, and a guided tour of every floor.',
    overview:'The engine room of the building. New residents complete intake, build an avatar, and get routed to the floors that fit their goals — with AI orientation available at every step.',
    services:['Intake & avatar creation','AI orientation guide','Floor routing & goal plan','Account & privacy setup'],
    suites:['Welcome Desk Suite','Orientation Lab'],
    actions:['Complete your intake','Build your avatar','Pick your first floor','Save your goal plan'] },
  { id:'f01', num:'01', label:'Floor 01', cat:'Core & Civic', color:'#14b8a6', icon:'⚖️',
    title:'Legal Aid & Reentry',
    line:'Know your rights, clear barriers, and come home strong.',
    overview:'Legal information, record-clearing guidance, and reentry planning for returning citizens and families — including access from facility tablets.',
    services:['Legal aid referrals','Record sealing / expungement info','Reentry planning','ID & documents help'],
    suites:['Legal Aid Suite','Reentry Coach Suite'],
    actions:['List your legal questions','Gather your documents','Find a legal aid referral','Make a reentry checklist'] },
  { id:'f02', num:'02', label:'Floor 02', cat:'Workforce & Business', color:'#f97316', icon:'🦺',
    title:'Workforce & Training',
    line:'Skills, certifications, and a path to a real paycheck.',
    overview:'Job readiness, trade training, resume building, and employer connections for every experience level.',
    services:['Resume & interview prep','Trade & certificate programs','Job matching','Work-readiness coaching'],
    suites:['Employer Suite','Training Lab'],
    actions:['Build or update your resume','Pick a training path','Practice an interview','Apply to 3 openings'] },
  { id:'f03', num:'03', label:'Floor 03', cat:'Core & Civic', color:'#eab308', icon:'🏛️',
    title:'Public Assistance & Civic Support',
    line:'Benefits, housing help, and civic know-how in one place.',
    overview:'Navigate public benefits, housing assistance, food support, and civic services without the runaround.',
    services:['Benefits screening','Housing assistance','Food & utility support','Voting & civic info'],
    suites:['Civic Hub Suite','Benefits Navigator'],
    actions:['Screen for benefits','List needed documents','Apply for one program','Track your application'] },
  { id:'f04', num:'04', label:'Floor 04', cat:'Workforce & Business', color:'#a855f7', icon:'🎓',
    title:'Education & Courses',
    line:'GED to college to certificates — learn at your pace.',
    overview:'Courses and tutoring from basic education through college prep and career certificates.',
    services:['GED & adult education','College prep','Online courses','Tutoring & study groups'],
    suites:['Classroom Suite','Tutoring Lounge'],
    actions:['Set a learning goal','Enroll in one course','Schedule study time','Finish your first lesson'] },
  { id:'f05', num:'05', label:'Floor 05', cat:'Creative & Wellness', color:'#ec4899', icon:'🎤',
    title:'Talent & Media',
    line:'Music, media, and your creative voice — amplified.',
    overview:'A creative floor for artists, producers, and storytellers: showcase work, find collaborators, and learn the business.',
    services:['Artist showcase','Music & media production','Mentor connections','Creative business basics'],
    suites:['Studio Suite','Showcase Stage'],
    actions:['Create your artist profile','Upload or link your work','Connect with a mentor','Book studio time'] },
  { id:'f06', num:'06', label:'Floor 06', cat:'Creative & Wellness', color:'#22c55e', icon:'👨‍👩‍👧',
    title:'Community & Family',
    line:'Family support, youth programs, and neighborhood strength.',
    overview:'Parenting support, youth mentoring, family resources, and community events that keep families connected.',
    services:['Family resource navigation','Youth mentoring','Parenting support','Community events'],
    suites:['Family Suite','Youth Lounge'],
    actions:['List family needs','Find a youth program','Join a community event','Connect with a mentor'] },
  { id:'f07', num:'07', label:'Floor 07', cat:'Creative & Wellness', color:'#06b6d4', icon:'💚',
    title:'Mental Health & Healing',
    line:'Support, healing, and hope — no judgment, ever.',
    overview:'Mental-health support, recovery resources, and healing circles. In crisis, call or text 988 (Suicide & Crisis Lifeline, 24/7).',
    services:['Counseling referrals','Recovery support','Healing circles','Crisis resources (988)'],
    suites:['Healing Suite','Quiet Room'],
    actions:['Save the 988 lifeline','Find a support option','Join a healing circle','Make a wellness plan'] },
  { id:'f08', num:'08', label:'Floor 08', cat:'Workforce & Business', color:'#f59e0b', icon:'🚀',
    title:'Entrepreneurship & Small Business',
    line:'Start it, fund it, grow it — your business, your building.',
    overview:'Business planning, licensing, funding readiness, and mentorship for founders at every stage.',
    services:['Business plan coaching','Licensing & registration','Funding readiness','Mentor matching'],
    suites:['Startup Suite','Founder Lounge'],
    actions:['Write your business idea','Draft a simple plan','Check licensing steps','Meet a mentor'] },
  { id:'f09', num:'09', label:'Floor 09', cat:'Tech, AI & Executive', color:'#3b82f6', icon:'🛰️',
    title:'Space & Global Frontier',
    line:'STEM, space, and thinking bigger than your block.',
    overview:'Science, technology, and global opportunity — from STEM clubs to space-industry careers.',
    services:['STEM programs','Space career pathways','Global exchange info','Science showcases'],
    suites:['Observatory Suite','STEM Lab'],
    actions:['Pick a STEM topic','Join a STEM program','Research a space career','Share a project'] },
  { id:'f10', num:'10', label:'Floor 10', cat:'Tech, AI & Executive', color:'#8b5cf6', icon:'🤖',
    title:'AI Career Hub & Tech Incubator',
    line:'AI skills, tech careers, and building what\u2019s next.',
    overview:'AI literacy, coding, and tech incubator support to turn curiosity into careers and companies.',
    services:['AI skills training','Coding bootcamps','Tech incubator','Portfolio building'],
    suites:['Incubator Suite','AI Lab'],
    actions:['Take an AI basics lesson','Start a coding path','Build a small project','Showcase your portfolio'] },
  { id:'f11', num:'11', label:'Floor 11', cat:'Tech, AI & Executive', color:'#f43f5e', icon:'👑',
    title:'Elite Partnerships & Penthouse Executive Lounge',
    line:'Partners, sponsors, and leadership at the top of the tower.',
    overview:'Executive partnerships, sponsorship, and leadership programming that keeps every floor below funded and open.',
    services:['Partnership development','Sponsorship','Leadership programming','Executive networking'],
    suites:['Penthouse Suite','Boardroom'],
    actions:['Review partnership options','Book an intro call','Draft a sponsorship pitch','Join a leadership session'] },
];

export const FILTERS = ['All 12 Levels','Core & Civic','Workforce & Business','Creative & Wellness','Tech, AI & Executive'];
export const NAV = [['Vision','#vision'],['The Floors','#floors'],['Business Suites','#suites'],['Assistance','#assistance'],['Heritage','#heritage'],['Accountability','#accountability'],['VIP Waitlist','#waitlist']];

// SAMPLE assistance data — replace with verified local resources before launch.
// No invented phone numbers/addresses for real organizations; 988 is the
// well-known national Suicide & Crisis Lifeline.
export const RESOURCES = [
  { name:'988 Suicide & Crisis Lifeline', region:'Nationwide & Tablets', cat:'Mental Health', desc:'Free, confidential, 24/7 crisis support. Call or text 988.', contact:'Call/text 988' },
  { name:'Legal Aid Intake (sample)', region:'Lewiston/Androscoggin', cat:'Legal', desc:'Sample entry — civil legal help intake for the Lewiston area.', contact:'Add verified contact' },
  { name:'Workforce Center (sample)', region:'Portland/Cumberland', cat:'Workforce', desc:'Sample entry — job search, training, and employer services.', contact:'Add verified contact' },
  { name:'Benefits Navigation (sample)', region:'Augusta/Kennebec', cat:'Public Assistance', desc:'Sample entry — help applying for state and federal benefits.', contact:'Add verified contact' },
  { name:'Reentry Support (sample)', region:'Nationwide & Tablets', cat:'Reentry', desc:'Sample entry — reentry planning accessible from facility tablets.', contact:'Add verified contact' },
  { name:'Family Resource Hub (sample)', region:'Lewiston/Androscoggin', cat:'Family', desc:'Sample entry — parenting, youth, and family support.', contact:'Add verified contact' },
];
export const REGIONS = ['All','Lewiston/Androscoggin','Portland/Cumberland','Augusta/Kennebec','Nationwide & Tablets'];
export const RCATS = ['All','Legal','Workforce','Public Assistance','Mental Health','Reentry','Family'];

export const HERITAGE = [
  { id:'lewiston', tab:'Lewiston', title:'Lewiston — Ali, Canals & the Mill District',
    body:'Lewiston is where the building was born. In 1965 Muhammad Ali fought Sonny Liston here in the famous rematch. The canals and mill district that powered the city now power its comeback — the same comeback this building is built for.' },
  { id:'portland', tab:'Portland', title:'Portland — Harbor & Old Port',
    body:'Portland\u2019s working harbor and Old Port connect Maine to the world. Floor by floor, we connect residents to that same wider opportunity — jobs, trade, culture, and community.' },
  { id:'augusta', tab:'Augusta', title:'Augusta — Maine State House',
    body:'Augusta is Maine\u2019s capital and civic center. Our Public Assistance & Civic Support floor helps residents navigate the systems headquartered here — benefits, records, and rights.' },
];

export const SCENARIOS = [
  { id:'corner', label:'🚶 On the Corner', heat:3, text:'You\u2019re posted up with no plan for the day. Heat is rising. The building offers a better move: check in at the Basement, get routed, and turn today into progress.' },
  { id:'job', label:'💼 Skipped the Interview', heat:2, text:'You missed a job interview. It happens — what matters is the next move. Floor 02 can help you reschedule, prep, and show up ready.' },
  { id:'court', label:'⚖️ Court Date Coming', heat:4, text:'A court date is close and stress is high. Floor 01 legal aid and reentry support can help you understand your options before you walk in.' },
  { id:'win', label:'🏆 Chose the Building', heat:0, text:'You walked in, did intake, and picked a floor. Heat: zero. That\u2019s the whole idea — everybody has a place, every floor an opportunity.' },
];

export const SUITES = [
  { name:'Startup Suite', desc:'A virtual home base for new businesses: profile, booking, and customer contact in one place.' },
  { name:'Employer Suite', desc:'Post openings, meet trained candidates from Floor 02, and host virtual interviews.' },
  { name:'Civic Hub Suite', desc:'For agencies and nonprofits serving residents across assistance, legal, and family floors.' },
  { name:'Penthouse Sponsor', desc:'Top-of-tower partnership visibility that funds free access on every floor below.' },
];
export const SUITE_BENEFITS = ['Virtual office presence inside the tower','Direct connection to residents & talent','Booking, messaging & showcase tools','Part of a nationwide, tablet-accessible ecosystem'];
