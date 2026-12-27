import projectSettings from '../config/projects.json';
import projectCache from '../data/projects-cache.json';

export type ProjectLocale = 'ja' | 'en';

export interface Project {
  name: string;
  fullName: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number | null;
  forks: number | null;
  updatedAt: string | null;
  pushedAt: string | null;
  topics: string[];
  homepage: string | null;
  featured: boolean;
}

interface ProjectCache {
  generatedAt: string | null;
  source: string;
  repositories: Project[];
}

const cache = projectCache as ProjectCache;
const settings = projectSettings as {
  overrides: Record<string, { jaDescription?: string; enDescription?: string }>;
};

export function getProjects(locale: ProjectLocale): Project[] {
  return cache.repositories.map((project) => {
    const override = settings.overrides[project.name];
    const localizedDescription =
      locale === 'ja' ? override?.jaDescription : override?.enDescription;

    return {
      ...project,
      description: localizedDescription || project.description,
    };
  });
}

export function formatProjectDate(value: string, locale: ProjectLocale): string {
  return new Intl.DateTimeFormat(locale === 'ja' ? 'ja-JP' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(value));
}
