// Project data. Add real links and screenshots here when you have them.
//
// - image: path like '/assets/projects/tax-calculator.webp' (put the file in public/assets/projects/)
// - live / github: full URLs. When empty, the button shows as "coming soon" (nothing is invented).
// - tags: leave empty until the technology is confirmed.

export const FEATURED_PROJECTS = [
  {
    id: 'tax-calculator',
    title: 'Tax Calculator Website',
    category: 'Business Web Application',
    icon: 'calculator',
    description:
      'Developed a tax calculator website for Ever Education to make tax-related calculations more convenient and accessible.',
    contribution: ['Website development', 'Calculator interface', 'Calculation workflow', 'User-friendly interface'],
    features: [],
    tags: [],
    image: '/tax.png',
    live: 'https://evereducation.net/tax-calculator/',
    github: '',
  },

  {
    id: 'jlpt-calculator',
    title: 'JLPT N5/N4 Study Progress Calculator',
    category: 'Education Technology / Web Application',
    icon: 'book',
    highlight: 'Practical education-focused digital solution',
    description:
      'Developed a calculator to help students estimate how much of their JLPT N5 and N4 learning syllabus they have completed.',
    contribution: [],
    features: ['JLPT N5 progress calculation', 'JLPT N4 progress calculation', 'Study progress estimation', 'Simple user interface'],
    tags: [],
    image: '/n5-n4.png',
    live: 'https://evereducation.net/class-certificate/',
    github: '',
  },
  {
    id: 'linkedin-automation',
    title: 'AI-Powered LinkedIn Automation',
    category: 'AI Automation / Workflow Automation',
    icon: 'bot',
    description:
      'Developed an AI-powered LinkedIn content generation and scheduling workflow using ChatGPT.',
    contribution: [],
    features: [
      'AI-assisted LinkedIn post generation',
      'Seven-day content preparation',
      'Selected-time publishing schedule',
      'Automated posting workflow',
      'Reduced repetitive manual publishing tasks',
    ],
    tags: ['ChatGPT', 'AI Content Generation', 'Content Scheduling Automation'],
    image: '/linkedin.png',
    live: 'https://personal-ai-post-manager-2c26.vercel.app/',
    github: 'https://github.com/PranayChowdhury00/personal-ai-post-manager',
  },
  {
    id: 'multiple-websites',
    title: 'Multiple Website Development',
    category: 'Frontend Development / AI-assisted Development',
    icon: 'code',
    description:
      'Previously developed multiple websites using frontend technologies and AI-assisted development workflows.',
    contribution: [
      'Website interface development',
      'Responsive layouts',
      'Frontend implementation',
      'Modern UI development',
      'AI-assisted development workflows',
    ],
    features: [],
    tags: ['HTML', 'CSS', 'JavaScript', 'React', 'ChatGPT'],
    image: '/projects.png',
    live: 'https://www.linkedin.com/in/pranay-chowdhury/details/projects/',
    github: 'https://github.com/PranayChowdhury00?tab=repositories',
  },
]

// Website gallery. Add more entries to this array and they appear automatically.
export const GALLERY_PROJECTS = [
  {
    id: 'ecommerce',
    title: 'E-Commerce Website',
    category: 'Online Shopping & Product Management Platform',
    icon: 'cart',
    description:
      'A responsive online shopping platform with a product catalogue, search and filtering, user authentication, a shopping cart and a simulated checkout process.',
    contribution: [],
    features: ['Admin dashboard to manage products and users', 'Data stored in MongoDB'],
    tags: ['Tailwind CSS', 'React JS', 'Firebase Authentication', 'Express JS', 'MongoDB', 'Firebase', 'Vercel'],
    image: '/ecomarce.png',
    live: 'https://e-commerce-frontend-psi-ten.vercel.app/',
    github: 'https://github.com/PranayChowdhury00/e-commerce-frontend',
  },
  {
    id: 'buildingsphere',
    title: 'BuildingSphere',
    category: 'Apartment Rental & Management Platform',
    icon: 'building',
    description:
      'A platform where users can view apartment details and apply for bookings, and members can track rent, pay monthly and apply discount coupons.',
    contribution: [],
    features: ['Admin controls for users, members, apartments, payments and announcements'],
    tags: ['Tailwind CSS', 'React JS', 'Firebase Authentication', 'Express JS', 'MongoDB', 'Firebase', 'Vercel'],
    image: '/bulidng.png',
    live: 'https://assignment-12-77319.web.app/',
    github: 'https://github.com/PranayChowdhury00/BuildingSphere?tab=readme-ov-file',
  },
]
