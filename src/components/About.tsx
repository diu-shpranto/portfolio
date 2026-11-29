import { useScrollReveal } from '../hooks/useScrollReveal';

// Inline GitHub mark (Font Awesome 6.5.0 CDN: 'fab fa-github' renders as a
// blank glyph in this build — 'fab' is the FA5 prefix; the FA6 brand family
// is 'fa-brands'. An inline SVG removes the CDN dependency for this icon.)
function GitHubMark() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.1 11.1 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

const INFO_ITEMS = [
  { icon: 'fas fa-graduation-cap', label: 'Education',   value: 'BSc in CSE — Dhaka International University' },
  { icon: 'fas fa-map-marker-alt', label: 'Location',    value: 'Dhaka, Bangladesh' },
  { icon: 'fas fa-briefcase',      label: 'Experience',  value: '2+ Years Front-end Development' },
  { icon: 'fas fa-envelope',       label: 'Email',       value: 'diu.shpranto.edu.bd@gmail.com' },
  { icon: 'github-svg',            label: 'GitHub',      value: 'github.com/diu-shpranto' },
  { icon: 'fas fa-circle-check',   label: 'Status',      value: 'Open to Opportunities' },
];

export default function About() {
  const headingRef = useScrollReveal<HTMLDivElement>();
  const leftRef    = useScrollReveal<HTMLDivElement>();
  const rightRef   = useScrollReveal<HTMLDivElement>();

  return (
    <section id="about" className="relative py-16 lg:py-20">
      <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-6">
        <div ref={headingRef} className="reveal text-center mb-10">
          <span className="section-tag">01 — About Me</span>
          <h2 className="section-title mt-2">
            Who I <span className="gradient-text">Am</span>
          </h2>
          <div className="neon-divider max-w-xs mx-auto mt-4" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div ref={leftRef} className="reveal-left glass-card p-8 space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-lg"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,245,255,0.15), rgba(176,0,255,0.15))',
                  border: '1px solid rgba(0,245,255,0.25)',
                  color: 'var(--cyan)',
                }}
              >
                <i className="fas fa-user-astronaut" />
              </div>
              <div>
                <h3
                  className="text-lg font-bold"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
                >
                  Md Sadek Hossain Pranto
                </h3>
                <p className="text-sm" style={{ color: 'var(--cyan)', fontFamily: 'var(--font-mono)' }}>
                  Front-end Developer &amp; CSE Student
                </p>
              </div>
            </div>

            <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              I'm a passionate front-end developer and CSE student who builds{' '}
              <span style={{ color: 'var(--cyan)' }}>responsive, high-performance</span> websites
              that users love. I've created numerous projects using modern tech stacks and always
              aim for clean, maintainable code.
            </p>
            <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Currently exploring the <span style={{ color: 'var(--teal)' }}>React ecosystem</span>{' '}
              and full-stack development — combining creativity with technical precision to craft
              digital experiences that stand out.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {['React.js', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Git', 'Figma', 'Supabase'].map((t) => (
                <span key={t} className="tech-tag">{t}</span>
              ))}
            </div>

        <a
  href="/CV.pdf"
  download
  className="btn-primary inline-flex w-fit mt-2"
>
  <i className="fas fa-download" />
  Download CV
</a>
</div>
          <div ref={rightRef} className="reveal-right space-y-3">
            {INFO_ITEMS.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-4 p-4 rounded-xl transition-all duration-300"
                style={{
                  background: 'rgba(10,10,28,0.5)',
                  border: '1px solid rgba(0,245,255,0.08)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,245,255,0.3)';
                  (e.currentTarget as HTMLElement).style.background = 'rgba(0,245,255,0.04)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,245,255,0.08)';
                  (e.currentTarget as HTMLElement).style.background = 'rgba(10,10,28,0.5)';
                }}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
                  style={{
                    background: 'rgba(0,245,255,0.08)',
                    color: 'var(--cyan)',
                    border: '1px solid rgba(0,245,255,0.15)',
                  }}
                >
                  {item.icon === 'github-svg' ? <GitHubMark /> : <i className={item.icon} />}
                </div>
                <div className="min-w-0">
                  <p
                    className="text-xs mb-0.5 tracking-wider uppercase"
                    style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}
                  >
                    {item.label}
                  </p>
                  <p
                    className="text-sm font-medium break-words leading-snug"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
