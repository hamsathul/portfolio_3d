import projects from './data/projects.json';
import { SITE } from './data/profile.js';

export { projects };
export const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));

export const home = {
  path: '/',
  title: 'Hamsathul Haris, AI systems and training in Abu Dhabi',
  description:
    'Hamsathul Haris builds production AI platforms and business systems in the UAE, and trains teams to use AI on real work. See the projects.',
  image: '/og.jpg',
};

export const notFound = {
  path: null,
  title: 'Page not found, Hamsathul Haris',
  description: 'This page does not exist.',
  image: '/og.jpg',
};

export function resolve(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return home;
  const project = path.startsWith('/work/') && bySlug[path.slice(6)];
  if (!project) return notFound;
  return {
    path,
    project,
    title: `${project.name}, a project by Hamsathul Haris`,
    description: project.line,
    image: project.shots[0] ? `/shots/${project.shots[0].src}.webp` : '/og.jpg',
  };
}

export const paths = ['/', ...projects.map((p) => `/work/${p.slug}`)];
export const absolute = (path) => SITE + path;
