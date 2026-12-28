// Vazhi — Course fees
// Shown on a course page (js/pages.js). Keys are course address slugs.
// Only figures published by the institute or the admission authority go here,
// with the year they are for. If a fee cannot be confirmed, leave the course out:
// the page then says to ask the college. Hostel and food are not included
// unless the text says so. Review every year with agents/annual-refresh.md.
//   fee:    the range, in one short line
//   detail: what it covers, waivers, whose fee it is
//   year:   the academic year of the figure
//   source: official site, no https://
const COURSE_FEES = {
  // ── Engineering ──
  "b-tech-b-e-iits": { fee: "About ₹2.2 lakh a year", detail: "IIT Bombay’s fee: ₹1,00,000 tuition and ₹8,150 other fees each semester, and ₹16,000 once at admission. SC, ST and PwD students pay no tuition fee.", year: "2026-27", source: "acad.iitb.ac.in" },
  "b-tech-engineering-physics": { fee: "About ₹2.2 lakh a year", detail: "IIT Bombay’s fee: ₹1,00,000 tuition and ₹8,150 other fees each semester, and ₹16,000 once at admission. SC, ST and PwD students pay no tuition fee.", year: "2026-27", source: "acad.iitb.ac.in" },
  "b-tech-b-e-nits-iiits-gftis": { fee: "About ₹1.5 lakh to ₹1.6 lakh a year", detail: "NIT Tiruchirappalli’s fee: ₹62,500 tuition each semester, and ₹27,750 to ₹36,800 other fees each year. ₹35,300 more is paid once at admission. Tuition is fully waived if family income is under ₹1 lakh a year, and two-thirds is waived from ₹1 lakh to ₹5 lakh. SC, ST and PwD students pay no tuition fee. IIITs set their own fees.", year: "2026 admission", source: "nitt.edu" },
  "b-tech-space-science-avionics-iist": { fee: "About ₹1.4 lakh a year", detail: "₹67,950 each semester, of which ₹62,500 is tuition. Tuition is lower if family income is under ₹5 lakh, and nothing if it is under ₹1 lakh. SC, ST and PwD students pay no tuition fee.", year: "2021-22 onwards", source: "iist.ac.in" },
  "b-tech-tamil-nadu-govt-colleges-tnea": { fee: "About ₹30,000 to ₹50,000 a year", detail: "The College of Engineering, Guindy: ₹15,200 each semester for a regular seat and ₹25,000 for a self-supporting seat. ₹9,800 more is paid once at admission, with a refundable deposit. First-graduate and other concessions lower this.", year: "2025-26", source: "annauniv.edu" },
  "b-tech-karnataka-govt-colleges-kcet": { fee: "₹29,985 to ₹47,100 for the year", detail: "Government colleges and aided courses. The lower fee is for branches such as Mechanical and Civil in government colleges. Nothing is payable by SC and ST students whose family income is up to ₹10 lakh.", year: "2026-27, provisional", source: "cetonline.karnataka.gov.in" },

  // ── Medical and health ──
  "mbbs": { fee: "₹18,073 a year in Tamil Nadu’s government colleges", detail: "This is the full yearly total, including ₹6,000 tuition. ESIC Medical College, Chennai charges ₹1 lakh. Government colleges in other states set their own fees.", year: "2026-27", source: "tnmedicalselection.net" },
  "bds-dentistry": { fee: "₹16,073 a year in Tamil Nadu’s government colleges", detail: "This is the full yearly total, including ₹4,000 tuition. Government colleges in other states set their own fees.", year: "2026-27", source: "tnmedicalselection.net" },
  "b-sc-nursing": { fee: "₹3,000 a year tuition in Tamil Nadu’s government colleges", detail: "Special and other fees are extra. JIPMER Puducherry charges a yearly academic fee of ₹1,200.", year: "2026-27", source: "tnmedicalselection.net" },
  "bpt-physiotherapy": { fee: "₹3,000 a year tuition in Tamil Nadu’s government colleges", detail: "Special and other fees are extra. The national disability institutes charge more, about ₹44,000 to ₹61,000 a year.", year: "2026-27", source: "tnmedicalselection.net" },
  "b-sc-optometry": { fee: "₹3,000 a year tuition in Tamil Nadu’s government colleges", detail: "Special and other fees are extra.", year: "2026-27", source: "tnmedicalselection.net" },
  "b-sc-cardiac-perfusion-radiology-technology": { fee: "₹3,000 a year tuition in Tamil Nadu’s government colleges", detail: "Special and other fees are extra.", year: "2026-27", source: "tnmedicalselection.net" },
  "allied-health-sciences-surgical-diagnostic-specialisations": { fee: "₹3,000 a year tuition in Tamil Nadu’s government colleges", detail: "Special and other fees are extra.", year: "2026-27", source: "tnmedicalselection.net" },
  "b-sc-medical-laboratory-technology-bmlt": { fee: "₹3,000 a year tuition in Tamil Nadu’s government colleges", detail: "Special and other fees are extra.", year: "2026-27", source: "tnmedicalselection.net" },
  "b-pharm-pharmacy": { fee: "₹3,000 a year tuition in Tamil Nadu’s government colleges", detail: "Special and other fees are extra.", year: "2026-27", source: "tnmedicalselection.net" },

  // ── Agriculture and animal sciences ──
  "bvsc-ah-veterinary-science": { fee: "About ₹21,000 a year at TANUVAS, plus smaller charges", detail: "In each of the first three years: ₹12,000 tuition, ₹6,000 for internal examinations and practicals, and ₹3,000 for the final examination. The longer fourth year costs more.", year: "2026-27", source: "adm.tanuvas.ac.in" },

  // ── Science ──
  "bs-ms-integrated-5-years-iisers": { fee: "About ₹1.1 lakh a year tuition", detail: "IISER Thiruvananthapuram’s tuition is ₹53,800 each semester. Other fees are extra. SC and ST students pay no tuition fee.", year: "2026", source: "iisertvm.ac.in" },
  "b-sc-research-4-years-iisc-bengaluru": { fee: "₹85,800 a year", detail: "₹80,000 is tuition. SC, ST and PwD students pay ₹5,800 a year. The institute also supports tuition for other reserved-category and EWS students.", year: "2026-27", source: "iisc.ac.in" },
  "integrated-m-sc-niser-um-dae-cebs": { fee: "About ₹53,000 at admission to NISER", detail: "This first payment includes five months of food. Students admitted through NEST can receive a DISHA scholarship of ₹60,000 a year.", year: "2025", source: "niser.ac.in" },
  "b-stat-b-math-isi": { fee: "No tuition fee", detail: "Students receive a monthly stipend of ₹5,000 while their progress is satisfactory.", year: "2026-27", source: "isical.ac.in" },
  "b-sc-hons-physics-maths-cs-cmi": { fee: "₹2.5 lakh a year", detail: "₹1,25,000 each semester. CMI gives a full fee waiver to about 30 to 35 students.", year: "2026", source: "cmi.ac.in" },
  "iit-madras-bs-data-science-online": { fee: "₹3.86 lakh to ₹4.5 lakh for the whole degree", detail: "Fees are paid term by term, only for the courses taken. The foundation level alone costs ₹48,000. Fee waivers depend on family income and category.", year: "January 2026 onwards", source: "study.iitm.ac.in" },
  "b-sc-computer-science-bca-tn-govt-colleges-tngasa": { fee: "About ₹1,000 for the first year", detail: "B.Sc Computer Science at the Government Arts College, Coimbatore is ₹1,040 for a Tamil Nadu student. Self-financing evening courses cost more.", year: "seen December 2026", source: "gacbe.ac.in" },

  // ── Commerce and professional courses ──
  "ca-chartered-accountancy-icai": { fee: "₹9,000 to register for CA Foundation", detail: "Examination fees and the later stages, Intermediate and Final, are paid separately.", year: "2026", source: "icai.org" },
  "cs-cma-company-secretary-cost-accountant": { fee: "₹9,000 to start CS, ₹7,500 to start CMA", detail: "CS: ₹7,500 to register for CSEET and ₹1,500 for the examination, from April 2026. CMA Foundation: ₹6,000 for the course (2024-25 figure) and ₹1,500 for the examination. Later stages are paid separately.", year: "2026", source: "icsi.edu" },
  "b-com-specialisations-tamil-nadu-state-colleges": { fee: "About ₹1,000 to ₹2,100 for the first year", detail: "B.Com at the Government Arts College, Coimbatore, for a Tamil Nadu student. The higher figure includes an optional extra course (CLP).", year: "seen December 2026", source: "gacbe.ac.in" },

  // ── Arts ──
  "ba-humanities-social-sciences-history-polsci-geography-public-admin": { fee: "About ₹1,400 to ₹2,100 for the first year in a Tamil Nadu government college", detail: "B.A. at the Government Arts College, Coimbatore, for a Tamil Nadu student. The higher figure includes an optional extra course (CLP). Central universities set their own fees.", year: "seen December 2026", source: "gacbe.ac.in" },
  "b-a-english-literature-content-writing": { fee: "About ₹1,400 to ₹2,100 for the first year in a Tamil Nadu government college", detail: "B.A. English Literature at the Government Arts College, Coimbatore, for a Tamil Nadu student. The higher figure includes an optional extra course (CLP).", year: "seen December 2026", source: "gacbe.ac.in" },

  // ── Law, management, hotel, design ──
  "ba-llb-bba-llb-national-law-universities": { fee: "About ₹3 lakh to ₹5 lakh for the first year", detail: "NALSAR Hyderabad: ₹3,17,000. NLSIU Bengaluru: about ₹5 lakh, with refundable deposits. What the total covers differs between universities.", year: "2026-27", source: "consortiumofnlus.ac.in" },
  "ipm-iim-indore-5-year-integrated-mba": { fee: "₹6 lakh a year for the first three years", detail: "The last two years are charged at IIM Indore’s MBA (PGP) fee, which is higher.", year: "2026 admission", source: "iimidr.ac.in" },
  "ipm-iim-rohtak-iim-jammu-iim-bodh-gaya": { fee: "About ₹6.2 lakh a year for the first three years at IIM Rohtak", detail: "₹6,22,045 a year. IIM Jammu and IIM Bodh Gaya set their own fees.", year: "2026 admission", source: "iimrohtak.ac.in" },
  "b-sc-hospitality-central-ihms": { fee: "₹3 lakh to ₹5 lakh for the whole course", detail: "This is tuition for all six semesters and differs between institutes. Examination fees are ₹3,000 each semester, and about ₹15,400 is paid once at admission.", year: "2026-27", source: "nchm.gov.in" },
  "b-des-iits-product-ux-communication-design": { fee: "About ₹2.2 lakh a year", detail: "IIT Bombay’s fee: ₹1,00,000 tuition and ₹8,150 other fees each semester, and ₹16,000 once at admission. SC, ST and PwD students pay no tuition fee.", year: "2026-27", source: "acad.iitb.ac.in" },
  "b-des-footwear-fashion-management-fddi": { fee: "About ₹1.8 lakh to ₹2.5 lakh a year", detail: "Noida, Hyderabad and Chennai cost more than the other campuses. The first semester is higher, as it includes registration and a refundable deposit.", year: "2027-28", source: "fddiindia.com" },

  // ── Defence ──
  "indian-navy-b-tech-entry-10-2-cadet": { fee: "No fee", detail: "The Navy pays the whole cost of training, including books. Cadets are also given clothing and food.", year: "July 2027 course", source: "joinindiannavy.gov.in" },
};
