export const PROFILE = {
  name: 'G. Rajesh Kumar',
  shortName: 'Rajesh Kumar',
  tagline: 'Computer Science Student · Developer in Progress',
  headline: 'I build clean web experiences and keep learning how software works.',
  intro:
    'I am a B.Tech Computer Science and Engineering student at Sri Indu College of Engineering and Technology, graduating in 2029. I enjoy turning ideas into responsive websites while strengthening my foundations in Java, web development, and AI.',
  education: {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Sri Indu College of Engineering and Technology',
    graduationYear: '2029',
    status: 'Undergraduate Student',
  },
  interests: [
    'Frontend & Full Stack Development',
    'Artificial Intelligence',
    'Generative AI',
    'AI Agents',
    'Software Engineering',
  ],
  socials: {
    linkedin: 'https://www.linkedin.com/in/rajesh-gangula-8a54b4421/',
    instagram: 'https://www.instagram.com/_rajesh_153_/',
    github: 'https://github.com/rgangula79-beep',
  },
};

export const SKILLS = [
  {
    name: 'HTML',
    category: 'Frontend Markup',
    description:
      'Building structured pages with semantic elements, accessible forms, and clear content hierarchy.',
    accent: 'blue',
  },
  {
    name: 'CSS',
    category: 'Styling & Layout',
    description:
      'Practising responsive layouts with Flexbox and Grid, reusable styles, visual hierarchy, and transitions.',
    accent: 'violet',
  },
  {
    name: 'JavaScript',
    category: 'Interactive Logic',
    description:
      'Working with DOM updates, events, interactive components, form validation, and modern JavaScript syntax.',
    accent: 'cyan',
  },
  {
    name: 'Java',
    category: 'Core Programming',
    description:
      'Developing programming fundamentals through classes, objects, control flow, arrays, and problem-solving practice.',
    accent: 'blue',
  },
  {
    name: 'Object-Oriented Programming',
    category: 'Software Design',
    description:
      'Learning to apply encapsulation, abstraction, inheritance, and polymorphism in clear, reusable programs.',
    accent: 'violet',
  },
];

export const LEARNING_TRACKS = [
  {
    title: 'Full Stack Web Development',
    focus: 'Building on frontend foundations while learning React, APIs, databases, and how web applications work end to end.',
    tag: 'Current Focus',
  },
  {
    title: 'Artificial Intelligence & Generative AI',
    focus: 'Exploring AI fundamentals, large language models, and practical ways intelligent tools can support software.',
    tag: 'Exploring',
  },
  {
    title: 'AI Agents & Software Engineering',
    focus: 'Learning the foundations of agent workflows alongside object-oriented design and good engineering habits.',
    tag: 'Building Foundations',
  },
];

export const MIGNONS_PROJECT = {
  id: 'mignons-website',
  title: "Mignon's Coffee & Dessert House Website",
  badge: 'Independent Frontend Demo',
  disclaimer:
    "Independent portfolio concept created for frontend practice and showcase. Not an official website or commissioned client project of Mignon's Coffee & Dessert House.",
  summary:
    'A responsive café website concept built with HTML, CSS, and JavaScript. It brings together a menu, category filters, gallery layout, and a mobile-friendly navigation experience.',
  highlights: [
    'Responsive layout with a collapsible mobile navigation menu',
    'Menu cards with working category filters for coffee, desserts, and bites',
    'Custom hero illustration and a multi-column gallery layout',
    'Client-side form validation for a frontend demonstration',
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
      caption: 'Homepage concept with a clear headline, calls to action, and a custom coffee illustration.',
    },
    {
      id: 'menu',
      label: 'Menu & Filters',
      filename: 'menu.png',
      src: '/screenshots/mignons/menu.png',
      alt: "Menu section of Mignon's website showing category filter tabs and menu cards",
      caption: 'Menu section with category filters for browsing the sample items.',
    },
    {
      id: 'gallery',
      label: 'Gallery',
      filename: 'gallery.png',
      src: '/screenshots/mignons/gallery.png',
      alt: "Gallery section of Mignon's website showing placeholder layout tiles",
      caption: 'Gallery concept arranged in a responsive CSS Grid layout.',
    },
    {
      id: 'mobile',
      label: 'Mobile View',
      filename: 'mobile.png',
      src: '/screenshots/mignons/mobile.png',
      alt: "Mobile responsive view of Mignon's website showing collapsible menu icon and single-column cards",
      caption: 'Mobile layout with a collapsible navigation menu and stacked content cards.',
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
