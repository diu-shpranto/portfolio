import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { PROJECTS, SKILLS, STATS, DETAILS, FILTERS, SOCIALS, type Project } from '../data';
import { useCounter } from '../hooks/useCounter';

/* ---------- inline GitHub mark (FA 'fab' renders blank in this build) ---------- */
function GitHubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.1 11.1 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

/* ---------- live Dhaka clock ---------- */
function useDhakaTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(id);
  }, []);
  const time = now.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Dhaka',
  });
  const date = now.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Dhaka',
  });
  return { time, date };
}

/* ---------- animated skill bar ---------- */
function SkillBar({ pct, color }: { pct: number; color: string }) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setWidth(pct);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [pct]);

  return (
    <div ref={ref} className="skill-track">
      <div className="skill-fill" style={{ width: `${width}%`, background: color }} />
    </div>
  );
}

/* ---------- stat tile ---------- */
function StatTile({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const { count, ref } = useCounter(target, 650);
  return (
    <div ref={ref} className="tile stat-tile">
      <div className="tile-label">{label}</div>
      <div>
        <div className="stat-num">
          {count}
          <span className="suffix">{suffix}</span>
        </div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
}

/* ---------- project modal ---------- */
function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const openerRef = useRef<Element | null>(null);

  useEffect(() => {
    openerRef.current = document.activeElement;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      (openerRef.current as HTMLElement | null)?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
    >
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close details">
          <i className="fas fa-times" />
        </button>
        <img src={project.image} alt={`${project.title} preview`} className="modal-hero" />
        <div className="modal-inner">
          <div className="modal-meta">
            <span className="proj-id" style={{ color: project.accent }}>
              PROJECT /{project.number}
            </span>
            <span className="proj-cat">{project.tags.slice(0, 2).join(' · ')}</span>
          </div>
          <h3>{project.title}</h3>
          <p className="modal-details">{project.details}</p>

          <div className="modal-section-label">Highlights</div>
          <ul className="modal-highlights">
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <div className="modal-section-label">Built with</div>
          <div className="modal-tags">
            {project.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>

          <div className="modal-links">
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent"
            >
              <i className="fas fa-external-link-alt" /> Live site
            </a>
            {project.links.code && (
              <a
                href={project.links.code}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <i className="fab fa-github" /> Source code
              </a>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

/* ---------- project tile ---------- */
function ProjectTile({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (p: Project) => void;
}) {
  const wide = project.size === 'wide';
  return (
    <article
      className={`tile proj-tile ${wide ? 'proj-wide span2' : 'proj-small'}`}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      aria-label={`${project.title} — view details`}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && (e.target as HTMLElement).tagName !== 'A') {
          e.preventDefault();
          onSelect(project);
        }
      }}
    >
      <img src={project.image} alt={`${project.title} preview`} loading="lazy" className="proj-shot" />
      <div className="proj-body">
        <div className="proj-meta">
          <span className="proj-num" style={{ color: project.accent }}>
            /{project.number}
          </span>
          <span className="proj-details-link">Details →</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="proj-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

/* ---------- the bento grid ---------- */
export default function Bento() {
  const { time, date } = useDhakaTime();
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState<Project | null>(null);

  const featureds = PROJECTS.filter((p) => p.size === 'featured');
  const gridProjects = PROJECTS.filter((p) => p.size !== 'featured');

  const matches = (p: Project) => filter === 'All' || p.tags.includes(filter);
  const visibleCount = PROJECTS.filter(matches).length;
  const visibleGrid = gridProjects.filter(matches);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      <div className="bento">
        {/* HERO */}
        <section className="tile hero-tile span2 row2" id="home">
          <div>
            <span className="avail-pill">
              <span className="avail-dot" />
              Available for work
            </span>
            <h1 className="hero-name" style={{ marginTop: 18 }}>
              Md Sadek
              <br />
              Hossain
              <br />
              <span className="last">Pranto</span>
            </h1>
            <p className="hero-role">
              Front-end Developer <span className="accent">&amp; CSE Student</span>
            </p>
            <p className="hero-bio">
              I&apos;m a passionate front-end developer and CSE student who builds responsive,
              high-performance websites. Currently exploring the React ecosystem and full-stack
              development from Dhaka, Bangladesh.
            </p>
          </div>
          <div className="hero-actions">
            <button className="btn-accent" onClick={() => scrollTo('work')}>
              View projects
            </button>
            <a className="btn-ghost" href="/CV.pdf" download>
              Download CV
            </a>
            <div className="hero-socials">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="social-circle"
                  aria-label={s.label}
                >
                  <i className={s.icon} />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED — OrderlinkBD, XolveManager */}
        {featureds.filter(matches).map((f) => (
          <article
            key={f.number}
            className="tile featured-tile row2"
            onClick={() => setSelected(f)}
            role="button"
            tabIndex={0}
            aria-label={`${f.title} — view details`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelected(f);
              }
            }}
          >
            <img src={f.image} alt={`${f.title} preview`} />
            <div className="featured-veil">
              <span className="feat-tag">Featured — {f.number}</span>
              <h3>{f.title}</h3>
              <p>{f.description}</p>
            </div>
          </article>
        ))}

        {/* CLOCK */}
        <section className="tile" aria-label="Local time">
          <div className="tile-label">Local time</div>
          <div className="clock-time">{time}</div>
          <div className="clock-place">Dhaka, Bangladesh</div>
          <div className="clock-date">{date}</div>
        </section>

        {/* RIGHT NOW */}
        <section className="tile" aria-label="Right now">
          <div className="tile-label">Right now</div>
          <p className="now-main">
            Exploring <span className="accent">full-stack</span> development with Next.js &amp;
            Supabase.
          </p>
          <p className="now-sub">
            Latest focus: taking the React front-ends I ship into complete, cloud-backed products.
          </p>
        </section>

        {/* STATS */}
        {STATS.map((s) => (
          <StatTile key={s.label} target={s.target} suffix={s.suffix} label={s.label} />
        ))}

        {/* SKILLS */}
        <section className="tile skills-tile span2 row2" id="skills">
          <div className="tile-label">Skills — Expertise</div>
          {SKILLS.map((skill) => (
            <div key={skill.name} className="skill-row">
              <div className="skill-head">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-pct">{skill.pct}%</span>
              </div>
              <SkillBar pct={skill.pct} color={skill.color} />
            </div>
          ))}
        </section>

        {/* ABOUT */}
        <section className="tile span2" id="about">
          <div className="tile-label">About me</div>
          <p className="about-text">
            I&apos;m a passionate front-end developer and CSE student who builds{' '}
            <strong>responsive, high-performance</strong> websites that users love. I&apos;ve
            created numerous projects using modern tech stacks and always aim for clean,
            maintainable code.
          </p>
          <p className="about-text">
            Currently exploring the <strong>React ecosystem</strong> and full-stack development —
            combining creativity with technical precision to craft digital experiences that stand
            out.
          </p>
        </section>

        {/* DETAILS */}
        <section className="tile span2" aria-label="The details">
          <div className="tile-label">The details</div>
          <div className="details-grid">
            {DETAILS.map((d) => (
              <div key={d.key}>
                <div className="details-key">{d.key}</div>
                <div className="details-value">
                  {d.href ? (
                    <a href={d.href} target={d.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                      {d.value}
                    </a>
                  ) : (
                    d.value
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* WORK HEADER */}
        <section className="tile work-head span4" id="work">
          <div>
            <h2>
              Selected work
              <span className="work-count">
                {visibleCount} PROJECT{visibleCount === 1 ? '' : 'S'}
              </span>
            </h2>
          </div>
          <div className="filter-chips" role="group" aria-label="Filter projects by stack">
            {FILTERS.map((f) => (
              <button
                key={f}
                className={`chip${filter === f ? ' active' : ''}`}
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
              >
                {f}
              </button>
            ))}
          </div>
        </section>

        {/* PROJECT TILES */}
        {visibleGrid.map((p) => (
          <ProjectTile key={p.number} project={p} onSelect={setSelected} />
        ))}

        {/* CONTACT (inverted) */}
        <section className="tile contact-tile span3" id="contact">
          <div className="tile-label">Contact</div>
          <h2>Have a project in mind? Let&apos;s build it.</h2>
          <p>
            I&apos;m available for freelance and full-time opportunities. Tell me what
            you&apos;re making — I usually reply within a day.
          </p>
          <div className="contact-actions">
            <a className="btn-light" href="mailto:diu.shpranto.edu.bd@gmail.com">
              diu.shpranto.edu.bd@gmail.com
            </a>
            <a
              className="btn-outline-light"
              href="https://www.linkedin.com/in/diu-shpranto/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </section>

        {/* GITHUB TILE */}
        <a className="tile github-tile" href="https://github.com/diu-shpranto" target="_blank" rel="noopener noreferrer">
          <GitHubMark className="github-mark" />
          <div>
            <h3>Code, experiments &amp; open source</h3>
            <div className="gh-sub">@diu-shpranto on GitHub</div>
            <div className="gh-open">OPEN →</div>
          </div>
        </a>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </main>
  );
}
