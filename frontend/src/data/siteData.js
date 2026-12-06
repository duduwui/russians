export const ABOUT_PILLARS = [
  'Websites',
  'Management Systems',
  'Telegram Bots',
  'Graphic Design & Posters',
  'Reports & Academic',
  'Your Custom Ideas',
];

export const ABOUT_CAROUSEL_ITEMS = [
  {
    src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80&auto=format&fit=max',
    alt: 'Custom website analytics and interface',
    title: 'Websites',
    subtitle: 'High-converting digital flagships',
  },
  {
    src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80&auto=format&fit=max',
    alt: 'Management system metrics dashboard',
    title: 'Management Systems',
    subtitle: 'Custom ERP, CRM & ops portals',
  },
  {
    src: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&q=80&auto=format&fit=max',
    alt: 'Telegram bots and mobile automation',
    title: 'Telegram Bots',
    subtitle: 'Mini apps, payments & workflows',
  },
  {
    src: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=1200&q=80&auto=format&fit=max',
    alt: 'Graphic design and posters',
    title: 'Graphic Design & Posters',
    subtitle: 'Brand identity, flyers & visuals',
  },
  {
    src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80&auto=format&fit=max',
    alt: 'Reports, academic services, and custom project builds',
    title: 'Reports & Custom Ideas',
    subtitle: 'Academic docs & idea-to-launch builds',
  },
];

export const HIGHLIGHTED_PROJECTS = [
  {
    id: 'vanguard-erp',
    category: 'Management Systems',
    metric: '42% faster ops',
    title: 'Vanguard Operations & Billing System',
    summary:
      'A multi-tenant management system built with React, Laravel, and PostgreSQL—unifying inventory, client invoicing, role-based approvals, and real-time analytics.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80&auto=format&fit=crop',
    stack: ['React', 'Laravel', 'PostgreSQL'],
  },
  {
    id: 'helios-flagship',
    category: 'Websites & Graphic Design',
    metric: '2.4x inbound leads',
    title: 'Helios Website, Posters & Brand Kit',
    summary:
      'Complete brand identity, event posters, and high-speed website engineered with custom WebGL motion and crisp mobile-first typography.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80&auto=format&fit=crop',
    stack: ['Vite', 'Posters', 'Brand Identity'],
  },
  {
    id: 'kestrel-bot',
    category: 'Telegram Bots',
    metric: '24/7 automation',
    title: 'Kestrel Store & Support Telegram Bot',
    summary:
      'Automated Telegram bot with inline catalog browsing, order tracking, instant admin alerts, and PostgreSQL-backed customer management.',
    image:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&q=80&auto=format&fit=crop',
    stack: ['Telegram API', 'Laravel', 'Mini App'],
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'Websites',
  'Management Systems',
  'Telegram Bots',
  'Graphic Design & Posters',
  'Reports & Academic',
];

export const ALL_PROJECTS = [
  {
    id: 'nova-commerce',
    category: 'Websites',
    title: 'Nova Studio Flagship Website',
    summary:
      'Mobile-first marketing website with interactive showcases, clean SEO architecture, and instant page transitions.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80&auto=format&fit=crop',
    tags: ['React', 'Vite', 'SEO'],
  },
  {
    id: 'atlas-clinic',
    category: 'Management Systems',
    title: 'Atlas Clinic & Booking System',
    summary:
      'End-to-end patient scheduling, records management, staff shifts, and automated billing powered by Laravel and PostgreSQL.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80&auto=format&fit=crop',
    tags: ['Laravel', 'PostgreSQL', 'Dashboard'],
  },
  {
    id: 'pulse-telegram',
    category: 'Telegram Bots',
    title: 'Pulse Order & Notification Bot',
    summary:
      'Custom Telegram bot handling bookings, automated invoices, support tickets, and live broadcast updates.',
    image:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&q=80&auto=format&fit=crop',
    tags: ['Telegram Bot', 'Webhooks', 'Automation'],
  },
  {
    id: 'obsidian-posters',
    category: 'Graphic Design & Posters',
    title: 'Obsidian Brand Identity & Posters',
    summary:
      'Logo mark, social media posters, event flyers, and visual guidelines crafted for print and digital campaigns.',
    image:
      'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=900&q=80&auto=format&fit=crop',
    tags: ['Graphic Design', 'Posters', 'Branding'],
  },
  {
    id: 'scholar-reports',
    category: 'Reports & Academic',
    title: 'Capstone Research & Technical Reports',
    summary:
      'Structured academic documentation, data visualizations, graduation project prototypes, and publication-ready formatting.',
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900&q=80&auto=format&fit=crop',
    tags: ['Reports', 'Academic', 'Prototypes'],
  },
  {
    id: 'idea-to-launch',
    category: 'Websites',
    title: 'Custom Idea-to-Launch Product Build',
    summary:
      'Got an idea on paper? We turned a founder concept into a full website, dashboard, and launch visuals in 3 weeks.',
    image:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&q=80&auto=format&fit=crop',
    tags: ['Custom Idea', 'MVP', 'Full-Stack'],
  },
];

export const SERVICES = [
  {
    id: 'websites',
    num: '01',
    title: 'Websites',
    summary:
      'Fast, mobile-first business websites, portfolios, and landing pages engineered for clarity, speed, and conversions.',
    link: '/services#websites',
    cta: 'Learn more →',
  },
  {
    id: 'systems',
    num: '02',
    title: 'Management Systems',
    summary:
      'Custom ERP, CRM, inventory, clinic, school, and operations portals tailored to your workflow with Laravel and PostgreSQL.',
    link: '/services#systems',
    cta: 'Learn more →',
  },
  {
    id: 'bots',
    num: '03',
    title: 'Telegram Bots',
    summary:
      'Smart Telegram bots and Mini Apps for store orders, client support, automated alerts, subscriptions, and group workflows.',
    link: '/services#bots',
    cta: 'Learn more →',
  },
  {
    id: 'design',
    num: '04',
    title: 'Graphic Design & Posters',
    summary:
      'Eye-catching posters, flyers, logos, social media kits, and complete brand identities made to stand out everywhere.',
    link: '/services#design',
    cta: 'Learn more →',
  },
  {
    id: 'academic',
    num: '05',
    title: 'Reports & Academic Services',
    summary:
      'Well-structured technical reports, academic formatting, data presentations, and working graduation software projects.',
    link: '/services#academic',
    cta: 'Learn more →',
  },
  {
    id: 'ideas',
    num: '06',
    title: 'Build Your Idea',
    summary:
      'Have a project idea? Bring us the concept—we help you shape it, design it, and build it into a real working product.',
    link: '/contact',
    cta: 'Pitch your idea →',
  },
];

export const CASE_STUDIES = [
  {
    title: 'Vanguard Operations ERP',
    summary:
      'Replaced scattered spreadsheets with a unified Laravel + PostgreSQL management system that cut daily admin time by 42%.',
  },
  {
    title: 'Helios Brand, Posters & Web',
    summary:
      'Delivered a cohesive graphic identity, campaign posters, and mobile-first website that doubled inbound inquiries.',
  },
  {
    title: 'Kestrel Telegram Commerce Bot',
    summary:
      'Automated 24/7 customer ordering, payment confirmations, and instant admin notifications directly inside Telegram.',
  },
];

export const PRICING_TIERS = [
  {
    name: 'Starter Build',
    subtitle: 'Ideal for websites, Telegram bots, posters, or academic reports.',
    price: 'Custom',
    period: '/ fixed scope',
    featured: false,
    features: [
      'Direct kickoff with our lead team',
      'Mobile-first design & fast turnaround',
      'Clean source files & documentation',
      'Post-delivery support included',
    ],
    cta: 'Request a quote',
  },
  {
    name: 'Idea-to-Launch',
    subtitle: 'Turn your project idea into a full website or management system.',
    price: '$2,500+',
    period: '/ project',
    featured: true,
    features: [
      'Product planning & UI/UX design',
      'Full-stack React + Laravel + PostgreSQL build',
      'Graphic design & launch visuals included',
      'Deployment to your domain & training',
    ],
    cta: 'Build your idea',
  },
  {
    name: 'Dedicated Partner',
    subtitle: 'Ongoing engineering, design & systems growth for teams.',
    price: 'Retainer',
    period: '/ monthly',
    featured: false,
    features: [
      'Priority feature delivery & updates',
      'Management systems, bots & web maintenance',
      'Continuous poster & brand design support',
      'Direct Slack / Telegram channel access',
    ],
    cta: 'Talk to us',
  },
];

export const BLOG_POSTS = [
  {
    tag: 'Bots',
    title: 'Automating Customer Orders With Telegram Bots & Laravel',
    summary:
      'How businesses save hours every day by connecting Telegram bots directly to their PostgreSQL inventory and billing.',
    meta: 'Nov 2026 · 5 min read',
  },
  {
    tag: 'Systems',
    title: 'Why Custom Management Systems Outperform Generic Spreadsheets',
    summary:
      'Replacing error-prone manual sheets with role-based dashboards tailored to your real team workflow.',
    meta: 'Oct 2026 · 6 min read',
  },
  {
    tag: 'Design',
    title: 'Mobile-First Visual Craft: Making 90% of Visitors Feel at Home',
    summary:
      'Practical rules for fast typography, lightweight animations, and scroll-friendly layouts on phones.',
    meta: 'Oct 2026 · 4 min read',
  },
];
