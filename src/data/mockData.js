// ---------------------------------------------------------------------------
// Brainbridge – all mock data for the prototype lives in this file.
// Nothing here is real: names, grades and prices are illustrative only.
// ---------------------------------------------------------------------------

export const PRICING = {
  serviceFee: 0.75, // per booking, keeps the platform running
  subsidyPerHour: 2.5, // TU/e subsidy for first-year students (pilot)
  tutorPayoutPerHour: 14, // what a tutor earns per hour taught
  creditsPerHour: 1, // 1 hour taught = 1 tutoring credit = 1 hour of help
  commercialRange: '€35–€50', // typical commercial tutoring price per hour
}

export const DEPARTMENTS = [
  'Mathematics & Computer Science',
  'Electrical Engineering',
  'Mechanical Engineering',
  'Applied Physics & Science Education',
  'Industrial Engineering & Innovation Sciences',
  'Built Environment',
  'Chemical Engineering & Chemistry',
]

export const COURSES = [
  { code: '2WBB0', name: 'Calculus', department: 'Mathematics & Computer Science', ects: 5, quarter: 'Q1', level: 'Year 1', difficulty: 'Hard', students: 1840 },
  { code: '2DBI00', name: 'Linear Algebra and Applications', department: 'Mathematics & Computer Science', ects: 5, quarter: 'Q2', level: 'Year 1', difficulty: 'Hard', students: 1320 },
  { code: '2IP90', name: 'Programming', department: 'Mathematics & Computer Science', ects: 5, quarter: 'Q1', level: 'Year 1', difficulty: 'Medium', students: 640 },
  { code: '2IT80', name: 'Discrete Structures', department: 'Mathematics & Computer Science', ects: 5, quarter: 'Q2', level: 'Year 1', difficulty: 'Hard', students: 410 },
  { code: '2IL50', name: 'Data Structures', department: 'Mathematics & Computer Science', ects: 5, quarter: 'Q3', level: 'Year 1', difficulty: 'Medium', students: 380 },
  { code: '2DD60', name: 'Statistics for Engineers', department: 'Mathematics & Computer Science', ects: 5, quarter: 'Q3', level: 'Year 2', difficulty: 'Medium', students: 960 },
  { code: '5EIA0', name: 'Electronic Circuits 1', department: 'Electrical Engineering', ects: 5, quarter: 'Q2', level: 'Year 1', difficulty: 'Hard', students: 290 },
  { code: '5ESA0', name: 'Signals and Systems', department: 'Electrical Engineering', ects: 5, quarter: 'Q3', level: 'Year 2', difficulty: 'Hard', students: 270 },
  { code: '4WBB0', name: 'Mechanics and Dynamics', department: 'Mechanical Engineering', ects: 5, quarter: 'Q1', level: 'Year 1', difficulty: 'Hard', students: 520 },
  { code: '4EB00', name: 'Thermodynamics', department: 'Mechanical Engineering', ects: 5, quarter: 'Q2', level: 'Year 1', difficulty: 'Medium', students: 480 },
  { code: '3NAB0', name: 'Applied Physical Sciences', department: 'Applied Physics & Science Education', ects: 5, quarter: 'Q1', level: 'Year 1', difficulty: 'Medium', students: 1100 },
  { code: '1ZV20', name: 'Supply Chain Management', department: 'Industrial Engineering & Innovation Sciences', ects: 5, quarter: 'Q3', level: 'Year 2', difficulty: 'Easy', students: 350 },
  { code: '0HV10', name: 'Introduction to Psychology & Technology', department: 'Industrial Engineering & Innovation Sciences', ects: 5, quarter: 'Q1', level: 'Year 1', difficulty: 'Easy', students: 300 },
  { code: '7XB00', name: 'Building Physics', department: 'Built Environment', ects: 5, quarter: 'Q2', level: 'Year 2', difficulty: 'Medium', students: 310 },
  { code: '6BER00', name: 'Organic Chemistry', department: 'Chemical Engineering & Chemistry', ects: 5, quarter: 'Q2', level: 'Year 1', difficulty: 'Hard', students: 260 },
]

export const STUDY_ROOMS = [
  { id: 'online', name: 'Online (Teams / Zoom)', building: 'Online', capacity: null, features: ['Screen sharing', 'Shared whiteboard'] },
  { id: 'mf', name: 'MetaForum – Study room 4.112', building: 'MetaForum', capacity: 4, features: ['Whiteboard', 'Screen'] },
  { id: 'atlas', name: 'Atlas – Study room 2.215', building: 'Atlas', capacity: 6, features: ['Whiteboard', 'Quiet floor'] },
  { id: 'flux', name: 'Flux – Group room 1.08', building: 'Flux', capacity: 4, features: ['Whiteboard', 'Screen'] },
  { id: 'neuron', name: 'Neuron – Study booth 0.311', building: 'Neuron', capacity: 2, features: ['Quiet booth'] },
  { id: 'library', name: 'Library – Silent study pod', building: 'MetaForum', capacity: 2, features: ['Near library desk'] },
]

// The demo "next week": Monday 7 – Sunday 13 December 2026.
export const WEEK = [
  { key: 'Mon', label: 'Monday', date: '2026-12-07' },
  { key: 'Tue', label: 'Tuesday', date: '2026-12-08' },
  { key: 'Wed', label: 'Wednesday', date: '2026-12-09' },
  { key: 'Thu', label: 'Thursday', date: '2026-12-10' },
  { key: 'Fri', label: 'Friday', date: '2026-12-11' },
  { key: 'Sat', label: 'Saturday', date: '2026-12-12' },
  { key: 'Sun', label: 'Sunday', date: '2026-12-13' },
]

export const PARTS_OF_DAY = [
  { key: 'morning', label: 'Morning', range: '08:00–12:00' },
  { key: 'afternoon', label: 'Afternoon', range: '12:00–17:00' },
  { key: 'evening', label: 'Evening', range: '17:00–22:00' },
]

export function partOfDay(time) {
  const h = parseInt(time.slice(0, 2), 10)
  if (h < 12) return 'morning'
  if (h < 17) return 'afternoon'
  return 'evening'
}

const AVATAR_COLORS = ['bg-indigo-500', 'bg-emerald-500', 'bg-rose-500', 'bg-amber-500', 'bg-sky-500', 'bg-violet-500', 'bg-teal-500', 'bg-fuchsia-500']

// availability: day key -> list of start times (sessions are 1 hour by default)
export const TUTORS = [
  {
    id: 't1', name: 'Sanne de Vries', program: 'BSc Applied Mathematics', year: 3, rating: 4.9, reviews: 47, rate: 13.5,
    courses: [{ code: '2WBB0', grade: 9.5 }, { code: '2DBI00', grade: 9.0 }, { code: '2DD60', grade: 8.5 }],
    languages: ['Dutch', 'English'], sessionsGiven: 62,
    bio: 'I love explaining epsilon-delta proofs until they finally click. Patient, structured and lots of practice exams.',
    availability: { Mon: ['10:00', '15:00'], Wed: ['13:00', '19:00'], Thu: ['09:00'], Sat: ['11:00'] },
  },
  {
    id: 't2', name: 'Daan Bakker', program: 'BSc Computer Science & Engineering', year: 2, rating: 4.8, reviews: 31, rate: 12.5,
    courses: [{ code: '2IP90', grade: 9.0 }, { code: '2IL50', grade: 8.5 }, { code: '2IT80', grade: 8.0 }],
    languages: ['Dutch', 'English'], sessionsGiven: 38,
    bio: 'Java and algorithms nerd. I help you debug your own code instead of just giving answers.',
    availability: { Tue: ['16:00', '19:00', '20:00'], Thu: ['18:00'], Sun: ['14:00', '15:00'] },
  },
  {
    id: 't3', name: 'Priya Raman', program: 'MSc Data Science & AI', year: 1, rating: 5.0, reviews: 22, rate: 15,
    courses: [{ code: '2DD60', grade: 9.5 }, { code: '2DBI00', grade: 9.5 }, { code: '2WBB0', grade: 9.0 }],
    languages: ['English'], sessionsGiven: 25,
    bio: 'International student, former TA. I focus on intuition first, formulas second.',
    availability: { Mon: ['18:00', '19:00'], Wed: ['18:00'], Fri: ['10:00', '11:00'] },
  },
  {
    id: 't4', name: 'Thijs Janssen', program: 'BSc Mechanical Engineering', year: 3, rating: 4.7, reviews: 40, rate: 12,
    courses: [{ code: '4WBB0', grade: 8.5 }, { code: '4EB00', grade: 9.0 }, { code: '3NAB0', grade: 8.0 }],
    languages: ['Dutch', 'English'], sessionsGiven: 51,
    bio: 'Free-body diagrams are my love language. Bring your homework, we solve it together.',
    availability: { Mon: ['13:00'], Tue: ['09:00', '10:00'], Thu: ['14:00', '15:00'], Fri: ['13:00'] },
  },
  {
    id: 't5', name: 'Lotte Visser', program: 'BSc Electrical Engineering', year: 3, rating: 4.9, reviews: 28, rate: 14,
    courses: [{ code: '5EIA0', grade: 9.0 }, { code: '5ESA0', grade: 8.5 }, { code: '2WBB0', grade: 8.0 }],
    languages: ['Dutch', 'English'], sessionsGiven: 33,
    bio: 'Circuits looked like spaghetti to me in year 1 too. I know exactly where people get stuck.',
    availability: { Tue: ['11:00', '14:00'], Wed: ['10:00'], Sat: ['10:00', '11:00'] },
  },
  {
    id: 't6', name: 'Mehmet Yilmaz', program: 'BSc Industrial Engineering', year: 2, rating: 4.6, reviews: 17, rate: 11,
    courses: [{ code: '1ZV20', grade: 9.0 }, { code: '0HV10', grade: 8.5 }, { code: '2DD60', grade: 8.0 }],
    languages: ['Dutch', 'English', 'Turkish'], sessionsGiven: 19,
    bio: 'Practical and to the point. Great at turning lecture slides into a clear summary.',
    availability: { Mon: ['09:00', '16:00'], Wed: ['15:00', '16:00'], Thu: ['19:00'] },
  },
  {
    id: 't7', name: 'Emma Hendriks', program: 'BSc Architecture, Urbanism & Building Sciences', year: 3, rating: 4.8, reviews: 14, rate: 12.5,
    courses: [{ code: '7XB00', grade: 9.0 }, { code: '3NAB0', grade: 8.5 }],
    languages: ['Dutch', 'English'], sessionsGiven: 16,
    bio: 'Building physics is easier with sketches. I bring lots of them.',
    availability: { Tue: ['13:00'], Thu: ['10:00', '11:00'], Sun: ['16:00'] },
  },
  {
    id: 't8', name: 'Lucas Chen', program: 'BSc Chemical Engineering', year: 2, rating: 4.7, reviews: 12, rate: 13,
    courses: [{ code: '6BER00', grade: 9.0 }, { code: '3NAB0', grade: 8.0 }, { code: '2WBB0', grade: 8.0 }],
    languages: ['English'], sessionsGiven: 14,
    bio: 'Reaction mechanisms step by step, with colourful arrows. Exam-focused.',
    availability: { Mon: ['19:00', '20:00'], Wed: ['19:00'], Fri: ['15:00'] },
  },
  {
    id: 't9', name: 'Noor El Amrani', program: 'BSc Computer Science & Engineering', year: 3, rating: 4.9, reviews: 36, rate: 14,
    courses: [{ code: '2IT80', grade: 9.5 }, { code: '2IL50', grade: 9.0 }, { code: '2DBI00', grade: 8.5 }],
    languages: ['Dutch', 'English', 'Arabic'], sessionsGiven: 44,
    bio: 'Proofs by induction, graph theory and big-O: I make them feel like puzzles, not punishment.',
    availability: { Mon: ['11:00'], Tue: ['15:00'], Thu: ['13:00', '16:00'], Sat: ['13:00'] },
  },
  {
    id: 't10', name: 'Jesse van Dijk', program: 'BSc Applied Physics', year: 2, rating: 4.5, reviews: 9, rate: 10.5,
    courses: [{ code: '3NAB0', grade: 9.0 }, { code: '2WBB0', grade: 8.5 }, { code: '4WBB0', grade: 8.0 }],
    languages: ['Dutch'], sessionsGiven: 10,
    bio: 'New on Brainbridge, so my rates are low. Happy to help with any first-year physics.',
    availability: { Tue: ['18:00', '19:00'], Fri: ['09:00', '14:00'], Sun: ['11:00'] },
  },
  {
    id: 't11', name: 'Sofia Rossi', program: 'MSc Electrical Engineering', year: 1, rating: 4.8, reviews: 20, rate: 15,
    courses: [{ code: '5ESA0', grade: 9.5 }, { code: '5EIA0', grade: 9.0 }, { code: '2DBI00', grade: 8.5 }],
    languages: ['English', 'Italian'], sessionsGiven: 23,
    bio: 'Fourier transforms explained with music examples. Seriously, it works.',
    availability: { Wed: ['11:00', '17:00'], Fri: ['16:00'], Sat: ['14:00'] },
  },
  {
    id: 't12', name: 'Bram Smit', program: 'BSc Mechanical Engineering', year: 3, rating: 4.6, reviews: 25, rate: 11.5,
    courses: [{ code: '4EB00', grade: 8.5 }, { code: '4WBB0', grade: 9.0 }, { code: '2DD60', grade: 8.0 }],
    languages: ['Dutch', 'English'], sessionsGiven: 29,
    bio: 'Thermo tables and Mollier diagrams? Let us make a cheat-sheet together.',
    availability: { Mon: ['14:00'], Wed: ['09:00', '14:00'], Thu: ['20:00'] },
  },
].map((t, i) => ({
  ...t,
  initials: t.name.split(' ').filter((p) => p[0] === p[0].toUpperCase()).map((p) => p[0]).slice(0, 2).join(''),
  color: AVATAR_COLORS[i % AVATAR_COLORS.length],
}))

export const STUDY_PARTNERS = [
  { id: 's1', name: 'Femke Mulder', program: 'BSc Applied Mathematics', year: 1, courses: ['2WBB0', '2DBI00'], style: 'Practice exams together', availability: ['Mon evening', 'Wed afternoon'], location: 'MetaForum', bio: 'Looking for 1–2 people to grind old Calculus exams with before the deadline.' },
  { id: 's2', name: 'Ahmed Hassan', program: 'BSc Computer Science & Engineering', year: 1, courses: ['2IP90', '2IT80', '2WBB0'], style: 'Pair programming', availability: ['Tue evening', 'Thu afternoon'], location: 'Atlas', bio: 'Want someone to pair-program the weekly assignments and keep each other motivated.' },
  { id: 's3', name: 'Julia Kowalska', program: 'BSc Electrical Engineering', year: 1, courses: ['5EIA0', '2WBB0', '2DBI00'], style: 'Weekly study group', availability: ['Mon afternoon', 'Fri morning'], location: 'Flux', bio: 'Starting a small weekly group for Electronic Circuits, everyone welcome.' },
  { id: 's4', name: 'Tim de Boer', program: 'BSc Mechanical Engineering', year: 1, courses: ['4WBB0', '4EB00', '2WBB0'], style: 'Silent co-studying', availability: ['Tue morning', 'Thu morning'], location: 'Library', bio: 'I focus better when someone else is studying too. Pomodoro buddy wanted!' },
  { id: 's5', name: 'Yara Benali', program: 'BSc Data Science', year: 1, courses: ['2DBI00', '2IP90', '2DD60'], style: 'Explaining to each other', availability: ['Wed evening', 'Sun afternoon'], location: 'Online', bio: 'Best way to learn is to teach. Let us take turns explaining topics.' },
  { id: 's6', name: 'Ruben Koster', program: 'BSc Industrial Engineering', year: 2, courses: ['1ZV20', '2DD60'], style: 'Summary sharing', availability: ['Mon morning', 'Thu evening'], location: 'Atlas', bio: 'I make good summaries, looking for someone who makes good practice questions.' },
  { id: 's7', name: 'Hannah Schmidt', program: 'BSc Applied Physics', year: 1, courses: ['3NAB0', '2WBB0', '4WBB0'], style: 'Practice exams together', availability: ['Wed morning', 'Sat afternoon'], location: 'MetaForum', bio: 'German exchange student, would love to study and also meet new people.' },
  { id: 's8', name: 'Milan Peeters', program: 'BSc Computer Science & Engineering', year: 2, courses: ['2IL50', '2IT80'], style: 'Weekly study group', availability: ['Tue afternoon', 'Fri afternoon'], location: 'Neuron', bio: 'Retaking Data Structures. Let us do it properly this time, together.' },
  { id: 's9', name: 'Iris Vermeulen', program: 'BSc Architecture', year: 2, courses: ['7XB00', '3NAB0'], style: 'Explaining to each other', availability: ['Mon afternoon', 'Wed afternoon'], location: 'Flux', bio: 'Building Physics study buddy wanted, I can help with drawings in return.' },
  { id: 's10', name: 'Kevin Osei', program: 'BSc Chemical Engineering', year: 1, courses: ['6BER00', '3NAB0', '2WBB0'], style: 'Silent co-studying', availability: ['Thu evening', 'Sun morning'], location: 'Library', bio: 'Quiet study sessions with a coffee break in between. Organic Chem first.' },
  { id: 's11', name: 'Lisa van Leeuwen', program: 'BSc Electrical Engineering', year: 2, courses: ['5ESA0', '2DD60'], style: 'Practice exams together', availability: ['Tue evening', 'Sat morning'], location: 'Online', bio: 'Signals & Systems exam is coming. Need someone to check my answers with.' },
  { id: 's12', name: 'Oliver Grant', program: 'BSc Psychology & Technology', year: 1, courses: ['0HV10', '2DD60', '2WBB0'], style: 'Weekly study group', availability: ['Wed morning', 'Fri afternoon'], location: 'Atlas', bio: 'New to Eindhoven and would love a regular study group to get to know people.' },
].map((s, i) => ({
  ...s,
  initials: s.name.split(' ').filter((p) => p[0] === p[0].toUpperCase()).map((p) => p[0]).slice(0, 2).join(''),
  color: AVATAR_COLORS[(i + 3) % AVATAR_COLORS.length],
}))

// Sessions that exist before the demo user does anything.
// "learner" sessions are where the demo user is the learner; "tutor" where they teach.
export const INITIAL_LEARNER_SESSIONS = [
  { id: 'ls1', tutorId: 't3', courseCode: '2DBI00', date: '2026-12-03', time: '18:00', duration: 1, roomId: 'online', price: 15.75, status: 'upcoming' },
  { id: 'ls2', tutorId: 't9', courseCode: '2IT80', date: '2026-12-08', time: '15:00', duration: 1.5, roomId: 'atlas', price: 21.75, status: 'upcoming' },
  { id: 'ls3', tutorId: 't1', courseCode: '2WBB0', date: '2026-11-24', time: '10:00', duration: 1, roomId: 'mf', price: 14.25, status: 'past' },
  { id: 'ls4', tutorId: 't2', courseCode: '2IP90', date: '2026-11-18', time: '19:00', duration: 1, roomId: 'online', price: 13.25, status: 'past' },
  { id: 'ls5', tutorId: 't1', courseCode: '2WBB0', date: '2026-11-10', time: '15:00', duration: 2, roomId: 'library', price: 27.75, status: 'past', rating: 5, feedback: 'Sanne explained limits so clearly. Passed my midterm!' },
]

export const INITIAL_TUTOR_SESSIONS = [
  { id: 'ts1', learnerName: 'Femke Mulder', courseCode: '2WBB0', date: '2026-12-02', time: '13:00', duration: 1, roomId: 'mf' },
  { id: 'ts2', learnerName: 'Tim de Boer', courseCode: '2WBB0', date: '2026-12-04', time: '10:00', duration: 1.5, roomId: 'online' },
  { id: 'ts3', learnerName: 'Oliver Grant', courseCode: '2DD60', date: '2026-12-09', time: '16:00', duration: 1, roomId: 'atlas' },
]

// Hours taught per month by the demo tutor (for the earnings chart).
export const TUTOR_HISTORY = [
  { month: 'Jul', hours: 0 },
  { month: 'Aug', hours: 2 },
  { month: 'Sep', hours: 9 },
  { month: 'Oct', hours: 14 },
  { month: 'Nov', hours: 11.5 },
  { month: 'Dec', hours: 2.5 },
]

// The courses the demo tutor is allowed to teach (grade ≥ 8.0).
export const DEMO_TUTOR_COURSES = [
  { code: '2WBB0', grade: 8.5 },
  { code: '2DD60', grade: 8.0 },
]

export const TESTIMONIALS = [
  { quote: 'I went from a 4.8 to a 7.2 on Calculus after five sessions. And it cost me less than one commercial lesson.', name: 'Bas, BSc Mechanical Engineering' },
  { quote: 'Tutoring on Brainbridge pays better than my supermarket job and I keep my own maths sharp.', name: 'Anouk, BSc Applied Mathematics' },
  { quote: 'I found my study group through Brainbridge. We still meet every Thursday in Atlas.', name: 'Rahul, BSc Data Science' },
]

// ---- helpers --------------------------------------------------------------

export const getCourse = (code) => COURSES.find((c) => c.code === code)
export const getTutor = (id) => TUTORS.find((t) => t.id === id)
export const getRoom = (id) => STUDY_ROOMS.find((r) => r.id === id)
export const tutorsForCourse = (code) => TUTORS.filter((t) => t.courses.some((c) => c.code === code))
export const partnersForCourse = (code) => STUDY_PARTNERS.filter((s) => s.courses.includes(code))
export const tutorGrade = (tutor, code) => tutor.courses.find((c) => c.code === code)?.grade

export function tutorSlots(tutor) {
  return WEEK.flatMap((d) =>
    (tutor.availability[d.key] || []).map((time) => ({
      id: `${d.date}T${time}`,
      dayKey: d.key,
      dayLabel: d.label,
      date: d.date,
      time,
      part: partOfDay(time),
    })),
  )
}

export const euro = (n) =>
  new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(n)

export function formatDate(iso) {
  return new Date(iso + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
}

export function endTime(time, duration) {
  const [h, m] = time.split(':').map(Number)
  const total = h * 60 + m + duration * 60
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
}

export function priceFor(tutor, duration, subsidy) {
  const base = tutor.rate * duration
  const discount = subsidy ? PRICING.subsidyPerHour * duration : 0
  return {
    base,
    discount,
    fee: PRICING.serviceFee,
    total: Math.max(0, base - discount + PRICING.serviceFee),
  }
}
