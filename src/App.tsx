import React, { useEffect, useState } from 'react';
import { RouterProvider, useRouter } from './lib/router';
import { AmbientAudioProvider } from './lib/audio';
import { getProjectBySlug } from './data/projects';
import { Navbar } from './components/Navbar';
import { EntranceLoader } from './components/EntranceLoader';
import { AmbientAudioToggle } from './components/AmbientAudioToggle';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { CvPage } from './pages/CvPage';
import { NotFoundPage } from './pages/NotFoundPage';

const AppShell: React.FC = () => {
  const { pathname, navigate } = useRouter();
  const [replayKey, setReplayKey] = useState(0);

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
    <div className="flex min-h-screen flex-col bg-obsidian text-bone">
      <div className="grain-overlay no-print" aria-hidden="true" />
      <EntranceLoader replayKey={replayKey} skipInitial={pathname !== '/'} />
      <Navbar />
      <main id="main-content" className="flex-1">
        {content}
      </main>
      <Footer onReplayIntro={handleReplayIntro} />
      <AmbientAudioToggle />
    </div>
  );
};

export function App() {
  return (
    <AmbientAudioProvider>
      <RouterProvider>
        <AppShell />
      </RouterProvider>
    </AmbientAudioProvider>
  );
}

export default App;
