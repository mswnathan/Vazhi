// Vazhi — Application checklist
// Shown and printed at #checklist (js/planner.js). General advice for any
// entrance exam or admission; an exam's own notice always comes first.
//   id:   never change it, because a student's ticks are kept under it
//   text: the thing to do; note: a short reason or detail, optional
const CHECKLIST = [
  { title: 'Before you apply', items: [
    { id: 'notice', text: 'Read the full notice on the official website', note: 'Check who can apply, the age limit and the marks needed.' },
    { id: 'dates', text: 'Write down the last date to apply, and plan to finish a week earlier', note: 'Websites get slow on the last day.' },
    { id: 'fee', text: 'Check the fee and how it can be paid', note: 'Ask if your category pays less.' },
    { id: 'contact', text: 'Use a phone number and email you will still have next year', note: 'Admit cards, results and seat offers are sent there.' },
    { id: 'name', text: 'Check that your name and date of birth match on Aadhaar and the Class 10 mark sheet', note: 'Correct a mismatch now. It can take weeks.' },
  ] },
  { title: 'Papers to keep ready', items: [
    { id: 'marks10', text: 'Class 10 mark sheet' },
    { id: 'marks12', text: 'Class 11 and Class 12 mark sheets, or the hall ticket if results are not out' },
    { id: 'id', text: 'Aadhaar card, or the photo identity the notice asks for' },
    { id: 'photo', text: 'A recent passport photo and your signature, scanned', note: 'The notice gives the size and background.' },
    { id: 'community', text: 'Community certificate, if you are applying under a reserved category', note: 'Central exams ask OBC and EWS students for a recent certificate in the central format.' },
    { id: 'income', text: 'Income certificate, for scholarships and fee concessions' },
    { id: 'disability', text: 'Disability certificate, if it applies to you' },
  ] },
  { title: 'Also for Tamil Nadu admissions', items: [
    { id: 'tc', text: 'Transfer certificate and conduct certificate from your school' },
    { id: 'nativity', text: 'Nativity e-certificate, if you studied any of Classes 8 to 12 outside Tamil Nadu' },
    { id: 'first-graduate', text: 'First graduate certificate and joint declaration, if no one in your family has a degree' },
    { id: 'govt-school', text: 'Bonafide certificate, if you studied in a government school from Class 6 to 12', note: 'It is needed for the 7.5% government school quota.' },
  ] },
  { title: 'While filling the form', items: [
    { id: 'self', text: 'Fill it in yourself, or sit beside the person who does' },
    { id: 'category', text: 'Check your category, exam city and course choices before you submit', note: 'Some of these cannot be changed later.' },
    { id: 'password', text: 'Keep your application number and password somewhere safe', note: 'Do not share the password or a one-time code.' },
    { id: 'receipt', text: 'Save the confirmation page and the payment receipt' },
  ] },
  { title: 'After you apply', items: [
    { id: 'correction', text: 'Look for the correction window, and fix any mistake then' },
    { id: 'admit', text: 'Download the admit card and check the date, time and centre' },
    { id: 'route', text: 'Work out how you will reach the centre' },
    { id: 'result', text: 'Note the result date and when counselling registration opens', note: 'For many exams, a good rank gives no seat unless you register for counselling.' },
  ] },
  { title: 'Counselling and joining', items: [
    { id: 'choices', text: 'List colleges in the order you really want them', note: 'Put the one you want most first.' },
    { id: 'originals', text: 'Keep the original papers and three sets of copies ready' },
    { id: 'total-fee', text: 'Ask the college for the full yearly fee, with hostel and food' },
    { id: 'refund', text: 'Read the refund rule before you pay to hold a seat' },
  ] },
];
