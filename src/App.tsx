import React, { useEffect, useState } from 'react';
import { RouterProvider, useRouter } from './lib/router';
import { getProjectBySlug } from './data/projects';
import { Navbar } from './components/Navbar';
import { EntranceLoader } from './components/EntranceLoader';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { CvPage } from './pages/CvPage';
import { NotFoundPage } from './pages/NotFoundPage';

const AppShell: React.FC = () => {
  const { pathname, navigate } = useRouter();
  const [replayKey, setReplayKey] = useState(0);

  // Sync document title per route
  useEffect(() => {
    if (pathname === '/') {
      document.title = 'Michael Tandeas — Portfolio & Indie Game Hub';
    } else if (pathname === '/cv') {
      document.title = 'CV / Resume — Michael Tandeas';
    } else if (pathname.startsWith('/projects/')) {
      const slug = pathname.slice('/projects/'.length);
      const proj = getProjectBySlug(slug);
      document.title = proj
        ? `${proj.title} — Michael Tandeas`
        : '404 — Michael Tandeas';
    } else {
      document.title = '404 — Michael Tandeas';
    }
  }, [pathname]);

  // Ensure hero / page content is always ready on non-home routes
  useEffect(() => {
    if (pathname !== '/') {
      document.body.classList.add('is-ready');
    }
  }, [pathname]);

  const handleReplayIntro = () => {
    if (pathname !== '/') {
      navigate('/');
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
    setReplayKey((k) => k + 1);
  };

  let content: React.ReactNode;
  if (pathname === '/') {
    content = <HomePage />;
  } else if (pathname === '/cv') {
    content = <CvPage />;
  } else if (pathname.startsWith('/projects/')) {
    const slug = pathname.slice('/projects/'.length);
    content = <ProjectDetailPage slug={slug} />;
  } else {
    content = <NotFoundPage />;
  }

  return (
    <div className="min-h-screen bg-obsidian text-bone flex flex-col">
      <div className="grain-overlay no-print" aria-hidden="true" />
      <EntranceLoader replayKey={replayKey} skipInitial={pathname !== '/'} />
      <Navbar />
      <main id="main-content" className="flex-1">
        {content}
      </main>
      <Footer onReplayIntro={handleReplayIntro} />
    </div>
  );
};

export function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}

export default App;
