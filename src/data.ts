export interface Project {
  number: string;
  title: string;
  description: string;
  details: string;
  features: string[];
  tags: string[];
  icon: string;
  accent: string;
  image: string;
  links: { demo: string; code?: string };
  size: 'wide' | 'small' | 'featured';
}

export const PROJECTS: Project[] = [
  {
    number: '01',
    title: 'OrderlinkBD',
    description:
      'OrderlinkBD is a SaaS for Facebook sellers — build product landing pages without coding, and customer orders land automatically in your Google Sheet.',
    details:
      'OrderlinkBD is a SaaS for Facebook and social-commerce sellers in Bangladesh. Sellers build product landing pages without coding, and customer orders land automatically in the seller\u2019s Google Sheet — a separate sheet for each day. It includes an order tracking page, courier booking (Steadfast, Pathao and RedX) and subscription plans.',
    features: [
      'No-code landing-page builder',
      '8 templates',
      'Orders auto-sync to Google Sheet — a fresh sheet each day',
      'Order tracking page',
      'Courier booking: Steadfast, Pathao & RedX',
      'Subscription plans',
    ],
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    icon: 'fas fa-link',
    accent: '#ef4444',
    image: '/projects/orderlinkbd.webp',
    links: {
      demo: 'https://www.orderlinkbd.xyz/',
    },
    size: 'featured',
  },
  {
    number: '02',
    title: 'XolveManager',
    description:
      'XolveManager is a customer & subscription management workspace — manage customer records, services, subscriptions, sales, invoices and payments in one place, with partial payments, advance credit, ledger and business reports.',
    details:
      'XolveManager is a customer & subscription management workspace — manage customer records, services, subscriptions, sales, invoices and payments in one place, with partial payments, advance credit, ledger and business reports. Sign in with Google or email and records follow the cloud account across devices, working offline after the first load; payments are recorded, not processed, and subscriptions are tracked, not auto-billed.',
    features: [
      'Google / email sign-in, cloud account',
      'Customers, services, subscriptions, sales, invoices and payments',
      'Partial payments, advance credit and customer ledger',
      'Business reports',
      'Works offline after first load; backup download',
    ],
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    icon: 'fas fa-users',
    accent: '#6366f1',
    image: '/projects/xolvemanager.webp',
    links: {
      demo: 'https://xolvemanager.vercel.app/',
      code: 'https://github.com/diu-shpranto/xolvemanager',
    },
    size: 'featured',
  },
  {
    number: '03',
    title: 'XolveKart',
    description:
      'XolveKart — Ideas to Innovation. A technology holding company and mother brand building software, digital solutions and tools in one ecosystem — Bangladesh first, world-ready — showcasing XolveManager, Bhromondotcom and OrderlinkBD.',
    details:
      'XolveKart — Ideas to Innovation. A technology holding company and mother brand building software, digital solutions and tools in one ecosystem — Bangladesh first, world-ready — showcasing XolveManager, Bhromondotcom and OrderlinkBD. The site explains the holding-company structure, its four business areas and its operating values, and lists XolveManager, bhromondotcom and OrderlinkBD as the three active products.',
    features: [
      'Holding company and mother brand under one name',
      'Four business areas: Software, Web & Digital Solutions, Tools & Extensions, Innovation & Research',
      'Three active products: XolveManager, Bhromondotcom and OrderlinkBD',
      'Stated values: build what is real, say the limits plainly, keep it simple',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Corporate Website'],
    icon: 'fas fa-rocket',
    accent: '#a855f7',
    image: '/projects/xolvekart.webp',
    links: {
      demo: 'https://xolvekart.netlify.app/',
    },
    size: 'small',
  },
  {
    number: '04',
    title: 'ShopiQue Prime Store',
    description:
      'ShopiQue Prime Store is a modern digital subscription marketplace where users can easily browse, search, and purchase premium services like Netflix, YouTube Premium, Spotify, and AI tools at affordable prices with instant ordering via WhatsApp..',
    details:
      'ShopiQue Prime Store is an online digital subscription service in Bangladesh offering access to streaming platforms, AI tools and media services such as Netflix, YouTube and Spotify, operating 24 hours a day. Orders take 3 simple steps — choose a product, review your cart and check out securely, then get instant delivery with activation details on WhatsApp — with delivery in 10–15 minutes, warranty included and WhatsApp support. Its Facebook page (ShopiQue Prime Store, @shopiqueprimestore) has 1.3K+ followers and a 5.0 rating. The store states 5,000+ deliveries, a 10-minute average delivery time and 99.9% happy-customer feedback. Note: it is not affiliated with or endorsed by the streaming services it sells.',
    features: [
      'Digital subscriptions: streaming platforms, AI tools and media services (Netflix, YouTube, Spotify and more)',
      'Order in 3 simple steps: choose product, review cart, instant delivery',
      'Delivery in 10–15 minutes, warranty included',
      'Pay via bKash, Nagad or Rocket; activation details on WhatsApp',
      '24/7 support hotline and WhatsApp support',
    ],
    tags: ['React', 'Tailwind CSS', 'Payment Gateway', 'LocalStorage'],
    icon: 'fas fa-shopping-cart',
    accent: '#0ea5c6',
    image: '/projects/shopique-prime-store.webp',
    links: {
      demo: 'https://shopiqueprimestore.netlify.app/',
      code: 'https://github.com/diu-shpranto/shopiqueprimestore_v1',
    },
    size: 'wide',
  },
  {
    number: '05',
    title: 'Bhromondotcom',
    description:
      'Start your dream journey with us—easily explore top tour packages, popular destinations, and trusted travel companies in one place..',
    details:
      'Start your dream journey with us—easily explore top tour packages, popular destinations, and trusted travel companies in one place. Its Trip Finder searches by destination, date and budget across 22+ tour packages from 8 verified companies, with division-by-division Bangla travel guides and live travel alerts.',
    features: [
      'Trip Finder: destination, date and budget',
      '22+ tour packages from 8 verified companies',
      '9 destinations and 8 division guides in Bangla',
      'Popular destinations with prices and dates',
      'Live travel alerts (e.g. Sajek closed notice)',
    ],
    tags: ['GSAP', 'HTML5', 'CSS3', 'JavaScript'],
    icon: 'fas fa-paint-brush',
    accent: '#0d9d78',
    image: '/projects/bhromondotcom.webp',
    links: {
      demo: 'https://bhromondotcom.vercel.app/',
      code: 'https://github.com/diu-shpranto/bhromondotcom-public',
    },
    size: 'wide',
  },
  {
    number: '06',
    title: 'Xolve International School',
    description:
      'Xolve International School is dedicated to empowering young minds through creativity, confidence, and innovation—helping students grow into future-ready global citizens..',
    details:
      'Xolve International School is dedicated to empowering young minds through creativity, confidence, and innovation—helping students grow into future-ready global citizens. The site presents its standard curriculum by age group — Kinder (3–6), Elementary and Middle (10–16) — alongside a stories section with dated posts.',
    features: [
      'Standard curriculum by age group',
      'Kinder (3–6 years): letters, numbers, creativity and play',
      'Elementary: reading, writing, math, science and fitness',
      'Middle (10–16 years): electives and personal development',
      'Stories section with dated posts',
    ],
    tags: ['Chart.js', 'JavaScript', 'CSS3', 'Landing Page'],
    icon: 'fas fa-chart-line',
    accent: '#9333ea',
    image: '/projects/xolve-international-school.webp',
    links: {
      demo: 'https://diu-shpranto.github.io/xolve-international-school/',
      code: 'https://github.com/diu-shpranto/xolve-international-school',
    },
    size: 'wide',
  },
];

export const SKILLS = [
  { name: 'JavaScript (ES6+)', pct: 90, color: '#d9a400' },
  { name: 'Tailwind / CSS3', pct: 94, color: '#0891b2' },
  { name: 'React.js', pct: 88, color: '#0e9bbd' },
  { name: 'Git & GitHub', pct: 85, color: '#5a3df0' },
  { name: 'UI/UX Design', pct: 80, color: '#b000c9' },
  { name: 'Next.js / Vite', pct: 75, color: '#0d9d78' },
  { name: 'TypeScript', pct: 85, color: '#3178c6' },
  { name: 'Supabase', pct: 80, color: '#1d9e62' },
];

export const STATS = [
  { target: 10, suffix: '+', label: 'Projects completed' },
  { target: 2, suffix: '+', label: 'Years of experience' },
  { target: 15, suffix: '+', label: 'Technologies used' },
  { target: 100, suffix: '%', label: 'Client satisfaction' },
];

export const DETAILS = [
  { key: 'Education', value: 'BSc in CSE — Dhaka International University' },
  { key: 'Location', value: 'Dhaka, Bangladesh' },
  { key: 'Experience', value: '2+ Years Front-end Development' },
  { key: 'Status', value: 'Open to Opportunities' },
  { key: 'Email', value: 'diu.shpranto.edu.bd@gmail.com', href: 'mailto:diu.shpranto.edu.bd@gmail.com' },
  { key: 'GitHub', value: 'github.com/diu-shpranto', href: 'https://github.com/diu-shpranto' },
];

export const FILTERS = ['All', 'React', 'Next.js', 'TypeScript', 'JavaScript'];

export const SOCIALS = [
  { icon: 'fab fa-github', href: 'https://github.com/diu-shpranto', label: 'GitHub' },
  { icon: 'fab fa-linkedin-in', href: 'https://www.linkedin.com/in/diu-shpranto/', label: 'LinkedIn' },
  { icon: 'fas fa-envelope', href: 'mailto:diu.shpranto.edu.bd@gmail.com', label: 'Email' },
];
