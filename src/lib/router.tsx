import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

interface RouterContextValue {
  pathname: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  navigate: () => {},
});

function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  const cleaned = path.replace(/\/+$/, '');
  return cleaned || '/';
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [pathname, setPathname] = useState<string>(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (to.startsWith('http://') || to.startsWith('https://') || to.startsWith('mailto:')) {
      window.open(to, '_blank', 'noopener,noreferrer');
      return;
    }

    const [rawPath, hash] = to.split('#');
    const targetPath = normalizePath(rawPath || '/');
    const currentPath = normalizePath(window.location.pathname);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scrollAfter = () => {
      if (hash) {
        let attempts = 0;
        const tryScroll = () => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
          } else if (attempts < 8) {
            attempts += 1;
            requestAnimationFrame(tryScroll);
          }
        };
        requestAnimationFrame(tryScroll);
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };

    if (targetPath === currentPath) {
      if (hash) {
        window.history.replaceState(null, '', `${targetPath}#${hash}`);
        scrollAfter();
      } else {
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      }
      return;
    }

    const commit = () => {
      const nextUrl = hash ? `${targetPath}#${hash}` : targetPath;
      window.history.pushState(null, '', nextUrl);
      flushSync(() => {
        setPathname(targetPath);
      });
      scrollAfter();
    };

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };

    if (!reducedMotion && typeof doc.startViewTransition === 'function') {
      doc.startViewTransition(commit);
    } else {
      commit();
    }
  }, []);

  return (
    <RouterContext.Provider value={{ pathname, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

export function useRouter(): RouterContextValue {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export const Link: React.FC<LinkProps> = ({ to, onClick, children, ...rest }) => {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
