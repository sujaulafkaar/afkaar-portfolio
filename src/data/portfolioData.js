export const PERSONAL_INFO = {
  fullName: 'Afkaar Kifayathulla',
  shortName: 'Afkaar K.',
  monogram: 'AK',
  title: 'Full Stack Developer',
  tagline: 'Building modern web applications and turning ideas into practical digital solutions.',
  location: 'Sri Lanka',
  email: 'afkaarkifayathulla@gmail.com',
  linkedin: 'https://www.linkedin.com/in/afkaar-kifayathulla-43b36832b',
  github: 'https://github.com/sujaulafkaar',
  cvFile: '/Afkaar-Kifayathulla-CV.pdf',
  cvDownloadName: 'Afkaar-Kifayathulla-CV.pdf',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_CONTENT = {
  eyebrow: 'About Me',
  headline: 'Engineering structured, dependable web software from database to interface.',
  paragraphs: [
    'I am a Full Stack Developer based in Sri Lanka and a graduate of the Higher National Diploma in Information Technology (HNDIT) at ATI/SLIATE Sammanthurai (2024–2026). My academic foundation and hands-on development work center on designing clean, maintainable applications that solve real operational problems.',
    'Currently, I am gaining industry experience as a Software Developer Intern at Brainiacs Pvt Ltd. (September 2026 – March 2027), working across modern web application stacks. I enjoy translating practical requirements into responsive React interfaces, structured RESTful backends with Node.js and Express.js, and well-normalized relational schemas using MySQL and SQLite.',
    'With a methodical approach to problem-solving and a commitment to continuous learning, I focus on writing clear code, building predictable user workflows, and steadily deepening my engineering craft across every project.',
  ],
  pillars: [
    {
      title: 'Full-Stack Web Engineering',
      description: 'End-to-end application development pairing React user interfaces with Node.js and Express.js services.',
    },
    {
      title: 'Relational Database Design',
      description: 'Structured data modeling, query reliability, and record integrity using MySQL and SQLite.',
    },
    {
      title: 'Analytical Problem-Solving',
      description: 'Breaking complex workflows—like enrolment, census verification, and record tracking—into clean modules.',
    },
    {
      title: 'Continuous Learning',
      description: 'Building on my completed HNDIT qualification through ongoing industry internship practice.',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    label: 'Frontend',
    subtitle: 'Interfaces, styling systems, and interactive client architecture',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    label: 'Backend',
    subtitle: 'Application servers, API contracts, and real-time event channels',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'Socket.IO'],
  },
  {
    id: 'database',
    label: 'Database',
    subtitle: 'Structured relational storage and reliable record management',
    skills: ['MySQL', 'SQLite'],
  },
  {
    id: 'tools',
    label: 'Tools',
    subtitle: 'Version control, build tooling, and daily engineering environment',
    skills: ['Git', 'GitHub', 'VS Code', 'Vite'],
  },
];

export const EXPERIENCE_ITEMS = [
  {
    id: 'brainiacs-intern',
    role: 'Software Developer Intern',
    company: 'Brainiacs Pvt Ltd.',
    period: '21 September 2026 – 21 March 2027',
    shortPeriod: 'September 2026 – March 2027',
    status: 'Ongoing Internship',
    isOngoing: true,
    location: 'Sri Lanka',
    summary:
      'Currently completing an industry software development internship focused on full-stack web application engineering and practical software delivery.',
    confirmedScope: [
      'Participating in active software development workflows within an engineering team.',
      'Applying React, Node.js, Express.js, and relational database concepts in a real-world environment.',
      'Scheduled 6-month internship term running through 21 March 2027.',
    ],
  },
];

export const EDUCATION_ITEMS = [
  {
    id: 'hndit-sliate',
    qualification: 'Higher National Diploma in Information Technology (HNDIT)',
    institution: 'ATI / SLIATE Sammanthurai',
    period: '2024 – 2026',
    status: 'Completed',
    location: 'Sammanthurai, Sri Lanka',
    summary:
      'Completed formal higher national training in software engineering, web technologies, database management systems, and practical information technology project delivery.',
    focusAreas: [
      'Web Application Development',
      'Database Management Systems',
      'Software Engineering Fundamentals',
      'Academic System Implementation',
    ],
  },
];

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full Stack Platforms' },
  { id: 'realtime', label: 'Real-Time & Portals' },
  { id: 'academic', label: 'Academic Systems' },
];

export const PROJECTS = [
  {
    id: 'brainiacs-campus',
    number: '01',
    title: 'Brainiacs Campus',
    category: 'Campus Learning Management Platform',
    filterTags: ['all', 'fullstack', 'realtime'],
    summary:
      'A comprehensive campus learning management platform designed to unify student enrolment, role-based portals, payment management, academic workflows, and student dashboards.',
    features: [
      'Student enrolment and onboarding workflows',
      'Role-based portals for distinct campus user groups',
      'Payment management and financial record tracking',
      'Academic management across courses and schedules',
      'Dedicated student dashboards for daily academic access',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MySQL', 'Socket.IO'],
    architectureNote:
      'Client-server architecture combining a React frontend with an Express.js REST API, Socket.IO real-time communication, and a MySQL relational database.',
    repositoryStatus: 'Private / Institutional Codebase',
  },
  {
    id: 'pallivaasal-census',
    number: '02',
    title: 'Pallivaasal Census System',
    category: 'Digital Mosque Family Census Application',
    filterTags: ['all', 'fullstack'],
    summary:
      'A digital mosque family census management application built to streamline household registration, member records, verification, document scans, and administrative reporting.',
    features: [
      'Structured family registration and household profiles',
      'Family member management and relationship records',
      'Record verification workflow for administrative accuracy',
      'Document and scan management attached to family records',
      'Reporting tools for community census summaries',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'SQLite'],
    architectureNote:
      'Full-stack React and Express.js application backed by an embedded SQLite database for reliable local-first census record storage and reporting.',
    repositoryStatus: 'Private / Community Deployment',
  },
  {
    id: 'library-management',
    number: '03',
    title: 'Library Management System',
    category: 'Academic Web Application',
    filterTags: ['all', 'academic'],
    summary:
      'An academic web application focused on structured library records and book management, supporting organized catalog tracking and lending record administration.',
    features: [
      'Organized book catalog and inventory records',
      'Structured library record keeping and lookup',
      'Clean administrative workflows for academic use',
    ],
    technologies: ['Academic Web Application'],
    architectureNote:
      'Developed as a focused academic software project emphasizing clear record organization and straightforward usability.',
    repositoryStatus: 'Academic Project',
  },
];

export const CERTIFICATIONS_INFO = {
  eyebrow: 'Certifications & Credentials',
  headline: 'Verified Academic & Professional Credentials',
  noticeTitle: 'Additional Industry Certifications Pending Verification',
  noticeDescription:
    'In keeping with strict accuracy, no unverified or placeholder certificates are listed here. Verified technical certifications will be published in this section as they are completed and formally issued.',
  verifiedMilestones: [
    {
      title: 'Higher National Diploma in Information Technology (HNDIT)',
      issuer: 'ATI / SLIATE Sammanthurai',
      period: '2024 – 2026',
      status: 'Completed',
    },
    {
      title: 'Software Developer Internship',
      issuer: 'Brainiacs Pvt Ltd.',
      period: '21 September 2026 – 21 March 2027',
      status: 'In Progress',
    },
  ],
};
