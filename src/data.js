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
export const NAV = [['Vision','#vision'],['The Floors','#floors'],['Membership','#membership'],['Business Suites','#suites'],['Assistance','#assistance'],['Heritage','#heritage'],['Accountability','#accountability'],['Get Started','#join']];

// Verified assistance resources — checked Dec 21, 2026 against provider/state sources.
// Localization schema (2026-12-21): every resource carries state/city/zip/serviceArea.
// serviceArea: 'nationwide' | 'state' | 'local'. Maine listings are the founder's
// home community example — shown first ONLY for Maine users, labeled as example elsewhere.
export const RESOURCES = [
  {state:'ME', city:'', zip:'', serviceArea:'state', floor:'f07', verified:'2026-12-21', name:'988 Suicide & Crisis Lifeline', region:'Nationwide & Tablets', cat:'Mental Health', desc:'Free, confidential, 24/7 crisis support anywhere in the US.', contact:'Call or text 988' },
  {state:'ME', city:'', zip:'', serviceArea:'state', floor:'f03', verified:'2026-12-21', name:'211 Maine', region:'Maine (founder’s home example)', cat:'Public Assistance', desc:'Free 24/7 helpline connecting Maine residents to housing, food, utilities, healthcare and local services.', contact:'Dial 211 · Text ZIP to 898-211 · 1-877-463-6207' },
  {state:'ME', city:'', zip:'', serviceArea:'state', floor:'f07', verified:'2026-12-21', name:'Maine Crisis Line', region:'Maine (founder’s home example)', cat:'Mental Health', desc:'24/7 statewide crisis response for behavioral health crisis or thoughts of suicide/self-harm.', contact:'1-888-568-1112' },
  {state:'ME', city:'Lewiston', zip:'04240', serviceArea:'local',  floor:'f01', verified:'2026-12-21', name:'Pine Tree Legal Assistance — Lewiston', region:'Lewiston/Androscoggin', cat:'Legal', desc:'Free civil legal help for low-income residents of Androscoggin, Oxford and Franklin counties. 95 Park Street, 3rd Floor, Lewiston, ME 04243.', contact:'(207) 784-1558 · Legal help line (207) 942-8322' },
  {state:'ME', city:'Lewiston', zip:'04240', serviceArea:'local',  floor:'f03', verified:'2026-12-21', name:'Community Concepts — Lewiston', region:'Lewiston/Androscoggin', cat:'Public Assistance', desc:'Community action agency: heating/fuel assistance, housing counseling, financial coaching. 240 Bates Street, Lewiston, ME 04240.', contact:'(207) 795-4065 · 1-800-866-5588' },
  {state:'ME', city:'Lewiston', zip:'04240', serviceArea:'local',  floor:'f03', verified:'2026-12-21', name:'Lewiston Housing Authority', region:'Lewiston/Androscoggin', cat:'Family', desc:'Public housing and Housing Choice Vouchers (Section 8). 86 Lisbon Street, Lewiston, ME 04240.', contact:'(207) 783-1423' },
  {state:'ME', city:'Lewiston', zip:'04240', serviceArea:'local',  floor:'f06', verified:'2026-12-21', name:'Good Shepherd Food Bank — Auburn', region:'Lewiston/Androscoggin', cat:'Family', desc:'Maine food bank network; call for the nearest pantry/distribution. 3121 Hotel Road, Auburn, ME 04211.', contact:'(207) 782-3554' },
  {state:'ME', city:'Portland', zip:'04101', serviceArea:'local',  floor:'f01', verified:'2026-12-21', name:'Preble Street — Portland', region:'Portland/Cumberland', cat:'Reentry', desc:'Barrier-free services for homelessness, housing, hunger and poverty; shelters, meals, outreach.', contact:'(207) 775-0026 · Outreach ext. 1880' },
  {state:'ME', city:'South Portland', zip:'04106', serviceArea:'local', floor:'f03', verified:'2026-12-21', name:'The Opportunity Alliance', region:'Portland/Cumberland', cat:'Public Assistance', desc:'Cumberland County community action agency: heating assistance, housing, Head Start, crisis and 211 services. 50 Lydia Lane, South Portland, ME 04106.', contact:'Access & Intake (207) 523-5049 · HEAP (207) 553-5900' },
  {state:'ME', city:'Augusta', zip:'04330', serviceArea:'state',  floor:'f03', verified:'2026-12-21', name:'KVCAP — Kennebec Valley Community Action', region:'Augusta/Kennebec', cat:'Public Assistance', desc:'Energy assistance, housing, transportation and family programs for Kennebec & Somerset counties. Augusta office: 22 Armory Street, Augusta, ME 04330.', contact:'1-800-542-8227 · (207) 859-1500 · Augusta (207) 622-4761' },
  {state:'ME', city:'Augusta', zip:'04330', serviceArea:'state',  floor:'f03', verified:'2026-12-21', name:'Maine DHHS — Benefits (OFI)', region:'Augusta/Kennebec', cat:'Public Assistance', desc:'SNAP, TANF and MaineCare eligibility and applications. Mon–Fri 7am–4pm; apply at MyMaineConnection.gov.', contact:'1-855-797-4357' },
];
export const REGIONS = ['Near me first','Nationwide','All communities']; // scope filter; Maine = founder's home example
export const RCATS = ['All','Legal','Workforce','Public Assistance','Education','Creative','Mental Health','Reentry','Family','Business','STEM','Technology'];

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
export const SUITE_BENEFITS = ['A real door in the tower: your business page residents can enter','Inquiries, orders (your own Stripe link) & tap-to-call','Visibility to residents, families & reentry community','Booking/messaging tools as they launch — labeled honestly'];

// Tier copy rewritten Phase A 2026-12-21: day-one value only; unbuilt benefits labeled coming.
// Prices + Stripe links unchanged (Charles to confirm prices/refund terms before campaign).
export const MEMBERSHIPS = [
  { name:'Emergency Help', tier:'free', price:'FREE', per:'always', color:'#22c55e', icon:'🆘', desc:'No one is turned away in crisis. Emergency assistance, crisis lines, and resource routing are free for everyone — no membership required, ever.', features:['988 + your state crisis line tap-to-call','211 local resource connection for your ZIP','Verified assistance directory','Basement intake, avatar & floor routing'] },
  { name:'Standard', tier:'standard', link:'https://buy.stripe.com/dRm7sDfT15S1aU80fndUY00', price:'$9.99', per:'/month', color:'#b8b8bd', icon:'🏢', desc:'Your everyday key to the building — founding member.', features:['Avatar, elevator & all 12 floor lobbies','Seeded starter checklists with real destinations','Verified resource directory with tap-to-call','Founding-member status as tenants onboard'] },
  { name:'Copper', tier:'copper', link:'https://buy.stripe.com/eVq00beOX8091jye6ddUY01', price:'$19.99', per:'/month', color:'#d97742', icon:'🟠', desc:'For residents building momentum — founding member.', features:['Everything in Standard','Workforce & education floor toolkits (resume, JobLink, HiSET paths)','Talent & Media showcase submission','Event invites as floor events launch'] },
  { name:'Gold', tier:'gold', link:'https://buy.stripe.com/eVqdR1eOXcgpges4vDdUY02', price:'$49.99', per:'/month', color:'#f5b301', icon:'🥇', desc:'For builders, creators, and entrepreneurs — founding member.', features:['Everything in Copper','Entrepreneurship & AI floor toolkits (plan, licensing, portfolio)','Business inquiry tools as tenant doors open','Partner introductions as partners onboard — not guaranteed day one'] },
  { name:'Platinum', tier:'platinum', link:'https://buy.stripe.com/3cI3cn5en3JTd2g7HPdUY03', price:'$99.99', per:'/month', color:'#e5e7eb', icon:'👑', desc:'Top-of-tower founding access and visibility.', features:['Everything in Gold','Penthouse floor access & founding-partner briefings','Founding resident/business spotlight rotation','First access as suites, events & tenants launch','👑 Memorial plots, banners & street renames included free'] },
];

export const PARTNERSHIPS = [
  { name:'Community Partner', tier:'community', link:'https://buy.stripe.com/14AeV5gX5809e6k3rzdUY04', price:'$299', per:'/month', desc:'Nonprofits and local organizations serving residents inside the building.', features:['Verified door/listing on relevant floor(s)','Assistance Directory listing with tap-to-call','Inquiry routing to your team','Referral reporting as tracking launches'] },
  { name:'Strategic Partner', tier:'strategic', link:'https://buy.stripe.com/cNi9AL9uDdkt0fu6DLdUY05', price:'$999', per:'/month', desc:'Employers, training providers, and service organizations building a pipeline.', features:['Partner suite door in the tower','Workforce/education pipeline presence (Floor 02/04)','Co-branded programs & events as scheduled','Impact reporting as metrics launch — not day one'] },
  { name:'Civic & Anchor Partner', tier:'civic', link:'https://buy.stripe.com/3cI7sDcGP5S19Q43rzdUY06', price:'$2,499', per:'/month', desc:'Agencies, institutions, and anchor sponsors powering whole floors.', features:['Named floor/program sponsorship','Penthouse partnership visibility','Multi-region & tablet-access rollout planning','Named partnership contact at In Da Building'] },
  { name:'Founding Annual Deal', tier:'founding', link:'https://buy.stripe.com/bJe5kvayH94d1jy6DLdUY07', price:'$9,999', per:'/year', desc:'Limited founding strategic partnership — lock founding pricing for the first year.', features:['Strategic Partner benefits included','Founding Partner recognition','First access to new floors & markets','Founding briefing with Charles'] },
];

// ---- Phase A floor seeding (2026-12-21) ----
// recruit = tenant/partner types being recruited. NOT partners until they agree in writing.
// event = first planned event (date TBA, not yet scheduled). dayOne = real value available now.
export const FLOOR_SEED = {
  basement:{ event:'Open House / Move-In Day livestream tour with Charles (date TBA)', recruit:['Volunteer welcome-desk hosts','Benefits navigator'], dayOne:'Intake, avatar, goal plan, routed first floor, 988/211 saved.' },
  f01:{ event:'Know Your Rights + Record Sealing Info Session (info only, date TBA)', recruit:['Legal-aid organization','Reentry coach','Record-sealing clinic partner'], dayOne:'Document checklist, legal-aid tap-to-call, reentry roadmap steps.' },
  f02:{ event:'Resume + Maine JobLink Sign-Up Night (date TBA)', recruit:['Local employers (warehouse, healthcare support, construction, food service)','Trade training program'], dayOne:'CareerCenter + JobLink path, resume/interview checklist.' },
  f03:{ event:'Benefits & Heating Help Clinic (date TBA)', recruit:['Community action agency','Housing navigator','VITA tax-help partner'], dayOne:'Benefits screen path, heating/housing/food tap-to-call list.' },
  f04:{ event:'Finish Your Diploma / HiSET Info Night (date TBA)', recruit:['Adult-ed liaison','College advisor','Volunteer tutors'], dayOne:'HiSET/diploma enrollment path + free course starters.' },
  f05:{ event:'First Showcase — Open Mic / Talent Drop (date TBA)', recruit:['Founding artists','Producer/engineer mentor','Videographer'], dayOne:'Artist profile steps, free tools list, showcase submission path.' },
  f06:{ event:'Family Night — Resources + Youth Showcase (date TBA)', recruit:['Youth organization','Family navigator','Community groups (opt-in)'], dayOne:'Youth program + family resource tap-to-call map.' },
  f07:{ event:'Healing Circle — Ground Rules + First Session (facilitated, opt-in, date TBA)', recruit:['Peer recovery coach','Healing-circle facilitator','Licensed counselor advisor (not therapy in-app)'], dayOne:'Crisis card (988/741741), wellness plan steps, referral list.' },
  f08:{ event:'Start It Night — EIN, Registration & First Customer (date TBA)', recruit:['SCORE/SBDC liaison','Local bank/CDFI','Founding small businesses'], dayOne:'Business one-pager steps, mentor request path, licensing checklist.' },
  f09:{ event:'Space Night — NASA Challenge Kickoff (date TBA)', recruit:['STEM teacher/mentor','Astronomy club','Youth robotics team'], dayOne:'NASA STEM Gateway + citizen-science starter path.' },
  f10:{ event:'AI Basics for Everybody — Build Your First Tool (date TBA)', recruit:['Tech mentor','Coding-club lead','Employer with AI-adjacent roles'], dayOne:'Free AI lesson path + portfolio starter.' },
  f11:{ event:'Founding Partners Briefing (invite-only, date TBA)', recruit:['Anchor sponsor','Employer partner','Civic/agency partner','Media partner'], dayOne:'Partner tiers, suite inventory with honest status, intro path.' },
};

// Additional verified resources (checked 2026-12-21, see SEEDING-AND-LAUNCH-PLAN.md sources).
// Items flagged verify in the plan are intentionally NOT published with phone numbers here.
export const EXTRA_RESOURCES = [
  {state:'ME', city:'Lewiston', zip:'04240', serviceArea:'local',  name:'VOA Northern New England — Reentry', floor:'f01', region:'Lewiston/Androscoggin', cat:'Reentry', desc:'Reentry support including Maine Coastal Regional Reentry Center (Brunswick/Belfast).', contact:'(207) 373-1140', tel:'+12073731140', url:'https://www.voanne.org/locations/maine-coastal-regional-reentry-center/', verified:'2026-12-21' },
  {state:'US', city:'', zip:'', serviceArea:'nationwide',  name:'LawHelp.org', floor:'f01', region:'Nationwide & Tablets', cat:'Legal', desc:'Find free legal aid programs and know-your-rights information nationwide.', contact:'lawhelp.org', url:'https://www.lawhelp.org/', verified:'2026-12-21' },
  {state:'ME', city:'Lewiston', zip:'04240', serviceArea:'local',  name:'Lewiston CareerCenter / Maine JobLink', floor:'f02', region:'Lewiston/Androscoggin', cat:'Workforce', desc:'Job search, training and employer services. 5 Mollison Way, Lewiston.', contact:'207-623-7981', tel:'+12076237981', url:'https://www.myworksourcemaine.gov/locations/lewiston-careercenter', verified:'2026-12-21' },
  {state:'ME', city:'Lewiston', zip:'04240', serviceArea:'local',  name:'Lewiston Adult Education — HiSET & Diploma', floor:'f04', region:'Lewiston/Androscoggin', cat:'Education', desc:'HiSET (Maine high-school equivalency) and adult diploma, free for Maine residents 17+. 145 Birch St, Lewiston.', contact:'(207) 795-4141', tel:'+12077954141', url:'https://www1.maine.gov/doe/learning/adulted/providers', verified:'2026-12-21' },
  {state:'US', city:'', zip:'', serviceArea:'nationwide',  name:'Khan Academy + GCFGlobal', floor:'f04', region:'Nationwide & Tablets', cat:'Education', desc:'Free courses: math, reading, computers, job skills and more.', contact:'khanacademy.org · edu.gcfglobal.org', url:'https://www.khanacademy.org/', verified:'2026-12-21' },
  {state:'US', city:'', zip:'', serviceArea:'nationwide',  name:'Free Creator Tools — BandLab, CapCut, Canva', floor:'f05', region:'Nationwide & Tablets', cat:'Creative', desc:'Free music, video and design tools to create and showcase your work. Check each tool\u2019s terms for commercial use.', contact:'bandlab.com · capcut.com · canva.com', url:'https://www.bandlab.com/', verified:'2026-12-21' },
  {state:'ME', city:'Lewiston', zip:'04240', serviceArea:'local',  name:'Tree Street Youth — Lewiston', floor:'f06', region:'Lewiston/Androscoggin', cat:'Family', desc:'Free afterschool programs and meals for youth. 144 Howe St, Lewiston.', contact:'(207) 513-6866', tel:'+12075136866', url:'https://treestreetyouth.org/', verified:'2026-12-21' },
  {state:'ME', city:'Lewiston', zip:'04240', serviceArea:'local',  name:'Boys & Girls Clubs — Lewiston/Auburn', floor:'f06', region:'Lewiston/Androscoggin', cat:'Family', desc:'Youth clubhouse and Lewiston Teen Center programs.', contact:'bgcmaine.org', url:'https://www.bgcmaine.org/', verified:'2026-12-21' },
  {state:'US', city:'', zip:'', serviceArea:'nationwide',  name:'SAMHSA National Helpline', floor:'f07', region:'Nationwide & Tablets', cat:'Mental Health', desc:'Free, confidential, 24/7 treatment referral and information (English/Spanish).', contact:'1-800-662-4357', tel:'+18006624357', url:'https://www.samhsa.gov/find-help/helplines', verified:'2026-12-21' },
  {state:'US', city:'', zip:'', serviceArea:'nationwide',  name:'Crisis Text Line', floor:'f07', region:'Nationwide & Tablets', cat:'Mental Health', desc:'Text HOME to 741741 to connect with a live crisis counselor, 24/7.', contact:'Text HOME to 741741', tel:'sms:741741', url:'https://www.crisistextline.org/', verified:'2026-12-21' },
  {state:'ME', city:'Lewiston', zip:'04240', serviceArea:'local',  name:'SCORE Maine — Free Business Mentoring', floor:'f08', region:'Lewiston/Androscoggin', cat:'Business', desc:'Free mentoring for starting and growing a small business (Androscoggin chapter in Auburn).', contact:'207-772-1147', tel:'+12077721147', url:'https://www.score.org/maine', verified:'2026-12-21' },
  {state:'ME', city:'Augusta', zip:'04330', serviceArea:'state',  name:'Maine SBDC', floor:'f08', region:'Augusta/Kennebec', cat:'Business', desc:'Free small-business advising, training and resources statewide.', contact:'207-780-4420', tel:'+12077804420', url:'https://www.mainesbdc.org/', verified:'2026-12-21' },
  {state:'ME', city:'Augusta', zip:'04330', serviceArea:'state',  name:'SBA Maine District Office', floor:'f08', region:'Augusta/Kennebec', cat:'Business', desc:'Small Business Administration programs, loans and local assistance in Maine.', contact:'207-622-8551', tel:'+12076228551', url:'https://www.sba.gov/district/maine', verified:'2026-12-21' },
  {state:'US', city:'', zip:'', serviceArea:'nationwide',  name:'NASA STEM Gateway & Learning Resources', floor:'f09', region:'Nationwide & Tablets', cat:'STEM', desc:'NASA internships, challenges, expert engagements and learning resources.', contact:'nasa.gov/learning-resources', url:'https://www.nasa.gov/learning-resources/navigate-nasa-learning-resources/', verified:'2026-12-21' },
  {state:'US', city:'', zip:'', serviceArea:'nationwide',  name:'Microsoft Learn — AI Paths (Free)', floor:'f10', region:'Nationwide & Tablets', cat:'Technology', desc:'Free AI and tech learning paths with hands-on modules.', contact:'learn.microsoft.com', url:'https://learn.microsoft.com/training/', verified:'2026-12-21' },
  {state:'US', city:'', zip:'', serviceArea:'nationwide',  name:'freeCodeCamp + IBM SkillsBuild', floor:'f10', region:'Nationwide & Tablets', cat:'Technology', desc:'Free coding curriculum and free skills badges. Note: some other AI courses are paid after trial — check before enrolling.', contact:'freecodecamp.org · skillsbuild.org', url:'https://www.freecodecamp.org/', verified:'2026-12-21' },
  {state:'ME', city:'', zip:'', serviceArea:'state', name:'211 Maine — Partner & Agency Referrals', floor:'f11', region:'Maine (founder’s home example)', cat:'Public Assistance', desc:'Statewide referral network partners can align services with.', contact:'Dial 211', tel:'211', url:'https://211maine.org/', verified:'2026-12-21' },
  {state:'US', city:'', zip:'', serviceArea:'nationwide',  name:'Resident Handbook — Start Here', floor:'basement', region:'Nationwide & Tablets', cat:'Public Assistance', desc:'How the building works: intake, avatar, elevator, clearance, emergency help always free, how to cancel membership (see Refund & Cancellation below).', contact:'Basement floor in this app', verified:'2026-12-21' },
];

// Nationwide locators (verified 2026-12-21, official sources; see LOCALIZATION-REPORT.md).
// These make every community see something real: enter ZIP/state at the locator.
export const NATIONWIDE_RESOURCES = [
  {state:'US',city:'',zip:'',serviceArea:'nationwide',name:'Legal Services Corporation — Find Legal Help',floor:'f01',region:'Nationwide',cat:'Legal',desc:'Enter address/ZIP to find the LSC-funded civil legal aid organization near you. Civil cases; income limits apply.',contact:'lsc.gov',url:'https://www.lsc.gov/',verified:'2026-12-21'},
  {state:'US',city:'',zip:'',serviceArea:'nationwide',name:'National Reentry Resource Center',floor:'f01',region:'Nationwide',cat:'Reentry',desc:'Reentry guidance, state/local directories, and collateral-consequences information for returning citizens and helpers.',contact:'nationalreentryresourcecenter.org',url:'https://www.nationalreentryresourcecenter.org',verified:'2026-12-21'},
  {state:'US',city:'',zip:'',serviceArea:'nationwide',name:'CareerOneStop — American Job Center Finder',floor:'f02',region:'Nationwide',cat:'Workforce',desc:'Find your local American Job Center by city/state/ZIP for free job search, training and employment help.',contact:'1-877-872-5627',tel:'+18778725627',url:'https://www.careeronestop.org/LocalHelp/AmericanJobCenters/american-job-centers.aspx',verified:'2026-12-21'},
  {state:'US',city:'',zip:'',serviceArea:'nationwide',name:'USAGov Benefit Finder',floor:'f03',region:'Nationwide',cat:'Public Assistance',desc:'Free federal screener for benefits you may qualify for and how to apply. (Benefits.gov retired fall 2024; now on USA.gov.)',contact:'usa.gov/benefit-finder',url:'https://www.USA.gov/benefit-finder',verified:'2026-12-21'},
  {state:'US',city:'',zip:'',serviceArea:'nationwide',name:'HUD Resource Locator',floor:'f03',region:'Nationwide',cat:'Public Assistance',desc:'Search by ZIP/city for affordable/HUD-assisted housing and public housing authorities. Does not show vacancies — call the property/PHA.',contact:'resources.hud.gov',url:'https://resources.hud.gov/',verified:'2026-12-21'},
  {state:'US',city:'',zip:'',serviceArea:'nationwide',name:'HUD Housing Counseling',floor:'f03',region:'Nationwide',cat:'Public Assistance',desc:'HUD-participating counselors for renting, buying, foreclosure/eviction and homeless counseling. Foreclosure/eviction/homeless counseling is free.',contact:'800-569-4287',tel:'+18005694287',url:'https://www.hud.gov/hud-partners/single-family-about-housing-counseling',verified:'2026-12-21'},
  {state:'US',city:'',zip:'',serviceArea:'nationwide',name:'United Way 211 — Local Help by ZIP',floor:'f03',region:'Nationwide',cat:'Public Assistance',desc:'Free, confidential 24/7 referral to local bills, shelter, food, health and other help. Dial 2-1-1 or search local 211 online.',contact:'Dial 211',tel:'211',url:'https://211.org/',verified:'2026-12-21'},
  {state:'US',city:'',zip:'',serviceArea:'nationwide',name:'Findhelp.org — Local Programs by ZIP',floor:'f03',region:'Nationwide',cat:'Public Assistance',desc:'Search by ZIP for free/reduced-cost food, housing, health, financial, transportation and legal programs.',contact:'findhelp.org',url:'https://www.findhelp.org/',verified:'2026-12-21'},
  {state:'US',city:'',zip:'',serviceArea:'nationwide',name:'Feeding America — Find Your Local Food Bank',floor:'f06',region:'Nationwide',cat:'Family',desc:'Enter ZIP to find your regional food bank, nearby pantries, meal programs and mobile distributions.',contact:'feedingamerica.org',url:'https://www.feedingamerica.org/find-your-local-foodbank/all-food-banks',verified:'2026-12-21'},
  {state:'US',city:'',zip:'',serviceArea:'nationwide',name:'Boys & Girls Clubs — Find a Club',floor:'f06',region:'Nationwide',cat:'Family',desc:'Find a local Club for youth 6–18: after-school, summer, sports, STEM and mentoring. Fees vary by Club.',contact:'bgca.org',url:'https://www.bgca.org/get-involved/find-a-club/',verified:'2026-12-21'},
  {state:'US',city:'',zip:'',serviceArea:'nationwide',name:'SCORE — Find a Mentor (Nationwide)',floor:'f08',region:'Nationwide',cat:'Business',desc:'Request a free volunteer business mentor by expertise, industry and location.',contact:'1-800-634-0245',tel:'+18006340245',url:'https://www.score.org/mentor/',verified:'2026-12-21'},
  {state:'US',city:'',zip:'',serviceArea:'nationwide',name:'SBA — Find Local Assistance',floor:'f08',region:'Nationwide',cat:'Business',desc:'Enter ZIP to find SCORE, SBDCs, Women’s/Veterans Business Centers and SBA district offices near you.',contact:'800-827-5722',tel:'+18008275722',url:'https://www.sba.gov/local-assistance/find/',verified:'2026-12-21'},
  {state:'US',city:'',zip:'',serviceArea:'nationwide',name:'HRSA — Find a Health Center',floor:'f07',region:'Nationwide',cat:'Mental Health',desc:'Find a nearby HRSA-funded health center clinic. Care regardless of insurance; sliding fees. Call the local center for appointments.',contact:'findahealthcenter.hrsa.gov',url:'https://findahealthcenter.hrsa.gov/',verified:'2026-12-21'},
  {state:'US',city:'',zip:'',serviceArea:'nationwide',name:'NAMI HelpLine (not a crisis line)',floor:'f07',region:'Nationwide',cat:'Mental Health',desc:'Free peer support and mental-health information Mon–Fri 10am–10pm ET. In crisis call/text 988.',contact:'800-950-6264 · Text NAMI to 62640',tel:'+18009506264',url:'https://www.nami.org/nami-helpline',verified:'2026-12-21'},
  {state:'US',city:'',zip:'',serviceArea:'nationwide',name:'Veterans Crisis Line',floor:'f07',region:'Nationwide',cat:'Mental Health',desc:'Free confidential 24/7 for Veterans, service members and supporters. No VA enrollment needed.',contact:'Call 988 press 1 · Text 838255',tel:'988',url:'https://www.veteranscrisisline.net/',verified:'2026-12-21'},
];

// Erie, PA — founder Charles's hometown (second home community, verified 2026-12-21
// from official org/.gov sources; see LOCALIZATION-REPORT.md). Labeled home example
// for non-Erie users; shown first for Erie/PA users. ECRSSA reentry phone UNVERIFIED
// (2026 transition) — not published; Erie Adult Probation listed instead.
export const ERIE_RESOURCES = [
  {state:'PA',city:'Erie',zip:'16505',serviceArea:'local',name:'UPMC Western Behavioral Health at Safe Harbor — Crisis Services',floor:'f07',region:"Erie, PA (founder's hometown)",cat:'Mental Health',desc:'Erie County 24/7 crisis line — phone, walk-in and mobile crisis care. 2560 West 12th Street, Erie, PA 16505. Also dial 988.',contact:'814-456-2014 · 1-800-300-9558',tel:'+18144562014',url:'https://providers.upmc.com/provider/upmc-western-behavioral-health-at-safe-harbor-crisis-services/2292248',verified:'2026-12-21'},
  {state:'PA',city:'Erie',zip:'16503',serviceArea:'local',name:'PA 211 / United Way of Erie County',floor:'f03',region:"Erie, PA (founder's hometown)",cat:'Public Assistance',desc:'Free, confidential 24/7 referral to food, housing, utilities, childcare, employment and local help.',contact:'Dial 211 · Text ZIP to 898-211',tel:'211',url:'https://www.uwp.org/programs/pa211/',verified:'2026-12-21'},
  {state:'PA',city:'Erie',zip:'16501',serviceArea:'local',name:'Northwestern Legal Services — Erie Office',floor:'f01',region:"Erie, PA (founder's hometown)",cat:'Legal',desc:'Free civil legal aid for low-income residents of Erie and 9 other NW PA counties. 1314 Griswold Plaza, Suite 103 Rear, Erie, PA 16501.',contact:'New clients (814) 452-6957 · (800) 665-6957',tel:'+18144526957',url:'https://www.nwls.org/our-locations',verified:'2026-12-21'},
  {state:'PA',city:'Erie',zip:'16501',serviceArea:'local',name:'Erie County Adult Probation/Parole (reentry contact)',floor:'f01',region:"Erie, PA (founder's hometown)",cat:'Reentry',desc:'Official reentry/probation contact. Erie County Courthouse, 140 West Sixth Street, 3rd Floor West Wing, Erie, PA 16501. Ask about ECRSSA reentry services.',contact:'814-451-6216',tel:'+18144516216',url:'https://courts.eriecountypa.gov/index.php/courts/probation-adult/',verified:'2026-12-21'},
  {state:'PA',city:'Erie',zip:'16503',serviceArea:'local',name:'PA CareerLink Erie County',floor:'f02',region:"Erie, PA (founder's hometown)",cat:'Workforce',desc:'Job search, training, workshops, resume and career services. Community Resilience Center, 450 E 16th St, Erie, PA 16503.',contact:'814-455-9966',tel:'+18144559966',url:'https://www.nwpajobconnect.org/pa-careerlink-services/',verified:'2026-12-21'},
  {state:'PA',city:'Erie',zip:'16501',serviceArea:'local',name:'Housing Authority of the City of Erie',floor:'f03',region:"Erie, PA (founder's hometown)",cat:'Public Assistance',desc:'Public housing and Housing Choice Voucher (Section 8). 606 Holland Street, Erie, PA 16501.',contact:'(814) 452-2425 · Tenant Selection (814) 452-4221',tel:'+18144522425',url:'https://www.hace.org/contact-us/',verified:'2026-12-21'},
  {state:'PA',city:'Erie',zip:'16501',serviceArea:'local',name:'GECAC — Greater Erie Community Action Committee',floor:'f03',region:"Erie, PA (founder's hometown)",cat:'Public Assistance',desc:'Erie County Community Action: housing/utility assistance, aging, education, job training. 18 West 9th Street, Erie, PA 16501.',contact:'814-459-4581',tel:'+18144594581',url:'https://www.gecac.org/contact',verified:'2026-12-21'},
  {state:'PA',city:'Erie',zip:'16502',serviceArea:'local',name:'Community Shelter Services — Erie',floor:'f03',region:"Erie, PA (founder's hometown)",cat:'Public Assistance',desc:'Erie County emergency shelter for individuals and families. Emergency Shelter: 652 West 17th Street, Erie, PA 16502.',contact:'814-743-5837 (814-SHELTER)',tel:'+18147435837',url:'https://communityshelter.org/locations/',verified:'2026-12-21'},
  {state:'PA',city:'Erie',zip:'16501',serviceArea:'local',name:'Second Harvest Food Bank of Northwest Pennsylvania',floor:'f06',region:"Erie, PA (founder's hometown)",cat:'Family',desc:'Regional food bank for 11 NW PA counties. Call/use Food Finder for nearby pantries — 1507 Grimm Drive is the distribution center, not a walk-in pantry.',contact:'(814) 459-3663',tel:'+18144593663',url:'https://nwpafoodbank.org/',verified:'2026-12-21'},
  {state:'PA',city:'Erie',zip:'16501',serviceArea:'local',name:'SafeNet Erie',floor:'f06',region:"Erie, PA (founder's hometown)",cat:'Family',desc:'Free, confidential domestic-violence hotline, emergency shelter, counseling and legal advocacy. Shelter address intentionally not published.',contact:'24/7 Hotline 814-454-8161',tel:'+18144548161',url:'https://www.safeneterie.org/safenet/contact/',verified:'2026-12-21'},
  {state:'PA',city:'Erie',zip:'16501',serviceArea:'state',name:'Northwest Tri-County IU5 — Adult Education & GED',floor:'f04',region:"Erie, PA (founder's hometown)",cat:'Education',desc:'Free adult basic education, GED prep and ESL across Erie County, in partnership with PA CareerLink.',contact:'800-461-6711',tel:'+18004616711',url:'https://www.iu5.org/community-services/adult-education',verified:'2026-12-21'},
  {state:'PA',city:'Erie',zip:'16501',serviceArea:'local',name:'Gannon University SBDC',floor:'f08',region:"Erie, PA (founder's hometown)",cat:'Business',desc:'No-cost confidential small-business consulting and low-cost training for Erie/Crawford/Mercer/Warren. 130 W. 8th Street, First Floor, Erie, PA 16501.',contact:'814-871-7232',tel:'+18148717232',url:'https://www.pasbdc.org/gannon-contact-us/',verified:'2026-12-21'},
];
