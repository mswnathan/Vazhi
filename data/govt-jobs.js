// Vazhi — Government job exams
// Shown on #govt-jobs and #job/<id>, and in the month view (js/planner.js).
// Only facts read in the official notice or calendar go here; name the notice
// they came from. Pay, vacancies and cut-offs change each time, so leave them out.
//   after:         'Class 10' | 'Class 12' | 'Degree' — the least schooling needed for the main posts
//   group:         heading on the list page: 'Tamil Nadu' | 'Central government' | 'Railways' | 'Banks' | 'Armed forces' | 'Teaching'
//   qualification, age, posts, selection: one plain sentence each; '' if not confirmed
//   timeline:      [{cycle, apply, test}] month strings, as in data/exams.js. Omit if there is no pattern
//   timelineNote:  where those months come from
//   dates:         [{label, date, tentative}] known dates; past ones hide themselves
//   see:           [label, address] of a fuller page on this site, optional
//   notice:        the notice or calendar these facts were read in
const GOVT_JOBS = [
  // ── Tamil Nadu ──
  {
    id: 'tnpsc-group-4', name: 'TNPSC Group 4', full: 'Combined Civil Services Examination IV', body: 'Tamil Nadu Public Service Commission',
    after: 'Class 10', group: 'Tamil Nadu', state: 'Tamil Nadu',
    posts: 'Village Administrative Officer, Junior Assistant, Bill Collector, Typist, Steno Typist, Forest Watcher and similar posts.',
    qualification: 'A pass in Class 10 (SSLC) for most posts. Typist and Steno Typist need typing or shorthand certificates, and a few posts need a degree.',
    age: 'At least 18 for most posts and 21 for Village Administrative Officer, on 1 July of the year. The upper limit depends on the post and community, and was revised in October 2026.',
    selection: 'One written examination, with a qualifying Tamil paper. Forest posts also have a physical test.',
    timeline: [{ cycle: '', apply: 'Sep–Oct', test: 'Dec' }],
    timelineNote: 'Based on the Commission’s 2027 planner. In the last cycle, applications ran from October to November 2026 for an examination in January 2027.',
    dates: [{ label: 'Examination, for those who applied in 2026', date: '2027-01-10' }, { label: 'Next notice', date: '2027-09-22', tentative: true }, { label: 'Next examination', date: '2027-12-11', tentative: true }],
    website: 'tnpsc.gov.in', notice: 'Notification 11/2026 and the 2027 annual planner',
  },
  {
    id: 'tnusrb-constable', name: 'Tamil Nadu Police Constable', full: 'Common recruitment: Grade II Police Constable, Jail Warder and Fireman', body: 'Tamil Nadu Uniformed Services Recruitment Board',
    after: 'Class 10', group: 'Tamil Nadu', state: 'Tamil Nadu',
    posts: 'Grade II Police Constable, Jail Warder and Fireman.',
    qualification: 'A pass in Class 10.',
    age: '18 to 26 on 1 July of the notice year. Up to 28 for BC, BC (Muslim), MBC and DNC, and up to 31 for SC, SC(A) and ST.',
    selection: 'A written examination, physical tests and special marks. There are height standards for men and women.',
    website: 'tnusrb.tn.gov.in', notice: 'The Board’s eligibility page, read in December 2026',
  },
  {
    id: 'tnpsc-group-2', name: 'TNPSC Group 2 and 2A', full: 'Combined Civil Services Examination II', body: 'Tamil Nadu Public Service Commission',
    after: 'Degree', group: 'Tamil Nadu', state: 'Tamil Nadu',
    posts: 'Deputy Commercial Tax Officer, Sub Registrar Grade II, Probation Officer, Assistant and other posts in state departments.',
    qualification: 'A degree. Some posts ask for a particular subject.',
    age: 'At least 18 for most posts, on 1 July of the year. The upper limit is 32 for most posts. Most posts have no upper limit for SC, SC(A), ST, MBC, DNC, BC and BCM candidates.',
    selection: 'A preliminary examination, then a main examination.',
    timeline: [{ cycle: '', apply: 'Oct–Nov', test: 'Jan' }],
    timelineNote: 'Based on the Commission’s 2027 planner. The 2026 notice came out in August.',
    dates: [{ label: 'Next notice', date: '2027-10-20', tentative: true }, { label: 'Next preliminary examination', date: '2028-01-08', tentative: true }],
    website: 'tnpsc.gov.in', notice: 'Notification 07/2026 and the 2027 annual planner',
  },
  {
    id: 'tnpsc-group-1', name: 'TNPSC Group 1', full: 'Combined Civil Services Examination I', body: 'Tamil Nadu Public Service Commission',
    after: 'Degree', group: 'Tamil Nadu', state: 'Tamil Nadu',
    posts: 'Deputy Collector, Assistant Commissioner (Commercial Taxes), Deputy Registrar of Co-operative Societies, District Registrar and other senior state posts.',
    qualification: 'Any recognised degree. Some posts ask for more.',
    age: '21 to 34 on 1 July of the year. Up to 39 for SC, SC(A), ST, MBC, DNC, BC and BCM candidates.',
    selection: 'A preliminary examination, a main examination and an interview.',
    timeline: [{ cycle: '', apply: 'Jul–Aug', test: 'Oct' }],
    timelineNote: 'Based on the Commission’s 2027 planner. The 2026 notice came out in June.',
    dates: [{ label: 'Next notice', date: '2027-07-14', tentative: true }, { label: 'Next preliminary examination', date: '2027-10-03', tentative: true }],
    website: 'tnpsc.gov.in', notice: 'Notification 05/2026 and the 2027 annual planner',
  },
  {
    id: 'tnusrb-si', name: 'Tamil Nadu Police Sub-Inspector', full: 'Joint recruitment: Sub-Inspector of Police and Station Officer', body: 'Tamil Nadu Uniformed Services Recruitment Board',
    after: 'Degree', group: 'Tamil Nadu', state: 'Tamil Nadu',
    posts: 'Sub-Inspector of Police, and Station Officer in the Fire and Rescue Services.',
    qualification: 'Any recognised bachelor’s degree.',
    age: '20 to 30 on 1 July of the notice year. Reserved categories have higher limits.',
    selection: '',
    website: 'tnusrb.tn.gov.in', notice: 'The Board’s eligibility page, read in December 2026',
  },

  // ── Central government ──
  {
    id: 'ssc-chsl', name: 'SSC CHSL', full: 'Combined Higher Secondary Level Examination', body: 'Staff Selection Commission',
    after: 'Class 12', group: 'Central government',
    posts: 'Lower Division Clerk, Junior Secretariat Assistant and Data Entry Operator in central government offices.',
    qualification: 'A pass in Class 12 in any stream. Data Entry Operator posts in a few ministries need the Science stream with Maths.',
    age: '18 to 27 on the date in the notice. OBC, SC, ST and PwD candidates have higher limits.',
    selection: 'Two computer-based examinations, Tier 1 and Tier 2.',
    timeline: [{ cycle: '', apply: 'Sep–Oct', test: '' }],
    timelineNote: 'Applications for 2026 ran from 7 September to 7 October, later than the Commission’s calendar had planned.',
    website: 'ssc.gov.in', notice: 'CHSL 2026 notice', see: ['SSC exams after a degree', 'pathway/ssc'],
  },
  {
    id: 'ssc-stenographer', name: 'SSC Stenographer', full: 'Stenographer Grade C and D Examination', body: 'Staff Selection Commission',
    after: 'Class 12', group: 'Central government',
    posts: 'Stenographer Grade C and Grade D.',
    qualification: 'A pass in Class 12 in any stream, and shorthand: 100 words a minute for Grade C, 80 for Grade D.',
    age: 'Grade C: 18 to 30. Grade D: 18 to 27. OBC, SC, ST and PwD candidates have higher limits.',
    selection: 'A computer-based examination, then a shorthand skill test.',
    timeline: [{ cycle: '', apply: 'Apr–May', test: 'Sep' }],
    timelineNote: 'Based on the 2026 cycle.',
    website: 'ssc.gov.in', notice: 'Stenographer 2026 notice',
  },
  {
    id: 'ssc-mts', name: 'SSC MTS and Havaldar', full: 'Multi-Tasking (Non-Technical) Staff and Havaldar Examination', body: 'Staff Selection Commission',
    after: 'Class 10', group: 'Central government',
    posts: 'Multi-Tasking Staff in central offices, and Havaldar in the customs and narcotics departments.',
    qualification: 'A pass in Class 10.',
    age: '18 to 25 for most posts, and 18 to 27 for Havaldar and a few others. OBC, SC, ST and PwD candidates have higher limits.',
    selection: 'A computer-based examination. Havaldar posts also have a physical test.',
    timeline: [{ cycle: '', apply: 'Jun–Jul', test: 'Sep–Nov' }],
    timelineNote: 'Based on the Commission’s 2026-27 calendar.',
    website: 'ssc.gov.in', notice: 'MTS 2025 notice and the 2026-27 calendar',
  },
  {
    id: 'ssc-gd', name: 'SSC GD Constable', full: 'Constable (General Duty) Examination', body: 'Staff Selection Commission',
    after: 'Class 10', group: 'Central government',
    posts: 'Constable in the BSF, CISF, CRPF, ITBP, SSB and SSF, and Rifleman in the Assam Rifles.',
    qualification: 'A pass in Class 10.',
    age: '18 to 23 on the date in the notice. OBC candidates have three years more, SC and ST five.',
    selection: 'A computer-based examination, physical tests and a medical examination.',
    timeline: [{ cycle: '', apply: 'Sep–Oct', test: 'Jan–Mar' }],
    timelineNote: 'Based on the Commission’s 2026-27 calendar. The notice before that came out in December.',
    website: 'ssc.gov.in', notice: 'GD Constable 2026 notice and the 2026-27 calendar',
  },
  {
    id: 'ssc-cgl', name: 'SSC CGL', full: 'Combined Graduate Level Examination', body: 'Staff Selection Commission',
    after: 'Degree', group: 'Central government',
    posts: 'Assistant Section Officer, Inspector, Auditor, Accountant and similar posts in central departments.',
    qualification: 'Any bachelor’s degree for most posts. A few ask for Statistics or another subject.',
    age: '18 to 27 or 18 to 30 for most posts, depending on the post. OBC, SC, ST and PwD candidates have higher limits.',
    selection: 'Two computer-based examinations, Tier 1 and Tier 2.',
    timeline: [{ cycle: '', apply: 'May–Jun', test: 'Aug–Sep' }],
    timelineNote: 'Based on the 2026 cycle.',
    website: 'ssc.gov.in', notice: 'CGL 2026 notice', see: ['More about SSC exams', 'pathway/ssc'],
  },

  // ── Railways ──
  {
    id: 'rrb-ntpc-ug', name: 'Railway NTPC, after Class 12', full: 'Non-Technical Popular Categories, undergraduate posts', body: 'Railway Recruitment Boards',
    after: 'Class 12', group: 'Railways',
    posts: 'Junior Clerk cum Typist, Trains Clerk and similar posts.',
    qualification: 'A pass in Class 12. Some posts ask for minimum marks or typing, so read the post table in the notice.',
    age: 'From 18. The upper limit is given in the notice for each post.',
    selection: 'Two computer-based examinations. Typist posts also have a typing test.',
    timelineNote: 'There is no fixed month. The last notice came out in October 2025, with the first examination in May and June 2026.',
    website: 'rrbchennai.gov.in', notice: 'CEN 07/2025 and its corrigendum',
  },
  {
    id: 'rrb-alp', name: 'Railway Assistant Loco Pilot', full: 'Assistant Loco Pilot recruitment', body: 'Railway Recruitment Boards',
    after: 'Class 10', group: 'Railways',
    posts: 'Assistant Loco Pilot, the first step to driving trains.',
    qualification: 'A pass in Class 10 and an ITI certificate in a listed trade, such as Fitter, Electrician or Diesel Mechanic. The notice lists any other routes.',
    age: '18 to 30 on 1 July 2026. SC and ST candidates have five years more.',
    selection: 'Computer-based examinations and strict medical and eyesight standards.',
    timelineNote: 'There is no fixed month. Watch the Railway Recruitment Board website.',
    website: 'rrbchennai.gov.in', notice: 'CEN 01/2026',
  },
  {
    id: 'rrb-ntpc-graduate', name: 'Railway NTPC, after a degree', full: 'Non-Technical Popular Categories, graduate posts', body: 'Railway Recruitment Boards',
    after: 'Degree', group: 'Railways',
    posts: 'Graduate posts in stations, trains and offices. The notice lists them.',
    qualification: 'A bachelor’s degree.',
    age: '18 to 33 on 1 January 2027, for the latest notice. Reserved categories have higher limits.',
    selection: 'Computer-based examinations.',
    timelineNote: 'There is no fixed month. Watch the Railway Recruitment Board website.',
    website: 'rrbchennai.gov.in', notice: 'Ministry of Railways release on 3,548 graduate posts',
  },

  // ── Armed forces ──
  {
    id: 'navy-btech', name: 'Indian Navy 10+2 B.Tech entry', full: '10+2 (B.Tech) Cadet Entry Scheme', body: 'Indian Navy',
    after: 'Class 12', group: 'Armed forces',
    posts: 'Permanent officer in the Navy, after a four-year B.Tech at the Naval Academy, Ezhimala.',
    qualification: 'Class 12 with 70% in Physics, Chemistry and Maths, 50% in English in Class 10 or 12, and a JEE Main rank.',
    age: 'Born between 2 January 2008 and 1 July 2010, for the July 2027 course. Unmarried men and women.',
    selection: 'Shortlisting by JEE Main rank, then an SSB interview and a medical examination.',
    dates: [{ label: 'Last date to apply for the July 2027 course', date: '2027-01-11' }],
    website: 'joinindiannavy.gov.in', notice: '10+2 (B.Tech) July 2027 notification', see: ['The course', 'course/indian-navy-b-tech-entry-10-2-cadet'],
  },
  {
    id: 'army-tes', name: 'Army Technical Entry Scheme', full: '10+2 Technical Entry Scheme (TES)', body: 'Indian Army',
    after: 'Class 12', group: 'Armed forces',
    posts: 'Permanent officer in the Army, with an engineering degree.',
    qualification: 'Class 12 with 60% in Physics, Chemistry and Maths, and JEE Main taken that year.',
    age: 'The limits are given as birth dates in each notice. Unmarried men.',
    selection: 'Shortlisting by JEE Main rank, then an SSB interview and a medical examination.',
    website: 'joinindianarmy.nic.in', notice: 'TES 54 and TES 56 notices', see: ['The course', 'course/army-technical-entry-scheme-tes'],
  },
  {
    id: 'cds', name: 'CDS', full: 'Combined Defence Services Examination', body: 'Union Public Service Commission',
    after: 'Degree', group: 'Armed forces',
    posts: 'Officer in the Army, Navy and Air Force.',
    qualification: 'Any degree for the Military Academy and the Officers’ Training Academy. The Naval Academy asks for an engineering degree. The Air Force Academy has its own subject rules.',
    age: 'About 19 to 24 for the Military and Naval Academies, 20 to 24 for the Air Force Academy and 19 to 25 for the Officers’ Training Academy. Unmarried men; women can apply for the Officers’ Training Academy.',
    selection: 'A written examination, an SSB interview and a medical examination.',
    timeline: [{ cycle: 'CDS I', apply: 'Dec', test: 'Apr' }],
    timelineNote: 'The examination is held twice a year. These are the months of CDS I.',
    dates: [{ label: 'CDS I 2027 examination. Applications have closed', date: '2027-04-11' }],
    website: 'upsc.gov.in', notice: 'CDS I 2027 notice',
  },
  {
    id: 'afcat', name: 'AFCAT', full: 'Air Force Common Admission Test', body: 'Indian Air Force',
    after: 'Degree', group: 'Armed forces',
    posts: 'Officer in the flying branch and in the technical and non-technical ground branches.',
    qualification: 'For flying: any degree with 60%, and 50% each in Maths and Physics in Class 12. Ground branches have their own subject rules.',
    age: 'Flying: 20 to 24 when the course starts. Ground branches: 20 to 26.',
    selection: 'A computer-based examination, an interview at a selection board and a medical examination.',
    timeline: [{ cycle: 'First', apply: 'Dec', test: 'Feb' }, { cycle: 'Second', apply: 'Jun', test: 'Aug' }],
    timelineNote: 'The Air Force publishes its notices in June and December.',
    website: 'afcat.cdac.in', notice: 'The Air Force’s AFCAT pages, read in December 2026',
  },

  // ── Banks ──
  {
    id: 'ibps-clerk', name: 'IBPS Clerk', full: 'Customer Service Associate in public sector banks', body: 'Institute of Banking Personnel Selection',
    after: 'Degree', group: 'Banks',
    posts: 'Customer Service Associate (clerk) in the participating public sector banks.',
    qualification: 'Any bachelor’s degree, and the local language of the state you apply to.',
    age: '20 to 28 on the date in the notice. OBC, SC, ST and PwD candidates have higher limits.',
    selection: 'A preliminary and a main online examination, and a local language test.',
    timeline: [{ cycle: '', apply: 'Aug', test: 'Oct–Dec' }],
    timelineNote: 'Based on the 2026 cycle.',
    website: 'ibps.in', notice: 'CRP CSA XVI, 2026', see: ['Bank jobs after a degree', 'pathway/banking'],
  },
  {
    id: 'ibps-po', name: 'IBPS PO', full: 'Probationary Officer and Management Trainee in public sector banks', body: 'Institute of Banking Personnel Selection',
    after: 'Degree', group: 'Banks',
    posts: 'Probationary Officer or Management Trainee in the participating public sector banks.',
    qualification: 'Any bachelor’s degree.',
    age: '20 to 30 on the date in the notice. OBC, SC, ST and PwD candidates have higher limits.',
    selection: 'A preliminary and a main online examination, a personality test and an interview.',
    timeline: [{ cycle: '', apply: 'Jul', test: 'Aug–Oct' }],
    timelineNote: 'Based on the 2026 cycle.',
    website: 'ibps.in', notice: 'CRP PO/MT XVI, 2026', see: ['Bank jobs after a degree', 'pathway/banking'],
  },

  // ── Teaching ──
  {
    id: 'tntet', name: 'TNTET', full: 'Tamil Nadu Teacher Eligibility Test', body: 'Teachers Recruitment Board, Tamil Nadu',
    after: 'Degree', group: 'Teaching', state: 'Tamil Nadu',
    posts: 'A test that Class 1 to 8 teachers must pass. Passing it is not an offer of a job.',
    qualification: 'Paper 1, for Classes 1 to 5: Class 12 with 50% and a Diploma in Elementary Education. Paper 2, for Classes 6 to 8: a degree with 50% and a B.Ed. Final-year students can also apply.',
    age: 'At least 18. There is no upper limit.',
    selection: 'One paper for each level. The notice gives the pass mark for each community.',
    timelineNote: 'There is no fixed month. The Board announces each test.',
    website: 'trb.tn.gov.in', notice: 'Notification 03/2025',
  },
  {
    id: 'ctet', name: 'CTET', full: 'Central Teacher Eligibility Test', body: 'CBSE',
    after: 'Degree', group: 'Teaching',
    posts: 'The test for teaching Classes 1 to 8 in Kendriya Vidyalayas, Navodaya Vidyalayas and other central schools. Passing it is not an offer of a job.',
    qualification: 'Teacher training that meets the national (NCTE) rules for the level you want to teach.',
    age: '',
    selection: 'Paper 1 for Classes 1 to 5 and Paper 2 for Classes 6 to 8. The certificate is valid for life.',
    timelineNote: 'In 2026 the test was held in February and in September.',
    website: 'ctet.nic.in', notice: 'CTET September 2026 bulletin',
  },
];

// Fuller pages that already exist on the site for jobs in this list.
const GOVT_JOBS_ALSO = {
  'Class 12': [
    ['NDA & NA', 'Officer training in the Army, Navy and Air Force', 'exam/nda-na'],
    ['Agniveer', 'Four years in the Army, Navy or Air Force. Some posts need only Class 10', 'exam/agniveer'],
    ['Coast Guard Navik / Yantrik', 'Sailor and technical entry', 'exam/coast-guard-navik-yantrik'],
  ],
  'Degree': [
    ['UPSC Civil Services', 'IAS, IPS, IFS and other central services', 'pathway/upsc'],
    ['Public sector companies through GATE', 'For engineers', 'pathway/psu-gate'],
    ['Insurance', 'Public sector insurance companies', 'pathway/insurance'],
  ],
};
