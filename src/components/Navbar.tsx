import React, { useEffect, useRef, useState } from 'react';
import { Link, useRouter } from '../lib/router';
import { PROFILE } from '../data/profile';
import { ScrambleText } from './ScrambleText';

export const Navbar: React.FC = () => {
  const { pathname } = useRouter();
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 44);

      const vh = window.innerHeight;
      const docH = document.documentElement.scrollHeight - vh;
      const pct = docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${pct})`;
      }

      if (pathname === '/') {
        const ids = ['top', 'about', 'games', 'work', 'info'];
        const probe = vh * 0.42;
        let current = '';
        for (let i = ids.length - 1; i >= 0; i--) {
          const el = document.getElementById(ids[i]);
          if (el && el.getBoundingClientRect().top <= probe) {
            current = ids[i];
            break;
          }
        }
        setActiveSection(current);
      } else {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  return (
    <>
      <a href="#main-content" className="skip-link no-print">
        Skip to content
      </a>

      <div ref={progressRef} className="scroll-thread no-print" aria-hidden="true" />

      <header className={`topbar no-print ${scrolled ? 'is-scrolled' : ''}`}>
        <Link to="/" className="topbar__brand" aria-label={`${PROFILE.name} — Home`}>
          <span className="topbar__dot" aria-hidden="true" />
          <ScrambleText text={PROFILE.name} />
        </Link>

        <nav className="topbar__nav" aria-label="Primary navigation">
          <Link
            to="/#about"
            className={`nav-item hide-xs ${activeSection === 'about' ? 'is-active' : ''}`}
          >
            <ScrambleText text="About" />
          </Link>
          <Link
            to="/#games"
            className={`nav-item ${
              activeSection === 'games' ||
              pathname === '/projects/sect-ascendant' ||
              pathname === '/projects/what-was-forgotten'
                ? 'is-active'
                : ''
            }`}
          >
            <ScrambleText text="Games" />
          </Link>
          <Link
            to="/#work"
            className={`nav-item ${
              activeSection === 'work' ||
              (pathname.startsWith('/projects/') &&
                pathname !== '/projects/sect-ascendant' &&
                pathname !== '/projects/what-was-forgotten')
                ? 'is-active'
                : ''
            }`}
          >
            <ScrambleText text="Systems" />
          </Link>
          <Link
            to="/#info"
            className={`nav-item hide-xs ${activeSection === 'info' ? 'is-active' : ''}`}
          >
            <ScrambleText text="Info" />
          </Link>
          <Link
            to="/cv"
            className={`nav-item ${pathname === '/cv' ? 'is-active' : ''}`}
          >
            <ScrambleText text="CV ↗" />
          </Link>
        </nav>
      </header>
    </>
  );
};
