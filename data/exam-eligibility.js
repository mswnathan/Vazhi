// Vazhi — Who can apply
// Shown on an exam page (js/pages.js). Keys are exam names exactly as written in
// data/exams.js and data/pg-exams.js. Only rules read on the official site go
// here, with the year they are for. Leave out any rule that cannot be confirmed.
//   rows:   [label, text] pairs
//   year:   the admission year or cycle of the rules
//   source: official site, no https://
// "Reserved" limits differ between exams, so name the categories each time.
const EXAM_ELIGIBILITY = {
  // ── Engineering ──
  'JEE Main': { rows: [['Class 12', 'Passed in 2025 or 2026, or sitting it in 2027'], ['Age', 'No age limit']], year: '2027', source: 'jeemain.nta.nic.in' },
  'JEE Advanced': { rows: [['First step', 'Be in the top 2,50,000 in JEE Main'], ['Class 12', 'First sat in 2026 or 2027'], ['Age', 'Born on or after 1 October 2002. SC, ST and PwD: 1 October 1997'], ['Attempts', 'Two, in two consecutive years']], year: '2027', source: 'jeeadv.ac.in' },
  'BITSAT': { rows: [['Marks', '75% in total in Physics, Chemistry and Maths (or Biology for B.Pharm), and at least 60% in each']], year: '2026', source: 'bitsadmission.com' },
  'IIST Entrance': { rows: [['Marks', '75% in Class 12. SC, ST and PwD: 65%'], ['Age', 'Born on or after 1 October 2001. SC, ST and PwD: 1 October 1996']], year: '2026', source: 'iist.ac.in' },
  'TNEA': { rows: [['Marks', 'An average of 45% in Maths, Physics and Chemistry. BC, BCM, MBC, DNC, SC, SCA and ST: 40%'], ['Studied in', 'Classes 8 to 12 in Tamil Nadu. Those who studied elsewhere need a Nativity Certificate'], ['Marine Engineering', '60% in Physics, Chemistry and Maths, 50% in English, age up to 25, and the IMU CET']], year: '2026', source: 'tneaonline.org' },
  'MHT CET': { rows: [['Subjects', 'Physics and Maths, with one more listed subject'], ['Marks', '45% in those subjects. Reserved categories, EWS and PwD of Maharashtra: 40%']], year: '2026', source: 'cetcell.mahacet.org' },
  'WBJEE': { rows: [['Marks', '45% in the three main subjects. SC, ST, OBC and PwD: 40%. English: 30%'], ['Jadavpur University', 'Asks for more: 60% for general and EWS students, 54% for OBC, 45% for SC, ST and PwD'], ['Age', 'At least 17 on 31 December 2026. No upper limit, except 25 for Marine Engineering']], year: '2026', source: 'wbjeeb.nic.in' },
  'KEAM': { rows: [['Marks', '45% in Physics, Chemistry and Maths. SC, ST, SEBC and PwD: 40%'], ['Age', 'At least 17 on 31 December of the admission year. No upper limit']], year: '2026', source: 'cee.kerala.gov.in' },
  'AP EAPCET': { rows: [['Subjects', 'Maths, Physics and Chemistry for engineering'], ['Marks', '45% in those subjects. Reserved categories: 40%'], ['Age', 'For dairy, food and agricultural engineering only: 17 to 22 (SC and ST: 25)'], ['State', 'For students of Andhra Pradesh, under its local and non-local rules']], year: '2026', source: 'cets.apsche.ap.gov.in' },
  'TG EAPCET': { rows: [['Marks', '45% in Maths, Physics and Chemistry, or Biology, Physics and Chemistry. Reserved categories: 40%'], ['Age', 'At least 16 on 31 December of the admission year for engineering and pharmacy, with no upper limit'], ['Dairy, food and agricultural engineering', '17 to 22 (SC and ST: 25)']], year: '2026', source: 'eapcet.tgche.ac.in' },
  'HP CET': { rows: [['Marks', '45% in Physics, Maths and one more listed subject. Reserved categories: 40%']], year: '2026', source: 'himtu.ac.in' },
  'NATA': { rows: [['Subjects', 'Physics and Maths, with one more listed subject'], ['Marks', '45% in total'], ['Attempts', 'Up to two in Phase 1, or one in Phase 2']], year: '2026', source: 'nata.in' },
  'TANCET': { rows: [['Degree', 'A recognised degree of at least three years. For MCA, with Maths in Class 12 or the degree'], ['Marks', '50%. BC, BCM, MBC, DNC, SC, SCA and ST of Tamil Nadu: 45%']], year: '2026', source: 'tancet.annauniv.edu' },

  // ── Medical and health ──
  'NEET UG': { rows: [['Subjects', 'Physics, Chemistry, Biology or Biotechnology, and English, each passed'], ['Marks', '50% in Physics, Chemistry and Biology together. SC, ST and OBC: 40%'], ['Age', 'At least 17 on 31 December of the admission year. No upper limit'], ['To qualify', 'The 50th percentile. SC, ST and OBC: the 40th']], year: '2026', source: 'neet.nta.nic.in' },
  'AIIMS Nursing': { rows: [['Subjects', 'Physics, Chemistry, Biology and English'], ['Marks', '55% in total. SC and ST: 50%'], ['Open to', 'Women only, for B.Sc (Hons) Nursing']], year: '2025', source: 'aiimsexams.ac.in' },
  'JIPMER Nursing': { rows: [['First step', 'Qualify in NEET UG 2025 or 2026']], year: '2026-27', source: 'jipmer.edu.in' },
  'CET-PWD': { rows: [['Marks', '50% in Physics, Chemistry and Biology, with English. Speech and hearing (BASLP) also accepts Maths or other listed subjects']], year: '2026', source: 'svnirtar.nic.in' },
  'JENPAS UG': { rows: [['Age', 'At least 17 on 31 December 2026'], ['Marks', '45% for B.Sc Nursing. Reserved categories: 40%'], ['Home', 'Ten years’ residence in West Bengal, or a parent who lives there permanently']], year: '2026', source: 'wbjeeb.nic.in' },

  // ── Law ──
  'CLAT': { rows: [['Marks', '45% in Class 12. SC, ST and PwD: 40%. Some universities ask for more'], ['Age', 'No upper limit']], year: '2027', source: 'consortiumofnlus.ac.in' },
  'AILET': { rows: [['Marks', '45% in Class 12. OBC: 42%. SC and ST: 40%'], ['Age', 'No age limit']], year: '2027', source: 'nationallawuniversitydelhi.in' },
  'MH CET Law': { rows: [['Marks', 'For the 5-year course, 45% in Class 12. OBC, VJNT and SBC of Maharashtra: 42%. SC and ST of Maharashtra: 40%'], ['Age', 'No upper limit at present. Court cases on this are pending']], year: '2026-27', source: 'cetcell.mahacet.org' },

  // ── Management and hotel ──
  'IPMAT Indore': { rows: [['Class 12', 'Passed in 2024 or 2025, or sitting it in 2026, in any stream'], ['Age', 'Born on or after 1 August 2006. SC, ST and PwD: 1 August 2001']], year: '2026', source: 'iimidr.ac.in' },
  'IPMAT Rohtak': { rows: [['Marks', '60% in both Class 10 and Class 12. SC, ST and PwD: 55%'], ['Age', 'Up to 20 on 30 June 2026. SC and ST: 25']], year: '2026', source: 'iimrohtak.ac.in' },
  'JIPMAT': { rows: [['Class 12', 'Passed in 2024 or 2025, or sitting it in 2026, in any stream'], ['Marks', '60% in both Class 10 and Class 12. SC, ST and PwD: 55%']], year: '2026', source: 'exams.nta.nic.in/jipmat' },
  'NCHM JEE': { rows: [['Class 12', 'Any stream, with English as a subject'], ['Age', 'No age limit']], year: '2026', source: 'nchm.gov.in' },

  // ── Design ──
  'UCEED': { rows: [['Class 12', 'Any stream, first sat in 2026 or 2027. IIT Guwahati and IIT Roorkee ask for Physics, Chemistry and Maths'], ['Age', 'Born on or after 1 October 2002. SC, ST and PwD: 1 October 1997'], ['Attempts', 'Two, in two consecutive years']], year: '2027', source: 'uceed.iitb.ac.in' },
  'NID DAT': { rows: [['Class 12', 'Any stream'], ['Age', 'Born on or after 1 July 2006. OBC, SC and ST: 1 July 2003. PwD: 1 July 2001']], year: '2027-28', source: 'admissions.nid.edu' },
  'NIFT Entrance': { rows: [['Class 12', 'Any stream for B.Des'], ['Age', 'Under 24 on 1 August of the admission year. SC, ST and PwD: five years more']], year: '2027', source: 'nift.ac.in' },
  'FDDI AIST': { rows: [['Class 12', 'Any stream'], ['Age', 'Up to 25 on 1 July 2026']], year: '2026', source: 'fddiindia.com' },

  // ── Science ──
  'IISER IAT': { rows: [['Subjects', 'Any three of Physics, Chemistry, Maths and Biology'], ['Marks', '60% in Class 12. SC, ST and PwD: 55%'], ['Class 12', 'Passed in 2025 or 2026, or sitting it in 2027'], ['Maths needed for', 'The 5-year BS-MS in Computational and Data Science, and the 4-year B.Tech and BS courses']], year: '2027', source: 'iiseradmission.in' },
  'NEST': { rows: [['Subjects', 'Any three of Physics, Chemistry, Maths and Biology'], ['Marks', '60% in Class 12. SC, ST and PwD: 55%'], ['Class 12', 'Passed in 2025 or 2026, or sitting it in 2027'], ['Age', 'No upper limit']], year: '2027', source: 'nestexam.in' },
  'ISI Admission Test': { rows: [['Class 12', 'With Maths and English']], year: '2026-27', source: 'isical.ac.in' },
  'CMI Entrance': { rows: [['Class 12', 'Passed, or an equivalent examination. Some Olympiad students are admitted without the test']], year: '2026', source: 'cmi.ac.in' },

  // ── Universities, agriculture, teaching, sport, security ──
  'CUET UG': { rows: [['Class 12', 'Passed, or sitting it this year'], ['Age', 'No age limit for the exam'], ['Subjects', 'Choose up to five'], ['Marks', 'Each university sets its own. Check the page of every university you choose']], year: '2026', source: 'cuet.nta.nic.in' },
  'ICAR AIEEA UG': { rows: [['Which exam', 'For 2026 admission, ICAR seats were filled through CUET UG and not a separate ICAR exam'], ['Marks', 'About 50% in Biology, Maths or Agriculture with Physics and Chemistry. Each university sets its own rule'], ['Age', 'Set by each university']], year: '2026', source: 'icar.org.in' },
  'TISS BAT': { rows: [['Class 12', 'Any stream'], ['Which exam', 'Admission uses CUET UG: English and the General Test']], year: '2026', source: 'tiss.ac.in' },
  'FTII JET': { rows: [['Degree', 'A bachelor’s degree in any subject. It is not open straight after Class 12']], year: '2026', source: 'ftii.ac.in' },
  'SRFTI Entrance': { rows: [['Degree', 'A bachelor’s degree in any subject. It is not open straight after Class 12']], year: '2026', source: 'srfti.ac.in' },
  'NCET': { rows: [['Class 12', 'Passed, or sitting it this year'], ['Age', 'No age limit for the exam']], year: '2025', source: 'exams.nta.nic.in/NCET' },
  'LNIPE Entrance': { rows: [['Marks', '50% in Class 12 for B.P.Ed. SC, ST and PwD: 45%'], ['Age', 'Up to 21 on 1 July 2026. OBC: 24. SC and ST: 26'], ['Selection', 'CUET UG and a fitness test']], year: '2026', source: 'lnipe.edu.in' },
  'RRU Entrance': { rows: [['Marks', '55% in Class 12. SC and ST: 45%'], ['Age', 'No upper limit'], ['B.Tech', 'Admission is through JEE Main, with 65% in Physics, Chemistry and Maths (SC and ST: 60%)']], year: '2026-27', source: 'rru.ac.in' },

  // ── Commerce ──
  'CA Foundation': { rows: [['To register', 'After Class 10'], ['To sit the exam', 'After sitting Class 12, with four months of study after registering']], year: '2026', source: 'icai.org' },
  'CSEET': { rows: [['Class 12', 'Passed, or sitting it this year, in any stream']], year: '2026', source: 'icsi.edu' },
  'CMA Foundation': { rows: [['To register', 'After Class 10'], ['To sit the exam', 'After passing Class 12']], year: '2026', source: 'icmai.in' },

  // ── Defence ──
  'NDA & NA': { rows: [['Open to', 'Unmarried men and women'], ['Born', 'Between 1 July 2008 and 1 July 2011'], ['Class 12', 'Passed, or sitting it this year. Any stream for the Army']], year: 'NDA I 2027', source: 'upsc.gov.in' },
  'Agniveer': { rows: [['Age', 'For the Army, 17½ to 22: born between 1 July 2005 and 1 July 2009'], ['General Duty', 'Class 10 with 45% in total and 33% in each subject'], ['Technical', 'Class 12 with Physics, Chemistry, Maths and English: 50% in total and 40% in each'], ['Clerk and Store Keeper', 'Class 12 in any stream: 60% in total and 50% in each'], ['Navy and Air Force', 'Have their own rules. See their websites']], year: 'Army, 2027', source: 'joinindianarmy.nic.in' },
  'Coast Guard Navik / Yantrik': { rows: [['Age', '18 to 22'], ['Navik (General Duty)', 'Class 12 with Maths and Physics'], ['Navik (Domestic Branch)', 'Class 10'], ['Yantrik', 'Class 10 and an engineering diploma']], year: '2026', source: 'joinindiancoastguard.cdac.in' },
  'IMU CET': { rows: [['Marks', '60% average in Physics, Chemistry and Maths, and 50% in English in Class 10 or 12'], ['Age', 'There is an upper limit, which is different for men and women. Check this year’s notice']], year: '2026', source: 'imu.edu.in' },
  'AISSEE': { rows: [['For Class 6', 'Age 10 to 12 on 31 March 2027'], ['For Class 9', 'Age 13 to 15 on 31 March 2027']], year: '2027', source: 'exams.nta.nic.in/aissee' },

  // ── After a degree ──
  'GATE': { rows: [['Degree', 'In the third year or later of any undergraduate degree, or already completed one']], year: '2027', source: 'gate2027.iitm.ac.in' },
  'CEETA-PG': { rows: [['Marks', '50% in the qualifying degree. BC, BCM, MBC, DNC, SC, SCA and ST of Tamil Nadu: 45%'], ['Other states', 'Can apply for open (OC) seats only']], year: '2026', source: 'tancet.annauniv.edu' },
  'CEED': { rows: [['Degree', 'A degree or diploma of at least three years after Class 12, completed or in the final year'], ['Age', 'No age limit'], ['Attempts', 'No limit']], year: '2027', source: 'ceed.iitb.ac.in' },
  'CAT': { rows: [['Degree', 'Any bachelor’s degree, completed or in the final year'], ['Marks', '50%. SC, ST and PwD: 45%']], year: '2026', source: 'iimcat.ac.in' },
  'IIT JAM': { rows: [['Degree', 'A bachelor’s degree. The subjects needed depend on the M.Sc course and institute'], ['Age', 'No age limit']], year: '2026', source: 'jam2026.iitb.ac.in' },
  'CSIR-NET': { rows: [['Marks', '55% in the master’s degree. OBC, SC, ST and PwD: 50%'], ['Age', 'For the research fellowship (JRF), up to 30 on 1 December 2026, with up to five years more for OBC, SC and ST. No limit for assistant professor or PhD']], year: 'December 2026', source: 'csirnet.nta.nic.in' },
  'UGC-NET': { rows: [['Marks', '55% in the master’s degree. OBC, SC, ST and PwD: 50%'], ['Four-year degree', 'Can qualify for the research fellowship and PhD. See the bulletin for the marks needed'], ['Age', 'For the research fellowship (JRF), up to 30 on 1 December 2026, with up to five years more for OBC, SC and ST. No limit for assistant professor or PhD']], year: 'December 2026', source: 'ugcnet.nta.nic.in' },
  'NEET-PG': { rows: [['Degree', 'MBBS, with medical registration'], ['Internship', 'One year, completed by the date in the notice']], year: '2026', source: 'natboard.edu.in' },
  'CLAT-PG': { rows: [['Marks', '50% in the LL.B. SC, ST and PwD: 45%'], ['Age', 'No upper limit']], year: '2027', source: 'consortiumofnlus.ac.in' },
};
