// Vazhi — Entrance Exams Data
// Edit this file to add/update entrance exams
// Schema: {id, label, ico, color, bg, exams:[{name, full, body, level, freq, subjects, for, website, note, seats, institutes}]}

const EXAM_GROUPS=[
{id:'Agriculture',label:'Agriculture, Veterinary & Forestry',ico:'🌾',color:'#0D6640',bg:'#E8F8EF',exams:[
  {name:'ICAR AIEEA UG',full:'ICAR All India Entrance Exam for Admission (UG)',body:'NTA / ICAR',level:'National',freq:'Once a year (Jun)',timeline:[{cycle:'',apply:'Jan–Mar',test:'May–Jun',result:'Jul'}],timelineNote:'ICAR UG admission uses the CUET-UG exam directly (no separate ICAR AIEEA UG test since 2023), followed by ICAR\'s own counselling.',counselling:'Sep–Nov',counsellingNote:'ICAR runs a separate counselling process (icarcounseling.com) after the CUET-UG result, including a mop-up round as late as November.',subjects:['PCB','PCMB','PCM','PCM+CS'],for:'B.Sc Agriculture, Horticulture, Fisheries, Forestry at ICAR universities.',website:'icar.org.in',note:'There is no separate ICAR test now. Seats at agricultural universities are filled through CUET UG, then ICAR counselling.',seats:'~2,000 (ICAR quota)',institutes:[
    {name:'IARI New Delhi (IARI-PUSA)',city:'New Delhi',tier:'🏆 Premier Agri'},
    {name:'TNAU Coimbatore',city:'Coimbatore, TN',tier:'🏆 Premier Agri'},
    {name:'UAS Bengaluru & Dharwad',city:'Karnataka',tier:'⭐ Excellent'},
    {name:'NDUAT Faizabad',city:'UP',tier:'⭐ Excellent'},
    {name:'All central agricultural universities',city:'Pan India',tier:'✓ ICAR Network'},
  ]},
  {name:'RAJUVAS RPVT',full:'Rajasthan Pre-Veterinary Test',body:'RAJUVAS',level:'State',freq:'Discontinued from the 2026-27 session',subjects:['PCB','PCMB'],for:'BVSc & AH at veterinary colleges in Rajasthan.',website:'rajuvas.org',note:'RAJUVAS discontinued RPVT as a standalone test from 2026-27 — BVSc/AH admission now runs through NEET UG state-quota counselling instead.',seats:'~500',institutes:[
    {name:'RAJUVAS Bikaner',city:'Bikaner, RJ',tier:'⭐ State Vet'},
  ]},
  {name:'Rajasthan JET',full:'Joint Entrance Test, Rajasthan',body:'Agriculture University Jodhpur',level:'State',freq:'Once a year',timeline:[{cycle:'',apply:'Apr–May',test:'Jun',result:'Jul'}],subjects:['PCB','PCMB','PCM'],for:'B.Sc Agriculture at Agriculture University colleges in Rajasthan.',website:'jetraj.com',note:'',seats:'~2,000+',institutes:[
    {name:'Agriculture University Jodhpur',city:'Jodhpur, RJ',tier:'⭐ State Agri'},
    {name:'Agriculture University Kota, Bikaner',city:'Rajasthan',tier:'✓ State Agri'},
  ]},
  {name:'TNJFU Entrance',full:'Tamil Nadu Dr. J. Jayalalithaa Fisheries University Entrance Examination',body:'Tamil Nadu Fisheries University (TNJFU)',level:'State',noTest:true,freq:'Once a year (Jun–Jul)',counselling:'Jun–Jul',counsellingNote:'No written entrance test — merit list from qualifying-exam marks (HSC/ICAR AIEEA/TNEA/CBSE), followed by online counselling.',subjects:['PCB','PCMB','PCM','PCM+CS'],for:'B.F.Sc, B.Tech Fisheries Engineering, B.Sc Nautical Science at TNJFU constituent colleges across Tamil Nadu.',website:'tnfu.ac.in',note:'TN state quota seats. ICAR AIEEA UG also accepted for ICAR quota seats. Blue economy careers — fisheries, aquaculture, nautical science.',seats:'~500 seats total',institutes:[
    {name:'Fisheries College & Research Institute, Thoothukudi',city:'Thoothukudi, TN',tier:'🏆 Premier Fisheries'},
    {name:'Fisheries College & Research Institute, Nagapattinam',city:'Nagapattinam, TN',tier:'🏆 HQ Campus'},
    {name:'Dr. M.G.R. Fisheries College & Research Institute, Chennai',city:'Chennai, TN',tier:'⭐ Excellent'},
    {name:'Constituent Colleges — Ponneri, Parakkai',city:'Tamil Nadu',tier:'✓ TNJFU Network'},
  ]},
]},
{id:'Commerce',label:'Commerce & Professional Courses',ico:'💹',color:'#0D6640',bg:'#E8F8EF',exams:[
  {name:'CA Foundation',full:'Chartered Accountancy Foundation',body:'ICAI',level:'Professional',freq:'Three times a year (Jan, May & Sep)',timeline:[{cycle:'Jan',apply:'Nov',test:'Jan',result:'Mar'},{cycle:'May',apply:'Mar',test:'May',result:'Jul'},{cycle:'Sep',apply:'Jul',test:'Sep',result:'Nov'}],timelineNote:'Expanded from 2 sessions a year (May & Nov) to 3 (Jan, May & Sep) starting May 2025 — CA Final remains May & Nov.',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'Entry to CA course — leads to CA Intermediate then CA Final.',website:'icai.org',note:'No stream restriction. Articleship at Big4, CA firms, corporates across India.',seats:'Open — no seat limit',institutes:[
    {name:'Big 4 — Deloitte, EY, PwC, KPMG (articleship)',city:'Pan India',tier:'🏆 Top Firms'},
    {name:'Mid-size CA firms (articleship)',city:'Pan India',tier:'⭐ Good exposure'},
    {name:'Corporates (internal audit articleship)',city:'Pan India',tier:'✓ Industry exposure'},
  ]},
  {name:'CSEET',full:'Company Secretary Executive Entrance Test',body:'ICSI',level:'Professional',freq:'Twice a year (Jun & Oct) from 2026 — restructured format',timeline:[{cycle:'Jun',apply:'Dec–Feb',test:'Jun',result:'Jul'},{cycle:'Oct',apply:'Jul–Aug',test:'Oct',result:'Nov (estimated — not yet confirmed for the first Oct cycle)'}],timelineNote:'Restructured to this 4-day centre-based format from Jun 2026, replacing the earlier remote-MCQ format (which ran 4x/year: Jan/May/Jul/Nov). Currently confirmed for two sessions a year (Jun & Oct); ICSI has announced plans to expand to three (adding Feb) from 2027 — confirm the current year\'s session calendar at icsi.edu.',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'Mandatory entry test after Class 12 for the CS Executive Programme — required for all categories of students, leading to CS Professional Programme and the Company Secretary (ACS) designation.',website:'icsi.edu',note:'Restructured from Jun 2026 into a 4-day, centre-based offline exam covering Business Communication, Fundamentals of Accounting, Economic & Business Environment, and Business Laws & Management. Replaced the earlier CS Foundation Programme, discontinued Feb 2020.',seats:'Open — no seat limit',institutes:[
    {name:'ICSI Regional Councils — Training & Coaching',city:'Delhi, Mumbai, Kolkata, Chennai',tier:'✓ Professional body'},
  ]},
  {name:'CMA Foundation',full:'Cost & Management Accountancy Foundation',body:'ICMAI',level:'Professional',freq:'Twice a year (Jun & Dec)',timeline:[{cycle:'Jun',apply:'Feb–Apr',test:'Jun',result:'Jul'},{cycle:'Dec',apply:'Aug–Sep',test:'Dec',result:'Jan'}],subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'Entry to Cost Accountancy.',website:'icmai.in',note:'',seats:'Open',institutes:[
    {name:'ICMAI Regional Centres',city:'Pan India',tier:'✓ Professional body'},
  ]},
]},
{id:'Defence',label:'Defence & Maritime',ico:'🪖',color:'#18160F',bg:'#EDEBE5',exams:[
  {name:'AISSEE',full:'All India Sainik School Entrance Examination',body:'NTA',level:'National',freq:'Once a year (Jan)',timeline:[{cycle:'',apply:'Oct–Jan',test:'Jan–Apr',result:'Feb–May'}],timelineNote:'Exam month has shifted between recent cycles (Apr 2025 → Jan 2026) — confirm the current cycle\'s exact date at sainikschooladmission.in.',counselling:'Jun',counsellingNote:'AISSAC-run e-counselling for seat allotment across the 33 Sainik Schools.',subjects:['PCM','PCM+CS','PCB','PCMB','Any'],for:'Class 6 & Class 9 entry to 33 Sainik Schools across India. The Sainik School → NDA pipeline is India\'s most structured defence career path.',website:'sainikschooladmission.in',note:'Not a direct UG exam — but starting at Class 6 in a Sainik School prepares students specifically for NDA. Tamil Nadu has Sainik School Amaravathinagar in Coimbatore.',seats:'~7,000 across all 33 schools',institutes:[
    {name:'Sainik School Amaravathinagar',city:'Coimbatore, TN',tier:'🏆 TN Sainik School'},
    {name:'Sainik School Rewari, Tilaiya, Kazhakootam + 30 more',city:'Pan India (33 schools)',tier:'✓ Sainik School Network'},
  ]},
  {name:'NDA & NA',full:'National Defence Academy & Naval Academy Examination',body:'UPSC',level:'National',freq:'Twice a year (Apr & Sep)',timeline:[{cycle:'NDA I',apply:'Dec–Jan',test:'Apr',result:'Apr–May'},{cycle:'NDA II',apply:'Jun–Jul',test:'Sep',result:'Oct'}],subjects:['PCM','PCM+CS','PCB','PCMB'],for:'Army, Navy & Air Force wings after Class 12. PCM mandatory for Navy & Air Force.',website:'upsc.gov.in',note:'PCM required for Navy & Air Force. Army open to all streams. SSB interview after written.',seats:'~400 per cycle',institutes:[
    {name:'National Defence Academy',city:'Khadakwasla, Pune, MH',tier:'🏆 Most Prestigious'},
    {name:'Naval Academy',city:'Ezhimala, Kerala',tier:'🏆 Naval Training'},
    {name:'Indian Military Academy (after NDA)',city:'Dehradun, UK',tier:'🏆 Army Commission'},
    {name:'Air Force Academy (after NDA)',city:'Dundigal, TS',tier:'🏆 Air Force Commission'},
  ]},
  {name:'IMU CET',full:'Indian Maritime University Common Entrance Test',body:'Indian Maritime University',level:'National',freq:'Once a year (May)',timeline:[{cycle:'',apply:'Feb–Apr',test:'May',result:'May–Jun'}],counselling:'Jun–Aug',counsellingNote:'Registration, document verification and a spot round for residual seats, spread across multiple stages.',subjects:['PCM','PCM+CS'],for:'B.Tech Marine Engg, B.Sc Nautical Science, B.Sc Ship Building & other maritime programs.',website:'imu.edu.in',note:'PCM mandatory. Physical & medical fitness required. International career at sea. All maritime programs are DGS (Director General of Shipping) approved — this approval is mandatory for a career as a seafarer under Indian maritime law.',seats:'~2,000 total',institutes:[
    {name:'IMU Chennai',city:'Chennai, TN',tier:'🏆 Flagship Campus'},
    {name:'IMU Kolkata',city:'Kolkata, WB',tier:'⭐ Top Campus'},
    {name:'IMU Mumbai (Port Campus)',city:'Mumbai, MH',tier:'⭐ Top Campus'},
    {name:'IMU Navi Mumbai (formerly T.S. Chanakya)',city:'Navi Mumbai, MH',tier:'✓ Good Campus'},
    {name:'IMU Kochi',city:'Kochi, KL',tier:'⭐ Top Campus'},
    {name:'IMU Visakhapatnam',city:'Vizag, AP',tier:'✓ Good Campus'},
  ]},
  {name:'Coast Guard Navik / Yantrik',full:'Indian Coast Guard Navik & Yantrik Recruitment',body:'Indian Coast Guard',level:'National',freq:'Twice a year',subjects:['PCM','PCM+CS'],for:'Sailor (Navik) and technical (Yantrik) entry in the Indian Coast Guard.',website:'joinindiancoastguard.cdac.in',note:'Written + physical + medical. Navik (General Duty) needs Class 12 with Maths and Physics. Navik (Domestic Branch) needs Class 10. Yantrik needs Class 10 and an engineering diploma.',seats:'~300 per cycle',institutes:[
    {name:'Coast Guard District HQs & Ships',city:'All coastal states',tier:'✓ After training at CG Academy'},
    {name:'Coast Guard Academy',city:'Azhikkal, KL',tier:'🏆 Training Academy'},
  ]},
  {name:'Agniveer',full:'Agnipath Scheme — Agniveer (Army, Navy & Air Force)',body:'Indian Army / Indian Navy / Indian Air Force',level:'National',freq:'Multiple intakes per year (all three services)',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'Direct entry into the armed forces after Class 10/12 under the 4-year Agnipath scheme. Army Agniveer GD (Class 10) & Clerk/Technical/Tradesman (Class 12); Navy Agniveer SSR (needs PCM) & MR; Air Force Agniveervayu Y (any stream) & X (needs PCM). 25% are retained for permanent service after 4 years.',website:'joinindianarmy.nic.in',note:'A recruitment route into military service, not a college-admission exam. Navy applies via joinindiannavy.gov.in / agniveernavy.cdac.in; Air Force via agnipathvayu.cdac.in. Selection = written test (online/CEE) + physical fitness + medical. Tax-free Seva Nidhi (~₹11.7 lakh) on exit.',seats:'~40,000+ per year across the three services',institutes:[
    {name:'Indian Army — Agniveer (regimental training centres)',city:'Pan India',tier:'🏆 Army'},
    {name:'Indian Navy — Agniveer SSR/MR (INS Chilka)',city:'Odisha coast',tier:'🏆 Navy'},
    {name:'Indian Air Force — Agniveervayu',city:'Pan India',tier:'🏆 Air Force'},
  ]},
]},
{id:'Design',label:'Design & Architecture',ico:'✏',color:'#855100',bg:'#FFF5E0',exams:[
  {name:'UCEED',full:'Undergraduate Common Entrance Exam for Design',body:'IIT Bombay',level:'National',freq:'Once a year (Jan)',timeline:[{cycle:'',apply:'Oct–Nov',test:'Jan',result:'Mar'}],counselling:'Mar–Jul',counsellingNote:'Multi-round B.Des seat allotment across participating IITs, running roughly 4 months.',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'B.Des at IITs — open to all streams, no PCM requirement.',website:'www.uceed.iitb.ac.in',note:'Tests visual perception, drawing, logical reasoning. No PCM requirement — any stream eligible.',seats:'~180 total',institutes:[
    {name:'IIT Bombay (IDC School of Design)',city:'Mumbai, MH',tier:'🏆 Premier Design'},
    {name:'IIT Guwahati',city:'Guwahati, AS',tier:'🏆 Premier Design'},
    {name:'IIT Hyderabad',city:'Hyderabad, TS',tier:'⭐ Excellent'},
    {name:'IITDM Jabalpur',city:'Jabalpur, MP',tier:'✓ Good'},
  ]},
  {name:'NID DAT',full:'National Institute of Design Aptitude Test',body:'NID Ahmedabad',level:'National',freq:'Once a year (Jan)',timeline:[{cycle:'Prelims',apply:'Sep–Dec',test:'Dec–Jan',result:'Feb'},{cycle:'Mains (B.Des)',apply:'Prelim qualifiers only',test:'May',result:'May'}],counselling:'May–Jul',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'B.Des at NID campuses across India.',website:'admissions.nid.edu',note:'Studio test + written. Tests creative thinking, observation, design sense.',seats:'~350 total (all NIDs)',institutes:[
    {name:'NID Ahmedabad',city:'Ahmedabad, GJ',tier:'🏆 #1 Design School'},
    {name:'NID Gandhinagar',city:'Gandhinagar, GJ',tier:'🏆 Premier'},
    {name:'NID Bengaluru',city:'Bengaluru, KA',tier:'🏆 Premier'},
    {name:'NID Jorhat, Amaravati, Kurukshetra + others',city:'Pan India',tier:'✓ NID Network'},
  ]},
  {name:'NIFT Entrance',full:'National Institute of Fashion Technology Entrance',body:'NTA',level:'National',freq:'Once a year (Feb)',timeline:[{cycle:'',apply:'Oct–Jan',test:'Feb',result:'Jun'}],counselling:'Jun–Aug',counsellingNote:'e-counselling registration, 2 main rounds and a spot round across the 17 campuses.',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'B.Des & B.F.Tech at 17 NIFT campuses across India.',website:'nift.ac.in',note:'GAT (written) + CAT (creative ability) + situation test. Any stream eligible.',seats:'~4,000 (all NIFTs)',institutes:[
    {name:'NIFT New Delhi',city:'New Delhi',tier:'🏆 Top NIFT'},
    {name:'NIFT Mumbai',city:'Mumbai, MH',tier:'🏆 Top NIFT'},
    {name:'NIFT Bengaluru',city:'Bengaluru, KA',tier:'🏆 Top NIFT'},
    {name:'NIFT Chennai',city:'Chennai, TN',tier:'⭐ Excellent'},
    {name:'NIFT Hyderabad',city:'Hyderabad, TS',tier:'⭐ Excellent'},
    {name:'NIFT Kolkata, Gandhinagar, Patna + 11 more',city:'Pan India',tier:'✓ NIFT Network (17 campuses)'},
  ]},
  {name:'FDDI AIST',full:'Footwear Design & Development Institute All India Selection Test',body:'FDDI',level:'National',freq:'Once a year (Apr)',timeline:[{cycle:'',apply:'Jan–Apr',test:'May',result:'Jun'}],counselling:'Jun–Jul',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'B.Des Footwear Design, Fashion Design & Fashion Management at FDDI campuses.',website:'fddiindia.com',note:'',seats:'~1,000+',institutes:[
    {name:'FDDI Noida',city:'Noida, UP',tier:'⭐ Top FDDI'},
    {name:'FDDI Chennai',city:'Chennai, TN',tier:'⭐ Top FDDI'},
    {name:'FDDI Kolkata, Chhindwara, Fulapur, Rohtak + others',city:'Pan India',tier:'✓ FDDI Network'},
  ]},
  {name:'JNAFAU Entrance',full:'Jawaharlal Nehru Architecture & Fine Arts University Entrance (FADEE)',body:'JNAFAU Hyderabad',level:'State',freq:'Once a year',timeline:[{cycle:'',apply:'May–Jun',test:'Jul',result:'Aug'}],subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'B.F.A (Fine Arts) admission via the FADEE entrance conducted by JNAFAU; B.Arch via NATA/JEE + TG EAPCET counselling. Telangana state university for architecture, design & fine arts.',website:'jnafau.ac.in',note:'B.Arch needs Class 12 with Maths + NATA/JEE. B.F.A (painting, sculpture, applied art, animation) is via the FADEE entrance. Highly subsidised state-govt fees.',seats:'~500 across B.Arch, B.Des & B.F.A',institutes:[
    {name:'JNAFAU School of Planning & Architecture',city:'Hyderabad, TS',tier:'🏆 State Arch & Fine Arts Univ'},
    {name:'JNAFAU College of Fine Arts',city:'Hyderabad, TS',tier:'⭐ Fine Arts'},
  ]},
]},
{id:'Engineering',label:'Engineering & Technology',ico:'⚙',color:'#1A4DD6',bg:'#EBF0FF',exams:[
  {name:'JEE Advanced',full:'Joint Entrance Examination Advanced',body:'IIT Council / NTA',level:'National',freq:'Once a year (May–June)',timeline:[{cycle:'',apply:'Apr–May',test:'May',result:'Jun'}],counselling:'Jun–Jul',counsellingNote:'Same JoSAA counselling as JEE Main — a single joint process for IITs/NITs/IIITs/GFTIs, 6 rounds over ~7 weeks.',subjects:['PCM','PCM+CS','PCMB'],for:'B.Tech / B.E / B.S at all 23 IITs. Must qualify JEE Main first (top 2.5 lakh).',website:'jeeadv.ac.in',note:'Hardest engineering exam in India. ~1.8 lakh appear, ~17,000 qualify.',seats:'~18,800 (23 IITs)',institutes:[
    {name:'IIT Bombay',city:'Mumbai, MH',tier:'🏆 Premier'},
    {name:'IIT Delhi',city:'New Delhi',tier:'🏆 Premier'},
    {name:'IIT Madras',city:'Chennai, TN',tier:'🏆 Premier'},
    {name:'IIT Kanpur',city:'Kanpur, UP',tier:'🏆 Premier'},
    {name:'IIT Kharagpur',city:'Kharagpur, WB',tier:'🏆 Premier'},
    {name:'IIT Roorkee',city:'Roorkee, UK',tier:'🏆 Premier'},
    {name:'IIT Hyderabad',city:'Hyderabad, TS',tier:'🏆 Premier'},
    {name:'IIT Guwahati',city:'Guwahati, AS',tier:'🏆 Premier'},
    {name:'IIT BHU',city:'Varanasi, UP',tier:'⭐ Excellent'},
    {name:'IIT Indore',city:'Indore, MP',tier:'⭐ Excellent'},
    {name:'IIT Gandhinagar',city:'Gandhinagar, GJ',tier:'⭐ Excellent'},
    {name:'IIT Patna, Mandi, Tirupati + 11 more IITs',city:'Various',tier:'✓ Good'},
    {name:'IIST Thiruvananthapuram',city:'Kerala (via JEE Adv)',tier:'🚀 ISRO Guaranteed'},
  ]},
  {name:'JEE Main',full:'Joint Entrance Examination Main',body:'NTA',level:'National',freq:'Twice a year (Jan & Apr)',timeline:[{cycle:'Session 1',apply:'Oct–Nov',test:'Jan',result:'Feb'},{cycle:'Session 2',apply:'Feb',test:'Apr',result:'Apr–May'}],counselling:'Jun–Jul',counsellingNote:'JoSAA counselling for NITs/IIITs/GFTIs (joint process, also covers JEE Advanced for IITs) — 6 rounds over ~7 weeks.',subjects:['PCM','PCM+CS','PCMB'],for:'NITs, IIITs, GFTIs, state colleges & gateway to JEE Advanced. Paper 2 for B.Arch & B.Planning.',website:'jeemain.nta.nic.in',note:'~12 lakh appear each session. Best of two scores counted. Rank < 2,500 for top NIT CSE.',seats:'~25,000 NITs + 11,500 IIITs + 12,000 GFTI/state',institutes:[
    {name:'NIT Trichy',city:'Tiruchirappalli, TN',tier:'🏆 Top NIT'},
    {name:'NIT Warangal',city:'Warangal, TS',tier:'🏆 Top NIT'},
    {name:'NIT Surathkal',city:'Mangaluru, KA',tier:'🏆 Top NIT'},
    {name:'NIT Calicut',city:'Kozhikode, KL',tier:'🏆 Top NIT'},
    {name:'NIT Rourkela',city:'Rourkela, OD',tier:'⭐ Excellent NIT'},
    {name:'IIIT Hyderabad',city:'Hyderabad, TS',tier:'🏆 Top IIIT'},
    {name:'IIIT Delhi',city:'New Delhi',tier:'🏆 Top IIIT'},
    {name:'IIIT Allahabad',city:'Prayagraj, UP',tier:'⭐ Excellent IIIT'},
    {name:'All 31 NITs across India',city:'Various states',tier:'✓ NIT Network'},
    {name:'All 26 IIITs (Govt & PPP)',city:'Various states',tier:'✓ IIIT Network'},
    {name:'DTU, NSUT, IGDTUW (Delhi)',city:'New Delhi',tier:'⭐ Excellent State'},
  ]},
  {name:'BITSAT',full:'BITS Admission Test',body:'BITS Pilani',level:'Institute',freq:'Once a year (May–June)',timeline:[{cycle:'Session 1',apply:'Dec–Mar',test:'Apr–May',result:'Jun'},{cycle:'Session 2',apply:'Mar–Apr',test:'May–Jun',result:'Jun–Jul'}],timelineNote:'Session dates have shifted earlier between recent cycles (Session 1 moved from May 2025 to Apr 2026) — confirm the current cycle\'s dates at bitsadmission.com.',counselling:'Jul',counsellingNote:'Multiple iterations of seat allotment; Iteration 1 typically concludes within 1–2 weeks of the result.',subjects:['PCM','PCM+CS','PCMB'],for:'B.Tech / B.E / M.Sc (Hons) / B.Pharm at BITS Pilani, BITS Goa, BITS Hyderabad.',website:'bitsadmission.com',note:'Online test. 12th toppers with 75%+ aggregate can get direct admission (BITSAT score still needed).',seats:'~3,500 total',institutes:[
    {name:'BITS Pilani',city:'Pilani, RJ',tier:'🏆 Premier Private'},
    {name:'BITS Goa',city:'Goa',tier:'🏆 Premier Private'},
    {name:'BITS Hyderabad',city:'Hyderabad, TS',tier:'🏆 Premier Private'},
  ]},
  {name:'IIST Entrance',full:'Indian Institute of Space Science and Technology Admission',body:'IIST / ISRO',level:'National',freq:'Once a year (Jun, via JEE Advanced rank)',counselling:'Jun–Jul',counsellingNote:'No separate exam — IIST uses the JEE Advanced rank. Register directly on IIST\'s own portal (admission.iist.ac.in), not via JoSAA.',subjects:['PCM','PCM+CS'],for:'B.Tech at IIST Thiruvananthapuram — India\'s only dedicated space technology university under ISRO.',website:'iist.ac.in',note:'Admission via JEE Advanced rank + IIST cutoff. Graduates bonded to ISRO for 5 years of service. Fully funded by Govt of India — fees, hostel subsidised.',seats:'~120 seats',institutes:[
    {name:'IIST Thiruvananthapuram',city:'Thiruvananthapuram, KL',tier:'🚀 Govt Space Univ (ISRO)'},
  ]},
  {name:'ISRO ICRB',full:'ISRO Centralised Recruitment Board — Scientist/Engineer \'SC\'',body:'Indian Space Research Organisation (ISRO)',level:'National',freq:'As vacancies arise — not a fixed annual cycle like GATE',subjects:['PCM','PCM+CS'],for:'Direct recruitment of BE/B.Tech graduates as Scientist/Engineer \'SC\' at ISRO centres. A recruitment exam, not a college admission exam.',website:'isro.gov.in',note:'Eligibility: BE/B.Tech in the notified discipline (Electronics, Mechanical, Computer Science, Civil, Electrical & others — varies by cycle) with 65% aggregate marks or CGPA 6.84/10. Age 18–28 (relaxed to 33 for SC/ST, 31 for OBC). Selection: discipline-specific written test + interview.',seats:'Varies per recruitment cycle — typically 50–150 posts nationally',institutes:[
    {name:'ISRO HQ',city:'Bengaluru, KA',tier:'🚀 ISRO Apex'},
    {name:'VSSC (Vikram Sarabhai Space Centre)',city:'Thiruvananthapuram, KL',tier:'🚀 Launch Vehicles'},
    {name:'SAC (Space Applications Centre)',city:'Ahmedabad, GJ',tier:'🚀 Satellite Applications'},
    {name:'URSC (U R Rao Satellite Centre)',city:'Bengaluru, KA',tier:'🚀 Satellite Design'},
    {name:'SDSC SHAR',city:'Sriharikota, AP',tier:'🚀 Launch Site'},
  ]},
  {name:'MHT CET',full:'Maharashtra Common Entrance Test',body:'State CET Cell, Maharashtra',level:'State',freq:'Once a year (Apr–May)',timeline:[{cycle:'',apply:'Dec–Feb',test:'Apr',result:'Jun'}],counselling:'Jul–Aug',counsellingNote:'CAP counselling — choice-filling then ~4 rounds of seat allotment (DTE Maharashtra).',subjects:['PCM','PCM+CS','PCMB'],for:'Engineering & Pharmacy colleges in Maharashtra.',website:'cetcell.mahacet.org',note:'PCM for Engineering. PCB for Pharmacy. Separate papers.',seats:'~1.5 lakh+',institutes:[
    {name:'COEP Technological University',city:'Pune, MH',tier:'🏆 Top Govt MH'},
    {name:'VJTI Mumbai',city:'Mumbai, MH',tier:'🏆 Top Govt MH'},
    {name:'ICT Mumbai',city:'Mumbai, MH',tier:'⭐ Excellent'},
    {name:'SPPU-affiliated colleges',city:'Pune region',tier:'✓ State colleges'},
    {name:'Mumbai University affiliated colleges',city:'Mumbai & suburbs',tier:'✓ State colleges'},
    {name:'All MH Govt & private engg colleges',city:'Maharashtra',tier:'✓ Wide access'},
  ]},
  {name:'KCET',full:'Karnataka Common Entrance Test',body:'KEA Karnataka',level:'State',freq:'Once a year (Apr–May)',timeline:[{cycle:'',apply:'Jan–Feb',test:'Apr',result:'May–Jun'}],counselling:'Jul–Sep',counsellingNote:'KEA — 3 rounds.',subjects:['PCM','PCM+CS','PCMB'],for:'Govt & aided engineering, pharmacy, agriculture colleges in Karnataka.',website:'kea.kar.nic.in',note:'Kannada medium students get additional weightage.',seats:'~70,000+',institutes:[
    {name:'NIE Mysore',city:'Mysuru, KA',tier:'⭐ Excellent Govt'},
    {name:'All govt & aided engg colleges in KA',city:'Karnataka',tier:'✓ Wide access'},
  ]},
  {name:'WBJEE',full:'West Bengal Joint Entrance Exam',body:'WBJEEB',level:'State',freq:'Once a year (Apr)',timeline:[{cycle:'',apply:'Mar–Apr',test:'May',result:'Jun'}],timelineNote:'The 2025 cycle had an unusually long ~4-month gap between exam and result; typical months here follow the faster, more standard 2026 pattern.',counselling:'Jun–Jul',counsellingNote:'WBJEEB — 2 main rounds plus a mop-up round for residual seats.',subjects:['PCM','PCM+CS','PCMB'],for:'Engineering & pharmacy colleges in West Bengal.',website:'wbjeeb.nic.in',note:'',seats:'~30,000+',institutes:[
    {name:'Jadavpur University',city:'Kolkata, WB',tier:'🏆 Premier State'},
    {name:'IIEST Shibpur',city:'Howrah, WB',tier:'⭐ Excellent'},
    {name:'Presidency University',city:'Kolkata, WB',tier:'⭐ Excellent'},
    {name:'All WB govt & private engg colleges',city:'West Bengal',tier:'✓ Wide access'},
  ]},
  {name:'KEAM',full:'Kerala Engineering Architecture Medical',body:'CEE Kerala',level:'State',freq:'Once a year (Apr–May)',timeline:[{cycle:'',apply:'Jan–Feb',test:'Apr',result:'May'}],counselling:'Jul',counsellingNote:'CEE Kerala — option entry followed by phased provisional allotment.',subjects:['PCM','PCM+CS','PCMB'],for:'Engineering, architecture & pharmacy colleges in Kerala.',website:'cee.kerala.gov.in',note:'',seats:'~30,000+',institutes:[
    {name:'College of Engineering Thiruvananthapuram (CET)',city:'TVM, KL',tier:'🏆 Top Govt KL'},
    {name:'NIT Calicut (via KEAM for KL quota)',city:'Kozhikode, KL',tier:'🏆 NIT'},
    {name:'CUSAT Cochin',city:'Kochi, KL',tier:'⭐ Excellent'},
    {name:'All Kerala govt & aided engg colleges',city:'Kerala',tier:'✓ Wide access'},
  ]},
  {name:'AP EAPCET',full:'AP Engineering Agriculture & Pharmacy CET',body:'JNTU Kakinada',level:'State',freq:'Once a year (May)',timeline:[{cycle:'',apply:'Feb–Apr',test:'May',result:'Jun'}],counselling:'Jul–Sep',counsellingNote:'Phase 1 (Engineering/Pharmacy) runs Jul–Aug; Phase 2 and the BiPC-stream round extend into September.',subjects:['PCM','PCM+CS','PCMB'],for:'Engineering, agriculture & pharmacy colleges in Andhra Pradesh.',website:'sche.ap.gov.in',note:'',seats:'~1 lakh+',institutes:[
    {name:'JNTU Kakinada',city:'Kakinada, AP',tier:'⭐ Top Govt AP'},
    {name:'AU College of Engineering',city:'Visakhapatnam, AP',tier:'⭐ Top Govt AP'},
    {name:'All AP govt & private engg colleges',city:'Andhra Pradesh',tier:'✓ Wide access'},
  ]},
  {name:'TG EAPCET',full:'Telangana Engineering, Agriculture & Pharmacy Common Entrance Test',body:'JNTU Hyderabad (on behalf of TGCHE)',level:'State',freq:'Once a year (May)',timeline:[{cycle:'',apply:'Feb–Apr',test:'May',result:'May–Jun'}],counselling:'Jun–Aug',counsellingNote:'3 phases of counselling.',subjects:['PCM','PCM+CS','PCMB'],for:'Engineering, agriculture & pharmacy colleges in Telangana.',website:'eapcet.tgche.ac.in',note:'Renamed from TS EAMCET — first to TS EAPCET (2024-25, dropped Medicine since NEET now covers it, added Pharmacy), then to TG EAPCET as the state prefix changed from TS to TG.',seats:'~1.2 lakh+',institutes:[
    {name:'Osmania University',city:'Hyderabad, TS',tier:'⭐ Top Govt TS'},
    {name:'JNTU Hyderabad',city:'Hyderabad, TS',tier:'⭐ Top Govt TS'},
    {name:'All TS govt & aided engg colleges',city:'Telangana',tier:'✓ Wide access'},
  ]},
  {name:'TANCET',full:'Tamil Nadu Common Entrance Test',body:'Anna University',level:'State',freq:'Once a year (Mar)',subjects:['PCM','PCM+CS','PCMB'],for:'MBA & MCA admission at Anna University and affiliated colleges. UG admission in TN is via TNEA (Class 12 marks only) — no entrance exam needed; lateral entry to 2nd-year B.Tech is also diploma-marks merit, not test-based.',website:'annauniv.edu/tancet',note:'PG engineering (M.E./M.Tech/M.Arch/M.Plan) uses a separate exam, CEETA-PG, run alongside TANCET by Anna University — see the PG Exams tab.',seats:'~5,000+ MBA/MCA seats (Anna University-affiliated)',institutes:[
    {name:'Anna University (MIT, CEG, ACT campuses)',city:'Chennai, TN',tier:'🏆 Top Govt TN'},
    {name:'PSG College of Technology (Aided)',city:'Coimbatore, TN',tier:'🏆 Top Aided TN'},
    {name:'Coimbatore Institute of Technology (Aided)',city:'Coimbatore, TN',tier:'⭐ Excellent Aided'},
    {name:'Thiagarajar College of Engineering (Aided)',city:'Madurai, TN',tier:'⭐ Excellent Aided'},
    {name:'All 500+ Anna University affiliated colleges',city:'Tamil Nadu',tier:'✓ Via TNEA cutoff marks'},
  ]},
  {name:'TNEA',full:'Tamil Nadu Engineering Admissions',body:'Directorate of Technical Education (DoTE), Govt of Tamil Nadu',level:'State',noTest:true,freq:'Once a year (May–Aug)',counselling:'Jun–Aug',counsellingNote:'No written entrance test — centralised online counselling purely on Class 12 aggregate cutoff marks. Registration opens ~May, rank list ~early Jul, then 3+ allotment rounds run through August via the TNEA portal.',subjects:['PCM','PCM+CS','PCMB'],for:'Class 12 PCM students seeking B.E./B.Tech admission at Anna University-affiliated engineering colleges across Tamil Nadu.',website:'tneaonline.org',note:'One counselling covers ~1.85 lakh seats across 550+ engineering colleges statewide — government, government-aided & self-financing combined. Only the government & government-aided institutes are listed here, per this site\'s college scope.',seats:'~1.85 lakh seats across 550+ colleges (all categories)',institutes:[
    {name:'Anna University (MIT, CEG, ACT campuses)',city:'Chennai, TN',tier:'🏆 Top Govt TN'},
    {name:'Government College of Technology, Coimbatore',city:'Coimbatore, TN',tier:'🏆 Top Govt TN'},
    {name:'PSG College of Technology (Aided)',city:'Coimbatore, TN',tier:'⭐ Excellent Aided'},
    {name:'Thiagarajar College of Engineering (Aided)',city:'Madurai, TN',tier:'⭐ Excellent Aided'},
    {name:'20+ more Govt & Govt-Aided Engineering Colleges statewide',city:'Tamil Nadu',tier:'✓ Full list in Colleges tab'},
  ]},
  {name:'GUJCET',full:'Gujarat Common Entrance Test',body:'GSEB Gujarat',level:'State',freq:'Once a year (Mar–Apr)',timeline:[{cycle:'',apply:'Dec–Jan',test:'Mar',result:'May'}],counselling:'Jun–Jul',counsellingNote:'ACPC counselling — 3 rounds.',subjects:['PCM','PCM+CS','PCMB'],for:'Engineering & pharmacy colleges in Gujarat.',website:'gseb.org',note:'',seats:'~60,000+',institutes:[
    {name:'LD College of Engineering',city:'Ahmedabad, GJ',tier:'🏆 Top Govt GJ'},
    {name:'DAIICT',city:'Gandhinagar, GJ',tier:'⭐ Excellent'},
    {name:'All GJ govt & aided engg colleges',city:'Gujarat',tier:'✓ Wide access'},
  ]},
  {name:'OJEE',full:'Odisha Joint Entrance Exam',body:'OJEE Board',level:'State',freq:'Once a year (May)',timeline:[{cycle:'',apply:'Jan–Mar',test:'May',result:'Jun'}],counselling:'Jun–Aug',counsellingNote:'OJEE Board — 3 rounds.',subjects:['PCM','PCM+CS','PCMB'],for:'Engineering, pharmacy & lateral entry programs in Odisha.',website:'ojee.nic.in',note:'',seats:'~20,000+',institutes:[
    {name:'NIT Rourkela',city:'Rourkela, OD',tier:'🏆 NIT (via JEE Main)'},
    {name:'BPUT-affiliated govt & aided colleges',city:'Odisha',tier:'✓ State colleges'},
  ]},
  {name:'BCECE',full:'Bihar Combined Entrance Competitive Examination',body:'BCECEB',level:'State',freq:'Once a year (May–Jun)',timeline:[{cycle:'',apply:'Apr–May',test:'May–Jun',result:'Jul'}],counselling:'Jul–Aug',counsellingNote:'BCECEB — 2 rounds plus a mop-up round.',subjects:['PCM','PCM+CS','PCMB'],for:'Engineering, pharmacy & agriculture govt colleges in Bihar.',website:'bceceboard.bihar.gov.in',note:'NIT Patna uses JEE Main, not BCECE. BCECE is for state govt engineering colleges under Bihar Engineering University.',seats:'~15,000+',institutes:[
    {name:'NIT Patna',city:'Patna, BR',tier:'🏆 NIT (via JEE Main)'},
    {name:'CRC Patna',city:'Patna, BR',tier:'⭐ Top Govt Bihar'},
    {name:'Govt engineering colleges — Bihar Engineering University',city:'Bihar',tier:'✓ State colleges'},
  ]},
  {name:'JCECE',full:'Jharkhand Combined Entrance Competitive Examination',body:'JCECEB',level:'State',freq:'Once a year (May)',timeline:[{cycle:'',apply:'Apr–Jun',test:'Jun',result:'Jul–Aug'}],counselling:'Jul–Aug',counsellingNote:'JCECEB — 3 rounds.',subjects:['PCM','PCM+CS','PCMB'],for:'Engineering & pharmacy govt colleges in Jharkhand.',website:'jceceb.jharkhand.gov.in',note:'BIT Mesra (Ranchi) — a highly reputed central-aided institute — uses JEE Main. JCECE covers state govt engineering colleges.',seats:'~10,000+',institutes:[
    {name:'NIT Jamshedpur',city:'Jamshedpur, JH',tier:'🏆 NIT (via JEE Main)'},
    {name:'Govt engineering colleges under Jharkhand govt',city:'Jharkhand',tier:'✓ State colleges'},
  ]},
  {name:'CG PET',full:'Chhattisgarh Pre Engineering Test',body:'CG Vyapam (CGPEB)',level:'State',freq:'Once a year (Apr–May)',timeline:[{cycle:'',apply:'Mar',test:'May',result:'Jun'}],counselling:'Jun–Jul',counsellingNote:'CGDTE — rounds begin with registration in late June/early July.',subjects:['PCM','PCM+CS','PCMB'],for:'Engineering & pharmacy govt colleges in Chhattisgarh.',website:'cgvyapam.choice.gov.in',note:'NIT Raipur uses JEE Main. CG PET covers state govt engineering colleges under CSVTU.',seats:'~12,000+',institutes:[
    {name:'NIT Raipur',city:'Raipur, CG',tier:'🏆 NIT (via JEE Main)'},
    {name:'Govt engineering colleges — CSVTU affiliated',city:'Chhattisgarh',tier:'✓ State colleges'},
  ]},
  {name:'HP CET',full:'Himachal Pradesh Common Entrance Test',body:'HIMTU (HP Technical University)',level:'State',freq:'Once a year (May)',timeline:[{cycle:'',apply:'Mar–Apr',test:'May',result:'Jun'}],counselling:'Jun–Jul',counsellingNote:'HPTU counselling — separate round schedules per programme (B.Tech, B.Pharm, etc.), typically 3+ rounds.',subjects:['PCM','PCM+CS','PCMB'],for:'Engineering & pharmacy govt colleges in Himachal Pradesh.',website:'himtu.ac.in',note:'NIT Hamirpur uses JEE Main. HP CET covers state govt engineering colleges under HIMTU.',seats:'~8,000+',institutes:[
    {name:'NIT Hamirpur',city:'Hamirpur, HP',tier:'🏆 NIT (via JEE Main)'},
    {name:'Govt engineering colleges under HIMTU',city:'Himachal Pradesh',tier:'✓ State colleges'},
  ]},
  {name:'GGSIPU CET',full:'Guru Gobind Singh Indraprastha University Common Entrance Test',body:'GGSIPU Delhi',level:'State',freq:'Once a year (May–Jun)',timeline:[{cycle:'',apply:'Feb–Apr',test:'Apr–May',result:'Jun'}],counselling:'Jun–Aug',subjects:['PCM','PCM+CS','PCMB','Commerce','Arts','Any'],for:'Engineering, law, management, nursing & pharmacy at IP University affiliated colleges in Delhi.',website:'ipu.ac.in',note:'DTU, NSUT, IGDTUW use JEE Main. GGSIPU CET covers the remaining IP University affiliated colleges — a large Delhi govt university network.',seats:'~25,000+ across programs',institutes:[
    {name:'USICT Delhi (IP University)',city:'New Delhi',tier:'⭐ Top IP University'},
    {name:'MAIT, MSIT, Maharaja Surajmal Institute',city:'New Delhi',tier:'✓ IP University network'},
  ]},
  {name:'NATA',full:'National Aptitude Test in Architecture',body:'Council of Architecture',level:'National',freq:'Twice a year',timeline:[{cycle:'',apply:'Feb–Mar',test:'Apr–Aug',result:'~2 weeks after each phase'}],timelineNote:'NATA now runs across multiple weekend phases (roughly Apr–Jun, plus an Aug phase) rather than two fixed dates — students can attempt any phase.',subjects:['PCM','PCM+CS','PCMB'],for:'B.Arch at architecture colleges across India (NITs use JEE Main Paper 2 instead).',website:'nata.in',note:'Tests drawing, aesthetic sensitivity & logical reasoning. Physics and Maths are needed in Class 12.',seats:'~10,000+ seats across India',institutes:[
    {name:'SPA Delhi (School of Planning & Architecture)',city:'New Delhi',tier:'🏆 Premier'},
    {name:'SPA Bhopal & Vijayawada',city:'MP & AP',tier:'🏆 Premier'},
    {name:'CEPT University',city:'Ahmedabad, GJ',tier:'🏆 Premier'},
    {name:'Chandigarh College of Architecture',city:'Chandigarh',tier:'⭐ Excellent'},
    {name:'500+ private architecture colleges',city:'Pan India',tier:'✓ Via NATA score'},
  ]},
  {name:'AAT',full:'Architecture Aptitude Test',body:'IIT Council (via JEE Advanced)',level:'National',freq:'Once a year (Jun, right after JEE Advanced results)',timeline:[{cycle:'',apply:'Jun',test:'Jun',result:'Jun'}],counselling:'Jun–Jul',counsellingNote:'Feeds into the same JoSAA counselling as JEE Main/Advanced, for B.Arch seats at IIT Kharagpur, Roorkee & BHU.',subjects:['PCM'],for:'B.Arch at IIT Kharagpur, IIT Roorkee & IIT (BHU) Varanasi — the only 3 IITs offering B.Arch.',website:'jeeadv.ac.in',note:'Must first qualify JEE Advanced. AAT itself is pass/fail only (drawing, 3D perception, aesthetic sensitivity, freehand sketching) — no separate rank. Final seat allotment uses your JEE Advanced AIR through JoSAA counselling, not an AAT score.',seats:'~108 seats total across the 3 IITs',institutes:[
    {name:'IIT Kharagpur',city:'Kharagpur, WB',tier:'🏆 Premier'},
    {name:'IIT Roorkee',city:'Roorkee, UK',tier:'🏆 Premier'},
    {name:'IIT (BHU) Varanasi',city:'Varanasi, UP',tier:'⭐ Excellent'},
  ]},
  {name:'Assam CEE',full:'Assam Combined Entrance Examination',body:'Assam Science & Technology University (ASTU)',level:'State',freq:'Once a year (Jun)',timeline:[{cycle:'',apply:'Feb–Mar',test:'Apr–Jun',result:'May–Jun'}],timelineNote:'The exam month has shifted noticeably between recent cycles (Apr in 2025, Jun in 2026) — confirm the current cycle\'s date at astu.ac.in.',counselling:'Jun–Aug',counsellingNote:'ASTU — 3 rounds plus a spot round for residual seats.',subjects:['PCM','PCM+CS'],for:'B.Tech admission to government & private engineering colleges in Assam.',website:'astu.ac.in',note:'Conducted by ASTU, Guwahati. Single MCQ paper — Maths, Physics, Chemistry — based on the Assam State Board (Div-II) syllabus.',seats:'Govt & private engineering colleges across Assam',institutes:[
    {name:'Assam Engineering College',city:'Guwahati, AS',tier:'🏆 Top Govt Assam'},
    {name:'Jorhat Engineering College',city:'Jorhat, AS',tier:'⭐ Top Govt'},
    {name:'Bongaigaon, Silchar & other govt colleges',city:'Assam',tier:'✓ State Network'},
  ]},
  {name:'JKCET',full:'Jammu & Kashmir Common Entrance Test',body:'J&K Board of Professional Entrance Examinations (JKBOPEE)',level:'State',freq:'Once a year (Apr–May)',timeline:[{cycle:'',apply:'Mar–Apr',test:'Apr',result:'Apr–May'}],counselling:'May–Jul',counsellingNote:'JKBOPEE counselling — 3 rounds plus an additional round for residual seats.',subjects:['PCM','PCM+CS'],for:'B.E/B.Tech admission to government & private engineering colleges in Jammu & Kashmir.',website:'jkbopee.gov.in',note:'Conducted by JKBOPEE. The same board also runs NEET-based counselling for 85% state-quota medical/dental seats, plus separate paramedical and polytechnic entrance tests.',seats:'Govt & private engineering seats across J&K',institutes:[
    {name:'Govt College of Engineering & Technology (GCET Jammu)',city:'Jammu, J&K',tier:'🏆 Top Govt'},
    {name:'University of Kashmir — Institute of Technology',city:'Srinagar, J&K',tier:'⭐ Govt'},
    {name:'Other J&K govt & private engineering colleges',city:'Jammu & Kashmir',tier:'✓ State Network'},
  ]},
]},
{id:'University',label:'Central & State University Admissions',ico:'🏛️',color:'#1A4DD6',bg:'#EEF2FF',exams:[
  {name:'CUET UG',full:'Common University Entrance Test (Undergraduate)',body:'NTA',level:'National',freq:'Once a year (May–Jun)',timeline:[{cycle:'',apply:'Jan–Mar',test:'May',result:'Jun–Jul'}],counselling:'Jul–Sep',counsellingNote:'No central counselling — each participating university runs its own process (often a Samarth portal), typically 3–6 rounds on its own schedule.',subjects:['PCM','PCB','PCMB','Commerce','Arts','Any'],for:'Class 12 students seeking admission to UG programs (BA, B.Sc, B.Com, B.Voc, B.Tech) at Central Universities and participating state universities across India.',website:'cuet.nta.nic.in',explainer:'<strong>Do you need CUET?</strong> Take CUET if you want a UG seat at a Central University — Delhi University, JNU, BHU, Hyderabad Central, or Pondicherry University (the nearest one for TN &amp; Puducherry students). You do <strong>not</strong> need CUET for Tamil Nadu government colleges — those admit on Class 12 marks (Arts &amp; Science) or TNEA rank (Engineering). Commerce &amp; Arts students: CUET is your main route to top central universities for B.Com, BA Economics and similar degrees. <strong>After results:</strong> a good CUET score alone does not confirm a seat — most universities require a separate counselling registration on their own portal (often a Samarth site) before a results deadline, or the seat is forfeited.',note:'Replaced individual university entrance tests for DU, JNU, BHU, Hyderabad Central, Pondicherry Central, AMU and 40+ others. Score valid for one year. Any stream eligible depending on domain subjects chosen.',seats:'~1 lakh+ seats across 250+ universities',institutes:[
    {name:'Delhi University (DU)',city:'New Delhi',tier:'🏆 Premier Central Univ'},
    {name:'JNU',city:'New Delhi',tier:'🏆 Premier Central Univ'},
    {name:'BHU (Banaras Hindu University)',city:'Varanasi, UP',tier:'🏆 Premier Central Univ'},
    {name:'Hyderabad Central University',city:'Hyderabad, TS',tier:'🏆 Premier Central Univ'},
    {name:'Pondicherry Central University',city:'Puducherry',tier:'⭐ In TN/PY scope'},
    {name:'AMU (Aligarh Muslim University)',city:'Aligarh, UP',tier:'⭐ Central Univ'},
    {name:'EFLU, TISS, Jamia Millia, NIT Arunachal + 240 more',city:'Pan India',tier:'✓ 250+ Participating Universities'},
  ]},
  {name:'TISS BAT',full:'Tata Institute of Social Sciences Bachelors Admission Test',body:'TISS',level:'Institute',freq:'Once a year (May–Jul, after CUET-UG)',timeline:[{cycle:'',apply:'Jan–Mar',test:'May',result:'Jun–Jul'}],timelineNote:'Uses the CUET-UG exam and result dates directly — TISS no longer runs its own written screening.',counselling:'Jul',counsellingNote:'TISS-BAT/GD/PI shortlisting and TUGSAS seat allocation after the CUET-UG result — exact dates vary by year and aren\'t centrally published in advance.',subjects:['Any'],for:'Class 12 students (any stream) seeking BA Social Sciences (Tuljapur & Guwahati), Bachelor of Social Work (Mumbai & Tuljapur), B.Sc Analytics & Sustainability Studies (Mumbai), or BA Public Policy (Hyderabad) at TISS.',website:'admissions.tiss.ac.in',note:'Two-stage process — CUET-UG (English Language + General Test) is now the mandatory first gate; TISS no longer runs its own written screening for the initial cut. Shortlisted candidates then go through TISS-BAT / Group Discussion / Personal Interview, format varies by programme. Centrally funded deemed university, subsidised fees, ~30,000 applicants for ~240 seats.',seats:'~240 UG seats across campuses',institutes:[
    {name:'TISS Mumbai (Main Campus)',city:'Mumbai, MH',tier:'🏆 Premier Deemed Univ'},
    {name:'TISS Hyderabad Off-Campus',city:'Hyderabad, TS',tier:'⭐ Off-Campus Centre'},
    {name:'TISS Guwahati Off-Campus',city:'Guwahati, AS',tier:'⭐ Off-Campus Centre'},
    {name:'TISS Tuljapur Off-Campus',city:'Osmanabad, MH',tier:'⭐ Off-Campus Centre'},
  ]},
  {name:'TNGASA',full:'Tamil Nadu Government Arts and Science Colleges Admission',body:'Directorate of Collegiate Education (DCE), Govt of Tamil Nadu',level:'State',noTest:true,freq:'Once a year (Jun–Jul)',counselling:'Jun',subjects:['PCM','PCB','PCMB','Commerce','Arts','Any'],for:'Class 12 students seeking admission to UG programs (BA, B.Sc, B.Com, BCA and more) at Government Arts & Science Colleges across Tamil Nadu.',website:'tngasa.in',note:'No written entrance test — centralised online counselling on Class 12 aggregate marks, run through the TNGASA portal (Admission Facilitation Centres available at every college). Same body also runs PG admissions on a separate cycle.',seats:'~1.27 lakh seats across 181 govt colleges',institutes:[
    {name:'Presidency College (Autonomous), Chennai',city:'Chennai, TN',tier:'🏆 Premier Govt Arts College'},
    {name:'Queen Mary\'s College (Autonomous), Chennai',city:'Chennai, TN',tier:'⭐ Excellent'},
    {name:'Government Arts College (Autonomous), Coimbatore',city:'Coimbatore, TN',tier:'⭐ Excellent'},
    {name:'Government Arts Colleges — Salem, Trichy, Vellore + 177 more',city:'Tamil Nadu',tier:'✓ TNGASA Network'},
  ]},
  {name:'SAMS Odisha',full:'Student Academic Management System — Odisha +3 Degree Admission',body:'Department of Higher Education, Govt of Odisha',level:'State',noTest:true,freq:'Once a year (May–Jul)',counselling:'May–Aug',counsellingNote:'No written entrance test — centralised online merit admission on Class 12 (+2) board marks across Odisha govt & aided degree colleges, in multiple rounds.',subjects:['PCM','PCB','PCMB','Commerce','Arts','Any'],for:'Class 12 students seeking admission to UG (+3) programs — BA, B.Sc, B.Com and more — at Government & Aided degree colleges across Odisha.',website:'samsodisha.gov.in',note:'Also referred to as e-Pravesh; the same portal (degree.samsodisha.gov.in) handles +2, +3, PG and teacher-education admissions statewide.',seats:'Statewide UG intake across Odisha govt & aided colleges',institutes:[
    {name:'Gopalpur College, Berhampur',city:'Berhampur, OD',tier:'✓ B.Sc Marine Science (Hons)'},
    {name:'Govt & Aided degree colleges statewide',city:'Odisha',tier:'✓ Full network via SAMS'},
  ]},
  {name:'AMU Entrance',full:'Aligarh Muslim University Entrance Test (AMUEEE)',body:'Aligarh Muslim University',level:'Institute',freq:'Once a year (Apr–May)',timeline:[{cycle:'',apply:'Jan–Mar',test:'Apr',result:'Jun'}],counselling:'Jun–Aug',counsellingNote:'3 rounds — main counselling plus a mop-up round for residual seats.',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'UG programs (BA, B.Sc, B.Com, B.Tech, B.Arch and more) at Aligarh Muslim University, a Central University. AMU conducts its own entrance test for most courses; only a few UG programs admit via CUET.',website:'amu.ac.in',note:'Central University with its own admission test (AMUEEE), distinct from CUET. Highly subsidised central-govt fees; internal AMU-school students get reservation in some seats.',seats:'~5,000+ UG seats',institutes:[
    {name:'Aligarh Muslim University (Main Campus)',city:'Aligarh, UP',tier:'🏆 Premier Central Univ'},
    {name:'AMU Centres — Malappuram, Murshidabad, Kishanganj',city:'Kerala / WB / Bihar',tier:'⭐ Off-Campus Centres'},
  ]},
  {name:'JMI Entrance',full:'Jamia Millia Islamia Entrance Test',body:'Jamia Millia Islamia',level:'Institute',freq:'Once a year (Apr–May)',timeline:[{cycle:'',apply:'Feb–Apr',test:'Apr–Jun',result:'May–Jun'}],timelineNote:'Test dates are staggered by course rather than a single day for all programs.',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'UG programs at Jamia Millia Islamia, a Central University in New Delhi. JMI runs its own entrance test for most courses; only about 8 UG programs admit via CUET UG.',website:'jmi.ac.in',note:'Central University with its own admission test for most programs, distinct from CUET. Strong in mass communication (AJK MCRC), architecture, engineering and humanities. Subsidised central-govt fees.',seats:'~4,000+ UG seats',institutes:[
    {name:'Jamia Millia Islamia',city:'New Delhi',tier:'🏆 Premier Central Univ'},
  ]},
]},
{id:'Arts',label:'Fine Arts, Performing Arts & Media',ico:'🎨',color:'#581F9E',bg:'#F2EBFF',exams:[
  {name:'FTII JET',full:'Film & Television Institute of India Joint Entrance Test',body:'FTII Pune',level:'National',freq:'Once a year (Mar)',timeline:[{cycle:'',apply:'Jan–Mar',test:'Apr–Jul',result:'Sep–Oct'}],timelineNote:'Exam month has shifted noticeably between recent cycles (Jul 2025 → Apr 2026) — confirm the current cycle\'s exact date at ftii.ac.in.',counselling:'Sep–Nov',counsellingNote:'FTII-run interview/orientation rounds after the merit list, typically over 1–2 months.',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'Film direction, cinematography, editing, sound, TV content at FTII Pune.',website:'ftii.ac.in',note:'Open only after a bachelor’s degree in any subject, not straight after Class 12. Written + interview. Tests cinematic awareness & creativity. No stream restriction.',seats:'~100',institutes:[
    {name:'FTII Pune',city:'Pune, MH',tier:'🏆 India\'s Premier Film School'},
  ]},
  {name:'SRFTI Entrance',full:'Satyajit Ray Film & Television Institute Entrance',body:'SRFTI Kolkata',level:'National',freq:'Once a year',timeline:[{cycle:'',apply:'Jan–Feb',test:'Feb',result:'Feb–Mar'}],timelineNote:'Two-stage process — a preliminary written/aptitude test followed by a final test/interview for shortlisted candidates a few weeks later.',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'Film & television production programs at SRFTI Kolkata.',website:'srfti.ac.in',note:'Open only after a bachelor’s degree in any subject, not straight after Class 12.',seats:'~60',institutes:[
    {name:'Satyajit Ray Film & Television Institute',city:'Kolkata, WB',tier:'🏆 Premier Film School'},
  ]},
  {name:'NSD Entrance',full:'National School of Drama Entrance Test',body:'NSD New Delhi',level:'National',freq:'Once a year',timeline:[{cycle:'',apply:'Apr–May',test:'Jun',result:'Jul–Aug'}],counselling:'Aug',counsellingNote:'Final in-person workshop round at the NSD Delhi campus after the written + interview stages.',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'3-year Theatre Arts diploma at NSD New Delhi.',website:'nsd.gov.in',note:'Audition + interview based. Any stream eligible.',seats:'~30',institutes:[
    {name:'National School of Drama',city:'New Delhi',tier:'🏆 Premier Theatre School'},
  ]},
  {name:'IIMC Entrance',full:'Indian Institute of Mass Communication Entrance',body:'IIMC New Delhi',level:'National',freq:'Once a year (Mar–Apr)',timeline:[{cycle:'',apply:'Dec–Mar',test:'Mar',result:'Mar–Apr'}],timelineNote:'Runs on the CUET PG (NTA) calendar since IIMC\'s main programs are PG diplomas; the small regional-language diploma seats use a separate IIMC-run test.',counselling:'May–Jun',counsellingNote:'IIMC-run counselling rounds after the CUET PG result.',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'PG Diploma in Journalism, Advertising, Hindi Journalism at IIMC. (UG: XIC, ACJ have own tests.)',website:'iimc.nic.in',note:'Primarily PG. For UG media — XIC Mumbai & ACJ Chennai conduct separate own tests.',seats:'~200 (PG programs)',institutes:[
    {name:'IIMC New Delhi (main)',city:'New Delhi',tier:'🏆 Premier Media School'},
    {name:'IIMC regional centres — Dhenkanal, Aizawl, Jammu, Amravati, Kottayam',city:'Pan India',tier:'✓ IIMC Network'},
    {name:'XIC Mumbai (UG — own test)',city:'Mumbai, MH',tier:'🏆 Top UG Media'},
    {name:'ACJ Chennai (UG — own test)',city:'Chennai, TN',tier:'🏆 Top UG Media'},
  ]},
]},
{id:'Hotel',label:'Hotel Management & Hospitality',ico:'🏨',color:'#855100',bg:'#FFF5E0',exams:[
  {name:'NCHM JEE',full:'National Council for Hotel Management Joint Entrance Exam',body:'NTA',level:'National',freq:'Once a year (Apr)',timeline:[{cycle:'',apply:'Dec–Mar',test:'Apr',result:'May'}],counselling:'Jun',counsellingNote:'Multiple rounds of centralised seat allotment, followed by year-round OET spot-admission rounds for residual vacancies.',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'B.Sc Hospitality & Hotel Administration at 21 Central IHMs. Any stream eligible.',website:'nchmct.org',note:'No stream restriction. Tests numerical ability, reasoning, English, GK. After the main JEE counselling, NCHMCT runs multiple rounds of OET (Online Entrance Test) — a separate, mobile-friendly spot-admission mechanism to fill residual vacancy seats for candidates without a JEE rank or who missed the main exam. OET rounds are published on nchmcounselling.nic.in through the year.',seats:'~7,000 (all IHMs)',institutes:[
    {name:'IHM Pusa New Delhi',city:'New Delhi',tier:'🏆 #1 IHM'},
    {name:'IHM Mumbai',city:'Mumbai, MH',tier:'🏆 Top IHM'},
    {name:'IHM Bengaluru',city:'Bengaluru, KA',tier:'🏆 Top IHM'},
    {name:'IHM Chennai',city:'Chennai, TN',tier:'🏆 Top IHM'},
    {name:'IHM Hyderabad',city:'Hyderabad, TS',tier:'⭐ Excellent IHM'},
    {name:'IHM Kolkata',city:'Kolkata, WB',tier:'⭐ Excellent IHM'},
    {name:'IHM Chandigarh, Jaipur, Bhopal + 14 more IHMs',city:'Pan India',tier:'✓ IHM Network (21 IHMs)'},
  ]},
  {name:'IIAT',full:'IITTM Admission Aptitude Test',body:'Indian Institute of Tourism and Travel Management (Ministry of Tourism, Govt of India)',level:'National',freq:'Once a year (Apr)',timeline:[{cycle:'',apply:'Mar–Apr',test:'Apr',result:'May'}],subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'BBA (Tourism & Travel Management) — 3-year UG program at IITTM campuses: Gwalior, Bhubaneswar, Nellore (closest to TN), Noida, Goa.',website:'iittm.ac.in',note:'Any stream eligible. CUET-UG score also accepted as alternative to IIAT. Nearest campus to Tamil Nadu is Nellore, AP (~5–6 hrs from Chennai).',seats:'~300 across all campuses',institutes:[
    {name:'IITTM Gwalior (Main Campus)',city:'Gwalior, MP',tier:'🏆 Flagship'},
    {name:'IITTM Nellore (South India Campus)',city:'Nellore, AP',tier:'⭐ Nearest to TN'},
    {name:'IITTM Bhubaneswar',city:'Bhubaneswar, OD',tier:'⭐ Excellent'},
    {name:'IITTM Noida',city:'Noida, UP',tier:'⭐ Excellent'},
    {name:'IITTM Goa',city:'Goa',tier:'⭐ Excellent'},
  ]},
]},
{id:'Law',label:'Law',ico:'⚖',color:'#18160F',bg:'#EDEBE5',exams:[
  {name:'CLAT',full:'Common Law Admission Test',body:'Consortium of National Law Universities',level:'National',freq:'Once a year (Dec)',timeline:[{cycle:'',apply:'Jul–Oct',test:'Dec',result:'Dec'}],timelineNote:'CLAT is named for its admission-intake year, not the test year — e.g. "CLAT 2026" was conducted in Dec 2025. The months above are relative to the test year (the year before the named intake year).',counselling:'Dec–Feb',counsellingNote:'Run centrally by the Consortium — up to 5 rounds, ₹30,000 seat-lock fee per round. (The 2025 cycle was delayed to May–Jun by litigation — treat Dec–Feb as the normal-year pattern.)',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'BA LLB / BBA LLB (5-year) at all 25 National Law Universities.',website:'consortiumofnlus.ac.in',note:'No stream restriction. Maths PCM background helps logical reasoning section.',seats:'~4,000 (all NLUs)',institutes:[
    {name:'NLSIU Bengaluru',city:'Bengaluru, KA',tier:'🏆 #1 NLU'},
    {name:'NALSAR Hyderabad',city:'Hyderabad, TS',tier:'🏆 #2 NLU'},
    {name:'NUJS Kolkata',city:'Kolkata, WB',tier:'🏆 #3 NLU'},
    {name:'NLU Jodhpur',city:'Jodhpur, RJ',tier:'🏆 Top 5 NLU'},
    {name:'NLIU Bhopal',city:'Bhopal, MP',tier:'⭐ Top 10 NLU'},
    {name:'RGNUL, GNLU, RMLNLU + 19 more NLUs',city:'Pan India',tier:'✓ NLU Network'},
  ]},
  {name:'AILET',full:'All India Law Entrance Test',body:'NLU Delhi',level:'National',freq:'Once a year (Dec)',timeline:[{cycle:'',apply:'Aug–Nov',test:'Dec',result:'Dec'}],counselling:'Dec',counsellingNote:'4 rounds of seat allotment, concluded within about 2 weeks of the result.',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'BA LLB at NLU Delhi only — ~80 seats, separate from CLAT.',website:'nludelhi.ac.in',note:'NLU Delhi is not in CLAT consortium. Separate exam required.',seats:'~80 (UG)',institutes:[
    {name:'NLU Delhi',city:'New Delhi',tier:'🏆 Premier NLU'},
  ]},
  {name:'MH CET Law',full:'Maharashtra CET for Law',body:'State CET Cell Maharashtra',level:'State',freq:'Once a year (May)',timeline:[{cycle:'',apply:'Jan–Apr',test:'Apr–May',result:'Jun'}],counselling:'Jul–Sep',counsellingNote:'CAP — 3 rounds, run as separate tracks for the 5-year and 3-year LLB.',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'5-year and 3-year law programs in Maharashtra.',website:'cetcell.mahacet.org',note:'',seats:'~5,000+',institutes:[
    {name:'Govt Law College Mumbai',city:'Mumbai, MH',tier:'🏆 Top Govt MH'},
    {name:'ILS Law College Pune',city:'Pune, MH',tier:'⭐ Excellent'},
    {name:'All MH law colleges',city:'Maharashtra',tier:'✓ Wide access'},
  ]},
  {name:'AP & TS LAWCET',full:'AP & Telangana Law Common Entrance Test',body:'SCHE AP / TSCHE',level:'State',freq:'Once a year',timeline:[{cycle:'',apply:'Feb–May',test:'May–Jun',result:'May–Jun'}],timelineNote:'AP LAWCET (APSCHE) and TS LAWCET (TGCHE/Osmania) are two separate state exams run independently — exact dates can differ by a few weeks between the two, and their counselling calendars diverge further (AP runs into Sep–Dec, TS wraps up by Jul–Aug), so no single counselling window is shown here.',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'Law colleges in Andhra Pradesh & Telangana.',website:'lawcet.tsche.ac.in',note:'',seats:'~5,000+',institutes:[
    {name:'NALSAR Hyderabad (TS quota)',city:'Hyderabad, TS',tier:'🏆 Premier'},
    {name:'AU Law College',city:'Visakhapatnam, AP',tier:'⭐ Excellent'},
    {name:'All AP & TS law colleges',city:'AP & Telangana',tier:'✓ Wide access'},
  ]},
]},
{id:'Management',label:'Management, BBA & Integrated MBA',ico:'📊',color:'#0D6640',bg:'#E8F8EF',exams:[
  {name:'IPMAT Indore',full:'Integrated Program in Management Aptitude Test',body:'IIM Indore',level:'National',freq:'Once a year (May)',timeline:[{cycle:'',apply:'Feb–Mar',test:'May',result:'May–Jun'}],counselling:'Jun–Jul',counsellingNote:'WAT-PI rounds in June, final merit list by early July.',subjects:['PCM','PCM+CS','Commerce+Maths'],for:'5-year IPM — BBA + MBA from IIM Indore.',website:'iimindore.ac.in',note:'QA + VA sections. Maths heavily tested. ~50,000 appear for ~150 seats.',seats:'~150',institutes:[
    {name:'IIM Indore',city:'Indore, MP',tier:'🏆 IIM — MBA at 22'},
  ]},
  {name:'IPMAT Rohtak',full:'Integrated Program in Management Aptitude Test',body:'IIM Rohtak',level:'National',freq:'Once a year (May)',timeline:[{cycle:'',apply:'Feb–Apr',test:'May',result:'May–Jun'}],counselling:'Jun–Jul',counsellingNote:'PI rounds in June, final merit list by early July.',subjects:['PCM','PCM+CS','Commerce+Maths'],for:'5-year IPM at IIM Rohtak.',website:'iimrohtak.ac.in',note:'',seats:'~120',institutes:[
    {name:'IIM Rohtak',city:'Rohtak, HR',tier:'🏆 IIM — MBA at 22'},
  ]},
  {name:'JIPMAT',full:'Joint Integrated Program in Management Aptitude Test',body:'NTA',level:'National',freq:'Once a year (June)',timeline:[{cycle:'',apply:'Feb–May',test:'Apr–Jun',result:'May–Jun'}],timelineNote:'Application and exam months have shifted noticeably between recent cycles (exam Apr 2025 → Jun 2026) — confirm the current cycle\'s dates at jipmat.nta.nic.in.',counselling:'Jun–Jul',subjects:['PCM','PCM+CS','Commerce+Maths'],for:'5-year IPM at IIM Jammu & IIM Bodh Gaya.',website:'jipmat.nta.nic.in',note:'One test, two IIM campuses.',seats:'~200 (both)',institutes:[
    {name:'IIM Jammu',city:'Jammu, J&K',tier:'🏆 IIM — MBA at 22'},
    {name:'IIM Bodh Gaya',city:'Bodh Gaya, BR',tier:'🏆 IIM — MBA at 22'},
  ]},
  {name:'UGAT',full:'Under Graduate Aptitude Test',body:'AIMA',level:'National',freq:'Once a year (May)',timeline:[{cycle:'',apply:'Feb–Jun',test:'Jun',result:'Jun'}],counselling:'Jun onwards',counsellingNote:'No central counselling — AIMA publishes a merit list and each participating institute runs its own admission process.',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'BBA, BHM, BCA at AIMA-affiliated colleges.',website:'aima.in',note:'',seats:'Many seats across affiliates',institutes:[
    {name:'AIMA-affiliated BBA colleges',city:'Pan India',tier:'✓ Wide access'},
  ]},
]},
{id:'Medical',label:'Medical, Dental, Nursing & AYUSH',ico:'🩺',color:'#BC2D12',bg:'#FFEDE8',exams:[
  {name:'NEET UG',full:'National Eligibility cum Entrance Test Undergraduate',body:'NTA',level:'National',freq:'Once a year (May)',timeline:[{cycle:'',apply:'Feb–Mar',test:'May',result:'Jun'}],counselling:'Jul–Oct',counsellingNote:'MCC runs 4 All-India Quota rounds while each state runs 3–4 of its own State Quota rounds in parallel — the longest, most fragmented counselling cycle among major exams.',subjects:['PCB','PCMB'],for:'MBBS, BDS, BAMS, BHMS, BSMS, BUMS, BVSc & B.Sc Nursing at all govt & private colleges. TANUVAS (Tamil Nadu) fills its BVSc state seats on Class 12 marks, without NEET.',website:'neet.nta.nic.in',note:'Single exam for all medical UG. 24+ lakh appear. ~1.1 lakh govt MBBS seats.',seats:'~1.4 lakh MBBS (govt+pvt)',institutes:[
    {name:'AIIMS New Delhi',city:'New Delhi',tier:'🏆 #1 Medical'},
    {name:'AIIMS Bhopal, Bhubaneswar, Jodhpur, Patna, Rishikesh, Raipur + 15 more AIIMS',city:'Pan India',tier:'🏆 AIIMS Network'},
    {name:'JIPMER Puducherry',city:'Puducherry',tier:'🏆 Premier'},
    {name:'CMC Vellore',city:'Vellore, TN',tier:'🏆 Premier Private'},
    {name:'Madras Medical College',city:'Chennai, TN',tier:'⭐ Top Govt TN'},
    {name:'Govt Medical College Trivandrum, Kozhikode',city:'Kerala',tier:'⭐ Top Govt KL'},
    {name:'All 706 Medical Colleges (Govt + Private)',city:'Pan India',tier:'✓ Full network'},
  ]},
  {name:'AIIMS Nursing',full:'AIIMS B.Sc Nursing Entrance',body:'AIIMS New Delhi',level:'National',freq:'Once a year',timeline:[{cycle:'',apply:'Mar–May',test:'May–Jun',result:'Jun'}],subjects:['PCB','PCMB'],for:'B.Sc Nursing at all AIIMS campuses.',website:'aiimsexams.ac.in',note:'Separate from NEET. Most competitive nursing admission in India.',seats:'~700 (all AIIMS)',institutes:[
    {name:'AIIMS New Delhi',city:'New Delhi',tier:'🏆 Top Nursing'},
    {name:'AIIMS Bhopal, Bhubaneswar, Jodhpur, Patna, Rishikesh, Raipur + others',city:'Pan India',tier:'🏆 AIIMS Network'},
  ]},
  {name:'JIPMER Nursing',full:'JIPMER B.Sc Nursing Entrance',body:'JIPMER Puducherry',level:'National',freq:'Once a year',counselling:'Sep',counsellingNote:'No separate JIPMER entrance test — admission is purely on NEET UG score, through JIPMER\'s own counselling (registration typically opens Sep, after the NEET UG result).',subjects:['PCB','PCMB'],for:'B.Sc Nursing at JIPMER Puducherry.',website:'jipmer.edu.in',note:'Admission via NEET UG — not a standalone written exam.',seats:'~100',institutes:[
    {name:'JIPMER',city:'Puducherry',tier:'🏆 Premier'},
  ]},
  {name:'PGIMER Nursing',full:'PGIMER B.Sc Nursing Entrance',body:'PGIMER Chandigarh',level:'National',freq:'Once a year',timeline:[{cycle:'',apply:'Jun–Jul',test:'Jul',result:'Aug'}],counselling:'Aug',subjects:['PCB','PCMB'],for:'B.Sc Nursing at PGIMER Chandigarh.',website:'pgimer.edu.in',note:'',seats:'~80',institutes:[
    {name:'PGIMER',city:'Chandigarh',tier:'🏆 Premier'},
  ]},
  {name:'CET-PWD',full:'Common Entrance Test for Persons with Disabilities',body:'Ministry of Social Justice & Empowerment — jointly conducted by PDUNIPPD / SVNIRTAR / NILD / NIEPMD / AYJNISHD / NIEPID / CRCSRE',level:'National',freq:'Once a year (May–Jun, exam in late Jun)',timeline:[{cycle:'',apply:'Apr',test:'Apr–May',result:'Jun'}],timelineNote:'Dates are sourced from trackers marked "tentative" — confirm at the official SVNIRTAR/NIEPMD admission portal each cycle.',counselling:'Jul',subjects:['PCB','PCMB','PCM','PCM+CS','Any'],for:'BPT, BOT, BPO and BASLP at the seven National Institutes & Regional Centres for Empowerment of Persons with Disabilities — for candidates with and without disabilities (PwD reservation as per RPwD Act). Eligibility: 10+2 Science with English as compulsory subject.',website:'admission.svnirtar.nic.in',note:'A single common counselling fills seats across all participating institutes. Apply online at the SVNIRTAR / PDUNIPPD admission portal.',seats:'~600 seats across institutes',institutes:[
    {name:'PDUNIPPD New Delhi',city:'New Delhi',tier:'🏆 Apex — Physical'},
    {name:'SVNIRTAR Cuttack',city:'Cuttack, OD',tier:'🏆 Apex — Locomotor'},
    {name:'NILD Kolkata',city:'Kolkata, WB',tier:'⭐ National — Locomotor'},
    {name:'NIEPMD Chennai',city:'Chennai, TN',tier:'🏆 Apex — Multiple Disabilities'},
    {name:'AYJNISHD Mumbai + Regional Centres (Kolkata, Secunderabad)',city:'Mumbai / Kolkata / Secunderabad',tier:'🏆 Apex — Speech & Hearing'},
    {name:'NIEPID Secunderabad',city:'Secunderabad, TS',tier:'🏆 Apex — Intellectual'},
    {name:'CRCSRE Guwahati',city:'Guwahati, AS',tier:'⭐ Regional Centre'},
    {name:'CRC Patna',city:'Patna, BR',tier:'⭐ Regional Centre'},
  ]},
  {name:'Uttarakhand Paramedical Entrance Examination',full:'Uttarakhand State Paramedical Entrance Examination',body:'Hemwati Nandan Bahuguna Uttarakhand Medical Education University, Dehradun',level:'State',freq:'Once a year',timeline:[{cycle:'',apply:'Jul',test:'Aug',result:'Aug–Sep'}],timelineNote:'Recent-cycle dates only confirmed for 2025 — verify at hnbumu.ac.in for the current year.',counselling:'Sep',counsellingNote:'Round 1 registration, result and joining all fall within a single September window; further-round dates aren\'t confirmed.',subjects:['PCB','PCMB','PCM','PCM+CS'],for:'Paramedical degree, diploma and certificate courses (BMLT, BPT, B.Sc Nursing diploma, X-ray technician, OT technician etc.) at govt and govt-aided paramedical institutes in Uttarakhand.',website:'hnbumu.ac.in',note:'State quota admission for Uttarakhand domicile + open seats. Conducted by HNBUMU under Uttarakhand Govt.',seats:'Varies by course',institutes:[
    {name:'HNB Uttarakhand Medical Education University',city:'Dehradun, UK',tier:'⭐ State Medical Univ'},
    {name:'Govt paramedical colleges across Uttarakhand',city:'Uttarakhand',tier:'✓ State govt network'},
  ]},
  {name:'JENPAS UG',full:'Joint Entrance Test for Nursing, Paramedical & Allied Sciences (UG)',body:'WBJEEB',level:'State',freq:'Once a year (Jun)',timeline:[{cycle:'',apply:'Mar–Apr',test:'Jun',result:'Jul'}],timelineNote:'The cycle shifted about 4 months earlier between 2025 and 2026 (from an Oct exam to a Jun exam) — dates above follow the newer 2026 pattern; confirm the current cycle at wbjeeb.nic.in since it may shift again.',subjects:['PCB','PCMB'],for:'B.Sc Nursing, BPT, BOT, BMLS and other paramedical & allied-health UG courses at government & private colleges in West Bengal.',website:'wbjeeb.nic.in',note:'West Bengal state exam conducted by WBJEEB. NEET is not used for these nursing/paramedical seats in WB — JENPAS-UG is the route. ~4,230+ seats across 140+ colleges.',seats:'~4,230+ across 140+ WB colleges',institutes:[
    {name:'Govt College of Nursing, Kolkata & districts',city:'West Bengal',tier:'⭐ Govt Nursing'},
    {name:'State paramedical & allied-health colleges',city:'West Bengal',tier:'✓ WB Network'},
  ]},
]},
{id:'Pharmacy',label:'Pharmacy',ico:'💊',color:'#0A686F',bg:'#E5FAFB',exams:[
  {name:'NEET UG (Pharmacy)',full:'National Eligibility cum Entrance Test — for B.Pharm at some states',body:'NTA',level:'National',freq:'Once a year (May)',timeline:[{cycle:'',apply:'Feb–Mar',test:'May',result:'Jun'}],timelineNote:'Same exam and dates as NEET UG — there\'s no separate national pharmacy counselling window; B.Pharm admission using this score is run state-by-state (some states use their own CET or Class 12 marks instead).',subjects:['PCB','PCMB','PCM','PCM+CS'],for:'B.Pharm at govt pharmacy colleges in states like Andhra Pradesh, Telangana, Karnataka. Many private colleges also use NEET for B.Pharm screening.',website:'neet.nta.nic.in',note:'Not all states use NEET for B.Pharm — some use state CETs or merit. Always verify with the specific state/college.',seats:'Varies by state',institutes:[
    {name:'Govt pharmacy colleges in AP, TS, KA',city:'Various',tier:'✓ State Govt Pharmacy'},
    {name:'Private pharmacy colleges using NEET',city:'Pan India',tier:'✓ Many private colleges'},
  ]},
  {name:'State CETs for B.Pharm',full:'State-level B.Pharm entrance tests',body:'Various State Boards',level:'State',freq:'Once a year (Apr–Jun)',subjects:['PCB','PCMB','PCM','PCM+CS'],for:'B.Pharm at govt & private pharmacy colleges in each state. MHT CET (MH), KCET (KA), WBJEE (WB), KEAM (KL), AP EAPCET (AP), TG EAPCET (TS) — all have a Pharmacy paper.',website:'State exam websites',note:'Tamil Nadu: B.Pharm admission via TNEA counselling using Class 12 PCB/PCM marks. No separate pharmacy entrance in TN.',seats:'Varies',institutes:[
    {name:'Govt College of Pharmacy Chennai',city:'Chennai, TN',tier:'🏆 Top Govt Pharmacy TN'},
    {name:'PSG College of Pharmacy',city:'Coimbatore, TN',tier:'⭐ Top Private Pharmacy TN'},
    {name:'Govt & private pharmacy colleges — state-wise',city:'Pan India',tier:'✓ Via state CET'},
  ]},
  {name:'GPAT',full:'Graduate Pharmacy Aptitude Test',body:'NTA',level:'National',freq:'Once a year (Jan)',timeline:[{cycle:'',apply:'Dec–Jan',test:'Mar',result:'Apr'}],timelineNote:'Application/exam months have shifted between recent cycles (exam May 2025 → Mar 2026) — confirm the current cycle\'s dates at gpat.nta.nic.in.',subjects:['PCB','PCMB'],for:'M.Pharm admissions (PG). Listed here as awareness — GPAT is the PG equivalent of JEE for pharmacy students after B.Pharm.',website:'gpat.nta.nic.in',note:'This is a PG exam, not UG. Included for awareness — students starting B.Pharm should know GPAT is the next step.',seats:'M.Pharm seats across India',institutes:[
    {name:'Jamia Hamdard + all AICTE-approved M.Pharm colleges (govt & aided)',city:'Pan India',tier:'✓ Via GPAT score'},
  ]},
]},
{id:'Security',label:'Cyber Security & National Security',ico:'🔒',color:'#8F2009',bg:'#FFEDE8',exams:[
  {name:'RRU Entrance',full:'Rashtriya Raksha University Entrance Examination',body:'Rashtriya Raksha University',level:'National',freq:'Once a year',timeline:[{cycle:'',apply:'Apr–May',test:'Jun',result:'Jun–Jul'}],timelineNote:'Regional campuses (Pasighat, Lucknow, Shivamogga, Puducherry, Bhopal) run slightly staggered application windows — confirm your specific campus on rru.ac.in.',subjects:['PCM','PCM+CS','Commerce','Arts','Any'],for:'B.Tech / BCA / BA in Cyber Security, Police Science, Border Management & Internal Security at India\'s only national security university.',website:'rru.ac.in',note:'Fully govt funded central university under Ministry of Home Affairs. Students get security clearance and strong pathway to intelligence, police & cyber defence roles.',seats:'~500 seats across programs',institutes:[
    {name:'Rashtriya Raksha University — Main Campus',city:'Gandhinagar, GJ',tier:'🏆 National Security University'},
    {name:'RRU Sub-Centres',city:'Pan India',tier:'✓ RRU Network'},
  ]},
]},
{id:'Science',label:'Pure Science & Research',ico:'⚗',color:'#581F9E',bg:'#F2EBFF',exams:[
  {name:'IISER IAT',full:'IISER Aptitude Test',body:'IISERs (joint)',level:'National',freq:'Once a year (June)',timeline:[{cycle:'',apply:'Mar–Apr',test:'May–Jun',result:'Jun'}],counselling:'Jun–Aug',counsellingNote:'2 rounds of centralised seat allotment across the 7 IISERs.',subjects:['PCM','PCM+CS','PCB','PCMB'],for:'5-year BS-MS at all 7 IISERs.',website:'iiseradmission.in',note:'JEE Advanced score also accepted instead of IAT. KVPY route discontinued after 2021–22.',seats:'~2,800 total (all IISERs)',institutes:[
    {name:'IISER Pune',city:'Pune, MH',tier:'🏆 Top IISER'},
    {name:'IISER Kolkata',city:'Kolkata, WB',tier:'🏆 Top IISER'},
    {name:'IISER Mohali',city:'Mohali, PB',tier:'🏆 Top IISER'},
    {name:'IISER Bhopal',city:'Bhopal, MP',tier:'⭐ Excellent'},
    {name:'IISER Thiruvananthapuram',city:'Kerala',tier:'⭐ Excellent'},
    {name:'IISER Tirupati',city:'AP',tier:'⭐ Excellent'},
    {name:'IISER Berhampur',city:'OD',tier:'✓ Good'},
  ]},
  {name:'NEST',full:'National Entrance Screening Test',body:'NISER & UM-DAE CEBS',level:'National',freq:'Once a year (June)',timeline:[{cycle:'',apply:'Jan–May',test:'Jun',result:'Jul'}],counselling:'Jul',subjects:['PCM','PCM+CS','PCB','PCMB'],for:'Integrated M.Sc at NISER Bhubaneswar & UM-DAE CEBS Mumbai.',website:'nestexam.in',note:'NISER is under Dept of Atomic Energy — strong BARC/ISRO pipeline.',seats:'~300 total',institutes:[
    {name:'NISER Bhubaneswar',city:'Bhubaneswar, OD',tier:'🏆 DAE Premier'},
    {name:'UM-DAE CEBS Mumbai',city:'Mumbai, MH',tier:'🏆 DAE Premier'},
  ]},
  {name:'ISI Admission Test',full:'Indian Statistical Institute Admission Test',body:'ISI',level:'Institute',freq:'Once a year (May)',timeline:[{cycle:'',apply:'Feb–Mar',test:'May',result:'Jun'}],counselling:'Jun–Jul',counsellingNote:'Multi-round seat allotment across the ISI campuses.',subjects:['PCM','PCM+CS'],for:'B.Stat & B.Math at ISI Kolkata, Delhi, Bengaluru.',website:'isical.ac.in',note:'One of India\'s hardest exams. Extremely Maths-heavy. Alumni at top global universities & quant finance.',seats:'~130 total',institutes:[
    {name:'ISI Kolkata',city:'Kolkata, WB',tier:'🏆 Elite'},
    {name:'ISI Delhi',city:'New Delhi',tier:'🏆 Elite'},
    {name:'ISI Bengaluru',city:'Bengaluru, KA',tier:'🏆 Elite'},
  ]},
  {name:'CMI Entrance',full:'Chennai Mathematical Institute Entrance Test',body:'CMI Chennai',level:'Institute',freq:'Once a year (May)',timeline:[{cycle:'',apply:'Mar–Apr',test:'May',result:'Jun'}],counselling:'Jul',subjects:['PCM','PCM+CS'],for:'B.Sc Hons in Mathematics, Physics & Computer Science.',website:'cmi.ac.in',note:'Very rigorous. Tests mathematical maturity. TIFR, global PhD alumni.',seats:'~80',institutes:[
    {name:'Chennai Mathematical Institute',city:'Chennai, TN',tier:'🏆 Elite Theory'},
  ]},
  {name:'Geologist Examination',full:'UPSC Geologist / Geo-Scientist Examination',body:'UPSC',level:'National',freq:'Once a year',timeline:[{cycle:'',apply:'Sep',test:'Feb',result:'Mar–Apr'}],timelineNote:'A UPSC-style 3-stage process: Prelims (Feb) is the main gateway test shown here; Mains follows in June for prelims-qualifiers, with final results and interview extending into early 2027 — budget nearly a year end-to-end.',subjects:['PCM','PCM+CS','PCMB'],for:'Entry to Geologist / Geo-Physicist / Hydro-Geologist posts at GSI, CGWB and Ministry of Mines. Open to B.Sc Geology / Applied Geology / Earth Sciences graduates.',website:'upsc.gov.in',note:'ISM Dhanbad (IIT ISM) is the premier institute for Applied Geology and Mining — the best preparation for this path.',seats:'~50–80 posts per year',institutes:[
    {name:'Geological Survey of India (GSI)',city:'Kolkata HQ + Pan India',tier:'🏆 Premier Govt — 165+ years old'},
    {name:'Central Ground Water Board (CGWB)',city:'New Delhi + Regional',tier:'⭐ Central Govt'},
    {name:'Ministry of Mines — Technical Cadre',city:'New Delhi',tier:'⭐ Central Govt'},
  ]},
]},
{id:'Sports',label:'Sports & Physical Education',ico:'🏅',color:'#BC2D12',bg:'#FFEDE8',exams:[
  {name:'LNIPE Entrance',full:'Lakshmibai National Institute of Physical Education Entrance',body:'LNIPE',level:'Institute',freq:'Once a year',counselling:'Jun–Aug',counsellingNote:'No separate LNIPE entrance test — UG admission uses the CUET-UG (Physical Education) score plus LNIPE\'s own fitness/skill trial.',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'B.P.Ed & B.Sc Health & Physical Education at LNIPE Gwalior & Guwahati.',website:'lnipe.edu.in',note:'Physical fitness test + written. Sports achievement given weightage.',seats:'~400',institutes:[
    {name:'LNIPE Gwalior',city:'Gwalior, MP',tier:'🏆 Premier PE Institute'},
    {name:'LNIPE Guwahati (NE campus)',city:'Guwahati, AS',tier:'🏆 Premier PE Institute'},
  ]},
  {name:'TNPESU Entrance',full:'Tamil Nadu Physical Education & Sports University Entrance',body:'TNPESU',level:'Institute',freq:'Once a year (Jun)',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'B.P.Ed, B.Sc Physical Education, B.Sc Yoga, B.Sc Sports Biomechanics at TNPESU.',website:'tnpesu.org',note:'Key for Tamil Nadu students. Written + physical efficiency test.',seats:'~500',institutes:[
    {name:'TNPESU Chennai (Main Campus)',city:'Chennai, TN',tier:'🏆 Top PE — South India'},
    {name:'TNPESU Regional Centres',city:'Tamil Nadu',tier:'✓ TNPESU Network'},
  ]},
  {name:'TS PECET',full:'Telangana State Physical Education CET',body:'Osmania University',level:'State',freq:'Once a year',timeline:[{cycle:'',apply:'Mar–Apr',test:'May–Jun',result:'Jun'}],timelineNote:'Application-window dates are not precisely confirmed for recent cycles — verify at tspecet.tsche.ac.in before relying on the exact month.',counselling:'Aug–Sep',counsellingNote:'2 phases of seat allotment.',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'B.P.Ed at PE colleges in Telangana.',website:'tspecet.tsche.ac.in',note:'',seats:'~1,000+',institutes:[
    {name:'Osmania University PE Dept',city:'Hyderabad, TS',tier:'⭐ Top Govt TS'},
    {name:'All TS BPEd colleges',city:'Telangana',tier:'✓ Wide access'},
  ]},
  {name:'NIS / NSNIS Selection',full:'National Institute of Sports Diploma Selection',body:'SAI / NSNIS Patiala',level:'Institute',freq:'Once a year',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'Diploma in Sports Coaching across 20+ disciplines at NSNIS Patiala & sub-centres.',website:'nsnis.org',note:'Selection based on sports achievement + physical tests. Not just a written exam.',seats:'~300+',institutes:[
    {name:'NSNIS Patiala',city:'Patiala, PB',tier:'🏆 Asia\'s Largest Sports Inst.'},
    {name:'SAI Regional Centres — Bengaluru, Kolkata, Gandhi Nagar, Bhopal',city:'Multi-city',tier:'✓ SAI Network'},
  ]},
  {name:'AP PECET',full:'Andhra Pradesh Physical Education Common Entrance Test',body:'Acharya Nagarjuna University (for APSCHE)',level:'State',freq:'Once a year (Jun)',timeline:[{cycle:'',apply:'Feb–Apr',test:'May–Jun',result:'May–Jun'}],counselling:'Sep–Oct',counsellingNote:'Registration, allotment and reporting rounds via APSCHE.',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'B.P.Ed (2-yr) & D.P.Ed (2-yr) at physical education colleges in Andhra Pradesh.',website:'cets.apsche.ap.gov.in',note:'AP counterpart to TS PECET. Physical efficiency test + academic eligibility. D.P.Ed is open after Class 12; B.P.Ed needs a UG degree.',seats:'~1,000+ across AP',institutes:[
    {name:'Govt & university physical-education colleges',city:'Andhra Pradesh',tier:'⭐ Govt PE'},
    {name:'All AP B.P.Ed / D.P.Ed colleges',city:'Andhra Pradesh',tier:'✓ Wide access'},
  ]},
]},
{id:'TeacherEd',label:'Teacher Education',ico:'📖',color:'#5B2D9E',bg:'#F2EBFF',exams:[
  {name:'NCET',full:'National Common Entrance Test',body:'NTA',level:'National',freq:'Once a year',timeline:[{cycle:'',apply:'Feb–Mar',test:'Apr',result:'Jun'}],counselling:'Jun',counsellingNote:'Institution-specific, not run centrally by NTA.',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'4-year Integrated Teacher Education Programme (ITEP) at selected Central/State Universities, IITs, NITs, RIEs and Govt colleges. Replaces the old 2-year B.Ed after graduation.',website:'ncet.samarth.ac.in',note:'ITEP is a game-changer — students become school teachers with a 4-year integrated UG+teaching qualification directly after Class 12, instead of the old route of UG+2yr B.Ed.',seats:'~7,000 across participating institutes',institutes:[
    {name:'Central Universities — CUTN, BHU, JNU, Hyderabad',city:'Pan India',tier:'✓ Central University ITEP'},
    {name:'RIEs — Regional Institutes of Education (Mysore, Bhopal, Bhubaneswar, Ajmer, Shillong)',city:'Pan India',tier:'🏆 Premier Teacher Ed'},
    {name:'NIT Tiruchirappalli (B.Sc B.Ed)',city:'Trichy, TN',tier:'🏆 Top NIT ITEP'},
    {name:'Gandhigram Rural Institute (B.Sc B.Ed)',city:'Dindigul, TN',tier:'⭐ Deemed Univ ITEP'},
    {name:'Avinashilingam University (B.Sc/B.A B.Ed)',city:'Coimbatore, TN',tier:'⭐ Deemed Univ ITEP (Women)'},
    {name:'223 participating institutes nationwide',city:'Pan India',tier:'✓ Via NCET'},
  ]},
  {name:'TN B.Ed Entrance',full:'Tamil Nadu B.Ed Entrance (State Level)',body:'TNTEU (Tamil Nadu Teachers Education University)',level:'State',noTest:true,freq:'Once a year',counselling:'Jul–Aug',counsellingNote:'No written entrance — pure merit-list admission on qualifying degree marks, followed by TNTEU/TNGASA (bed.tngasa.in) counselling.',subjects:['PCM','PCM+CS','PCB','PCMB','Commerce','Arts','Any'],for:'2-year B.Ed at government & private teacher education colleges in Tamil Nadu. For graduates who want to become school teachers.',website:'tnteu.ac.in',note:'This is a PG-level entry (after graduation). Listed for awareness since many students plan their UG with teaching career in mind. Only 5 Government-run Colleges of Education exist in TN — most B.Ed seats are at Government-Aided or self-financing colleges. Centralised online counselling for Govt & Govt-Aided seats runs via bed.tngasa.in (a TNGASA/DCE subdomain), separate from the regular TNGASA UG/PG portal.',seats:'~25,000+ in TN',institutes:[
    {name:'Institute of Advanced Study in Education, Chennai',city:'Chennai, TN',tier:'🏆 Govt Teacher Ed (Men)'},
    {name:'Lady Willingdon IASE, Chennai',city:'Chennai, TN',tier:'🏆 Govt Teacher Ed (Women)'},
    {name:'Government College of Education for Women, Coimbatore',city:'Coimbatore, TN',tier:'⭐ Govt Teacher Ed'},
    {name:'Government College of Education, Pudukkottai / Komarapalayam',city:'Tamil Nadu',tier:'⭐ Govt Teacher Ed'},
    {name:'Government-Aided & self-financing B.Ed colleges',city:'Tamil Nadu',tier:'✓ Wide access via bed.tngasa.in'},
  ]},
]},
];
