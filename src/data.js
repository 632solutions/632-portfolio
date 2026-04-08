// ─── THEME TOKENS ─────────────────────────────────────────────────────────────
// Dark:  charcoal grays  + coral #ff6b6b  + mint #4ecdc4
// Light: warm light grays + coral #e85d4a + mint #2bb5ac

export const DARK = {
  bg0:         '#1c1c1c',
  bg1:         '#232323',
  bg2:         '#2a2a2a',
  surface:     'rgba(255,255,255,0.045)',
  surfaceHov:  'rgba(255,107,107,0.08)',
  border:      'rgba(255,255,255,0.09)',
  borderHov:   'rgba(255,107,107,0.4)',
  coral:       '#ff6b6b',
  coralSoft:   '#ff8e8e',
  mint:        '#4ecdc4',
  mintSoft:    '#7eddd6',
  text:        '#f2f2f2',
  textMid:     'rgba(242,242,242,0.56)',
  textDim:     'rgba(242,242,242,0.3)',
  grad:        'linear-gradient(135deg, #ff6b6b 0%, #4ecdc4 100%)',
  gradBtn:     'linear-gradient(135deg, #ff6b6b 0%, #ff8e53 50%, #4ecdc4 100%)',
  navBg:       'rgba(28,28,28,0.9)',
  scrollThumb: 'linear-gradient(#ff6b6b,#4ecdc4)',
}

export const LIGHT = {
  bg0:         '#ebebeb',
  bg1:         '#e2e2e2',
  bg2:         '#d8d8d8',
  surface:     'rgba(255,255,255,0.75)',
  surfaceHov:  'rgba(232,93,74,0.07)',
  border:      'rgba(0,0,0,0.09)',
  borderHov:   'rgba(232,93,74,0.35)',
  coral:       '#e85d4a',
  coralSoft:   '#f07060',
  mint:        '#2bb5ac',
  mintSoft:    '#45c9c0',
  text:        '#1c1c1c',
  textMid:     'rgba(28,28,28,0.58)',
  textDim:     'rgba(28,28,28,0.34)',
  grad:        'linear-gradient(135deg, #e85d4a 0%, #2bb5ac 100%)',
  gradBtn:     'linear-gradient(135deg, #e85d4a 0%, #f08040 50%, #2bb5ac 100%)',
  navBg:       'rgba(235,235,235,0.92)',
  scrollThumb: 'linear-gradient(#e85d4a,#2bb5ac)',
}

// ─── TEAM ─────────────────────────────────────────────────────────────────────
export const TEAM = [
  {
    id: 1,
    name: 'Misty Shane Niones',
    role: 'UI/UX Designer',
    tag: 'Design',
    bio: 'Design systems architect translating complex user needs into intuitive, pixel-perfect interfaces. Figma expert obsessed with accessibility and creating delightful user experiences.',
    skills: ['Figma', 'Canva', 'Adobe Photoshop', 'Penpot'],
    colorDark:  '#ff6b6b',
    colorLight: '#e85d4a',
    avatar: `${import.meta.env.BASE_URL}img/misty.png`,
    link: 'https://msn02.github.io/portfolio-web/'
  },
  {
    id: 2,
    name: 'Diogenes Tayam',
    role: 'Frontend Developer',
    tag: 'Frontend',
    bio: 'Full-stack frontend specialist wielding TypeScript, React, and modern tooling like Vite and Next.js. Builds blazing-fast, semantically rich interfaces with Tailwind CSS.',
    skills: ['TypeScript', 'Tailwind CSS', 'React', 'Next.js', 'Vite', 'Vue.js', 'Alpine.js', 'Bootstrap', 'Livewire'],
    colorDark:  '#4ecdc4',
    colorLight: '#2bb5ac',
    avatar: `${import.meta.env.BASE_URL}img/dio.png`,
    link: 'https://dio-tayam.github.io/diogenes-tayam-portfolio/'
  },
  {
    id: 3,
    name: 'Nherlhin Guevarra',
    role: 'Frontend Developer',
    tag: 'Frontend',
    bio: 'Creative technologist bridging frontend development with visual storytelling. Expert in React, Nuxt.js, and dynamic frameworks, with a passion for motion design and video production.',
    skills: ['Tailwind CSS', 'Livewire', 'Alpine.js', 'Vite', 'Nuxt.js', 'React', 'Bootstrap', 'Wix'],
    colorDark:  '#ffd93d',
    colorLight: '#c49010',
    avatar: `${import.meta.env.BASE_URL}img/nerlin.png`,
    link: 'https://nherlhin-portfolio.vercel.app/'
  },
  {
    id: 4,
    name: 'Rona May Balangat',
    role: 'Database Manager & Full Stack Developer',
    tag: 'Database',
    bio: 'Full-stack architect designing resilient data models and scalable applications. Specialist in Laravel and Node.js backends with React frontends and optimized MySQL architectures.',
    skills: ['React', 'PHP', 'Laravel', 'Node.js', 'MySQL', 'ASP.NET MVC'],
    colorDark:  '#74c0fc',
    colorLight: '#1a7fc4',
    avatar: `${import.meta.env.BASE_URL}img/rona.png`,
    link: 'https://ronamay-0408.github.io/my-portfolio/'
  },
  {
    id: 5,
    name: 'Hazel Marqueses',
    role: 'Project Manager & QA Tester',
    tag: 'Management',
    bio: 'Agile leader orchestrating sprints with Jira and guiding teams to success. QA specialist ensuring zero defects reach production with automated testing via Playwright and Jest.',
    skills: ['Agile', 'Scrum', 'Notion', 'ClickUp', 'Jira', 'Trello', 'Asana', 'Manual Testing', 'Playwright', 'Jest'],
    colorDark:  '#f9a8d4',
    colorLight: '#c0386a',
    avatar: `${import.meta.env.BASE_URL}img/hazel.png`,
    link: 'https://hazel-portfolio-site.vercel.app/'
  },
  {
    id: 6,
    name: 'Alvin Nario',
    role: 'Backend Developer',
    tag: 'Backend',
    bio: 'Backend architect building secure, scalable APIs with Laravel and AWS cloud infrastructure. Specialist in authentication protocols (OAuth, JWT), RESTful design, and performance optimization.',
    skills: ['PHP', 'Livewire', 'Laravel', 'MySQL', 'AWS Lambda', 'DynamoDB', 'OAuth', 'JWT', 'REST'],
    colorDark:  '#6bcb77',
    colorLight: '#2d8f3a',
    avatar: `${import.meta.env.BASE_URL}img/alvin.png`,
    link: 'https://alvinnario.vercel.app/'
  },
]

// ─── SERVICES ─────────────────────────────────────────────────────────────────
export const SERVICES = [
  { icon: '🌐', title: 'Web Applications',    desc: 'Custom-built, scalable web apps engineered for performance and longevity.' },
  { icon: '⚡', title: 'SaaS Platforms',       desc: 'End-to-end SaaS development with subscription logic, dashboards, and multi-tenancy.' },
  { icon: '🛍️', title: 'E-commerce',          desc: 'High-converting stores on Shopify, WooCommerce, or fully custom solutions.' },
  { icon: '📊', title: 'Business Dashboards', desc: 'Real-time data visualization and admin panels tailored to your workflow.' },
  { icon: '🤖', title: 'AI Workflows',         desc: 'Intelligent automation, agentic systems, and AI-assisted product features.' },
  { icon: '🚀', title: 'Startup MVPs',         desc: 'From idea to launched product — fast, lean, and investor-ready.' },
  { icon: '🧩', title: 'Custom CMS',           desc: 'Fully tailored content management systems built around your editorial needs.' },
  { icon: '🛡️', title: 'QA & Testing',        desc: 'Rigorous manual and automated testing so nothing slips through to production.' },
]

// ─── TECH STACK ───────────────────────────────────────────────────────────────
export const STACK = {
  Frontend:   ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'TypeScript', 'React', 'Vite'],
  Backend:    ['PHP', 'Node.js', 'AWS Lambda', 'DynamoDB', 'OAuth', 'JWT', 'REST APIs'],
  Frameworks: ['Laravel', 'Flutter', 'Livewire', 'Bootstrap', 'Filament', 'Next.js', 'Vue.js', 'Alpine.js', 'Nuxt.js',],
  CMS:        ['WordPress', 'Shopify', 'Wix'],
  Database:   ['MySQL', 'PostgreSQL', 'NoSQL'],
  Tools:      ['Figma', 'Docker', 'GitHub', 'VS Code', 'Notion', 'Trello', 'ClickUp', 'Asana', 'Jira', 'Playwright', 'Jest', 'phpMyAdmin', 'DBeaver'],
}

// ─── PROCESS ──────────────────────────────────────────────────────────────────
export const PROCESS = [
  { step: '01', title: 'Discovery & Planning',  desc: 'We deeply understand your goals, users, and constraints before writing a single line of code.' },
  { step: '02', title: 'Design & Prototyping',  desc: 'Interactive prototypes validated with real user feedback before development begins.' },
  { step: '03', title: 'Agile Development',     desc: 'Iterative sprints with continuous delivery. You see meaningful progress every week.' },
  { step: '04', title: 'Testing & QA',          desc: 'Rigorous quality assurance across devices, browsers, and edge cases.' },
  { step: '05', title: 'Deployment & Support',  desc: 'Smooth launch and ongoing support to keep your product running perfectly.' },
]

// ─── NAV LINKS ────────────────────────────────────────────────────────────────
export const NAV_LINKS = ['home', 'about', 'team', 'services', 'stack', 'process', 'contact']

export const SOCIAL_LINKS = {
  // LinkedIn: 'https://linkedin.com/company/632solutions',
  GitHub: 'https://github.com/632solutions'
}