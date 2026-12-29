import React, { useEffect } from 'react';
import { RouterProvider, useRouter } from './lib/router';
import { ThemeProvider } from './lib/theme';
import { getProjectBySlug } from './data/projects';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { CvPage } from './pages/CvPage';
import { NotFoundPage } from './pages/NotFoundPage';

const AppShell: React.FC = () => {
  const { pathname } = useRouter();

  useEffect(() => {
    if (pathname === '/') {
      document.title = 'Michael Tandeas — Indie Games, Systems & Portfolio';
    } else if (pathname === '/cv') {
      document.title = 'CV / Resume — Michael Tandeas';
    } else if (pathname.startsWith('/projects/')) {
      const slug = pathname.slice('/projects/'.length);
      const proj = getProjectBySlug(slug);
      document.title = proj ? `${proj.title} — Michael Tandeas` : '404 — Michael Tandeas';
    } else {
      document.title = '404 — Michael Tandeas';
    }
  }, [pathname]);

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
    <div className="flex min-h-screen flex-col bg-bg text-fg">
      <Navbar />
      <main id="main-content" className="flex-1">
        {content}
      </main>
      <Footer />
    </div>
  );
};

export function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <AppShell />
      </RouterProvider>
    </ThemeProvider>
  );
}

export default App;
