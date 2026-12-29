import React from 'react';
import { ArrowLeft, ArrowUpRight, Download, Lock, Wrench } from 'lucide-react';
import {
  getAdjacentProjects,
  getProjectBySlug,
  getProjectMedia,
  getProjectVideo,
} from '../data/projects';
import { Link } from '../lib/router';
import { GameShowcaseStage } from '../components/GameShowcaseStage';
import { NotFoundPage } from './NotFoundPage';

interface ProjectDetailPageProps {
  slug: string;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ slug }) => {
  const project = getProjectBySlug(slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const { prev, next } = getAdjacentProjects(project.slug);
  const mediaList = getProjectMedia(project.slug);
  const videoSrc = getProjectVideo(project.slug);
  const hasMedia = mediaList.length > 0 || Boolean(videoSrc);

  return (
    <article className="px-4 pb-20 pt-10 sm:px-6 sm:pb-24 sm:pt-14">
      <div className="mx-auto max-w-[1120px]">
        {/* Top Breadcrumb & Badges */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            to={project.kind === 'game' ? '/#games' : '/#projects'}
            className="inline-flex min-h-[40px] items-center gap-2 font-mono text-xs uppercase tracking-[0.06em] text-muted transition-colors hover:text-fg"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to {project.kind === 'game' ? 'Indie Games' : 'Selected Engineering'}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="rounded-full border border-line bg-surface px-3 py-1 text-accent">
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-muted">
              <Lock className="h-3 w-3" aria-hidden="true" />
              <span>{project.visibility === 'private' ? 'Private Source' : 'Public Source'}</span>
            </span>
          </div>
        </div>

        {/* Header */}
        <header className="mb-10">
          <h1
            className="m-0 font-display font-extrabold tracking-[-0.035em] text-fg"
            style={{ fontSize: 'clamp(2.1rem, 5vw, 3.8rem)', lineHeight: 1.06 }}
          >
            {project.title}
          </h1>
          <p className="mt-4 max-w-[65ch] text-base leading-[1.68] text-muted sm:text-lg">
            {project.oneLiner}
          </p>

          {/* Primary Actions: Live Links or Real Game Downloads */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.builds?.map((b) => (
              <a
                key={b.url}
                href={b.url}
                download
                className={b.primary ? 'btn-accent' : 'btn-secondary'}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{b.label}</span>
                <span className="font-mono text-xs opacity-80">
                  ({b.version} · {b.size})
                </span>
              </a>
            ))}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent"
              >
                <span>{project.liveLabel ?? 'Open Live Site'}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            {project.visibility === 'public' && project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                View Source on GitHub ↗
              </a>
            )}
          </div>

          {project.buildNote && (
            <p className="m-0 mt-3 font-mono text-xs text-muted-2">{project.buildNote}</p>
          )}

          {/* Metadata Strip */}
          <div className="mt-8 grid grid-cols-1 gap-4 border-y border-line py-5 font-mono text-xs sm:grid-cols-3">
            <div>
              <div className="text-muted-2">STATUS</div>
              <div className="mt-1 font-medium text-fg">{project.status}</div>
            </div>
            <div>
              <div className="text-muted-2">PLATFORMS</div>
              <div className="mt-1 font-medium text-fg">{project.platforms}</div>
            </div>
            <div>
              <div className="text-muted-2">SOURCE ACCESS</div>
              <div className="mt-1 font-medium text-fg">
                {project.visibility === 'private'
                  ? 'Private Repository (Showcase & Builds)'
                  : 'Public Repository'}
              </div>
            </div>
          </div>
        </header>

        {/* Full Interactive Media & Gameplay Stage (when real captures exist) */}
        {hasMedia && (
          <section className="mb-12" aria-label={`${project.title} gameplay and screenshots`}>
            <GameShowcaseStage project={project} priority />
          </section>
        )}

        {/* Narrative Breakdown & Sidebar */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-8 lg:col-span-8">
            {project.whyMade && (
              <section className="border-t border-line pt-6">
                <h2 className="m-0 mb-2.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent">
                  Why I Made It
                </h2>
                <p className="m-0 text-base leading-[1.72] text-fg/90">{project.whyMade}</p>
              </section>
            )}

            {project.myPart && (
              <section className="border-t border-line pt-6">
                <h2 className="m-0 mb-2.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent">
                  My Part &amp; Craft Ownership
                </h2>
                <p className="m-0 text-base leading-[1.72] text-fg/90">{project.myPart}</p>
              </section>
            )}

            {project.hardestProblem && (
              <section className="border-t border-line pt-6">
                <h2 className="m-0 mb-2.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent">
                  Hardest Problem &amp; How I Solved It
                </h2>
                <p className="m-0 text-base leading-[1.72] text-fg/90">
                  {project.hardestProblem}
                </p>
              </section>
            )}

            {project.highlights && project.highlights.length > 0 && (
              <section className="border-t border-line pt-6">
                <h2 className="m-0 mb-2.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent">
                  Highlights
                </h2>
                <ul className="m-0 list-disc space-y-2 pl-5 text-base leading-[1.7] text-fg/90">
                  {project.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <div className="surface-card rounded-2xl p-6">
              <h2 className="m-0 mb-4 flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent">
                <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tools &amp; Stack</span>
              </h2>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {project.tools.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-md border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs text-fg"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>

            {project.builds && project.builds.length > 0 && (
              <div className="surface-card rounded-2xl p-6">
                <h2 className="m-0 mb-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent">
                  Builds
                </h2>
                <p className="m-0 mb-4 text-xs leading-relaxed text-muted">
                  Direct files hosted on <span className="font-mono">games.michaeltandeas.me</span>.
                </p>
                <div className="space-y-2.5">
                  {project.builds.map((b) => (
                    <a
                      key={b.url}
                      href={b.url}
                      download
                      className="flex min-h-[44px] items-center justify-between gap-2 rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 text-xs font-medium text-fg transition-colors hover:border-accent hover:text-accent"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{b.label}</span>
                      </span>
                      <span className="font-mono text-[11px] text-muted">
                        {b.version} · {b.size}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}

            <div className="surface-card rounded-2xl p-6">
              <h2 className="m-0 mb-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent">
                Want to walk through it?
              </h2>
              <p className="m-0 mb-4 text-sm leading-relaxed text-muted">
                Happy to demo builds, design choices, or systems architecture directly.
              </p>
              <Link to="/cv" className="btn-primary w-full">
                View CV &amp; Contact →
              </Link>
            </div>
          </aside>
        </div>

        {/* Adjacent Showcase Navigation */}
        <nav
          aria-label="Adjacent projects"
          className="mt-16 grid grid-cols-1 gap-4 border-t border-line pt-8 sm:grid-cols-2"
        >
          <Link
            to={`/projects/${prev.slug}`}
            className="surface-card group rounded-2xl p-5"
          >
            <div className="font-mono text-xs uppercase text-muted">← Previous</div>
            <div className="mt-1 font-display text-lg font-bold text-fg transition-colors group-hover:text-accent">
              {prev.title}
            </div>
          </Link>

          <Link
            to={`/projects/${next.slug}`}
            className="surface-card group rounded-2xl p-5 text-left sm:text-right"
          >
            <div className="font-mono text-xs uppercase text-muted">Next →</div>
            <div className="mt-1 font-display text-lg font-bold text-fg transition-colors group-hover:text-accent">
              {next.title}
            </div>
          </Link>
        </nav>
      </div>
    </article>
  );
};
