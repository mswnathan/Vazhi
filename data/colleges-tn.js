// Vazhi — Colleges Data: Tamil Nadu & Puducherry
// Edit this file to add/update colleges
// Schema: {name, short, type, district, state, naac, nirf, affil, website, streams, specialNote?, programGroups:[{stream, programs:[{name, exam, examCss}]}]}
// Types: Central | State | Aided | Deemed | Private
// examCss: ce-tnea | ce-jee | ce-cuet | ce-neet | ce-nata | ce-clat | ce-own | ce-merit | ce-icar | ce-nchm

// Program entry: {name, exam, examCss}
// examCss: ce-tnea | ce-jee | ce-cuet | ce-neet | ce-nata | ce-clat | ce-own | ce-merit | ce-icar | ce-nchm
// streams: array of stream ids this college belongs to (for filter)

const COLLEGES=[

// ──────────────────────────────────────────────
// CENTRAL GOVERNMENT
// ──────────────────────────────────────────────
{name:'IIT Madras',short:'IITM',type:'Central',district:'Chennai',state:'Tamil Nadu',
  naac:'A++',nirf:'#1 Engineering',affil:'Autonomous (Institute of National Importance)',website:'iitm.ac.in',
  streams:['Engineering','Arts & Science'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.Tech (CSE, AI, Data Science, EE, ME, Civil, Chemical, Aerospace, Naval, Ocean, Biotech, Engineering Design)',exam:'JEE Advanced',examCss:'ce-jee'},
      {name:'B.S Research (Physics, Chemistry, Maths, Humanities)',exam:'JEE Advanced',examCss:'ce-jee'},
      {name:'B.S Mathematics (4-year, new 2026)',exam:'JEE Advanced',examCss:'ce-jee'},
      {name:'B.Tech Computational Engineering & Mechanics (new 2025)',exam:'JEE Advanced',examCss:'ce-jee'},
      {name:'B.Tech Instrumentation & Biomedical Engineering (new 2025)',exam:'JEE Advanced',examCss:'ce-jee'},
    ]},
    {stream:'Arts & Science',programs:[
      {name:'BS in Medical Sciences & Engineering (36 seats, via IAT)',exam:'IISER IAT',examCss:'ce-own'},
      {name:'BS in Chemistry (50 seats, via IAT)',exam:'IISER IAT',examCss:'ce-own'},
    ]},
  ]},

{name:'NIT Trichy',short:'NITT',type:'Central',district:'Trichy',state:'Tamil Nadu',
  naac:'A++',nirf:'#9 Engineering',affil:'National Institute of Technology',website:'nitt.edu',
  streams:['Engineering','Education'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.Tech (CSE, ECE, EEE, Civil, Mechanical, Chemical, Production, ICE, Metallurgical)',exam:'JEE Main',examCss:'ce-jee'},
      {name:'B.Arch',exam:'JEE Main Paper 2 / NATA',examCss:'ce-nata'},
    ]},
    {stream:'Education',programs:[
      {name:'B.Sc B.Ed — ITEP (Maths, Physics, Chemistry) (4 years)',exam:'NCET',examCss:'ce-ncet'},
    ]},
  ]},

{name:'NIT Puducherry',short:'NITPY',type:'Central',district:'Karaikal',state:'Puducherry',
  naac:'Accredited',nirf:'Top 100 Engineering',affil:'National Institute of Technology (est. 2010)',website:'nitpy.ac.in',
  streams:['Engineering'],
  specialNote:'Campus at Thiruvettakudy, Karaikal. 50% seats reserved for Puducherry/Karaikal/Mahe/Yanam/Andaman & Nicobar home-state candidates.',
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.Tech (CSE, ECE, EEE, Mechanical, Civil, Chemical)',exam:'JEE Main',examCss:'ce-jee'},
    ]},
  ]},

{name:'IIITDM Kancheepuram',short:'IIITDM',type:'Central',district:'Kancheepuram',state:'Tamil Nadu',
  naac:'A+',nirf:'Top 100 Engg',affil:'Indian Institute of IT, Design & Manufacturing (Autonomous)',website:'iiitdm.ac.in',
  streams:['Engineering','Design'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.Tech (CSE, ECE, Mechanical)',exam:'JEE Main',examCss:'ce-jee'},
    ]},
    {stream:'Design',programs:[
      {name:'B.Des (Smart Manufacturing)',exam:'UCEED',examCss:'ce-own'},
    ]},
  ]},

{name:'Central University of Tamil Nadu (CUTN)',short:'CUTN',type:'Central',district:'Thiruvarur',state:'Tamil Nadu',
  naac:'A+',nirf:'#83 University',affil:'Central University — UGC Act 2009',website:'cutn.ac.in',
  streams:['Arts & Science','Law','Education','Management','Engineering','Commerce'],
  specialNote:'21 official UG Hons./Research 4-year programmes, verified against cutn.ac.in\'s own programme list — note the B.Tech CSE (not a common central-university offering) and the absence of a standalone B.Sc Computer Science (CS only exists via B.Tech).',
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.Sc (Hons) Physics',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.Sc (Hons) Chemistry',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.Sc (Hons) Mathematics',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.Sc (Hons) Biotechnology',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.Sc (Hons) Geology',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.Sc (Hons) Statistics',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.Sc (Hons) Microbiology',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.Sc (Hons) Geography',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.Sc (Hons) Applied Psychology',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.Sc (Hons) Epidemiology & Public Health',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.A (Hons) Economics',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.A (Hons) History',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.A (Hons) English',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.A (Hons) Tamil',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.A (Hons) Mass Communication',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.S.W — Bachelor of Social Work (Hons)',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.P.A Music (Integrated)',exam:'CUET UG',examCss:'ce-cuet'},
    ]},
    {stream:'Commerce',programs:[
      {name:'B.Com (Hons) Commerce',exam:'CUET UG',examCss:'ce-cuet'},
    ]},
    {stream:'Engineering & Technology',programs:[
      {name:'B.Tech Computer Science & Engineering (4 years)',exam:'CUET UG',examCss:'ce-cuet'},
    ]},
    {stream:'Management',programs:[
      {name:'B.B.A Management',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.B.A Tourism & Hospitality Management',exam:'CUET UG',examCss:'ce-cuet'},
    ]},
    {stream:'Education',programs:[
      {name:'B.Sc B.Ed — ITEP (Mathematics, 4 years)',exam:'NCET',examCss:'ce-ncet'},
      {name:'B.A B.Ed — ITEP (Tamil, 4 years)',exam:'NCET',examCss:'ce-ncet'},
      {name:'B.A B.Ed — ITEP (English, 4 years)',exam:'NCET',examCss:'ce-ncet'},
      {name:'B.A B.Ed — ITEP (Hindi, 4 years)',exam:'NCET',examCss:'ce-ncet'},
    ]},
    {stream:'Law',programs:[
      {name:'B.A LLB (5-year Integrated)',exam:'CUET UG',examCss:'ce-cuet'},
    ]},
  ]},

{name:'NIFT Chennai',short:'NIFT Chennai',type:'Central',district:'Chennai',state:'Tamil Nadu',
  naac:'A+',nirf:'Top Design',affil:'National Institute of Fashion Technology (under MoT)',website:'nift.ac.in/chennai',
  streams:['Design'],
  programGroups:[
    {stream:'Design & Fashion',programs:[
      {name:'B.Des (Fashion Design, Textile Design, Knitwear Design, Fashion Communication, Accessory Design)',exam:'NIFT Entrance (NTA)',examCss:'ce-own'},
      {name:'B.F.Tech (Apparel Production)',exam:'NIFT Entrance (NTA)',examCss:'ce-own'},
    ]},
  ]},

{name:'IHM Chennai',short:'IHM Chennai',type:'Central',district:'Chennai',state:'Tamil Nadu',
  naac:'A+',nirf:'Top Hospitality',affil:'Central Institute of Hotel Management (NCHMCT)',website:'ihmchennai.com',
  streams:['Management'],
  programGroups:[
    {stream:'Hospitality & Hotel Management',programs:[
      {name:'B.Sc Hospitality & Hotel Administration (3 years)',exam:'NCHM JEE',examCss:'ce-nchm'},
    ]},
  ]},

// ──────────────────────────────────────────────
// STATE GOVERNMENT
// ──────────────────────────────────────────────
{name:'Anna University — CEG Campus',short:'AU-CEG',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'A++',nirf:'#20 University / #20 Engg',affil:'Anna University (State Technical University)',website:'annauniv.edu',
  streams:['Engineering','Design'],
  programGroups:[
    {stream:'Engineering & Technology (B.E / B.Tech)',programs:[
      {name:'B.E CSE, AI & Data Science, ECE, EEE, Civil, Mechanical, Chemical',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.Plan (Urban & Regional Planning)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
    {stream:'Architecture',programs:[
      {name:'B.Arch (via SAP campus)',exam:'JEE Main Paper 2 / NATA',examCss:'ce-nata'},
    ]},
  ]},

{name:'Anna University — MIT Campus',short:'AU-MIT',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'A++',nirf:'#20 Engg (Anna Univ)',affil:'Anna University — Madras Institute of Technology',website:'mitindia.edu',
  streams:['Engineering'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E (Aeronautical, Automobile, ECE, CSE, IT, Rubber & Plastics)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

{name:'Anna University — ACT Campus',short:'AU-ACT',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'A++',nirf:'#20 Engg (Anna Univ)',affil:'Anna University — Alagappa College of Technology',website:'actindia.ac.in',
  streams:['Engineering'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.Tech (Chemical, Industrial Biotech, Petroleum, Textile, Leather, Polymer)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

{name:'Madras Medical College',short:'MMC',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'A+',nirf:'Top Medical',affil:'The Tamil Nadu Dr. MGR Medical University',website:'mmc.ac.in',
  streams:['Medical'],
  specialNote:'TN DME\'s official portal (tnmedicalselection.net) lists a broader roster — 19 degree-level and 24 certificate/diploma-level paramedical courses nationally — exact course/seat availability per college varies by year; see the portal for the current list. NCAHP guidelines have announced NEET UG as mandatory for allied-health admission nationally, but this is not yet implemented — admission continues via TN DME merit counselling, the same pattern as the 2023 nursing NEET mandate that TN also did not adopt.',
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS',exam:'NEET UG',examCss:'ce-neet'},
      {name:'BDS',exam:'NEET UG',examCss:'ce-neet'},
      {name:'B.Sc Nursing (4 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'B.Sc Allied Health & Paramedical Sciences — Radiography & Imaging, MLT, Cardiac/Perfusion/Dialysis/Respiratory/Critical Care Technology, OT & Anaesthesia Technology, Physician Assistant, Optometry (4 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
    ]},
    {stream:'Paramedical (Diploma) — Merit-based, no entrance exam',programs:[
      {name:'Diploma in Medical Lab Technology / DMLT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Medical Radiography Technology / DMRT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Operation Theatre Technology / DOTT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Anaesthesia Technology (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Optometry (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Govt. Law College Chennai',short:'GLC Chennai',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'A+',nirf:'Top Law TN',affil:'The Tamil Nadu Dr. Ambedkar Law University',website:'glcchennai.ac.in',
  streams:['Law'],
  programGroups:[
    {stream:'Law',programs:[
      {name:'B.L (3-year LLB)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
      {name:'B.A B.L (5-year Integrated)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
    ]},
  ]},

{name:'School of Excellence in Law (SOEL)',short:'SOEL Chennai',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Law TN',affil:'The Tamil Nadu Dr. Ambedkar Law University',website:'tndalu.ac.in',
  streams:['Law'],
  specialNote:'Premium law campus of Tamil Nadu Dr. Ambedkar Law University. Offers Honors degrees with specializations — BBA LLB and BCA LLB. Ideal for students wanting law + management or law + technology combinations.',
  programGroups:[
    {stream:'Law (Integrated — 5 years)',programs:[
      {name:'BBA LLB (Hons) — Law + Management',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
      {name:'BCA LLB (Hons) — Law + Computer Applications',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
      {name:'BA LLB (Hons)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Tamil Nadu Dr. Ambedkar Law University (TNDALU)',short:'TNDALU',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'A',nirf:'Top State Law University',affil:'State Law University (est. 1997) — parent body of all TN Govt Law Colleges',website:'tndalu.ac.in',
  streams:['Law'],
  specialNote:'Parent state law university in Chennai. Runs the School of Excellence in Law and affiliates the Government Law Colleges across TN. No entrance exam: 5-year law seats are filled on Class 12 marks through TNDALU counselling (2026-27 notification).',
  programGroups:[
    {stream:'Law',programs:[
      {name:'B.L (3-year LLB)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
      {name:'B.A B.L (5-year Integrated)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Dr. Ambedkar Government Law College, Pudupakkam',short:'DAGLC Pudupakkam',type:'State',district:'Chengalpattu',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Law TN',affil:'The Tamil Nadu Dr. Ambedkar Law University',website:'tndalu.ac.in',
  streams:['Law'],
  programGroups:[
    {stream:'Law',programs:[
      {name:'B.L (3-year LLB)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
      {name:'B.A B.L (5-year Integrated)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Law College, Coimbatore',short:'GLC Coimbatore',type:'State',district:'Coimbatore',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Law TN',affil:'The Tamil Nadu Dr. Ambedkar Law University',website:'tndalu.ac.in',
  streams:['Law'],
  programGroups:[
    {stream:'Law',programs:[
      {name:'B.L (3-year LLB)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
      {name:'B.A B.L (5-year Integrated)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Law College, Madurai',short:'GLC Madurai',type:'State',district:'Madurai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Law TN',affil:'The Tamil Nadu Dr. Ambedkar Law University',website:'tndalu.ac.in',
  streams:['Law'],
  programGroups:[
    {stream:'Law',programs:[
      {name:'B.L (3-year LLB)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
      {name:'B.A B.L (5-year Integrated)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Law College, Tiruchirappalli',short:'GLC Trichy',type:'State',district:'Trichy',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Law TN',affil:'The Tamil Nadu Dr. Ambedkar Law University',website:'tndalu.ac.in',
  streams:['Law'],
  programGroups:[
    {stream:'Law',programs:[
      {name:'B.L (3-year LLB)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
      {name:'B.A B.L (5-year Integrated)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
    ]},
  ]},

{name:'State Institute of Hotel Management & Catering Technology, Tiruchirappalli',short:'SIHM Trichy',type:'State',district:'Trichy',state:'Tamil Nadu',
  naac:'Accredited',nirf:'State IHM',affil:'National Council for Hotel Management & Catering Technology (NCHMCT), Govt of Tamil Nadu',website:'sihmct.org',
  streams:['Management'],
  programGroups:[
    {stream:'Hospitality & Hotel Management',programs:[
      {name:'B.Sc Hospitality & Hotel Administration (3 years)',exam:'NCHM JEE',examCss:'ce-nchm'},
    ]},
  ]},

{name:'Government Law College, Tirunelveli',short:'GLC Tirunelveli',type:'State',district:'Tirunelveli',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Law TN',affil:'The Tamil Nadu Dr. Ambedkar Law University',website:'tndalu.ac.in',
  streams:['Law'],
  programGroups:[
    {stream:'Law',programs:[
      {name:'B.L (3-year LLB)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
      {name:'B.A B.L (5-year Integrated)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Law College, Vellore',short:'GLC Vellore',type:'State',district:'Vellore',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Law TN',affil:'The Tamil Nadu Dr. Ambedkar Law University',website:'tndalu.ac.in',
  streams:['Law'],
  programGroups:[
    {stream:'Law',programs:[
      {name:'B.L (3-year LLB)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
      {name:'B.A B.L (5-year Integrated)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Govt. College of Technology, Coimbatore',short:'GCT Coimbatore',type:'State',district:'Coimbatore',state:'Tamil Nadu',
  naac:'A++',nirf:'Top Govt Engg TN',affil:'Anna University',website:'gct.ac.in',
  streams:['Engineering','Architecture'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E (CSE, ECE, EEE, Civil, Mechanical, Production, Textile)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
    {stream:'Architecture',programs:[
      {name:'B.Arch (5 years)',exam:'TNEA / NATA / JEE Main Paper 2',examCss:'ce-nata'},
    ]},
  ]},

{name:'Coimbatore Institute of Technology',short:'CIT',type:'Aided',district:'Coimbatore',state:'Tamil Nadu',
  naac:'A++',nirf:'Top Aided Engg TN',affil:'Anna University',website:'cit.edu.in',
  streams:['Engineering'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E (CSE, ECE, EEE, Civil, Mechanical, Chemical)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

{name:'Govt. College of Engineering, Salem',short:'GCE Salem',type:'State',district:'Salem',state:'Tamil Nadu',
  naac:'A+',nirf:'Top Govt Engg TN',affil:'Anna University',website:'gcesalem.edu.in',
  streams:['Engineering'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E (CSE, ECE, EEE, Civil, Mechanical)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

{name:'Government College of Engineering, Tirunelveli',short:'GCE Tirunelveli',type:'State',district:'Tirunelveli',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Engg TN',affil:'Anna University',website:'gcetly.ac.in',
  streams:['Engineering'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E Civil Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Mechanical Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electronics & Communication Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electrical & Electronics Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Computer Science & Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

{name:'Government College of Engineering, Thanjavur',short:'GCE Thanjavur',type:'State',district:'Thanjavur',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Engg TN',affil:'Anna University',website:'gcethanjavur.ac.in',
  streams:['Engineering'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E Civil Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Mechanical Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electronics & Communication Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electrical & Electronics Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Computer Science & Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

{name:'Government College of Engineering, Dharmapuri',short:'GCE Dharmapuri',type:'State',district:'Dharmapuri',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Engg TN',affil:'Anna University',website:'gced.ac.in',
  streams:['Engineering'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E Civil Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Mechanical Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electronics & Communication Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electrical & Electronics Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Computer Science & Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

{name:'Government College of Engineering, Bargur',short:'GCE Bargur',type:'State',district:'Krishnagiri',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Engg TN',affil:'Anna University',website:'gceb.ac.in',
  streams:['Engineering'],
  specialNote:'Serves Krishnagiri & Vellore region students.',
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E Civil Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Mechanical Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electronics & Communication Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electrical & Electronics Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Computer Science & Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

{name:'Government College of Engineering, Bodinayakanur',short:'GCE Bodinayakanur',type:'State',district:'Theni',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Engg TN',affil:'Anna University',website:'gcebodi.ac.in',
  streams:['Engineering'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E Civil Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Mechanical Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electronics & Communication Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electrical & Electronics Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Computer Science & Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

{name:'Government College of Engineering, Kannur',short:'GCE Kannur',type:'State',district:'Dindigul',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Engg TN',affil:'Anna University',website:'gcekannur.ac.in',
  streams:['Engineering'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E Civil Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Mechanical Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electronics & Communication Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electrical & Electronics Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Computer Science & Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

{name:'Government College of Engineering, Ariyalur',short:'GCE Ariyalur',type:'State',district:'Ariyalur',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Engg TN',affil:'Anna University',website:'gcea.ac.in',
  streams:['Engineering'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E Civil Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Mechanical Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electronics & Communication Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electrical & Electronics Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Computer Science & Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

{name:'Government College of Engineering, Tiruppur',short:'GCE Tiruppur',type:'State',district:'Tiruppur',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Engg TN',affil:'Anna University',website:'gcetup.ac.in',
  streams:['Engineering'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E Civil Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Mechanical Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electronics & Communication Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electrical & Electronics Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Computer Science & Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

{name:'Government College of Engineering, Nagapattinam',short:'GCE Nagapattinam',type:'State',district:'Nagapattinam',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Engg TN',affil:'Anna University',website:'gcen.ac.in',
  streams:['Engineering'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E Civil Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Mechanical Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electronics & Communication Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electrical & Electronics Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Computer Science & Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

{name:'Government College of Engineering, Srirangam',short:'GCE Srirangam',type:'State',district:'Trichy',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Engg TN',affil:'Anna University',website:'gcesrirangam.ac.in',
  streams:['Engineering'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E Civil Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Mechanical Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electronics & Communication Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electrical & Electronics Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Computer Science & Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

{name:'Government College of Engineering, Villupuram',short:'GCE Villupuram',type:'State',district:'Villupuram',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Engg TN',affil:'Anna University',website:'gcev.ac.in',
  streams:['Engineering'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E Civil Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Mechanical Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electronics & Communication Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electrical & Electronics Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Computer Science & Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

{name:'Government College of Engineering, Erode',short:'GCE Erode',type:'State',district:'Erode',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Engg TN',affil:'Anna University',website:'gceerode.ac.in',
  streams:['Engineering'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E Civil Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Mechanical Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electronics & Communication Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electrical & Electronics Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Computer Science & Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

{name:'University College of Engineering, Kanchipuram',short:'UCE Kanchipuram',type:'State',district:'Kanchipuram',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Engg TN',affil:'Anna University',website:'aucek.in',
  streams:['Engineering'],
  specialNote:'Also runs a separate industry-sponsored B.E. (Training Integrated) programme in EEE & Mechanical for existing Diploma holders (lateral entry), sponsored by HL Mando Anand India Pvt Ltd via Anna University\'s CFA — ₹14,500/month stipend + free food, accommodation, transport & medical insurance during training. Admission is separate from TNEA (via cfa.annauniv.edu), not open to direct Class 12 entrants. Re-check cfa.annauniv.edu for the current cycle\'s deadline before applying.',
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E Computer Science & Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electrical & Electronics Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electronics & Communication Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Mechanical Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

{name:'TNPESU — Tamil Nadu Physical Education & Sports University',short:'TNPESU',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'A+',nirf:'Sports',affil:'State University (Govt of TN)',website:'tnpesu.org',
  streams:['Education'],
  programGroups:[
    {stream:'Physical Education & Sports',programs:[
      {name:'B.P.Ed (Bachelor of Physical Education)',exam:'TNPESU Entrance + Physical Fitness Test',examCss:'ce-own'},
      {name:'B.Sc Physical Education, Exercise & Sports Sciences',exam:'TNPESU Entrance',examCss:'ce-own'},
      {name:'B.Sc Yoga',exam:'TNPESU Entrance',examCss:'ce-own'},
      {name:'B.Sc Sports Biomechanics',exam:'TNPESU Entrance',examCss:'ce-own'},
    ]},
  ]},

{name:'Government College of Fine Arts, Chennai',short:'GCFA Chennai',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'A',nirf:'Premier Fine Arts TN',affil:'University of Madras',website:'gcfachennai.ac.in',
  streams:['Arts & Science','Design'],
  specialNote:'One of India\'s oldest fine arts institutions — established 1850. Offers specialized BFA programs in Textile Design, Ceramic Design, and Visual Communication. Careers in art direction, cinema, textile industry, and ceramic technology.',
  programGroups:[
    {stream:'Bachelor of Fine Arts (BFA)',programs:[
      {name:'BFA Painting (4 years)',exam:'State Fine Arts Entrance / Merit',examCss:'ce-own'},
      {name:'BFA Sculpture (4 years)',exam:'State Fine Arts Entrance / Merit',examCss:'ce-own'},
      {name:'BFA Applied Art / Visual Communication (4 years)',exam:'State Fine Arts Entrance / Merit',examCss:'ce-own'},
      {name:'BFA Textile Design (4 years)',exam:'State Fine Arts Entrance / Merit',examCss:'ce-own'},
      {name:'BFA Ceramic Design (4 years)',exam:'State Fine Arts Entrance / Merit',examCss:'ce-own'},
      {name:'BFA Art History & Aesthetics (4 years)',exam:'State Fine Arts Entrance / Merit',examCss:'ce-own'},
    ]},
  ]},

{name:'Government College of Fine Arts, Kumbakonam',short:'GCFA Kumbakonam',type:'State',district:'Thanjavur',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Fine Arts TN',affil:'Bharathidasan University',website:'gcfakumbakonam.ac.in',
  streams:['Arts & Science','Design'],
  specialNote:'Historic government fine arts college — over 150 years old. Premier arts institution in the Kaveri delta region. BFA programs in classical and applied art forms.',
  programGroups:[
    {stream:'Bachelor of Fine Arts (BFA)',programs:[
      {name:'BFA Painting (4 years)',exam:'State Fine Arts Entrance / Merit',examCss:'ce-own'},
      {name:'BFA Sculpture (4 years)',exam:'State Fine Arts Entrance / Merit',examCss:'ce-own'},
      {name:'BFA Applied Art (4 years)',exam:'State Fine Arts Entrance / Merit',examCss:'ce-own'},
    ]},
  ]},

{name:'Government College of Fine Arts, Madurai',short:'GCFA Madurai',type:'State',district:'Madurai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Fine Arts TN',affil:'Madurai Kamaraj University',website:'artandculture.tn.gov.in',
  streams:['Arts & Science','Design'],
  specialNote:'Government fine arts college serving southern Tamil Nadu. Administered by TN Art & Culture Dept. Admissions via state application portal (artandculture.tn.gov.in).',
  programGroups:[
    {stream:'Bachelor of Fine Arts (BFA)',programs:[
      {name:'BFA Painting (4 years)',exam:'State Fine Arts Entrance / Merit',examCss:'ce-own'},
      {name:'BFA Sculpture (4 years)',exam:'State Fine Arts Entrance / Merit',examCss:'ce-own'},
      {name:'BFA Applied Art (4 years)',exam:'State Fine Arts Entrance / Merit',examCss:'ce-own'},
    ]},
  ]},

{name:'Government Music Colleges (Chennai, Coimbatore, Madurai, Thiruvaiyaru)',short:'Govt Music Colleges TN',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Classical Music TN',affil:'Tamil Nadu Dr. J. Jayalalithaa Music & Fine Arts University',website:'artandculture.tn.gov.in',
  streams:['Arts & Science'],
  specialNote:'Four government music colleges across TN — Chennai, Coimbatore, Madurai, and Thiruvaiyaru (birthplace of Saint Thyagaraja). Specialize in Carnatic vocal, veena, violin, mridangam, nadaswaram. Admissions via state portal (artandculture.tn.gov.in) — audition + merit. Affiliated to TNMFA University.',
  programGroups:[
    {stream:'Music (Bachelor of Performing Arts)',programs:[
      {name:'B.A / B.P.A Music — Vocal (Carnatic)',exam:'Audition + Merit',examCss:'ce-own'},
      {name:'B.A / B.P.A Music — Veena',exam:'Audition + Merit',examCss:'ce-own'},
      {name:'B.A / B.P.A Music — Violin',exam:'Audition + Merit',examCss:'ce-own'},
      {name:'B.A / B.P.A Music — Mridangam',exam:'Audition + Merit',examCss:'ce-own'},
      {name:'B.A / B.P.A Music — Nadaswaram (Thiruvaiyaru only)',exam:'Audition + Merit',examCss:'ce-own'},
    ]},
  ]},

{name:'Government College of Architecture & Sculpture, Mamallapuram',short:'GCAS Mamallapuram',type:'State',district:'Chengalpattu',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Heritage Architecture TN',affil:'Tamil Nadu Dr. J. Jayalalithaa Music & Fine Arts University',website:'artandculture.tn.gov.in',
  streams:['Arts & Science','Design'],
  specialNote:'The only government college in India dedicated to traditional temple architecture and stone sculpture (Shilpa Shastra). Located in the UNESCO World Heritage site Mamallapuram. Preserves the ancient Pallava-era sthapathy tradition. Admissions via state portal (artandculture.tn.gov.in).',
  programGroups:[
    {stream:'Traditional Architecture & Sculpture',programs:[
      {name:'Diploma in Traditional Architecture (Vaastu / Shilpa Shastra)',exam:'State Entrance / Merit',examCss:'ce-own'},
      {name:'Diploma in Traditional Sculpture (Stone Carving)',exam:'State Entrance / Merit',examCss:'ce-own'},
      {name:'Diploma in Wood Carving',exam:'State Entrance / Merit',examCss:'ce-own'},
      {name:'Diploma in Bronze Icon Casting',exam:'State Entrance / Merit',examCss:'ce-own'},
    ]},
  ]},

{name:'Tamil Nadu Dr. J. Jayalalithaa Music & Fine Arts University',short:'TNMFA University',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Classical Arts University',affil:'State University (Govt of TN)',website:'tnmfu.ac.in',
  streams:['Arts & Science','Design'],
  specialNote:'India\'s only state university dedicated exclusively to classical music, dance, and fine arts. Established 2013. Affiliating university for all TN government music colleges, fine arts colleges, and the Mamallapuram architecture & sculpture college. Offers university-department UG programs in addition to affiliated-college admissions.',
  programGroups:[
    {stream:'Music & Performing Arts',programs:[
      {name:'B.P.A Music — Carnatic Vocal / Veena / Violin / Mridangam',exam:'Audition + Merit',examCss:'ce-own'},
      {name:'B.P.A Bharatanatyam',exam:'Audition + Merit',examCss:'ce-own'},
    ]},
    {stream:'Fine Arts & Architecture',programs:[
      {name:'BFA Painting / Sculpture / Applied Art',exam:'Entrance / Merit',examCss:'ce-own'},
      {name:'Traditional Architecture & Sculpture programs (Mamallapuram campus)',exam:'Entrance / Merit',examCss:'ce-own'},
    ]},
  ]},

// ──────────────────────────────────────────────
// STATE GOVT ARTS & SCIENCE COLLEGES (DCE)
// ──────────────────────────────────────────────

{name:'Presidency College (Autonomous), Chennai',short:'Presidency College',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'A+',nirf:'Top Govt Arts College TN',affil:'University of Madras',website:'presidency.unom.ac.in',
  streams:['Arts & Science'],
  specialNote:'One of India\'s oldest colleges (est. 1840) — premier government autonomous college in Tamil Nadu.',
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A History (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Zoology (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Botany (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Com (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College (Autonomous), Coimbatore',short:'GAC Coimbatore',type:'State',district:'Coimbatore',state:'Tamil Nadu',
  naac:'A',nirf:'Govt Arts College TN',affil:'Bharathiar University',website:'gaccoimbatore.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Computer Science (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Nandanam, Chennai',short:'GAC Nandanam',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'University of Madras',website:'gacnandanam.com',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Economics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Com (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Salem',short:'GAC Salem',type:'State',district:'Salem',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Periyar University',website:'gacsalem.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Trichy',short:'GAC Trichy',type:'State',district:'Trichy',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Bharathidasan University',website:'gactrichy.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Computer Science (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Tiruvannamalai',short:'GAC Tiruvannamalai',type:'State',district:'Tiruvannamalai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Thiruvalluvar University',website:'gactiruvannamalai.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Cuddalore',short:'GAC Cuddalore',type:'State',district:'Cuddalore',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Thiruvalluvar University',website:'gaccuddalore.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College (Autonomous), Karur',short:'GAC Karur',type:'State',district:'Karur',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Bharathidasan University',website:'gackarur.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Computer Science (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Namakkal',short:'GAC Namakkal',type:'State',district:'Namakkal',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Periyar University',website:'gacnamakkal.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College for Women, Nilgiris',short:'GAC Women Nilgiris',type:'State',district:'Nilgiris',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Bharathiar University',website:'gacwnilagiri.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG) — Women only',programs:[
      {name:'B.A Tamil (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Melur',short:'GAC Melur',type:'State',district:'Madurai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Madurai Kamaraj University',website:'gacmelur.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts and Science College, Thanjavur',short:'GASC Thanjavur',type:'State',district:'Thanjavur',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Bharathidasan University',website:'gasthanjavur.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College (Autonomous), Dharmapuri',short:'GAC Dharmapuri',type:'State',district:'Dharmapuri',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Periyar University',website:'gacdharma.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Vellore',short:'GAC Vellore',type:'State',district:'Vellore',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Thiruvalluvar University',website:'gacvellore.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Udhagamandalam (Ooty)',short:'GAC Ooty',type:'State',district:'Nilgiris',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Bharathiar University',website:'gacooty.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts and Science College, Sivakasi',short:'GASC Sivakasi',type:'State',district:'Virudhunagar',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Madurai Kamaraj University',website:'gascsivakasi.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Computer Science (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Ariyalur',short:'GAC Ariyalur',type:'State',district:'Ariyalur',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Bharathidasan University',website:'gacariyalur.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Krishnagiri',short:'GAC Krishnagiri',type:'State',district:'Krishnagiri',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Thiruvalluvar University',website:'gackrishnagiri.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College (Autonomous), Pudukkottai',short:'GAC Pudukkottai',type:'State',district:'Pudukkottai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Bharathidasan University',website:'gacpudukkottai.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Perambalur',short:'GAC Perambalur',type:'State',district:'Perambalur',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Bharathidasan University',website:'gacperambalur.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts and Science College, Gobichettipalayam',short:'GASC Gobichettipalayam',type:'State',district:'Erode',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Bharathiar University',website:'gascgobi.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Udumalpet',short:'GAC Udumalpet',type:'State',district:'Tiruppur',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Bharathiar University',website:'gacudumalpet.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College (Women), Ramanathapuram',short:'GAC Women Ramanathapuram',type:'State',district:'Ramanathapuram',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Madurai Kamaraj University',website:'gacwramanathapuram.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG) — Women only',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College (Women), Krishnagiri',short:'GAC Women Krishnagiri',type:'State',district:'Krishnagiri',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Thiruvalluvar University',website:'gacwkrishnagiri.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG) — Women only',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College (Women), Tirupur',short:'GAC Women Tirupur',type:'State',district:'Tiruppur',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Bharathiar University',website:'gacwtirupur.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG) — Women only',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College (Women), Sivagangai',short:'GAC Women Sivagangai',type:'State',district:'Sivagangai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Alagappa University',website:'gacwsivagangai.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG) — Women only',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Thoothukudi',short:'GAC Thoothukudi',type:'State',district:'Thoothukudi',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Manonmaniam Sundaranar University',website:'gactuticorin.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts and Science College, Kangeyam',short:'GASC Kangeyam',type:'State',district:'Tiruppur',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Bharathiar University',website:'gasckangeyam.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College (Autonomous), Kumbakonam',short:'GAC Kumbakonam',type:'State',district:'Thanjavur',state:'Tamil Nadu',
  naac:'A',nirf:'Govt Arts College TN',affil:'Bharathidasan University',website:'gackumbakonam.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Computer Science (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts and Science College, Dindigul',short:'GASC Dindigul',type:'State',district:'Dindigul',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Madurai Kamaraj University',website:'gascdgl.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Computer Science (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Kancheepuram',short:'GAC Kancheepuram',type:'State',district:'Kancheepuram',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'University of Madras',website:'gackancheepuram.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Chengalpattu',short:'GAC Chengalpattu',type:'State',district:'Chengalpattu',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'University of Madras',website:'gacchengalpattu.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Tirunelveli',short:'GAC Tirunelveli',type:'State',district:'Tirunelveli',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Manonmaniam Sundaranar University',website:'gactirunelveli.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Nagercoil',short:'GAC Nagercoil',type:'State',district:'Kanyakumari',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Manonmaniam Sundaranar University',website:'gacnagercoil.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Zoology (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Botany (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts and Science College, Villupuram',short:'GASC Villupuram',type:'State',district:'Villupuram',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Thiruvalluvar University',website:'gascvillupuram.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Mannargudi',short:'GAC Mannargudi',type:'State',district:'Thiruvarur',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Bharathidasan University',website:'gacmannargudi.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Paramakudi',short:'GAC Paramakudi',type:'State',district:'Ramanathapuram',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Madurai Kamaraj University',website:'gacparamakudi.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Usilampatti',short:'GAC Usilampatti',type:'State',district:'Madurai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Madurai Kamaraj University',website:'gacusilampatti.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Mayiladuthurai',short:'GAC Mayiladuthurai',type:'State',district:'Mayiladuthurai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Bharathidasan University',website:'gacmayiladuthurai.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College (Women), Pudukkottai',short:'GAC Women Pudukkottai',type:'State',district:'Pudukkottai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Bharathidasan University',website:'gacwpudukkottai.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG) — Women only',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College (Women), Dindigul',short:'GAC Women Dindigul',type:'State',district:'Dindigul',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Madurai Kamaraj University',website:'gacwdindigul.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG) — Women only',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College (Women), Salem',short:'GAC Women Salem',type:'State',district:'Salem',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Periyar University',website:'gacwsalem.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG) — Women only',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College (Women), Thanjavur',short:'GAC Women Thanjavur',type:'State',district:'Thanjavur',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Bharathidasan University',website:'gacwthanjavur.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG) — Women only',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College (Women), Erode',short:'GAC Women Erode',type:'State',district:'Erode',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Bharathiar University',website:'gacwerode.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG) — Women only',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College (Women), Virudhunagar',short:'GAC Women Virudhunagar',type:'State',district:'Virudhunagar',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Madurai Kamaraj University',website:'gacwvirudhunagar.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG) — Women only',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

// ── BATCH A: Missing Govt Women's Colleges ──

{name:'Queen Mary\'s College (Autonomous), Chennai',short:'Queen Mary\'s College',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'A+',nirf:'Govt Arts College TN',affil:'University of Madras',website:'queenmaryscollege.edu.in',
  streams:['Arts & Science'],
  specialNote:'One of India\'s premier government women\'s colleges (est. 1914); autonomous status',
  programGroups:[
    {stream:'Arts & Science (UG) — Women only',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Computer Science (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Zoology (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Botany (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Com (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Quaid-E-Millath Government College for Women, Chennai',short:'Quaid-E-Millath GCW',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'A',nirf:'Govt Arts College TN',affil:'University of Madras',website:'qmgcw.edu.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG) — Women only',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Com (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College for Women (Autonomous), Trichy',short:'GAC Women Trichy',type:'State',district:'Trichy',state:'Tamil Nadu',
  naac:'A',nirf:'Govt Arts College TN',affil:'Bharathidasan University',website:'gacwtrichy.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG) — Women only',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Computer Science (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Com (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College for Women, Coimbatore',short:'GAC Women Coimbatore',type:'State',district:'Coimbatore',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Bharathiar University',website:'gacwcbe.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG) — Women only',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Com (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College for Women, Tirunelveli',short:'GAC Women Tirunelveli',type:'State',district:'Tirunelveli',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Manonmaniam Sundaranar University',website:'gacwtirunelveli.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG) — Women only',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Com (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College for Women, Nagercoil',short:'GAC Women Nagercoil',type:'State',district:'Kanyakumari',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Manonmaniam Sundaranar University',website:'gacwnagercoil.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG) — Women only',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Com (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College for Women, Vellore',short:'GAC Women Vellore',type:'State',district:'Vellore',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Thiruvalluvar University',website:'gacwvellore.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG) — Women only',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Com (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College for Women, Madurai',short:'GAC Women Madurai',type:'State',district:'Madurai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Madurai Kamaraj University',website:'gacwmadurai.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG) — Women only',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Com (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College for Women, Kumbakonam',short:'GAC Women Kumbakonam',type:'State',district:'Thanjavur',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Bharathidasan University',website:'gacwkumbakonam.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG) — Women only',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Com (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College for Women, Thoothukudi',short:'GAC Women Thoothukudi',type:'State',district:'Thoothukudi',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Manonmaniam Sundaranar University',website:'gacwthoothukudi.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG) — Women only',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Com (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

// ── BATCH B: Missing TNGASA Govt Arts Colleges ──

{name:'Government Arts College, Sankarankoil',short:'GAC Sankarankoil',type:'State',district:'Tenkasi',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Manonmaniam Sundaranar University',website:'gacsankarankoil.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts and Science College, Hogenakkal',short:'GASC Hogenakkal',type:'State',district:'Dharmapuri',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Periyar University',website:'gaschogenakkal.ac.in',
  streams:['Arts & Science'],
  specialNote:'Located in the Hogenakkal ecotourism region — serves tribal and rural communities',
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Gudalur',short:'GAC Gudalur',type:'State',district:'Nilgiris',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Bharathiar University',website:'gacgudalur.ac.in',
  streams:['Arts & Science'],
  specialNote:'Serves tribal and forest-belt student communities in the Nilgiris',
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Arts College, Kallakurichi',short:'GAC Kallakurichi',type:'State',district:'Kallakurichi',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Arts College TN',affil:'Thiruvalluvar University',website:'gackallakurichi.ac.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.A Tamil (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A History (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.A Economics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Mathematics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Physics (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
      {name:'B.Sc Chemistry (3 years)',exam:'University Merit Counselling',examCss:'ce-merit'},
    ]},
  ]},

// ──────────────────────────────────────────────
// GOVERNMENT AIDED — ENGINEERING (TNEA counselling)
// ──────────────────────────────────────────────
{name:'PSG College of Technology (Autonomous)',short:'PSG Tech',type:'Aided',district:'Coimbatore',state:'Tamil Nadu',
  naac:'A++',nirf:'#2 TN Engg (after IITM)',affil:'Anna University',website:'psgtech.ac.in',
  streams:['Engineering'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E (CSE, ECE, EEE, Civil, Mechanical, Production, Biomedical, Robotics & Automation)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.Tech (IT, Textile Technology)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

{name:'Thiagarajar College of Engineering (Autonomous)',short:'TCE Madurai',type:'Aided',district:'Madurai',state:'Tamil Nadu',
  naac:'A++',nirf:'Top Aided Engg TN',affil:'Anna University',website:'tce.edu',
  streams:['Engineering','Arts & Science'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E (CSE, ECE, EEE, Civil, Mechanical, Chemical)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.Tech (IT)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
    {stream:'Arts & Science',programs:[
      {name:'M.Sc Data Science — 5-year Integrated (after Class 12)',exam:'Merit (Class 12 PCM aggregate)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Mepco Schlenk Engineering College',short:'Mepco Schlenk',type:'Aided',district:'Virudhunagar',state:'Tamil Nadu',
  naac:'A+',nirf:'Ranked 101–150 Engineering',affil:'Anna University',website:'mepcoeng.ac.in',
  streams:['Engineering'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E Civil Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Mechanical Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electronics & Communication Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electrical & Electronics Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Computer Science & Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Information Technology (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Chemical Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

{name:'Bannari Amman Institute of Technology',short:'BIT Sathyamangalam',type:'Aided',district:'Erode',state:'Tamil Nadu',
  naac:'A+',nirf:'Top Aided Engg TN',affil:'Anna University',website:'bitsathy.ac.in',
  streams:['Engineering'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E Civil Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Mechanical Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electronics & Communication Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electrical & Electronics Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Computer Science & Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Information Technology (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.Tech Textile Technology (4 years)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

{name:'Sri Ramakrishna Engineering College',short:'SREC Coimbatore',type:'Aided',district:'Coimbatore',state:'Tamil Nadu',
  naac:'A+',nirf:'Top Aided Engg TN',affil:'Anna University',website:'srec.ac.in',
  streams:['Engineering'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E Civil Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Mechanical Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electronics & Communication Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electrical & Electronics Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Computer Science & Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Information Technology (4 years)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

{name:'Kongu Engineering College (Autonomous)',short:'KEC Erode',type:'Aided',district:'Erode',state:'Tamil Nadu',
  naac:'A++',nirf:'Top Engg Erode',affil:'Anna University',website:'kongu.ac.in',
  streams:['Engineering'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E (CSE, ECE, EEE, Civil, Mechanical, Chemical)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.Tech (AI & DS, IT, Food Technology)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

{name:'Avinashilingam Institute for Home Science (Deemed)',short:'Avinashilingam',type:'Deemed',district:'Coimbatore',state:'Tamil Nadu',
  naac:'A++',nirf:'Top Women\'s Deemed',affil:'Deemed University — Women only',website:'avinuty.ac.in',
  streams:['Arts & Science','Education'],
  specialNote:'Programs below are the low-fee Aided category (29 programmes) — the official site also runs a separate, higher-fee Self-Financed category with overlapping + additional subject names, not represented here.',
  programGroups:[
    {stream:'Arts & Science (UG, Aided) — Women only',programs:[
      {name:'B.A Economics',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.A English',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.A Functional Hindi',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.A Music',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.A Tamil',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.Sc Botany',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.Sc Biochemistry & Biotechnology',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.Sc Chemistry',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.Sc Computer Science',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.Sc Food Service Management & Dietetics',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.Sc Food Science & Nutrition',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.Sc Human Development',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.Sc Interior Design & Resource Management',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.Sc Mathematics',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.Sc Physical Education',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.Sc Physics',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.Sc Psychology',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.Sc Rural Development & Sociology',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.Sc Special Education & Mathematics',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.Sc Textiles & Apparel Designing',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.Sc Visual Communication',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.Sc Zoology',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.Com',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.Com Professional Accounting',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
      {name:'B.B.A Tourism',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
    ]},
    {stream:'Vocational (B.Voc, Aided) — Women only',programs:[
      {name:'B.Voc AI & Machine Learning',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Voc Food Processing & Engineering',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Voc Medical Equipment Technology',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Voc Textile Dyeing & Printing',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
    {stream:'Education',programs:[
      {name:'B.Ed (Education)',exam:'Own Entrance',examCss:'ce-own'},
      {name:'B.Sc / B.A B.Ed — ITEP (4 years)',exam:'NCET',examCss:'ce-ncet'},
    ]},
  ]},

// ──────────────────────────────────────────────
// DEEMED UNIVERSITIES
// ──────────────────────────────────────────────


{name:'Annamalai University',short:'Annamalai Univ',type:'State',district:'Chidambaram (Cuddalore)',state:'Tamil Nadu',
  naac:'A+',nirf:'Not Ranked',affil:'State University (Government Aided) — established 1929',website:'annamalaiuniversity.ac.in',
  streams:['Arts & Science','Engineering','Management','Agriculture'],
  specialNote:'One of Asia\'s largest residential universities (32,000+ students), 8 faculties (Arts, Science, Engineering & Technology, Agriculture, Management, Education, Fine Arts, Indian Languages, Marine Sciences) and ~49 departments. This is a REPRESENTATIVE listing, not exhaustive — Annamalai runs 600+ UG/PG/diploma programmes; Education, Fine Arts, Indian Languages and Marine Sciences faculties still need dedicated research before adding.',
  programGroups:[
    {stream:'Arts & Science (regular, on-campus)',programs:[
      {name:'B.A (Tamil, English, Economics, History, Political Science)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc (Physics, Chemistry, Mathematics, Computer Science, Botany, Zoology)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Com',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
    {stream:'Management',programs:[
      {name:'BBA',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
    {stream:'Engineering & Technology (FEAT)',programs:[
      {name:'B.E. (Civil, Civil & Structural, Mechanical, Manufacturing, CSE, IT, EEE, ECE, EIE, Chemical — 11 depts total)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
    {stream:'Agriculture',programs:[
      {name:'B.Sc (Hons) Agriculture — Govt Aided (4 years)',exam:'Merit (Class 12 marks) — TNAU Counselling',examCss:'ce-merit'},
      {name:'B.Sc (Hons) Agriculture — Self Supporting (4 years)',exam:'Merit (Class 12 marks) — TNAU Counselling',examCss:'ce-merit'},
      {name:'B.Sc Horticulture',exam:'Merit (Class 12 marks) — TNAU Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Bharathiar University',short:'BU Coimbatore',type:'State',district:'Coimbatore',state:'Tamil Nadu',
  naac:'A++',nirf:'Top University TN',affil:'State University (Affiliating)',website:'b-u.ac.in',
  streams:['Arts & Science','Management','Education'],
  programGroups:[
    {stream:'Arts & Science (University Departments)',programs:[
      {name:'B.Sc (Physics, Chemistry, Maths, CS, Electronics, Statistics, Zoology, Botany)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.A (Economics, Tamil, English, Commerce)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
    {stream:'Management',programs:[
      {name:'B.B.A / B.Com / B.C.A',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
  ]},


{name:'Kumaraguru College of Technology (Autonomous)',short:'KCT Coimbatore',type:'Aided',district:'Coimbatore',state:'Tamil Nadu',
  naac:'A+',nirf:'Top Aided Engg TN',affil:'Anna University',website:'kct.ac.in',
  streams:['Engineering'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E Civil Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Mechanical Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electronics & Communication Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electrical & Electronics Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Computer Science & Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Information Technology (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Mechatronics Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

{name:'K.S. Rangasamy College of Technology (Autonomous)',short:'KSRCT',type:'Aided',district:'Namakkal',state:'Tamil Nadu',
  naac:'A',nirf:'Aided Engg TN',affil:'Anna University',website:'ksrct.ac.in',
  streams:['Engineering'],
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E Civil Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Mechanical Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electronics & Communication Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Electrical & Electronics Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Computer Science & Engineering (4 years)',exam:'TNEA',examCss:'ce-tnea'},
      {name:'B.E Information Technology (4 years)',exam:'TNEA',examCss:'ce-tnea'},
    ]},
  ]},

// ──────────────────────────────────────────────
// PUDUCHERRY
// ──────────────────────────────────────────────
{name:'Pondicherry University',short:'PU',type:'Central',district:'Puducherry',state:'Puducherry',
  naac:'A+',nirf:'#101 University',affil:'Central University (under MoE)',website:'pondiuni.edu.in',
  streams:['Arts & Science','Engineering','Management','Law','Education'],
  programGroups:[
    {stream:'Arts & Science (UG)',programs:[
      {name:'B.Sc (Physics, Chemistry, Maths, CS, Statistics, Earth Sciences, French Studies)',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.A (English, Tamil, French, History, Economics)',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.Com / B.B.A',exam:'CUET UG',examCss:'ce-cuet'},
    ]},
    {stream:'Engineering & Technology',programs:[
      {name:'B.Tech (CSE, ECE, Mechanical)',exam:'CUET UG / JEE Main',examCss:'ce-cuet'},
    ]},
    {stream:'Law',programs:[
      {name:'B.A LLB (5-year Integrated)',exam:'CUET UG / CLAT',examCss:'ce-cuet'},
    ]},
    {stream:'Education',programs:[
      {name:'B.A B.Ed — ITEP (4 years)',exam:'NCET',examCss:'ce-ncet'},
      {name:'B.Sc B.Ed — ITEP (4 years)',exam:'NCET',examCss:'ce-ncet'},
    ]},
  ]},

{name:'JIPMER — Jawaharlal Institute of Postgraduate Medical Education & Research',short:'JIPMER',type:'Central',district:'Puducherry',state:'Puducherry',
  naac:'A++',nirf:'#4 Medical',affil:'Autonomous Institute under MoH&FW',website:'jipmer.edu.in',
  streams:['Medical'],
  programGroups:[
    {stream:'Medical & Health',programs:[
      {name:'MBBS',exam:'NEET UG (top 200 rank preferred)',examCss:'ce-neet'},
      {name:'B.Sc Nursing',exam:'JIPMER Nursing Entrance',examCss:'ce-own'},
      {name:'B.Sc (Physiotherapy, Radiology, MLT, OT)',exam:'JIPMER Paramedical Entrance',examCss:'ce-own'},
    ]},
  ]},

{name:'Puducherry Technological University (formerly Pondicherry Engineering College)',short:'PTU',type:'State',district:'Puducherry',state:'Puducherry',
  naac:'A',nirf:'Not Ranked',affil:'State University (Autonomous) — Govt of Puducherry',website:'ptuniv.edu.in',
  streams:['Engineering'],
  specialNote:'Premier state-govt engineering university of Puducherry UT — upgraded from Pondicherry Engineering College (PEC) to a full university in 2020. Admissions via CENTAC (merit-based, Class 12 marks). TN students eligible.',
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.E. Civil Engineering (4 years)',exam:'CENTAC Puducherry',examCss:'ce-own'},
      {name:'B.E. Mechanical Engineering (4 years)',exam:'CENTAC Puducherry',examCss:'ce-own'},
      {name:'B.E. Electrical & Electronics (4 years)',exam:'CENTAC Puducherry',examCss:'ce-own'},
      {name:'B.E. Electronics & Communication (4 years)',exam:'CENTAC Puducherry',examCss:'ce-own'},
      {name:'B.E. Computer Science (4 years)',exam:'CENTAC Puducherry',examCss:'ce-own'},
      {name:'B.E. Information Technology (4 years)',exam:'CENTAC Puducherry',examCss:'ce-own'},
      {name:'B.E. Chemical Engineering (4 years)',exam:'CENTAC Puducherry',examCss:'ce-own'},
    ]},
  ]},

{name:'Government Arts College, Puducherry',short:'GAC Puducherry',type:'State',district:'Puducherry',state:'Puducherry',
  naac:'A',nirf:'Not Ranked',affil:'Pondicherry University',website:'edu.py.gov.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science',programs:[
      {name:'B.A (Tamil, English, History, Economics, French)',exam:'CENTAC Puducherry',examCss:'ce-own'},
      {name:'B.Sc (Physics, Chemistry, Mathematics, Computer Science)',exam:'CENTAC Puducherry',examCss:'ce-own'},
      {name:'B.Com',exam:'CENTAC Puducherry',examCss:'ce-own'},
    ]},
  ]},

{name:'Government Arts College for Women, Puducherry',short:'GACW Puducherry',type:'State',district:'Puducherry',state:'Puducherry',
  naac:'A',nirf:'Not Ranked',affil:'Pondicherry University',website:'edu.py.gov.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science',programs:[
      {name:'B.A (Tamil, English, History, Economics)',exam:'CENTAC Puducherry',examCss:'ce-own'},
      {name:'B.Sc (Physics, Chemistry, Maths, Computer Science, Home Science)',exam:'CENTAC Puducherry',examCss:'ce-own'},
      {name:'B.Com',exam:'CENTAC Puducherry',examCss:'ce-own'},
    ]},
  ]},

{name:'Pondicherry Institute of Hotel Management & Catering Technology',short:'PIHMCT',type:'State',district:'Puducherry',state:'Puducherry',
  naac:'Accredited',nirf:'State IHM',affil:'National Council for Hotel Management & Catering Technology (NCHMCT), Govt of Puducherry',website:'pihmct.py.gov.in',
  streams:['Management'],
  programGroups:[
    {stream:'Hospitality & Hotel Management',programs:[
      {name:'B.Sc Hospitality & Hotel Administration (3 years)',exam:'NCHM JEE',examCss:'ce-nchm'},
    ]},
  ]},

{name:'Government Arts and Science College, Karaikal',short:'GASC Karaikal',type:'State',district:'Karaikal',state:'Puducherry',
  naac:'Accredited',nirf:'Not Ranked',affil:'Pondicherry University',website:'edu.py.gov.in',
  streams:['Arts & Science'],
  programGroups:[
    {stream:'Arts & Science',programs:[
      {name:'B.A (Tamil, English, History)',exam:'CENTAC Puducherry',examCss:'ce-own'},
      {name:'B.Sc (Physics, Chemistry, Maths, Computer Science)',exam:'CENTAC Puducherry',examCss:'ce-own'},
      {name:'B.Com',exam:'CENTAC Puducherry',examCss:'ce-own'},
    ]},
  ]},

// ──────────────────────────────────────────────
// SPECIALISED CENTRAL GOVT INSTITUTES
// (No NAAC A++/A+ but nationally important / unique in their field)
// ──────────────────────────────────────────────
{name:'IIHT Salem — Indian Institute of Handloom Technology',short:'IIHT Salem',type:'Central',district:'Salem',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Anna Univ Rank #4',affil:'Ministry of Textiles, Govt of India — affiliated Anna University',website:'iiht-salem.gov.in',
  streams:['Engineering'],
  specialNote:'Only government institute in TN dedicated to Handloom & Textile Technology. Estd 1960. One of 5 IIHTs in India.',
  programGroups:[
    {stream:'Handloom & Textile Technology',programs:[
      {name:'B.Tech Handloom & Textile Technology (4 years)',exam:'JEE Main / TNEA',examCss:'ce-jee'},
      {name:'Diploma in Textile Technology (3 years)',exam:'Merit (Class 10 marks)',examCss:'ce-merit'},
      {name:'Post Diploma in Textile Processing',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
  ]},

{name:'NIFTEM-T — National Institute of Food Technology, Entrepreneurship & Management',short:'NIFTEM Thanjavur',type:'Central',district:'Thanjavur',state:'Tamil Nadu',
  naac:'Accredited',nirf:'101–150 Engineering',affil:'Ministry of Food Processing Industries — Institute of National Importance',website:'niftem-t.ac.in',
  streams:['Engineering'],
  specialNote:'Only food technology Institute of National Importance in South India. Estd 1967. Formerly IIFPT / IICPT.',
  programGroups:[
    {stream:'Food Technology & Engineering',programs:[
      {name:'B.Tech Food Technology (4 years)',exam:'JEE Main',examCss:'ce-jee'},
    ]},
  ]},

{name:'IIIT Trichy — Indian Institute of Information Technology Tiruchirappalli',short:'IIIT Trichy',type:'Central',district:'Trichy',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Top IIITs',affil:'PPP Model IIIT — Ministry of Education (Govt of India)',website:'iiitt.ac.in',
  streams:['Engineering'],
  specialNote:'Specialised in IT, ECE and CS streams. Admission via JEE Main → JoSAA.',
  programGroups:[
    {stream:'Engineering & Technology',programs:[
      {name:'B.Tech (CSE, ECE)',exam:'JEE Main',examCss:'ce-jee'},
    ]},
  ]},

{name:'AIIMS Madurai — All India Institute of Medical Sciences',short:'AIIMS Madurai',type:'Central',district:'Madurai',state:'Tamil Nadu',
  naac:'New — not yet accredited',nirf:'AIIMS Network',affil:'Ministry of Health & Family Welfare — Institute of National Importance',website:'aiimsmadurai.edu.in',
  streams:['Medical'],
  specialNote:'Established 2021. Newest AIIMS campus. Fully funded by Central Govt. Will match AIIMS Delhi standards over time.',
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years)',exam:'NEET UG',examCss:'ce-neet'},
      {name:'B.Sc Nursing (4 years)',exam:'AIIMS Nursing Entrance',examCss:'ce-own'},
    ]},
  ]},

{name:'Kalakshetra Foundation',short:'Kalakshetra',type:'Central',district:'Chennai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Unique Arts Institute',affil:'Autonomous Institute under Ministry of Culture, Govt of India',website:'kalakshetra.in',
  streams:['Arts & Science'],
  specialNote:'India\'s most prestigious classical arts institution. Estd 1936 by Rukmini Devi Arundale. Bharatanatyam, Carnatic Music, and traditional crafts. No equivalent exists anywhere else in India.',
  programGroups:[
    {stream:'Classical & Performing Arts',programs:[
      {name:'B.A Music (Carnatic — Vocal, Veena, Violin)',exam:'Audition + Merit',examCss:'ce-own'},
      {name:'B.A Dance (Bharatanatyam)',exam:'Audition + Merit',examCss:'ce-own'},
      {name:'Diploma in Traditional Arts & Crafts',exam:'Audition + Merit',examCss:'ce-own'},
    ]},
  ]},

{name:'Dakshina Bharat Hindi Prachar Sabha',short:'DBHPS',type:'Central',district:'Chennai',state:'Tamil Nadu',
  naac:'B+',nirf:'Unique Language Institute',affil:'Institute of National Importance (est. 1918, founded by Mahatma Gandhi)',website:'dbhpscentral.org',
  streams:['Arts & Science'],
  specialNote:'Premier South Indian institution for Hindi language teaching, examinations and teacher training. Praveshika/Rashtrabhasha courses lead up to B.A-equivalent Hindi qualifications.',
  programGroups:[
    {stream:'Language & Teacher Education',programs:[
      {name:'B.A (Hindi)',exam:'Merit (Class 12 + Hindi proficiency levels)',examCss:'ce-merit'},
      {name:'B.Ed (Hindi)',exam:'Merit + Institute Entrance',examCss:'ce-own'},
    ]},
  ]},

{name:'National Institute of Siddha',short:'NIS Chennai',type:'Central',district:'Chennai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Top Siddha Institute',affil:'Institute of National Importance (Ministry of AYUSH, est. 2005)',website:'nischennai.org',
  streams:['Medical'],
  specialNote:'India\'s apex institute for Siddha medicine — the Tamil traditional medicine system. Attached hospital at Tambaram Sanatorium, Chennai.',
  programGroups:[
    {stream:'Siddha Medicine',programs:[
      {name:'BSMS — Bachelor of Siddha Medicine and Surgery (5.5 years incl. internship)',exam:'NEET UG',examCss:'ce-neet'},
    ]},
  ]},

{name:'National Institute for Empowerment of Persons with Multiple Disabilities (Divyangjan) — NIEPMD',short:'NIEPMD Chennai',type:'Central',district:'Chennai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Specialised Rehabilitation',affil:'Ministry of Social Justice & Empowerment, Govt of India',website:'niepmd.nic.in',
  streams:['Medical'],
  specialNote:'Apex national institute for multiple-disabilities rehabilitation. Admission via Common Entrance Test (CET-PWD) — jointly conducted with NIEPID, SVNIRTAR, PDUNIPPD, NILD.',
  programGroups:[
    {stream:'Allied Health & Rehabilitation',programs:[
      {name:'Bachelor of Physiotherapy / BPT (4.5 years)',exam:'CET-PWD',examCss:'ce-own'},
      {name:'Bachelor of Occupational Therapy / BOT (4.5 years)',exam:'CET-PWD',examCss:'ce-own'},
      {name:'Bachelor in Prosthetics & Orthotics / BPO (4.5 years)',exam:'CET-PWD',examCss:'ce-own'},
      {name:'Bachelor in Audiology & Speech-Language Pathology / BASLP (3 years)',exam:'CET-PWD',examCss:'ce-own'},
      {name:'B.Ed Special Education',exam:'CET-PWD',examCss:'ce-own'},
    ]},
  ]},

{name:'Indian Maritime University — Chennai Campus',short:'IMU Chennai',type:'Central',district:'Chennai',state:'Tamil Nadu',
  naac:'A+',nirf:'Top Maritime',affil:'Central University under Ministry of Ports, Shipping & Waterways',website:'imu.edu.in',
  streams:['Engineering','Management'],
  specialNote:'Flagship campus of India\'s only maritime university. Graduates become Marine Engineers and Merchant Navy officers. High global salary.',
  programGroups:[
    {stream:'Maritime Engineering & Science',programs:[
      {name:'B.Tech Marine Engineering (4 years)',exam:'IMU CET',examCss:'ce-own'},
      {name:'B.Sc Nautical Science (3 years)',exam:'IMU CET',examCss:'ce-own'},
      {name:'B.Sc Ship Building & Repair (3 years)',exam:'IMU CET',examCss:'ce-own'},
    ]},
    {stream:'Management',programs:[
      {name:'BBA — Logistics, Retailing & E-Commerce (3 years)',exam:'Merit (Class 12 marks) / CUET UG',examCss:'ce-merit'},
    ]},
  ]},

// ──────────────────────────────────────────────
// STATE UNIVERSITIES (AFFILIATING) — TN
// ──────────────────────────────────────────────
{name:'Alagappa University',short:'AU Karaikudi',type:'State',district:'Sivagangai',state:'Tamil Nadu',
  naac:'A+',nirf:'Top State Univ TN',affil:'State University — Affiliating (SE TN region)',website:'alagappauniversity.ac.in',
  streams:['Arts & Science','Management','Education'],
  specialNote:'For Ph.D admission, the university conducts its own Pre-Ph.D Entrance Exam ahead of research-scholar registration.',
  programGroups:[
    {stream:'Arts & Science (University Departments)',programs:[
      {name:'B.Sc (Physics, Chemistry, Maths, CS, IT, Zoology, Botany, Statistics, Biochemistry)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.A (Tamil, English, Economics, History)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Com / B.B.A / B.C.A',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Sc Information Technology',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
    {stream:'Education',programs:[
      {name:'B.Ed (Education)',exam:'Own Entrance (Alagappa University)',examCss:'ce-own'},
    ]},
  ]},

{name:'Bharathidasan University',short:'BDU Trichy',type:'State',district:'Trichy',state:'Tamil Nadu',
  naac:'A+',nirf:'Top State Univ TN',affil:'State University — Affiliating (Central TN)',website:'bdu.ac.in',
  streams:['Arts & Science','Management','Education'],
  programGroups:[
    {stream:'Arts & Science (University Departments)',programs:[
      {name:'B.Sc (Physics, Chemistry, Maths, CS, IT, Statistics, Zoology, Botany, Biochemistry)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.A (Tamil, English, Economics, History, Sociology)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Com / B.B.A / B.C.A',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Madurai Kamaraj University',short:'MKU Madurai',type:'State',district:'Madurai',state:'Tamil Nadu',
  naac:'A+',nirf:'Top State Univ TN',affil:'State University — Affiliating (South TN)',website:'mkuniversity.ac.in',
  streams:['Arts & Science','Management'],
  programGroups:[
    {stream:'Arts & Science (University Departments)',programs:[
      {name:'B.Sc (Physics, Chemistry, Maths, CS, IT, Statistics, Zoology, Botany, Biochemistry, Microbiology)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.A (Tamil, English, Economics, History, Sociology, Political Science)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Com / B.B.A / B.C.A',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
  ]},

{name:'University of Madras',short:'Univ of Madras',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'A+',nirf:'Top State Univ TN',affil:'State University — Oldest univ in TN (estd 1857)',website:'unom.ac.in',
  streams:['Arts & Science','Management'],
  programGroups:[
    {stream:'Arts & Science (University Departments)',programs:[
      {name:'B.Sc (Physics, Chemistry, Maths, CS, IT, Statistics, Zoology, Botany)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.A (Tamil, English, Economics, History, Philosophy, Sociology)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Com / B.B.A / B.C.A',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Periyar University',short:'Periyar Univ Salem',type:'State',district:'Salem',state:'Tamil Nadu',
  naac:'A++',nirf:'Top State Univ TN',affil:'State University — Affiliating (Salem, Namakkal, Dharmapuri districts)',website:'periyaruniversity.ac.in',
  streams:['Arts & Science','Management'],
  programGroups:[
    {stream:'Arts & Science (University Departments)',programs:[
      {name:'B.Sc (Physics, Chemistry, Maths, CS, IT, Statistics, Zoology, Botany)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.A (Tamil, English, Economics, History)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Com / B.B.A / B.C.A',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Manonmaniam Sundaranar University',short:'MSU Tirunelveli',type:'State',district:'Tirunelveli',state:'Tamil Nadu',
  naac:'A',nirf:'State Univ TN',affil:'State University — Affiliating (South TN: Tirunelveli, Thoothukudi, Kanyakumari)',website:'msuniv.ac.in',
  streams:['Arts & Science','Management','Law'],
  programGroups:[
    {stream:'Arts & Science (University Departments)',programs:[
      {name:'B.Sc (Physics, Chemistry, Maths, CS, IT, Zoology, Botany)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.A (Tamil, English, Economics, History)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.Com / B.B.A / B.C.A',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Tamil Nadu Agricultural University (TNAU)',short:'TNAU Coimbatore',type:'State',district:'Coimbatore',state:'Tamil Nadu',
  naac:'A+',nirf:'Top Agricultural Univ',affil:'State Agricultural University under Govt of TN',website:'tnau.ac.in',
  streams:['Agriculture'],
  specialNote:'Largest agricultural university in TN. 19 constituent colleges & research institutes across TN. No written entrance exam — admission is merit-based on Class 12 marks via TNAU counselling (tnauonline.in). 50% of seats reserved for rural / agricultural-background students. The 15% all-India quota is admitted through CUET-UG (this replaced ICAR AIEEA UG from 2024-25).',
  programGroups:[
    {stream:'Agriculture & Allied Sciences',programs:[
      {name:'B.Sc (Hons) Agriculture (4 years)',exam:'Merit (Class 12 marks) — TNAU Counselling / CUET-UG (15% all-India quota)',examCss:'ce-merit'},
      {name:'B.Sc (Hons) Agriculture — Tamil Medium (4 years)',exam:'Merit (Class 12 marks) — TNAU Counselling',examCss:'ce-merit'},
      {name:'B.Sc (Hons) Horticulture (4 years)',exam:'Merit (Class 12 marks) — TNAU Counselling / CUET-UG (15% all-India quota)',examCss:'ce-merit'},
      {name:'B.Sc Agribusiness Management (4 years)',exam:'Merit (Class 12 marks) — TNAU Counselling / CUET-UG (15% all-India quota)',examCss:'ce-merit'},
      {name:'B.Tech Agricultural Engineering (4 years)',exam:'Merit (Class 12 marks) — TNAU Counselling / JEE Main',examCss:'ce-merit'},
      {name:'B.Sc Forestry (4 years)',exam:'Merit (Class 12 marks) — TNAU Counselling / CUET-UG (15% all-India quota)',examCss:'ce-merit'},
      {name:'B.Tech Food Technology (4 years)',exam:'Merit (Class 12 marks) — TNAU Counselling / JEE Main',examCss:'ce-merit'},
      {name:'B.Tech Bioinformatics (4 years)',exam:'Merit (Class 12 marks) — TNAU Counselling / JEE Main',examCss:'ce-merit'},
      {name:'B.Tech Biotechnology (4 years)',exam:'Merit (Class 12 marks) — TNAU Counselling / JEE Main',examCss:'ce-merit'},
    ]},
  ]},

{name:'Forest College & Research Institute, Mettupalayam',short:'FCRI Mettupalayam',type:'State',district:'Coimbatore',state:'Tamil Nadu',
  naac:'A',nirf:'Specialised Forestry',affil:'Tamil Nadu Agricultural University (TNAU)',website:'fcri.tnau.ac.in',
  streams:['Agriculture'],
  specialNote:'India\'s premier forestry education and research institute in South India. 4-year B.Sc Forestry degree — leads directly to IFS (Indian Forest Service) and TNFD (TN Forest Department). Also home to TNAU\'s Department of Sericulture (relocated here 2014). Set in natural forest surroundings in Mettupalayam foothills.',
  programGroups:[
    {stream:'Forestry & Wildlife Sciences',programs:[
      {name:'B.Sc (Hons) Forestry (4 years)',exam:'Merit (Class 12 marks) — TNAU Counselling / CUET-UG (15% all-India quota)',examCss:'ce-merit'},
      {name:'B.Sc (Hons) Sericulture (4 years)',exam:'Merit (Class 12 marks) — TNAU Counselling / CUET-UG (15% all-India quota)',examCss:'ce-merit'},
    ]},
  ]},

{name:'TANUVAS — Tamil Nadu Veterinary & Animal Sciences University',short:'TANUVAS Chennai',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'A',nirf:'Top Vet Univ',affil:'State Veterinary University under Govt of TN',website:'tanuvas.ac.in',
  streams:['Medical','Agriculture'],
  specialNote:'Only veterinary university in TN. Colleges in Chennai, Namakkal, Tirunelveli, Orathanadu, Salem, Theni and Udumalpet. NEET is not needed for state seats: admission is on Class 12 marks through TANUVAS counselling. Only the 15% all-India quota uses NEET UG.',
  programGroups:[
    {stream:'Veterinary & Animal Sciences',programs:[
      {name:'BVSc & AH — Bachelor of Veterinary Science & Animal Husbandry (5.5 years)',exam:'Merit (Class 12 marks) — TANUVAS Counselling / NEET UG (15% all-India quota)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Tamil Nadu Dr. Jayalalithaa Fisheries University',short:'TNJFU Nagapattinam',type:'State',district:'Nagapattinam',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Specialised Univ',affil:'State Fisheries University under Govt of TN',website:'tnfu.ac.in',
  streams:['Agriculture'],
  specialNote:'Only fisheries university in TN. Constituent colleges in Nagapattinam, Chennai, Thoothukudi, Ponneri, Parakkai. No written entrance exam — admission is merit-based on Class 12 marks (PCB) via TNFU counselling. The 15% all-India quota is admitted through CUET-UG (this replaced ICAR AIEEA UG from 2024-25).',
  programGroups:[
    {stream:'Fisheries & Aquaculture',programs:[
      {name:'B.F.Sc — Bachelor of Fisheries Science (4 years)',exam:'Merit (Class 12 marks) — TNFU Counselling / CUET-UG (15% all-India quota)',examCss:'ce-merit'},
      {name:'B.Tech Fisheries Engineering (4 years)',exam:'Merit (Class 12 marks) — TNFU Counselling / JEE Main',examCss:'ce-merit'},
      {name:'B.Sc Nautical Science (3 years)',exam:'Merit (Class 12 marks) — TNFU Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Tamil Nadu National Law University',short:'TNNLU Trichy',type:'State',district:'Trichy',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Law Univ TN',affil:'State Law University under Govt of TN',website:'tnnlu.ac.in',
  streams:['Law'],
  specialNote:'TN\'s dedicated National Law University. Part of NLU consortium (CLAT). Established 2012.',
  programGroups:[
    {stream:'Law',programs:[
      {name:'BA LLB / BBA LLB (5-year Integrated)',exam:'CLAT',examCss:'ce-clat'},
    ]},
  ]},

{name:'Tamil University',short:'Tamil Univ Thanjavur',type:'State',district:'Thanjavur',state:'Tamil Nadu',
  naac:'A',nirf:'Specialised Univ',affil:'State University — dedicated to Tamil language & culture',website:'tamiluniversity.ac.in',
  streams:['Arts & Science'],
  specialNote:'Unique university dedicated entirely to Tamil language, literature, culture, folklore and music. Rare opportunity to study Tamil at the highest academic level.',
  programGroups:[
    {stream:'Tamil Language & Culture',programs:[
      {name:'B.A Tamil (Language & Literature)',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
      {name:'B.A Music (Tamil Classical Music — Carnatic)',exam:'Audition + Merit',examCss:'ce-own'},
      {name:'B.A Folk Arts & Culture',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
  ]},

{name:'International Institute of Tamil Studies (IITS)',short:'IITS Chennai',type:'Central',district:'Chennai',state:'Tamil Nadu',
  naac:'',nirf:'',affil:'Jointly established by UNESCO and Govt of Tamil Nadu (1970); Integrated M.A. degree conferred by Tamil University, Thanjavur',website:'ulakaththamizh.in',
  streams:['Arts & Science'],
  specialNote:'Unique UNESCO-linked Tamil research institute at CIT Campus, Taramani. Offers a direct-after-Class-12, 5-year Integrated M.A. Tamil (no separate UG needed). No entrance exam — merit on Class 12 marks, postal/in-person application. ₹2,000/month scholarship for 15 selected students; free separate hostels for boys & girls.',
  programGroups:[
    {stream:'Tamil Language & Culture',programs:[
      {name:'5-Year Integrated M.A. Tamil',exam:'Merit (Class 12 marks)',examCss:'ce-merit'},
    ]},
  ]},

{name:'The Gandhigram Rural Institute (Deemed)',short:'Gandhigram',type:'Deemed',district:'Dindigul',state:'Tamil Nadu',
  naac:'A+',nirf:'Top Rural Deemed',affil:'Deemed University — Ministry of Education (Gandhian institutions)',website:'ruraluniv.ac.in',
  streams:['Arts & Science','Education','Engineering'],
  specialNote:'Unique Gandhian institution focused on rural development, community science and social work. Unique B.Sc Rural Home Management, social development, B.Voc and Diploma programs not found elsewhere. B.Voc/Diploma programs are Non-CUET — separate merit-based application.',
  programGroups:[
    {stream:'Arts & Science',programs:[
      {name:'B.Sc (Hons) Agriculture (4 years)',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.Sc Agriculture — Lateral Entry (Diploma holders)',exam:'Non-CUET (Institute Merit)',examCss:'ce-merit'},
      {name:'B.Sc Botany',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.Sc (Maths, Physics, Chemistry, CS, Zoology, Community Science, Rural Home Management)',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.A (Tamil, English, Economics)',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.A. Gandhian Social Work (Hons.)',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.Com / B.B.A',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.P.E.S — Bachelor of Physical Education & Sports',exam:'CUET UG',examCss:'ce-cuet'},
    ]},
    {stream:'Vocational (B.Voc — Non-CUET)',programs:[
      {name:'B.Voc Farm Equipment Operation & Maintenance',exam:'Non-CUET (Institute Merit)',examCss:'ce-merit'},
      {name:'B.Voc Footwear & Accessories Design',exam:'Non-CUET (Institute Merit)',examCss:'ce-merit'},
      {name:'B.Voc Dairy Production & Technology',exam:'Non-CUET (Institute Merit)',examCss:'ce-merit'},
      {name:'B.Voc Food Processing',exam:'Non-CUET (Institute Merit)',examCss:'ce-merit'},
      {name:'B.Voc Food Testing & Quality Evaluation',exam:'Non-CUET (Institute Merit)',examCss:'ce-merit'},
      {name:'B.Voc Organic Agriculture & Enterprises Development',exam:'Non-CUET (Institute Merit)',examCss:'ce-merit'},
      {name:'B.Voc Multimedia Production Technology',exam:'Non-CUET (Institute Merit)',examCss:'ce-merit'},
      {name:'B.Voc Renewable Energy',exam:'Non-CUET (Institute Merit)',examCss:'ce-merit'},
    ]},
    {stream:'Diploma (Non-CUET)',programs:[
      {name:'Diploma in Agriculture',exam:'Non-CUET (Institute Merit)',examCss:'ce-merit'},
      {name:'Diploma in Textile Technology',exam:'Non-CUET (Institute Merit)',examCss:'ce-merit'},
    ]},
    {stream:'Education',programs:[
      {name:'B.Ed (Education)',exam:'CUET UG',examCss:'ce-cuet'},
      {name:'B.Sc B.Ed — ITEP (4 years)',exam:'NCET',examCss:'ce-ncet'},
    ]},
    {stream:'Engineering & Technology',programs:[
      {name:'B.Tech Civil Engineering (4 years)',exam:'CUET UG',examCss:'ce-cuet'},
    ]},
  ]},

// ── GOVT MEDICAL COLLEGES (key ones) ──
{name:'Stanley Medical College & Hospital',short:'Stanley MC Chennai',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. MGR Medical University',website:'stanleymedicalcollege.edu.in',
  streams:['Medical'],
  specialNote:'TN DME\'s official portal (tnmedicalselection.net) lists a broader roster — 19 degree-level and 24 certificate/diploma-level paramedical courses nationally — exact course/seat availability per college varies by year.',
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years)',exam:'NEET UG',examCss:'ce-neet'},
      {name:'B.Sc Nursing (4 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'B.Sc Allied Health & Paramedical Sciences — Radiography & Imaging, MLT, Cardiac/Perfusion/Dialysis/Respiratory/Critical Care Technology, OT & Anaesthesia Technology, Physician Assistant, Optometry (4 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
    ]},
    {stream:'Paramedical (Diploma) — Merit-based, no entrance exam',programs:[
      {name:'Diploma in Medical Lab Technology / DMLT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Medical Radiography Technology / DMRT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Operation Theatre Technology / DOTT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Anaesthesia Technology (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Optometry (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Kilpauk Medical College & Hospital',short:'KMC Chennai',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. MGR Medical University',website:'kilpaukmedicalcollege.com',
  streams:['Medical'],
  specialNote:'TN DME\'s official portal (tnmedicalselection.net) lists a broader roster — 19 degree-level and 24 certificate/diploma-level paramedical courses nationally — exact course/seat availability per college varies by year.',
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years)',exam:'NEET UG',examCss:'ce-neet'},
      {name:'B.Sc Nursing (4 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'B.Sc Allied Health & Paramedical Sciences — Radiography & Imaging, MLT, Cardiac/Perfusion/Dialysis/Respiratory/Critical Care Technology, OT & Anaesthesia Technology, Physician Assistant, Optometry (4 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
    ]},
    {stream:'Paramedical (Diploma) — Merit-based, no entrance exam',programs:[
      {name:'Diploma in Medical Lab Technology / DMLT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Medical Radiography Technology / DMRT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Operation Theatre Technology / DOTT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Anaesthesia Technology (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Optometry (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Govt. Madurai Medical College & Rajaji Hospital',short:'MMC Madurai',type:'State',district:'Madurai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Top Govt Medical TN',affil:'The Tamil Nadu Dr. MGR Medical University',website:'maduraimedicalcollege.in',
  streams:['Medical'],
  specialNote:'TN DME\'s official portal (tnmedicalselection.net) lists a broader roster — 19 degree-level and 24 certificate/diploma-level paramedical courses nationally — exact course/seat availability per college varies by year.',
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years) — 250 seats',exam:'NEET UG',examCss:'ce-neet'},
      {name:'B.Sc Nursing (4 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'B.Sc Allied Health & Paramedical Sciences — Radiography & Imaging, MLT, Cardiac/Perfusion/Dialysis/Respiratory/Critical Care Technology, OT & Anaesthesia Technology, Physician Assistant, Optometry (4 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
    ]},
    {stream:'Paramedical (Diploma) — Merit-based, no entrance exam',programs:[
      {name:'Diploma in Medical Lab Technology / DMLT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Medical Radiography Technology / DMRT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Operation Theatre Technology / DOTT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Anaesthesia Technology (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Optometry (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'K.A.P. Viswanatham Govt. Medical College & Hospital (Trichy)',short:'KAPVMCH Trichy',type:'State',district:'Trichy',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. MGR Medical University',website:'kapvmch.edu.in',
  streams:['Medical'],
  specialNote:'TN DME\'s official portal (tnmedicalselection.net) lists a broader roster — 19 degree-level and 24 certificate/diploma-level paramedical courses nationally — exact course/seat availability per college varies by year.',
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years)',exam:'NEET UG',examCss:'ce-neet'},
      {name:'B.Sc Nursing (4 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'B.Sc Allied Health & Paramedical Sciences — Radiography & Imaging, MLT, Cardiac/Perfusion/Dialysis/Respiratory/Critical Care Technology, OT & Anaesthesia Technology, Physician Assistant, Optometry (4 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
    ]},
    {stream:'Paramedical (Diploma) — Merit-based, no entrance exam',programs:[
      {name:'Diploma in Medical Lab Technology / DMLT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Medical Radiography Technology / DMRT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Operation Theatre Technology / DOTT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Anaesthesia Technology (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Optometry (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Govt. Coimbatore Medical College & Hospital',short:'CMCH Coimbatore',type:'State',district:'Coimbatore',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. MGR Medical University',website:'coimbatoremedicalcollege.com',
  streams:['Medical'],
  specialNote:'TN DME\'s official portal (tnmedicalselection.net) lists a broader roster — 19 degree-level and 24 certificate/diploma-level paramedical courses nationally — exact course/seat availability per college varies by year.',
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years) — 150 seats',exam:'NEET UG',examCss:'ce-neet'},
      {name:'B.Sc Nursing (4 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'B.Sc Allied Health & Paramedical Sciences — Radiography & Imaging, MLT, Cardiac/Perfusion/Dialysis/Respiratory/Critical Care Technology, OT & Anaesthesia Technology, Physician Assistant, Optometry (4 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
    ]},
    {stream:'Paramedical (Diploma) — Merit-based, no entrance exam',programs:[
      {name:'Diploma in Medical Lab Technology / DMLT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Medical Radiography Technology / DMRT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Operation Theatre Technology / DOTT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Anaesthesia Technology (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Optometry (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Govt. Tirunelveli Medical College & Hospital',short:'TVMCH Tirunelveli',type:'State',district:'Tirunelveli',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. MGR Medical University',website:'tvmch.ac.in',
  streams:['Medical'],
  specialNote:'TN DME\'s official portal (tnmedicalselection.net) lists a broader roster — 19 degree-level and 24 certificate/diploma-level paramedical courses nationally — exact course/seat availability per college varies by year.',
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years) — 250 seats',exam:'NEET UG',examCss:'ce-neet'},
      {name:'B.Sc Nursing (4 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'B.Sc Allied Health & Paramedical Sciences — Radiography & Imaging, MLT, Cardiac/Perfusion/Dialysis/Respiratory/Critical Care Technology, OT & Anaesthesia Technology, Physician Assistant, Optometry (4 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
    ]},
    {stream:'Paramedical (Diploma) — Merit-based, no entrance exam',programs:[
      {name:'Diploma in Medical Lab Technology / DMLT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Medical Radiography Technology / DMRT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Operation Theatre Technology / DOTT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Anaesthesia Technology (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Optometry (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
    ]},
  ]},

{name:'Govt. Thanjavur Medical College & Hospital',short:'TMCH Thanjavur',type:'State',district:'Thanjavur',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. MGR Medical University',website:'tanjavurmedicalcollege.tn.gov.in',
  streams:['Medical'],
  specialNote:'TN DME\'s official portal (tnmedicalselection.net) lists a broader roster — 19 degree-level and 24 certificate/diploma-level paramedical courses nationally — exact course/seat availability per college varies by year.',
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years) — 150 seats',exam:'NEET UG',examCss:'ce-neet'},
      {name:'B.Sc Nursing (4 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'B.Sc Allied Health & Paramedical Sciences — Radiography & Imaging, MLT, Cardiac/Perfusion/Dialysis/Respiratory/Critical Care Technology, OT & Anaesthesia Technology, Physician Assistant, Optometry (4 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
    ]},
    {stream:'Paramedical (Diploma) — Merit-based, no entrance exam',programs:[
      {name:'Diploma in Medical Lab Technology / DMLT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Medical Radiography Technology / DMRT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Operation Theatre Technology / DOTT (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Anaesthesia Technology (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
      {name:'Diploma in Optometry (2 years)',exam:'Merit (Class 12 PCB marks) — TN DME Counselling',examCss:'ce-merit'},
    ]},
  ]},

// ── PUDUCHERRY ADDITIONS ──

{name:'CSIR-CECRI — Central Electrochemical Research Institute',short:'CECRI Karaikudi',type:'Central',district:'Sivagangai',state:'Tamil Nadu',
  naac:'A++',nirf:'TNEA Rank #9 (Anna Univ list)',affil:'CSIR (Council of Scientific & Industrial Research) — Ministry of Science & Technology, Govt of India. Affiliated Anna University.',website:'cecri.res.in',
  streams:['Engineering'],
  specialNote:'India\'s premier electrochemical research institute. Estd 1948 on 300-acre campus in Karaikudi. One of only 37 CSIR national labs. Published 5,500+ papers, 750 patents. Only institute in India offering B.Tech in Chemical & Electrochemical Engineering. Graduates recruited by Exide, Amara Raja, TVS, Hyundai, Shell. Direct gateway to cutting-edge battery, corrosion, and fuel cell research careers.',
  programGroups:[
    {stream:'Chemical & Electrochemical Engineering',programs:[
      {name:'B.Tech Chemical & Electrochemical Engineering (4 years) — 40 seats only',exam:'TNEA (TN students, Class 12 cutoff marks) / JEE Main (other state students)',examCss:'ce-tnea'},
    ]},
  ]},

{name:'Chennai Mathematical Institute (CMI)',short:'CMI Siruseri',type:'Deemed',district:'Chengalpattu',state:'Tamil Nadu',
  naac:'A',nirf:'Elite Research Institute',affil:'Deemed University (UGC Act 1956) — funded by DAE, ISRO, DST, DRDO & Infosys Foundation',website:'cmi.ac.in',
  streams:['Arts & Science'],
  specialNote:'One of India\'s most elite mathematics & theoretical sciences institutes. Founded 1989 by mathematician C.S. Seshadri. Only ~50 UG seats total — admission rivals IIT in difficulty. Maths Olympiad performance considered. Alumni at Chicago, Yale, Stanford, Harvard, TIFR, IISc. Only place in India where Maths + Physics + CS are taught at this depth together. ~30 students get 100% tuition waiver + ₹5,000/month fellowship.',
  programGroups:[
    {stream:'Mathematics, Physics & Computer Science',programs:[
      {name:'B.Sc (Hons) Mathematics & Computer Science (3 years) — ~20 seats',exam:'CMI Entrance Exam (own test)',examCss:'ce-own'},
      {name:'B.Sc (Hons) Mathematics & Physics (3 years) — ~20 seats',exam:'CMI Entrance Exam (own test)',examCss:'ce-own'},
      {name:'B.Sc (Hons) Mathematics with Minor in Data Science (3 years)',exam:'CMI Entrance Exam (own test)',examCss:'ce-own'},
    ]},
  ]},

{name:'National Forensic Sciences University — Chennai Campus',short:'NFSU Chennai',type:'Central',district:'Chennai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Top Forensic Sciences',affil:'National Forensic Sciences University (Institute of National Importance — MHA)',website:'nfsu.ac.in',
  streams:['Arts & Science'],
  specialNote:'India\'s only national university dedicated to forensic sciences (est. 2020 as NUI). Chennai campus serves South India; the UG offering here is B.Sc. Criminology and Forensic Science — other UG programs (B.Tech Cyber Security, B.Sc Forensic Science-MSc, Law via CLAT) run only at Gandhinagar, Delhi and other campuses, not Chennai.',
  programGroups:[
    {stream:'Forensic & Security Sciences',programs:[
      {name:'B.Sc. Criminology and Forensic Science — 3 years',exam:'CUET UG',examCss:'ce-cuet'},
    ]},
  ]},

{name:'Madras School of Economics',short:'MSE Chennai',type:'Deemed',district:'Chennai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Premier Economics Research Institute',affil:'Deemed University — funded by Govt. of Tamil Nadu & Govt. of India',website:'mse.ac.in',
  streams:['Arts & Science','Management'],
  specialNote:'One of India\'s top economics research institutes. Founded 1995. Focuses on applied economics, policy, environment & finance. Strong industry & government linkages. Alumni in RBI, World Bank, academia worldwide.',
  programGroups:[
    {stream:'Economics (UG / Integrated)',programs:[
      {name:'Integrated M.A. Economics (5 years) — exit options: B.A. Hons after 3 years, B.A. Hons with Research after 4 years',exam:'MSEET (MSE Entrance Test)',examCss:'ce-own'},
    ]},
    {stream:'Economics & Finance (PG)',programs:[
      {name:'M.Sc Applied Economics (2 years)',exam:'MSEET (MSE Entrance Test)',examCss:'ce-own'},
      {name:'M.Sc Financial Economics (2 years)',exam:'MSEET (MSE Entrance Test)',examCss:'ce-own'},
      {name:'M.Sc Environmental Economics (2 years)',exam:'MSEET (MSE Entrance Test)',examCss:'ce-own'},
      {name:'M.Sc Actuarial Economics (2 years)',exam:'MSEET (MSE Entrance Test)',examCss:'ce-own'},
    ]},
  ]},


{name:'National Institute for Empowerment of Persons with Multiple Disabilities (NIEPMD)',short:'NIEPMD',type:'Central',district:'Chennai',state:'Tamil Nadu',
  naac:'',nirf:'',affil:'Ministry of Social Justice & Empowerment',website:'niepmd.tn.nic.in',
  streams:['Medical'],
  specialNote:'National institute specialising in cerebral palsy, autism, and deaf-blind rehabilitation. Offers allied health programmes through centralized MoSJE counselling.',
  programGroups:[
    {stream:'Allied Health & Rehabilitation',programs:[
      {name:'Bachelor of Physiotherapy / BPT (4.5 years)',exam:'MoSJE CET',examCss:'ce-own'},
      {name:'Bachelor of Occupational Therapy / BOT (4.5 years)',exam:'MoSJE CET',examCss:'ce-own'},
      {name:'Bachelor in Audiology & Speech-Language Pathology / BASLP (3 years)',exam:'MoSJE CET',examCss:'ce-own'},
    ]},
  ]},

{name:'Sardar Vallabhbhai Patel International School of Textiles and Management',short:'SVPITM Coimbatore',type:'Central',district:'Coimbatore',state:'Tamil Nadu',
  naac:'Accredited',nirf:'#1 Govt B-School Coimbatore (India Today 2024)',affil:'Autonomous Institute under Ministry of Textiles, Govt of India; in academic collaboration with Central University of Tamil Nadu (CUTN)',website:'svpistm.ac.in',
  streams:['Management','Arts & Science'],
  specialNote:'Only central-government textile school in South India. Ranked #1 in Coimbatore, #2 in TN and #7 in South India among Govt B-Schools (India Today 2024). Industry-linked programmes in textiles, fashion and retail management. SC/ST post-matric, Handloom Weavers\' Children and merit scholarships available.',
  programGroups:[
    {stream:'Arts & Science (Textiles & Fashion)',programs:[
      {name:'B.Sc Textiles and Fashion (3 years)',exam:'Own Entrance / Merit',examCss:'ce-own'},
      {name:'B.Sc Technical Textiles (3 years)',exam:'Own Entrance / Merit',examCss:'ce-own'},
      {name:'B.Sc Textile and Apparel Design (3 years)',exam:'Own Entrance / Merit',examCss:'ce-own'},
    ]},
    {stream:'Management',programs:[
      {name:'BBA Textile Business Analytics (3 years)',exam:'Own Entrance / Merit',examCss:'ce-own'},
    ]},
  ]},


// ──────────────────────────────────────────────
// BATCH A — Missing Govt Law Colleges (TNDALU affiliated)
// ──────────────────────────────────────────────

{name:'Government Law College, Salem',short:'GLC Salem',type:'State',district:'Salem',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Law TN',affil:'Tamil Nadu Dr. Ambedkar Law University (TNDALU)',website:'glcsalem.ac.in',
  streams:['Law'],
  programGroups:[
    {stream:'Law',programs:[
      {name:'B.A. B.L. (5 years)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
      {name:'B.B.A. B.L. (5 years)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Law College, Cuddalore',short:'GLC Cuddalore',type:'State',district:'Cuddalore',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Law TN',affil:'Tamil Nadu Dr. Ambedkar Law University (TNDALU)',website:'glccuddalore.ac.in',
  streams:['Law'],
  programGroups:[
    {stream:'Law',programs:[
      {name:'B.A. B.L. (5 years)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
      {name:'B.B.A. B.L. (5 years)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Law College, Erode',short:'GLC Erode',type:'State',district:'Erode',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Law TN',affil:'Tamil Nadu Dr. Ambedkar Law University (TNDALU)',website:'glcerode.ac.in',
  streams:['Law'],
  programGroups:[
    {stream:'Law',programs:[
      {name:'B.A. B.L. (5 years)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
      {name:'B.B.A. B.L. (5 years)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Law College, Thoothukudi',short:'GLC Thoothukudi',type:'State',district:'Thoothukudi',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Law TN',affil:'Tamil Nadu Dr. Ambedkar Law University (TNDALU)',website:'glcthoothukudi.ac.in',
  streams:['Law'],
  programGroups:[
    {stream:'Law',programs:[
      {name:'B.A. B.L. (5 years)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
      {name:'B.B.A. B.L. (5 years)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Law College, Kumbakonam',short:'GLC Kumbakonam',type:'State',district:'Thanjavur',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Law TN',affil:'Tamil Nadu Dr. Ambedkar Law University (TNDALU)',website:'glckumbakonam.ac.in',
  streams:['Law'],
  programGroups:[
    {stream:'Law',programs:[
      {name:'B.A. B.L. (5 years)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
      {name:'B.B.A. B.L. (5 years)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Law College, Nagercoil',short:'GLC Nagercoil',type:'State',district:'Kanyakumari',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Law TN',affil:'Tamil Nadu Dr. Ambedkar Law University (TNDALU)',website:'glcnagercoil.ac.in',
  streams:['Law'],
  programGroups:[
    {stream:'Law',programs:[
      {name:'B.A. B.L. (5 years)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
      {name:'B.B.A. B.L. (5 years)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government Law College, Dharmapuri',short:'GLC Dharmapuri',type:'State',district:'Dharmapuri',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Law TN',affil:'Tamil Nadu Dr. Ambedkar Law University (TNDALU)',website:'glcdharmapuri.ac.in',
  streams:['Law'],
  programGroups:[
    {stream:'Law',programs:[
      {name:'B.A. B.L. (5 years)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
      {name:'B.B.A. B.L. (5 years)',exam:'TN Law Admissions (TNDALU counselling)',examCss:'ce-merit'},
    ]},
  ]},

// ──────────────────────────────────────────────
// BATCH B — TNAU & TANUVAS Constituent Colleges
// ──────────────────────────────────────────────

{name:'Agricultural College & Research Institute, Madurai',short:'AC&RI Madurai',type:'State',district:'Madurai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'TNAU Constituent College',affil:'Tamil Nadu Agricultural University (TNAU)',website:'actri.tnau.ac.in',
  streams:['Agriculture'],
  programGroups:[
    {stream:'Agriculture & Allied Sciences',programs:[
      {name:'B.Sc (Hons) Agriculture (4 years)',exam:'TNAU Admissions (merit-based)',examCss:'ce-merit'},
      {name:'B.Sc Horticulture (4 years)',exam:'TNAU Admissions (merit-based)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Agricultural College & Research Institute, Killikulam',short:'AC&RI Killikulam',type:'State',district:'Thoothukudi',state:'Tamil Nadu',
  naac:'Accredited',nirf:'TNAU Constituent College',affil:'Tamil Nadu Agricultural University (TNAU)',website:'acrikillikulam.tnau.ac.in',
  streams:['Agriculture'],
  specialNote:'Oldest agricultural college in TN (est. 1868) — Vallanad, Thoothukudi',
  programGroups:[
    {stream:'Agriculture',programs:[
      {name:'B.Sc (Hons) Agriculture (4 years)',exam:'TNAU Admissions (merit-based)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Anbil Dharmalingam Agricultural College & Research Institute, Trichy',short:'ADAC&RI Trichy',type:'State',district:'Trichy',state:'Tamil Nadu',
  naac:'Accredited',nirf:'TNAU Constituent College',affil:'Tamil Nadu Agricultural University (TNAU)',website:'adacri.tnau.ac.in',
  streams:['Agriculture'],
  programGroups:[
    {stream:'Agriculture',programs:[
      {name:'B.Sc (Hons) Agriculture (4 years)',exam:'TNAU Admissions (merit-based)',examCss:'ce-merit'},
      {name:'B.Sc Agricultural Economics (4 years)',exam:'TNAU Admissions (merit-based)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Agricultural College & Research Institute, Vazhavachanur',short:'AC&RI Vazhavachanur',type:'State',district:'Tiruvannamalai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'TNAU Constituent College',affil:'Tamil Nadu Agricultural University (TNAU)',website:'acriv.tnau.ac.in',
  streams:['Agriculture'],
  programGroups:[
    {stream:'Agriculture',programs:[
      {name:'B.Sc (Hons) Agriculture (4 years)',exam:'TNAU Admissions (merit-based)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Horticultural College & Research Institute, Periyakulam',short:'HC&RI Periyakulam',type:'State',district:'Theni',state:'Tamil Nadu',
  naac:'Accredited',nirf:'TNAU Constituent College',affil:'Tamil Nadu Agricultural University (TNAU)',website:'hcriperiyakulam.tnau.ac.in',
  streams:['Agriculture'],
  programGroups:[
    {stream:'Horticulture & Allied Sciences',programs:[
      {name:'B.Sc Horticulture (4 years)',exam:'TNAU Admissions (merit-based)',examCss:'ce-merit'},
      {name:'B.Sc Floriculture & Landscape Architecture (4 years)',exam:'TNAU Admissions (merit-based)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Agricultural Engineering College & Research Institute, Coimbatore',short:'AEC&RI Coimbatore',type:'State',district:'Coimbatore',state:'Tamil Nadu',
  naac:'Accredited',nirf:'TNAU Constituent College',affil:'Tamil Nadu Agricultural University (TNAU)',website:'aecriae.tnau.ac.in',
  streams:['Agriculture','Engineering'],
  programGroups:[
    {stream:'Agricultural Engineering & Technology',programs:[
      {name:'B.Tech Agricultural Engineering (4 years)',exam:'TNAU Admissions (merit-based)',examCss:'ce-merit'},
      {name:'B.Tech Food Technology (4 years)',exam:'TNAU Admissions (merit-based)',examCss:'ce-merit'},
      {name:'B.Tech Bioenergy (4 years)',exam:'TNAU Admissions (merit-based)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Home Science College & Research Institute, Madurai',short:'HSCRI Madurai',type:'State',district:'Madurai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'TNAU Constituent College',affil:'Tamil Nadu Agricultural University (TNAU)',website:'hscri.tnau.ac.in',
  streams:['Agriculture','Arts & Science'],
  programGroups:[
    {stream:'Home Science & Nutrition',programs:[
      {name:'B.Sc Home Science (4 years)',exam:'TNAU Admissions (merit-based)',examCss:'ce-merit'},
      {name:'B.Sc Food Science & Nutrition (4 years)',exam:'TNAU Admissions (merit-based)',examCss:'ce-merit'},
      {name:'B.Sc Textile & Apparel Design (4 years)',exam:'TNAU Admissions (merit-based)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Madras Veterinary College, Chennai',short:'MVC Chennai',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'TANUVAS Constituent College',affil:'Tamil Nadu Veterinary & Animal Sciences University (TANUVAS)',website:'mvc.tanuvas.ac.in',
  streams:['Agriculture'],
  specialNote:'India\'s oldest veterinary college (est. 1903)',
  programGroups:[
    {stream:'Veterinary & Animal Sciences',programs:[
      {name:'B.V.Sc & A.H. (5.5 years)',exam:'Merit (Class 12 marks) — TANUVAS Counselling / NEET UG (15% all-India quota)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Veterinary College & Research Institute, Namakkal',short:'VC&RI Namakkal',type:'State',district:'Namakkal',state:'Tamil Nadu',
  naac:'Accredited',nirf:'TANUVAS Constituent College',affil:'Tamil Nadu Veterinary & Animal Sciences University (TANUVAS)',website:'vcrinamakkal.tanuvas.ac.in',
  streams:['Agriculture'],
  specialNote:'Namakkal is India\'s poultry capital — strong industry linkage',
  programGroups:[
    {stream:'Veterinary & Animal Sciences',programs:[
      {name:'B.V.Sc & A.H. (5.5 years)',exam:'Merit (Class 12 marks) — TANUVAS Counselling / NEET UG (15% all-India quota)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Veterinary College & Research Institute, Orathanadu',short:'VC&RI Orathanadu',type:'State',district:'Thanjavur',state:'Tamil Nadu',
  naac:'Accredited',nirf:'TANUVAS Constituent College',affil:'Tamil Nadu Veterinary & Animal Sciences University (TANUVAS)',website:'vcriorathanadu.tanuvas.ac.in',
  streams:['Agriculture'],
  programGroups:[
    {stream:'Veterinary & Animal Sciences',programs:[
      {name:'B.V.Sc & A.H. (5.5 years)',exam:'Merit (Class 12 marks) — TANUVAS Counselling / NEET UG (15% all-India quota)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Dr. M.S. Swaminathan Agricultural College & Research Institute, Thanjavur',short:'MSSAC&RI Thanjavur',type:'State',district:'Thanjavur',state:'Tamil Nadu',
  naac:'Accredited',nirf:'TNAU Constituent College',affil:'Tamil Nadu Agricultural University (TNAU)',website:'tnau.ac.in/site/college-thanjavur',
  streams:['Agriculture'],
  specialNote:'Serves the Cauvery Delta Zone, 15 km from Thanjavur (Eachangkottai). Established 2014.',
  programGroups:[
    {stream:'Agriculture',programs:[
      {name:'B.Sc (Hons) Agriculture (4 years)',exam:'TNAU Admissions (merit-based)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Agricultural College & Research Institute, Kudumiyanmalai',short:'AC&RI Kudumiyanmalai',type:'State',district:'Pudukkottai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'TNAU Constituent College',affil:'Tamil Nadu Agricultural University (TNAU)',website:'tnau.ac.in/site/college-acri-kudumiyanmalai',
  streams:['Agriculture'],
  programGroups:[
    {stream:'Agriculture',programs:[
      {name:'B.Sc (Hons) Agriculture (4 years)',exam:'TNAU Admissions (merit-based)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Agricultural College & Research Institute, Keezhvelur',short:'AC&RI Keezhvelur',type:'State',district:'Nagapattinam',state:'Tamil Nadu',
  naac:'Accredited',nirf:'TNAU Constituent College',affil:'Tamil Nadu Agricultural University (TNAU)',website:'tnau.ac.in/site/acri-keezhvelur',
  streams:['Agriculture'],
  programGroups:[
    {stream:'Agriculture',programs:[
      {name:'B.Sc (Hons) Agriculture (4 years)',exam:'TNAU Admissions (merit-based)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Agricultural College & Research Institute, Chettinad',short:'AC&RI Chettinad',type:'State',district:'Sivagangai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'TNAU Constituent College',affil:'Tamil Nadu Agricultural University (TNAU)',website:'tnau.ac.in/site/acri-chettinad',
  streams:['Agriculture'],
  programGroups:[
    {stream:'Agriculture',programs:[
      {name:'B.Sc (Hons) Agriculture (4 years)',exam:'TNAU Admissions (merit-based)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Agricultural College & Research Institute, Karur',short:'AC&RI Karur',type:'State',district:'Karur',state:'Tamil Nadu',
  naac:'Accredited',nirf:'TNAU Constituent College',affil:'Tamil Nadu Agricultural University (TNAU)',website:'tnau.ac.in/site/acri-karur',
  streams:['Agriculture'],
  programGroups:[
    {stream:'Agriculture',programs:[
      {name:'B.Sc (Hons) Agriculture (4 years)',exam:'TNAU Admissions (merit-based)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Horticultural College & Research Institute, Paiyur',short:'HC&RI Paiyur',type:'State',district:'Krishnagiri',state:'Tamil Nadu',
  naac:'Accredited',nirf:'TNAU Constituent College',affil:'Tamil Nadu Agricultural University (TNAU)',website:'tnau.ac.in/site/hcri-paiyur',
  streams:['Agriculture'],
  programGroups:[
    {stream:'Horticulture & Allied Sciences',programs:[
      {name:'B.Sc (Hons) Horticulture (4 years)',exam:'TNAU Admissions (merit-based)',examCss:'ce-merit'},
    ]},
  ]},

{name:'Community Science College & Research Institute, Madurai',short:'CSC&RI Madurai',type:'State',district:'Madurai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'TNAU Constituent College',affil:'Tamil Nadu Agricultural University (TNAU)',website:'tnau.ac.in/site/college-cscmadurai',
  streams:['Agriculture','Arts & Science'],
  specialNote:'TNAU\'s dedicated Community Science college focused on food processing, nutrition and dietetics.',
  programGroups:[
    {stream:'Home Science & Nutrition',programs:[
      {name:'B.Sc (Hons) Food Nutrition and Dietetics (4 years)',exam:'TNAU Admissions (merit-based)',examCss:'ce-merit'},
    ]},
  ]},

// ──────────────────────────────────────────────
// BATCH C — Missing Govt Medical Colleges (TNMGRMU)
// ──────────────────────────────────────────────

{name:'Mohan Kumaramangalam Medical College & Hospital, Salem',short:'MKMCH Salem',type:'State',district:'Salem',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. M.G.R. Medical University (TNMGRMU)',website:'mkmch.ac.in',
  streams:['Medical'],
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years)',exam:'NEET UG',examCss:'ce-neet'},
    ]},
  ]},

{name:'Government Medical College & Hospital, Villupuram',short:'GMC Villupuram',type:'State',district:'Villupuram',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. M.G.R. Medical University (TNMGRMU)',website:'gmcvillupuram.ac.in',
  streams:['Medical'],
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years)',exam:'NEET UG',examCss:'ce-neet'},
    ]},
  ]},

{name:'Government Vellore Medical College & Hospital',short:'GMC Vellore',type:'State',district:'Vellore',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. M.G.R. Medical University (TNMGRMU)',website:'gmcvellore.ac.in',
  streams:['Medical'],
  specialNote:'Attached to Govt District HQ Hospital Vellore',
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years)',exam:'NEET UG',examCss:'ce-neet'},
    ]},
  ]},

{name:'Christian Medical College, Vellore',short:'CMC Vellore',type:'Aided',district:'Vellore',state:'Tamil Nadu',
  naac:'A+',nirf:'Rank 3 (Medical) — NIRF 2025',affil:'The Tamil Nadu Dr. M.G.R. Medical University — Aided Minority Institution',website:'cmch-vellore.edu',
  streams:['Medical'],
  specialNote:'One of India\'s oldest & most reputed medical institutions (est. 1900), consistently top-3 in NIRF Medical rankings. MBBS is via NEET UG; Nursing and Allied Health Sciences admission is via CMC\'s own two-stage entrance (Step 1 written test + Step 2 skill assessment/interview), not NEET.',
  programGroups:[
    {stream:'Medical & Health',programs:[
      {name:'MBBS (5.5 years incl. internship)',exam:'NEET UG',examCss:'ce-neet'},
      {name:'B.Sc Nursing — Vellore Campus (4 years)',exam:'CMC Entrance (Step 1 + Step 2)',examCss:'ce-own'},
      {name:'B.Sc Nursing — Chittoor Campus (4 years, women only)',exam:'CMC Entrance (Step 1 + Step 2)',examCss:'ce-own'},
      {name:'B.Sc Allied Health Sciences',exam:'CMC Entrance (Step 1 + Step 2)',examCss:'ce-own'},
    ]},
  ]},

{name:'Government Medical College & Hospital, Pudukkottai',short:'GMC Pudukkottai',type:'State',district:'Pudukkottai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. M.G.R. Medical University (TNMGRMU)',website:'gmcpudukkottai.ac.in',
  streams:['Medical'],
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years)',exam:'NEET UG',examCss:'ce-neet'},
    ]},
  ]},

{name:'Government Medical College & Hospital, Thoothukudi',short:'GMC Thoothukudi',type:'State',district:'Thoothukudi',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. M.G.R. Medical University (TNMGRMU)',website:'gmcthoothukudi.ac.in',
  streams:['Medical'],
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years)',exam:'NEET UG',examCss:'ce-neet'},
    ]},
  ]},

{name:'Government Medical College & Hospital, Dharmapuri',short:'GMC Dharmapuri',type:'State',district:'Dharmapuri',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. M.G.R. Medical University (TNMGRMU)',website:'gmcdharmapuri.ac.in',
  streams:['Medical'],
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years)',exam:'NEET UG',examCss:'ce-neet'},
    ]},
  ]},

{name:'Government Medical College & Hospital, Krishnagiri',short:'GMC Krishnagiri',type:'State',district:'Krishnagiri',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. M.G.R. Medical University (TNMGRMU)',website:'gmckrishnagiri.ac.in',
  streams:['Medical'],
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years)',exam:'NEET UG',examCss:'ce-neet'},
    ]},
  ]},

{name:'Chengalpattu Medical College & Hospital',short:'CMCH Chengalpattu',type:'State',district:'Chengalpattu',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. M.G.R. Medical University (TNMGRMU)',website:'cmch.ac.in',
  streams:['Medical'],
  specialNote:'One of TN\'s older medical colleges',
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years)',exam:'NEET UG',examCss:'ce-neet'},
    ]},
  ]},

{name:'Government Medical College & Hospital, Erode (Perundurai)',short:'GMC Erode',type:'State',district:'Erode',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. M.G.R. Medical University (TNMGRMU)',website:'gmcerode.ac.in',
  streams:['Medical'],
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years)',exam:'NEET UG',examCss:'ce-neet'},
    ]},
  ]},

{name:'Government Medical College & Hospital, Namakkal',short:'GMC Namakkal',type:'State',district:'Namakkal',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. M.G.R. Medical University (TNMGRMU)',website:'gmcnamakkal.ac.in',
  streams:['Medical'],
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years)',exam:'NEET UG',examCss:'ce-neet'},
    ]},
  ]},

{name:'Government Medical College & Hospital, Tiruvannamalai',short:'GMC Tiruvannamalai',type:'State',district:'Tiruvannamalai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. M.G.R. Medical University (TNMGRMU)',website:'gmctiruvannamalai.ac.in',
  streams:['Medical'],
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years)',exam:'NEET UG',examCss:'ce-neet'},
    ]},
  ]},

{name:'Government Medical College & Hospital, Kanyakumari',short:'GMC Kanyakumari',type:'State',district:'Kanyakumari',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. M.G.R. Medical University (TNMGRMU)',website:'gmckanyakumari.ac.in',
  streams:['Medical'],
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years)',exam:'NEET UG',examCss:'ce-neet'},
    ]},
  ]},

{name:'Government Medical College & Hospital, Tiruvarur',short:'GMC Tiruvarur',type:'State',district:'Thiruvarur',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. M.G.R. Medical University (TNMGRMU)',website:'gmctiruvarur.ac.in',
  streams:['Medical'],
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years)',exam:'NEET UG',examCss:'ce-neet'},
    ]},
  ]},

{name:'Government Omandurar Multi-speciality Hospital & Medical College, Chennai',short:'Omandurar MC Chennai',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. M.G.R. Medical University (TNMGRMU)',website:'omch.ac.in',
  streams:['Medical'],
  specialNote:'Government multi-speciality hospital with medical college — Triplicane, Chennai',
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years)',exam:'NEET UG',examCss:'ce-neet'},
    ]},
  ]},

{name:'Government Medical College & Hospital, Virudhunagar',short:'GMC Virudhunagar',type:'State',district:'Virudhunagar',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. M.G.R. Medical University (TNMGRMU)',website:'gmcvirudhunagar.ac.in',
  streams:['Medical'],
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years)',exam:'NEET UG',examCss:'ce-neet'},
    ]},
  ]},

{name:'Government Medical College & Hospital, Nagapattinam',short:'GMC Nagapattinam',type:'State',district:'Nagapattinam',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. M.G.R. Medical University (TNMGRMU)',website:'gmcnagapattinam.ac.in',
  streams:['Medical'],
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years)',exam:'NEET UG',examCss:'ce-neet'},
    ]},
  ]},

{name:'Government Medical College & Hospital, Ariyalur',short:'GMC Ariyalur',type:'State',district:'Ariyalur',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. M.G.R. Medical University (TNMGRMU)',website:'gmcariyalur.ac.in',
  streams:['Medical'],
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years)',exam:'NEET UG',examCss:'ce-neet'},
    ]},
  ]},

{name:'Government Medical College & Hospital, Dindigul',short:'GMC Dindigul',type:'State',district:'Dindigul',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Medical TN',affil:'The Tamil Nadu Dr. M.G.R. Medical University (TNMGRMU)',website:'gmcdindigul.ac.in',
  streams:['Medical'],
  programGroups:[
    {stream:'Medical',programs:[
      {name:'MBBS (5.5 years)',exam:'NEET UG',examCss:'ce-neet'},
    ]},
  ]},

// ──────────────────────────────────────────────
// BATCH D — Government Pharmacy Colleges
// ──────────────────────────────────────────────

{name:'Government College of Pharmacy, Chennai',short:'Govt Pharmacy College Chennai',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'A',nirf:'Premier Govt Pharmacy TN',affil:'The Tamil Nadu Dr. M.G.R. Medical University (TNMGRMU)',website:'gcpchennai.ac.in',
  streams:['Pharmacy'],
  specialNote:'Premier govt pharmacy college in TN — Kilpauk, Chennai',
  programGroups:[
    {stream:'Pharmacy',programs:[
      {name:'B.Pharm (4 years)',exam:'NEET UG (Pharmacy) / State merit',examCss:'ce-neet'},
      {name:'D.Pharm (2 years)',exam:'State merit',examCss:'ce-merit'},
    ]},
  ]},

{name:'Government College of Pharmacy, Coimbatore',short:'Govt Pharmacy College Coimbatore',type:'State',district:'Coimbatore',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Pharmacy TN',affil:'The Tamil Nadu Dr. M.G.R. Medical University (TNMGRMU)',website:'gcpcoimbatore.ac.in',
  streams:['Pharmacy'],
  programGroups:[
    {stream:'Pharmacy',programs:[
      {name:'B.Pharm (4 years)',exam:'NEET UG (Pharmacy) / State merit',examCss:'ce-neet'},
      {name:'D.Pharm (2 years)',exam:'State merit',examCss:'ce-merit'},
    ]},
  ]},

// BATCH F — Film & Visual Arts
{name:'Tamil Nadu Government M.G.R. Film and Television Training Institute',short:'MGR Film Institute',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'',nirf:'',affil:'Tamil Nadu Dr. J. Jayalalithaa Music and Fine Arts University',website:'filminstitute.tn.gov.in',
  streams:['Design','Arts & Science'],
  specialNote:'State govt film training institute in Taramani, Chennai. Oldest govt film institute in South India. Offers Bachelor of Visual Arts in 6 film specializations plus a separate AICTE-approved 3-year Diploma tier. Admission through state merit / own process via filminstitute.tn.gov.in.',
  programGroups:[
    {stream:'Film & Visual Arts',programs:[
      {name:'Bachelor of Visual Arts — Cinematography (4 years)',exam:'Own Admission (State Merit)',examCss:'ce-own'},
      {name:'Bachelor of Visual Arts — Digital Intermediate (4 years)',exam:'Own Admission (State Merit)',examCss:'ce-own'},
      {name:'Bachelor of Visual Arts — Audiography (4 years)',exam:'Own Admission (State Merit)',examCss:'ce-own'},
      {name:'Bachelor of Visual Arts — Direction & Screenplay Writing (4 years)',exam:'Own Admission (State Merit)',examCss:'ce-own'},
      {name:'Bachelor of Visual Arts — Film Editing (4 years)',exam:'Own Admission (State Merit)',examCss:'ce-own'},
      {name:'Bachelor of Visual Arts — Animation & Visual Effects (4 years)',exam:'Own Admission (State Merit)',examCss:'ce-own'},
    ]},
    {stream:'Diploma (AICTE)',programs:[
      {name:'Diploma in Film Technology & TV Production — Cinematography (3 years)',exam:'Own Admission (State Merit)',examCss:'ce-own'},
      {name:'Diploma in Film Editing & Television Production (3 years)',exam:'Own Admission (State Merit)',examCss:'ce-own'},
    ]},
  ]},

// BATCH E — BNYS (Naturopathy & Yogic Sciences)
{name:'Government Yoga and Naturopathy Medical College & Hospital',short:'GYNMC Chennai',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Only Govt BNYS College TN',affil:'The Tamil Nadu Dr. M.G.R. Medical University (TNMGRMU)',website:'gynmchennai.ac.in',
  streams:['Medical'],
  specialNote:'Only government BNYS college in Tamil Nadu. Located in Arumbakkam, Chennai. Admission through Tamil Nadu Medical Selection Committee counselling alongside MBBS/BDS. No NEET required for BNYS — admission is based on Class 12 PCB marks merit.',
  programGroups:[
    {stream:'Medical',programs:[
      {name:'BNYS — Bachelor of Naturopathy & Yogic Sciences (5.5 years)',exam:'Merit (Class 12 PCB marks) — TN Medical Selection Counselling',examCss:'ce-merit'},
    ]},
  ]},

// BATCH G — Government Colleges of Education (2-year B.Ed, TNTEU-regulated)
{name:'Institute of Advanced Study in Education, Chennai',short:'IASE Chennai',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Teacher Ed TN',affil:'Tamil Nadu Teachers Education University (TNTEU)',website:'iasetamilnadu.ac.in',
  streams:['Education'],
  specialNote:'Govt teacher training college at Saidapet, Chennai — admits men. Sister institution to Lady Willingdon IASE (women).',
  programGroups:[
    {stream:'Education',programs:[
      {name:'B.Ed (Education) — 2 years',exam:'TN B.Ed Entrance',examCss:'ce-own'},
    ]},
  ]},

{name:'Lady Willingdon Institute of Advanced Study in Education, Chennai',short:'Lady Willingdon IASE',type:'State',district:'Chennai',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Teacher Ed TN',affil:'Tamil Nadu Teachers Education University (TNTEU)',website:'lwiase.ac.in',
  streams:['Education'],
  specialNote:'Govt teacher training college at Triplicane, Chennai (est. 1922) — admits women.',
  programGroups:[
    {stream:'Education',programs:[
      {name:'B.Ed (Education) — 2 years',exam:'TN B.Ed Entrance',examCss:'ce-own'},
    ]},
  ]},

{name:'Government College of Education for Women, Coimbatore',short:'GCE Women Coimbatore',type:'State',district:'Coimbatore',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Teacher Ed TN',affil:'Tamil Nadu Teachers Education University (TNTEU)',website:'gcewcbe.ac.in',
  streams:['Education'],
  specialNote:'Govt teacher training college for women, Coimbatore (est. 1956).',
  programGroups:[
    {stream:'Education',programs:[
      {name:'B.Ed (Education) — 2 years',exam:'TN B.Ed Entrance',examCss:'ce-own'},
    ]},
  ]},

{name:'Government College of Education, Pudukkottai',short:'GCE Pudukkottai',type:'State',district:'Pudukkottai',state:'Tamil Nadu',
  naac:'B+',nirf:'Govt Teacher Ed TN',affil:'Tamil Nadu Teachers Education University (TNTEU)',website:'gcepdkt.in',
  streams:['Education'],
  specialNote:'Est. 1955-56 as Government Teacher Training College. 100 B.Ed seats, 33% reserved for women.',
  programGroups:[
    {stream:'Education',programs:[
      {name:'B.Ed (Education) — 2 years',exam:'TN B.Ed Entrance',examCss:'ce-own'},
    ]},
  ]},

{name:'Government College of Education, Komarapalayam',short:'GCE Namakkal',type:'State',district:'Namakkal',state:'Tamil Nadu',
  naac:'Accredited',nirf:'Govt Teacher Ed TN',affil:'Tamil Nadu Teachers Education University (TNTEU)',website:'gcekpm.ac.in',
  streams:['Education'],
  programGroups:[
    {stream:'Education',programs:[
      {name:'B.Ed (Education) — 2 years',exam:'TN B.Ed Entrance',examCss:'ce-own'},
    ]},
  ]},

];

// ── TO ADD MORE STATES ──
// Create a new file: data/colleges-ka.js, data/colleges-kl.js etc.
// Use the same COLLEGES array name and merge in index.html:
// const ALL_COLLEGES = [...COLLEGES_TN, ...COLLEGES_KA];
