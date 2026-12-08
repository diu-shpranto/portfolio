export default function Navigation({
  theme,
  onToggleTheme,
}: {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="top-strip">
      <a
        href="#home"
        className="brand"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      >
        <span className="brand-square" />
        Pranto.
      </a>

      <nav className="top-nav" aria-label="Sections">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('about');
          }}
        >
          About
        </a>
        <a
          href="#skills"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('skills');
          }}
        >
          Skills
        </a>
        <a
          href="#work"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('work');
          }}
        >
          Work
        </a>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('contact');
          }}
        >
          Contact
        </a>
      </nav>

      <button
        className="theme-pill"
        onClick={onToggleTheme}
        aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      >
        <i className={theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon'} />
        {theme === 'dark' ? 'LIGHT' : 'DARK'}
      </button>
    </div>
  );
}
