import { useEffect, useState } from 'react';
import Navigation from './components/Navigation';
import Bento from './components/Bento';
import Footer from './components/Footer';

type Theme = 'light' | 'dark';

function initialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  const saved = window.localStorage.getItem('pranto-theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(initialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('pranto-theme', theme);
  }, [theme]);

  return (
    <div style={{ background: 'var(--canvas)', minHeight: '100vh', position: 'relative', overflowX: 'clip', maxWidth: '100%' }}>
      <div className="wrap">
        <Navigation theme={theme} onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))} />
        <Bento />
        <Footer />
      </div>
    </div>
  );
}
