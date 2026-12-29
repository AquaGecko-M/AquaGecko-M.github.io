import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { Link, useRouter } from '../lib/router';
import { useTheme } from '../lib/theme';
import { PROFILE } from '../data/profile';

export const Navbar: React.FC = () => {
  const { pathname } = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection('');
      return;
    }

    const onScroll = () => {
      const probe = window.innerHeight * 0.36;
      const ids = ['games', 'projects', 'about'];
      let current = '';
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.getBoundingClientRect().top <= probe) {
          current = ids[i];
          break;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const isGameRoute =
    pathname === '/projects/sect-ascendant' || pathname === '/projects/what-was-forgotten';
  const isSystemRoute = pathname.startsWith('/projects/') && !isGameRoute;

  const navLinkClass = (active: boolean) =>
    `inline-flex min-h-[36px] shrink-0 items-center whitespace-nowrap rounded-lg px-2 text-xs font-medium transition-colors sm:min-h-[38px] sm:px-3 sm:text-[13px] ${
      active
        ? 'bg-accent/15 text-accent-strong'
        : 'text-muted hover:bg-surface-2 hover:text-fg'
    }`;

  return (
    <>
      <a href="#main-content" className="skip-link no-print">
        Skip to content
      </a>

      <header className="no-print sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <div className="nav-pill mx-auto flex h-13 max-w-[1120px] items-center justify-between gap-1.5 rounded-2xl px-2.5 py-1.5 sm:h-14 sm:gap-2 sm:px-4">
          <Link
            to="/"
            className="inline-flex min-h-[38px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-1 text-fg transition-opacity hover:opacity-85"
            aria-label={`${PROFILE.name} — Home`}
          >
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-fg font-display text-xs font-extrabold text-bg"
              aria-hidden="true"
            >
              M
            </span>
            <span className="font-display text-[13px] font-bold tracking-tight sm:text-sm">
              <span className="sm:hidden">Michael</span>
              <span className="hidden sm:inline">{PROFILE.name}</span>
            </span>
          </Link>

          <nav className="flex shrink-0 items-center gap-0.5 sm:gap-1" aria-label="Primary navigation">
            <Link to="/#games" className={navLinkClass(activeSection === 'games' || isGameRoute)}>
              Games
            </Link>
            <Link
              to="/#projects"
              className={navLinkClass(activeSection === 'projects' || isSystemRoute)}
            >
              Systems
            </Link>
            <Link
              to="/#about"
              className={`hidden sm:inline-flex ${navLinkClass(activeSection === 'about')}`}
            >
              About
            </Link>
            <Link to="/cv" className={navLinkClass(pathname === '/cv')}>
              CV
            </Link>

            <span className="mx-1 h-4 w-px shrink-0 bg-line sm:mx-1.5" aria-hidden="true" />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:border-line-strong hover:bg-surface-2 hover:text-fg sm:h-9 sm:w-9"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </nav>
        </div>
      </header>
    </>
  );
};
