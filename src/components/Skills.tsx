import { useEffect, useRef, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const SKILLS = [
  { name: 'JavaScript (ES6+)', pct: 90, color: '#f7df1e', icon: 'fab fa-js' },
  { name: 'Tailwind / CSS3',   pct: 94, color: '#06b6d4', icon: 'fab fa-css3-alt' },
  { name: 'React.js',          pct: 88, color: '#61dafb', icon: 'fab fa-react' },
  { name: 'Git & GitHub',      pct: 85, color: '#00f5ff', icon: 'fab fa-github' },
  { name: 'UI/UX Design',      pct: 80, color: '#b000ff', icon: 'fas fa-pen-ruler' },
  { name: 'Next.js / Vite',    pct: 75, color: '#00ffcc', icon: 'fas fa-bolt' },
  { name: 'TypeScript',        pct: 85, color: '#3178c6', icon: 'fas fa-code' },
  { name: 'Supabase',          pct: 80, color: '#3ecf8e', icon: 'fas fa-database' },
];

interface BarProps {
  pct: number;
  color: string;
}

function SkillBar({ pct, color }: BarProps) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const timer = setTimeout(() => setWidth(pct), 200);
          observer.disconnect();
          return () => clearTimeout(timer);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [pct]);

  return (
    <div ref={ref} className="skill-bar-track" style={{ height: '6px' }}>
      <div
        className="skill-bar-fill"
        style={{
          width: `${width}%`,
          background: `linear-gradient(90deg, ${color}88, ${color})`,
          boxShadow: `0 0 10px ${color}66`,
        }}
      />
    </div>
  );
}

export default function Skills() {
  const headingRef = useScrollReveal<HTMLDivElement>();

  return (
    <section id="skills" className="relative py-16 lg:py-20">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 80% 50%, rgba(176,0,255,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-6 relative">
        <div ref={headingRef} className="reveal text-center mb-10">
          <span className="section-tag">02 — Expertise</span>
          <h2 className="section-title mt-2">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="neon-divider max-w-xs mx-auto mt-4" />
          <p className="mt-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Technologies I've been working with recently
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {SKILLS.map((skill, i) => (
            <SkillItem key={skill.name} skill={skill} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface SkillItemProps {
  skill: typeof SKILLS[0];
  delay: number;
}

function SkillItem({ skill, delay }: SkillItemProps) {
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
      className="reveal glass-card p-5 space-y-3"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center text-sm"
            style={{
              background: `${skill.color}14`,
              border: `1px solid ${skill.color}33`,
              color: skill.color,
            }}
          >
            <i className={skill.icon} />
          </div>
          <span className="font-medium text-sm" style={{ color: 'var(--text-primary)' }}>
            {skill.name}
          </span>
        </div>
        <span
          className="text-sm font-bold"
          style={{ color: skill.color, fontFamily: 'var(--font-mono)' }}
        >
          {skill.pct}%
        </span>
      </div>
      <SkillBar pct={skill.pct} color={skill.color} />
    </div>
  );
}
