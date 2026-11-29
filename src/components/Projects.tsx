import { useRef, useEffect, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import ProjectModal from './ProjectModal';

const PROJECTS = [
  {
    number: '01',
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
    accent: '#00f5ff',
    image: '/projects/shopique-prime-store.webp',
    links: {
      demo: 'https://shopiqueprimestore.netlify.app/',
      code: 'https://github.com/diu-shpranto/shopiqueprimestore_v1',
    },
  },
  {
    number: '02',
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
    accent: '#b000ff',
    image: '/projects/xolve-international-school.webp',
    links: {
      demo: 'https://diu-shpranto.github.io/xolve-international-school/',
      code: 'https://github.com/diu-shpranto/xolve-international-school',
    },
  },
  {
    number: '03',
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
    accent: '#00ffcc',
    image: '/projects/bhromondotcom.webp',
    links: {
      demo: 'https://bhromondotcom.vercel.app/',
      code: 'https://github.com/diu-shpranto/bhromondotcom-public',
    },
  },
  {
    number: '04',
    title: 'Sub Manager',
    description:
      'SubManager is a smart subscription management tool that helps you track, organize, and never miss your renewals—all in one place.',
    details:
      'SubManager is a smart subscription management tool that helps you track, organize, and never miss your renewals—all in one place.',
    features: [
      'Track subscriptions in one place',
      'Organise renewals so none are missed',
      'Drag-and-drop ordering',
      'Data saved in the browser (LocalStorage)',
    ],
    tags: ['React', 'DnD', 'LocalStorage', 'TypeScript'],
    icon: 'fas fa-tasks',
    accent: '#f7df1e',
    image: '/projects/sub-manager.webp',
    links: {
      demo: 'https://submanager-xi.vercel.app/',
      code: 'https://github.com/diu-shpranto/copy-submanager',
    },
  },
  {
    number: '05',
    title: 'XolveKart',
    description:
      'XolveKart — Ideas to Innovation. A technology holding company and mother brand building software, digital solutions and tools in one ecosystem — Bangladesh first, world-ready — showcasing XolveManager and Bhromondotcom.',
    details:
      'XolveKart — Ideas to Innovation. A technology holding company and mother brand building software, digital solutions and tools in one ecosystem — Bangladesh first, world-ready — showcasing XolveManager and Bhromondotcom. The site explains the holding-company structure, its four business areas and its operating values, and lists XolveManager and bhromondotcom as the two active products.',
    features: [
      'Holding company and mother brand under one name',
      'Four business areas: Software, Web & Digital Solutions, Tools & Extensions, Innovation & Research',
      'Two active products: XolveManager and bhromondotcom',
      'Stated values: build what is real, say the limits plainly, keep it simple',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Corporate Website'],
    icon: 'fas fa-rocket',
    accent: '#a855f7',
    image: '/projects/xolvekart.webp',
    links: {
      demo: 'https://xolvekart.netlify.app/',
    },
  },
  {
    number: '06',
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
  },
];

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
}

function ProjectCard({ project, delay, onSelect }: { project: Project; delay: number; onSelect: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add('visible'), delay);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className="reveal project-card p-6 flex flex-col gap-4 cursor-pointer"
      style={{ position: 'relative', zIndex: 10 }} // ✅ FIX
      onClick={onSelect}
      role="button"
      tabIndex={0}
      aria-label={`${project.title} — view details`}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && (e.target as HTMLElement).tagName !== 'A') {
          e.preventDefault();
          onSelect();
        }
      }}
    >
      <img
        src={project.image}
        alt={`${project.title} preview`}
        loading="lazy"
        className="w-full aspect-video object-cover object-top rounded-xl"
        style={{ border: '1px solid rgba(255,255,255,0.1)' }}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-base flex-shrink-0"
            style={{
              background: `${project.accent}14`,
              border: `1px solid ${project.accent}33`,
              color: project.accent,
            }}
          >
            <i className={project.icon} />
          </div>

          <div>
            <span
              className="text-xs font-bold tracking-widest block mb-0.5"
              style={{ color: project.accent }}
            >
              {project.number}
            </span>

            <h3 className="text-base font-bold">
              {project.title}
            </h3>
          </div>
        </div>

        <div className="flex gap-2">
          {/* 🔥 DEMO BUTTON */}
          <a
            href={project.links.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-xs transition-all duration-200"
            style={{
              border: `1px solid ${project.accent}33`,
              color: project.accent,
              background: `${project.accent}08`,
              position: 'relative',
              zIndex: 20,
              pointerEvents: 'auto',
            }}
            title="Live Demo"
            onClick={(e) => e.stopPropagation()}
          >
            <i className="fas fa-external-link-alt" />
          </a>

          {/* 🔥 GITHUB BUTTON — only when a public code link exists */}
          {project.links.code && (
            <a
              href={project.links.code}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-xs transition-all duration-200"
              style={{
                border: '1px solid rgba(255,255,255,0.1)',
                color: 'var(--text-secondary)',
                background: 'rgba(255,255,255,0.03)',
                position: 'relative',
                zIndex: 20,
                pointerEvents: 'auto',
              }}
              title="Source Code"
              onClick={(e) => e.stopPropagation()}
            >
              <i className="fab fa-github" />
            </a>
          )}
        </div>
      </div>

      <p className="text-sm leading-relaxed text-gray-400">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-auto pt-2 border-t border-white/10">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2.5 py-1 rounded-full"
            style={{
              background: `${project.accent}0a`,
              border: `1px solid ${project.accent}22`,
              color: project.accent,
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      <span className="text-xs font-bold" style={{ color: project.accent }}>
        View details →
      </span>
    </div>
  );
}

export default function Projects() {
  const headingRef = useScrollReveal<HTMLDivElement>();
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-16 lg:py-20">
      {/* 🔥 BACKGROUND FIX */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 20% 60%, rgba(0,245,255,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-6 relative z-10">
        <div ref={headingRef} className="reveal text-center mb-10">
          <span className="section-tag">03 — Portfolio</span>
          <h2 className="section-title mt-2">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="mt-4 text-sm text-gray-400">
            A selection of work that showcases my skills and passion
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.number} project={project} delay={i * 120} onSelect={() => setSelected(project)} />
          ))}
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
