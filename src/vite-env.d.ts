/// <reference types="vite/client" />

declare module 'virtual:project-media' {
  export interface ProjectMediaBundle {
    images: string[];
    video?: string;
  }
  export const PROJECT_MEDIA: Record<string, ProjectMediaBundle>;
}
