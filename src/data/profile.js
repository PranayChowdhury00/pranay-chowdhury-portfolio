// Single place for personal details. Edit here, not in components.

export const PROFILE = {
  name: 'Pranay Chowdhury',
  role: 'IT Executive',
  tagline: 'IT Executive | Web Development | AI Automation',
  headline: 'Bridging Technology, Operations & Digital Innovation.',
  intro:
    'IT Executive with 1.5+ years of experience in technical operations, student support, documentation management, website development, and AI-powered automation. Passionate about building practical digital solutions and improving everyday workflows through technology.',
  company: 'Ever Education',
  location: 'Dhaka, Bangladesh',
  email: 'pranaychowdhury00@gmail.com',
  whatsappDisplay: '+880 1303 572144',
  whatsappLink: 'https://wa.me/8801303572144',
  linkedin: 'https://www.linkedin.com/in/pranay-chowdhury',
  github: '', // add your GitHub profile URL to show it in the footer/contact
}

// Replace the files in /public/assets with the same names to update these.
export const ASSETS = {
  cvPath: '/assets/pranay-chowdhury-cv.pdf',
  cvFileName: 'Pranay-Chowdhury-CV.pdf',
  photo: {
    webp: '/assets/profile.webp',
    jpg: '/assets/profile.jpg',
    width: 472,
    height: 591,
    alt: 'Portrait of Pranay Chowdhury in a navy suit and striped tie',
  },
}

// Formspree form ID comes from the environment (see README). Not a secret.
export const FORM_ID = import.meta.env.VITE_FORMSPREE_FORM_ID || ''

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'workflow', label: 'Workflow' },
  { id: 'contact', label: 'Contact' },
]

export const HERO_STATS = [
  { value: '1.5+', label: 'Years Experience' },
  { value: '400+', label: 'Students Supported' },
  { value: 'Multiple', label: 'Digital Projects' },
]

export const ABOUT = {
  paragraphs: [
    'I am an IT Executive at Ever Education, where I work closely with students planning to study in Japan. Day to day, that means preparing and organising student documents, answering questions, supporting the application process and keeping student information accurate and up to date.',
    'Alongside that work, I build and maintain websites. I manage the company website on WordPress, develop small web tools the team can actually use, and use AI-assisted workflows to move faster on repetitive tasks.',
    'I hold a Diploma in Computer Science and Technology and I like learning by building. I enjoy work where clear communication and a practical technical fix go hand in hand.',
  ],
  highlights: [
    { label: 'IT Operations', icon: 'cpu' },
    { label: 'Student Documentation', icon: 'file' },
    { label: 'Japan Study Application Support', icon: 'globe' },
    { label: 'Technical Troubleshooting', icon: 'wrench' },
    { label: 'Website Development', icon: 'code' },
    { label: 'WordPress Website Management', icon: 'layout' },
    { label: 'AI-assisted Productivity', icon: 'sparkles' },
    { label: 'Workflow Automation', icon: 'workflow' },
  ],
  interests: ['Cricket', 'Movies & anime', 'Exploring new technologies'],
  languages: ['Bangla (native)', 'English', 'Hindi'],
}

export const EXPERIENCE = {
  role: 'IT Executive',
  company: 'Ever Education',
  period: '2025 – Present',
  duration: '1.5+ years',
  responsibilities: [
    'Supporting students interested in studying in Japan.',
    'Preparing and organising student-related documents.',
    'Handling student questions and resolving queries.',
    'Providing application process support.',
    'Maintaining student information.',
    'Supporting internal technical operations.',
    'Managing and maintaining company websites.',
    'Developing web-based tools for business operations.',
    'Improving workflows through digital solutions.',
    'Assisting with technical troubleshooting.',
  ],
}

export const EDUCATION = [
  {
    title: 'Diploma in Computer Science and Technology',
    place: 'Moulvibazar Polytechnic Institute (MPI)',
    period: '2022 – 2026',
    detail:
      'Programming, software development, computer hardware and networking, with practical work in data structures, databases and IT systems.',
  },
]

export const CERTIFICATES = [
  { title: 'Web Development', issuer: 'Programming Hero', date: 'Feb 2025' },
  { title: 'Project Management', issuer: 'Simplilearn', date: 'Feb 2025' },
]

export const VOLUNTEERING = [
  {
    title: 'Campus Ambassador',
    place: 'Programming Hero',
    period: '2025',
    detail:
      'Helped fellow students get started with programming, shared resources and acted as a link between students and the Programming Hero team.',
  },
  {
    title: 'Volunteer (FNV)',
    place: 'Futurenation, in partnership with UNDP',
    period: '2025',
    detail:
      'Supported skill-development and career-building initiatives for students, including scholarships, English certification, CV training and digital skills courses.',
  },
]

export const ACHIEVEMENTS = [
  {
    value: '400+',
    title: 'Students Supported',
    text: 'Guided through their study-related processes, from documentation to application queries.',
    icon: 'users',
    featured: true,
  },
  {
    value: '1.5+',
    title: 'Years of Professional Experience',
    text: 'Hands-on work in IT operations and student support at Ever Education.',
    icon: 'clock',
  },
  {
    title: 'Multiple Web-Based Tools Developed',
    text: 'Built practical calculators and workflow tools for real use.',
    icon: 'code',
  },
  {
    title: 'Website Management & Maintenance',
    text: 'Managing and updating the company website on WordPress.',
    icon: 'layout',
  },
  {
    title: 'AI-Assisted Workflow Development',
    text: 'Using ChatGPT to streamline repetitive content and planning tasks.',
    icon: 'sparkles',
  },
  {
    title: 'Student Documentation & Query Support',
    text: 'Preparing documents and resolving student questions accurately.',
    icon: 'file',
  },
]

// level: 'working' = used in real work/projects, 'exposure' = used in personal or academic projects
export const SKILL_GROUPS = [
  {
    title: 'Office & Productivity',
    icon: 'table',
    items: [
      { name: 'Microsoft Excel', level: 'working' },
      { name: 'Microsoft Word', level: 'working' },
      { name: 'Microsoft Office', level: 'working' },
      { name: 'Google Sheets', level: 'working' },
      { name: 'Google Workspace', level: 'working' },
    ],
  },
  {
    title: 'Design & Creative',
    icon: 'palette',
    items: [
      { name: 'Adobe Photoshop', level: 'working' },
      { name: 'Adobe Illustrator', level: 'working' },
      { name: 'Web Design', level: 'working' },
    ],
  },
  {
    title: 'Frontend Development',
    icon: 'code',
    items: [
      { name: 'HTML', level: 'working' },
      { name: 'CSS', level: 'working' },
      { name: 'JavaScript', level: 'working' },
      { name: 'React', level: 'working' },
    ],
  },
  {
    title: 'CMS & Website Management',
    icon: 'layout',
    items: [
      { name: 'WordPress', level: 'working' },
      { name: 'Website Maintenance', level: 'working' },
      { name: 'Website Content Management', level: 'working' },
      { name: 'Website Troubleshooting', level: 'working' },
    ],
  },
  {
    title: 'AI & Automation',
    icon: 'bot',
    items: [
      { name: 'ChatGPT', level: 'working' },
      { name: 'AI-assisted Website Development', level: 'working' },
      { name: 'AI Content Generation', level: 'working' },
      { name: 'LinkedIn Content Automation', level: 'working' },
      { name: 'AI-assisted Workflow Development', level: 'working' },
    ],
  },
  {
    title: 'Professional Skills',
    icon: 'briefcase',
    items: [
      { name: 'IT Support', level: 'working' },
      { name: 'Technical Troubleshooting', level: 'working' },
      { name: 'Documentation Management', level: 'working' },
      { name: 'Student Support', level: 'working' },
      { name: 'Query Handling', level: 'working' },
      { name: 'Data Management', level: 'working' },
      { name: 'Administrative Support', level: 'working' },
      { name: 'Communication', level: 'working' },
      { name: 'Problem Solving', level: 'working' },
      { name: 'Team Collaboration', level: 'working' },
    ],
  },
  {
    title: 'Project Exposure',
    icon: 'layers',
    note: 'Used in personal or academic projects, not claimed as professional expertise.',
    items: [
      { name: 'Tailwind CSS', level: 'exposure' },
      { name: 'Firebase Authentication', level: 'exposure' },
      { name: 'Express JS', level: 'exposure' },
      { name: 'MongoDB', level: 'exposure' },
      { name: 'Vercel Hosting', level: 'exposure' },
    ],
  },
]

export const WORKFLOW = [
  { title: 'Understand the Requirement', text: 'Clarify what is needed, who it is for and what a good result looks like.', icon: 'search' },
  { title: 'Analyze the Problem', text: 'Break it down, find the root cause and check what already exists.', icon: 'clipboard' },
  { title: 'Plan the Solution', text: 'Choose the simplest approach that works and outline the steps.', icon: 'list' },
  { title: 'Develop or Implement', text: 'Build or set it up carefully, keeping things clean and maintainable.', icon: 'code' },
  { title: 'Test and Verify', text: 'Check it works as expected, including the edge cases.', icon: 'shield' },
  { title: 'Maintain and Improve', text: 'Keep it running, gather feedback and refine over time.', icon: 'refresh' },
]
