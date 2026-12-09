export const PROFILE = {
  name: 'G. Rajesh Kumar',
  shortName: 'Rajesh Kumar',
  tagline: 'B.Tech CSE Student & Aspiring Software Developer',
  headline: 'Building thoughtful web interfaces and exploring intelligent software systems.',
  intro:
    'I am a Computer Science and Engineering undergraduate at Sri Indu College of Engineering and Technology (graduating 2029), focused on mastering core software engineering, modern frontend development, and the foundations of AI.',
  education: {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Sri Indu College of Engineering and Technology',
    graduationYear: '2029',
    status: 'Undergraduate Student',
  },
  interests: [
    'Full Stack Web Development',
    'Artificial Intelligence',
    'Generative AI',
    'AI Agents',
    'Software Engineering',
  ],
  socials: {
    linkedin: 'https://www.linkedin.com/in/rajesh-gangula-8a54b4421/',
    instagram: 'https://www.instagram.com/_rajesh_153_/',
    github: null, // Verified GitHub profile URL not yet provided
  },
};

export const SKILLS = [
  {
    name: 'HTML',
    category: 'Frontend Markup',
    description:
      'Semantic document structure, accessible landmarks, forms, and clean SEO-friendly page architecture.',
    accent: 'blue',
  },
  {
    name: 'CSS',
    category: 'Styling & Layout',
    description:
      'Responsive Flexbox and CSS Grid layouts, custom properties, modern glassmorphism, and smooth transitions.',
    accent: 'violet',
  },
  {
    name: 'JavaScript',
    category: 'Interactive Logic',
    description:
      'DOM manipulation, interactive UI state, client-side form validation, event handling, and modular ES6+ code.',
    accent: 'cyan',
  },
  {
    name: 'Java',
    category: 'Core Programming',
    description:
      'Strong programming fundamentals in Java for algorithmic thinking, problem-solving, and structured application logic.',
    accent: 'blue',
  },
  {
    name: 'Object-Oriented Programming',
    category: 'Software Design',
    description:
      'Applying encapsulation, abstraction, inheritance, and polymorphism to write modular, maintainable code.',
    accent: 'violet',
  },
];

export const LEARNING_TRACKS = [
  {
    title: 'Full Stack Web Development',
    focus: 'Component-driven UI with React, responsive CSS architecture, and end-to-end web application workflows.',
    tag: 'Active Focus',
  },
  {
    title: 'Artificial Intelligence & Generative AI',
    focus: 'Understanding foundational AI concepts, modern LLM capabilities, and practical ways AI enhances software.',
    tag: 'Exploring',
  },
  {
    title: 'AI Agents & Software Engineering',
    focus: 'Learning how autonomous agent workflows, clean OOP principles, and structured engineering practices fit together.',
    tag: 'Building Foundations',
  },
];

export const MIGNONS_PROJECT = {
  id: 'mignons-website',
  title: "Mignon's Coffee & Dessert House Website",
  badge: 'Independent Portfolio Concept · Frontend Demo',
  disclaimer:
    "Independent portfolio concept created for frontend practice and showcase. Not an official website or commissioned client project of Mignon's Coffee & Dessert House.",
  summary:
    'A responsive single-page café showcase built from scratch using semantic HTML, custom CSS, and vanilla JavaScript, and deployed live on Netlify.',
  highlights: [
    'Responsive layout with collapsible mobile navigation drawer',
    'Interactive Menu section with 4 working category filter tabs (All, Coffee, Desserts, Bites)',
    'Editorial hero section with custom animated SVG coffee illustration',
    'Six-tile CSS Grid gallery layout and client-side validated demo contact form',
  ],
  technologies: ['HTML', 'CSS', 'JavaScript'],
  liveUrl: 'https://storied-lokum-3adf8a.netlify.app/',
  localPath: '../Projects/Mignons-Website/',
  screenshots: [
    {
      id: 'homepage',
      label: 'Homepage',
      filename: 'homepage.png',
      src: '/screenshots/mignons/homepage.png',
      alt: "Desktop homepage hero section of Mignon's Coffee & Dessert House website demo",
      caption: 'Desktop hero section featuring typography, call-to-action buttons, and custom SVG cup illustration.',
    },
    {
      id: 'menu',
      label: 'Menu & Filters',
      filename: 'menu.png',
      src: '/screenshots/mignons/menu.png',
      alt: "Menu section of Mignon's website showing category filter tabs and menu cards",
      caption: 'Interactive Menu section with All, Coffee, Desserts, and Bites category filter tabs.',
    },
    {
      id: 'gallery',
      label: 'Gallery',
      filename: 'gallery.png',
      src: '/screenshots/mignons/gallery.png',
      alt: "Gallery section of Mignon's website showing placeholder layout tiles",
      caption: 'Responsive CSS Grid gallery using clearly labeled placeholder tiles.',
    },
    {
      id: 'mobile',
      label: 'Mobile View',
      filename: 'mobile.png',
      src: '/screenshots/mignons/mobile.png',
      alt: "Mobile responsive view of Mignon's website showing collapsible menu icon and single-column cards",
      caption: 'Mobile responsive layout with hamburger navigation button and single-column card stacking.',
    },
  ],
};

export const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Learning', href: '#learning' },
  { label: 'Contact', href: '#contact' },
];
