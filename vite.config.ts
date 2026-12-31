import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.avif']);
const VIDEO_EXTS = new Set(['.mp4', '.webm']);

function fileVersionHash(filePath: string): string {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex').slice(0, 8);
}

interface ProjectMediaBundle {
  images: string[];
  video?: string;
}

function scanProjectMedia(rootDir: string): Record<string, ProjectMediaBundle> {
  const baseDir = path.join(rootDir, 'public', 'images', 'projects');
  const manifest: Record<string, ProjectMediaBundle> = {};
  if (!fs.existsSync(baseDir)) return manifest;

  for (const entry of fs.readdirSync(baseDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const slugDir = path.join(baseDir, entry.name);
    const entries = fs.readdirSync(slugDir, { withFileTypes: true }).filter((f) => f.isFile());

    const images = entries
      .filter((f) => IMAGE_EXTS.has(path.extname(f.name).toLowerCase()))
      .map((f) => f.name)
      .sort((a, b) => {
        const aCover = /^cover\./i.test(a) ? 0 : 1;
        const bCover = /^cover\./i.test(b) ? 0 : 1;
        if (aCover !== bCover) return aCover - bCover;
        return a.localeCompare(b);
      })
      .map((name) => {
        const hash = fileVersionHash(path.join(slugDir, name));
        return `/images/projects/${encodeURIComponent(entry.name)}/${encodeURIComponent(name)}?v=${hash}`;
      });

    const videos = entries
      .filter((f) => VIDEO_EXTS.has(path.extname(f.name).toLowerCase()))
      .map((f) => f.name)
      .sort((a, b) => {
        const aMain = /^gameplay\./i.test(a) ? 0 : 1;
        const bMain = /^gameplay\./i.test(b) ? 0 : 1;
        if (aMain !== bMain) return aMain - bMain;
        return a.localeCompare(b);
      });

    if (images.length > 0 || videos.length > 0) {
      manifest[entry.name] = {
        images,
        ...(videos[0]
          ? {
              video: `/images/projects/${encodeURIComponent(entry.name)}/${encodeURIComponent(videos[0])}?v=${fileVersionHash(path.join(slugDir, videos[0]))}`,
            }
          : {}),
      };
    }
  }
  return manifest;
}

function projectMediaPlugin(): Plugin {
  const virtualId = 'virtual:project-media';
  const resolvedId = '\0' + virtualId;
  let rootDir = process.cwd();

  return {
    name: 'project-media-manifest',
    configResolved(config) {
      rootDir = config.root;
    },
    resolveId(id) {
      if (id === virtualId) return resolvedId;
    },
    load(id) {
      if (id === resolvedId) {
        const data = scanProjectMedia(rootDir);
        return `export const PROJECT_MEDIA = ${JSON.stringify(data)};`;
      }
    },
    configureServer(server) {
      const mediaRoot = path.join(rootDir, 'public', 'images', 'projects');
      const invalidate = (filePath: string) => {
        if (!filePath.startsWith(mediaRoot)) return;
        const mod = server.moduleGraph.getModuleById(resolvedId);
        if (mod) {
          server.moduleGraph.invalidateModule(mod);
          server.ws.send({ type: 'full-reload' });
        }
      };
      server.watcher.on('add', invalidate);
      server.watcher.on('unlink', invalidate);
    },
  };
}

export default defineConfig({
  plugins: [react(), projectMediaPlugin()],
  base: '/',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
