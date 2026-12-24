import type { Language } from '../data/translations';

export type RoutePage =
  | { name: 'home' }
  | { name: 'consultations' }
  | { name: 'projects' }
  | { name: 'project-detail'; slug: string }
  | { name: 'shop' }
  | { name: 'shop-detail'; slug: string }
  | { name: 'courses' }
  | { name: 'course-detail'; slug: string }
  | { name: 'magazines' }
  | { name: 'tools' }
  | { name: 'research' }
  | { name: 'about' }
  | { name: 'contact' }
  | { name: 'privacy-policy' }
  | { name: 'terms-and-conditions' }
  | { name: 'refund-policy' }
  | { name: 'delivery-policy' }
  | { name: 'admin' }
  | { name: 'not-found'; path: string };

export interface ParsedRoute {
  langPrefix: Language | null;
  cleanPath: string;
  page: RoutePage;
}

export function parseRoute(pathname: string): ParsedRoute {
  const raw = pathname.replace(/\/+$/, '') || '/';
  let langPrefix: Language | null = null;
  let cleanPath = raw;

  if (raw === '/si' || raw.startsWith('/si/')) {
    langPrefix = 'si';
    cleanPath = raw.slice(3) || '/';
  } else if (raw === '/en' || raw.startsWith('/en/')) {
    langPrefix = 'en';
    cleanPath = raw.slice(3) || '/';
  }

  let page: RoutePage;
  if (cleanPath === '/') page = { name: 'home' };
  else if (cleanPath === '/consultations') page = { name: 'consultations' };
  else if (cleanPath === '/projects') page = { name: 'projects' };
  else if (cleanPath.startsWith('/projects/')) {
    page = { name: 'project-detail', slug: decodeURIComponent(cleanPath.slice('/projects/'.length)) };
  } else if (cleanPath === '/shop') page = { name: 'shop' };
  else if (cleanPath.startsWith('/shop/')) {
    page = { name: 'shop-detail', slug: decodeURIComponent(cleanPath.slice('/shop/'.length)) };
  } else if (cleanPath === '/courses') page = { name: 'courses' };
  else if (cleanPath.startsWith('/courses/')) {
    page = { name: 'course-detail', slug: decodeURIComponent(cleanPath.slice('/courses/'.length)) };
  } else if (cleanPath === '/magazines') page = { name: 'magazines' };
  else if (cleanPath === '/tools') page = { name: 'tools' };
  else if (cleanPath === '/research') page = { name: 'research' };
  else if (cleanPath === '/about') page = { name: 'about' };
  else if (cleanPath === '/contact') page = { name: 'contact' };
  else if (cleanPath === '/privacy-policy') page = { name: 'privacy-policy' };
  else if (cleanPath === '/terms-and-conditions') page = { name: 'terms-and-conditions' };
  else if (cleanPath === '/refund-policy') page = { name: 'refund-policy' };
  else if (cleanPath === '/delivery-policy') page = { name: 'delivery-policy' };
  else if (cleanPath === '/admin') page = { name: 'admin' };
  else page = { name: 'not-found', path: cleanPath };

  return { langPrefix, cleanPath, page };
}

export function buildLocalizedPath(cleanPath: string, lang: Language): string {
  const normalized = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  if (normalized === '/') return `/${lang}`;
  return `/${lang}${normalized}`;
}
