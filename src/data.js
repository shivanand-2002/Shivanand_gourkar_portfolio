export const NAME = 'Shivanand Gourkar';
export const EMAIL = 'shivanandhgourkar@gmail.com';
export const GITHUB = 'https://github.com/shivanand-2002';
export const LINKEDIN = 'https://www.linkedin.com/in/shivanand-gourkar';

export const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'fullstack', label: 'Full-stack' },
  { id: 'java', label: 'Java' },
  { id: 'embedded', label: 'Embedded' },
];

// Replace the GitHub links below with the individual repo URLs when you have them.
export const PROJECTS = [
  {
    id: 'job-tracker',
    cats: ['fullstack'],
    kind: 'MERN stack',
    title: 'AI Job Tracker',
    blurb:
      'Track job applications by status, with search, filters and a stats dashboard. Frontend on Vercel, backend on Render.',
    chips: ['React.js', 'Node.js', 'Express.js', 'MongoDB Atlas', 'JWT', 'Tailwind CSS'],
    points: [
      'JWT authentication with registration, login, password validation and protected API routes using Express middleware.',
      'RESTful APIs with full CRUD for tracking applications by status.',
      'React dashboard with job statistics, search and status filters.',
    ],
    links: [
      { label: 'Live demo', href: 'https://ai-job-tracker-mu.vercel.app/' },
      { label: 'GitHub', href: GITHUB },
    ],
  },
  {
    id: 'library',
    cats: ['fullstack', 'java'],
    kind: 'Java full-stack',
    title: 'Library Management System',
    blurb:
      'Library operations for admins and students: a book catalog, request, issue and return flow, and admin approval.',
    chips: ['Java', 'Spring Boot', 'MySQL', 'Maven', 'Angular.js', 'REST API'],
    points: [
      'Role-based authentication for Admin and Student users.',
      'CRUD for books, request, issue and return workflows, and an admin approval system.',
      'Responsive frontend with book search, request tracking and admin dashboards, connected through RESTful APIs.',
    ],
    links: [{ label: 'GitHub', href: GITHUB }],
  },
  {
    id: 'water-quality',
    cats: ['embedded'],
    kind: 'IoT and embedded',
    title: 'Water Quality Monitoring System',
    blurb:
      'An ESP32 with environmental sensors, programmed in Embedded C, sending live readings to the ThingSpeak cloud.',
    chips: ['ESP32', 'Embedded C', 'IoT sensors', 'ThingSpeak'],
    points: [
      'Built the monitoring system on an ESP32 microcontroller with environmental sensors, programmed in Embedded C.',
      'Transmitted and visualized real-time sensor data on the ThingSpeak cloud platform.',
    ],
    links: [{ label: 'GitHub', href: GITHUB }],
  },
];

export const SKILL_GROUPS = [
  { title: 'Languages', items: ['Java', 'JavaScript', 'SQL', 'C', 'Embedded C'] },
  { title: 'Frontend', items: ['React.js', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS'] },
  { title: 'Backend', items: ['Node.js', 'Express.js', 'JDBC', 'REST APIs', 'JWT authentication', 'MVC'] },
  { title: 'Databases', items: ['MySQL', 'MongoDB', 'MongoDB Atlas'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Vercel', 'Render'] },
  {
    title: 'Practice',
    items: ['OOP', 'CRUD', 'Debugging', 'API testing', 'LLM output evaluation', 'Git workflows'],
  },
  { title: 'Working knowledge', soft: true, items: ['Angular basics', 'Redux', 'Agile and Scrum'] },
];

// Newest first. Each entry needs a different "title".
// To add a school or college name, put it in "where", for example: 'Your College Name, 93.50%'
export const JOURNEY = [
  {
    when: 'Apr 2026 to Jul 2026',
    title: 'AI/LLM Analyst',
    where: 'Innodata',
    details: [
      'Evaluated AI/LLM-generated outputs against predefined correctness, consistency and quality criteria.',
      'Designed and ran edge-case tests to find inconsistencies, hallucinations and model failures.',
      'Documented defects with structured reproduction details and shared findings with engineering teams.',
      'Analyzed recurring failure patterns and gave actionable feedback to improve output quality and reliability.',
    ],
  },
  { when: '2025 to 2026', title: 'Java Full Stack certification', where: 'Seed Infotech' },
  {
    when: '2021 to 2025',
    title: 'B.E. in Electronics and Computer Engineering',
    where: 'PES Modern College of Engineering, CGPA 7.11',
  },
  {
    when: 'Oct 2023 to Jan 2024',
    title: 'Web Development Intern',
    where: 'InternshipStudio',
    details: [
      'Built responsive UI components with Angular, HTML, CSS, JavaScript and Bootstrap.',
      'Used Angular components, data binding, directives, routing and forms, and added basic form validation.',
      'Fixed UI issues and used Git and GitHub for version control.',
    ],
  },
  { when: '2023', title: 'Java Training', where: 'IIT Bombay' },
  { when: '2021', title: 'HSC (Class 12)', where: '93.50%' },
  { when: '2019', title: 'SSC (Class 10)', where: '86.80%' },
];
