import { SITE_CONFIG } from '../data/siteConfig';
import type { Language } from '../data/translations';

export interface SeoConfig {
  title: string;
  description: string;
  cleanPath: string;
  lang: Language;
  ogImage?: string;
  jsonLd?: Record<string, unknown>[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string): void {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applySeo({ title, description, cleanPath, lang, ogImage, jsonLd }: SeoConfig): void {
  if (typeof document === 'undefined') return;
  const base = SITE_CONFIG.domain.replace(/\/$/, '');
  const normalizedPath = cleanPath === '/' ? '' : cleanPath;
  const canonicalUrl = `${base}/${lang}${normalizedPath}`;
  const siUrl = `${base}/si${normalizedPath}`;
  const enUrl = `${base}/en${normalizedPath}`;
  const defaultUrl = `${base}${cleanPath === '/' ? '/' : cleanPath}`;
  const image = ogImage || `${base}/logo.png`;

  document.documentElement.lang = lang;
  document.title = title;

  upsertMeta('name', 'description', description);
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', image);
  upsertMeta('property', 'og:locale', lang === 'si' ? 'si_LK' : 'en_LK');
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', image);

  upsertLink('canonical', canonicalUrl);
  upsertLink('alternate', siUrl, 'si');
  upsertLink('alternate', enUrl, 'en');
  upsertLink('alternate', defaultUrl, 'x-default');

  const existingScripts = document.querySelectorAll('script[data-vaastu-jsonld="true"]');
  existingScripts.forEach((s) => s.remove());

  if (jsonLd && jsonLd.length > 0) {
    jsonLd.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-vaastu-jsonld', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }
}

export function getOrganizationJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Vaastu.lk — Vaastu Planning Techniques & Research Institute',
    url: SITE_CONFIG.domain,
    logo: `${SITE_CONFIG.domain}/logo.png`,
    telephone: SITE_CONFIG.contact.phoneDisplay,
    email: SITE_CONFIG.contact.email,
    foundingDate: '1985',
    founder: {
      '@type': 'Person',
      name: SITE_CONFIG.contact.phoneDisplay ? 'J. Godakanda Arachchi' : 'J. Godakanda Arachchi',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'No. 76/1, Third Lane, Piliyandala Road, Godigamuwa',
      addressLocality: 'Maharagama',
      addressCountry: 'LK',
    },
    sameAs: [
      SITE_CONFIG.contact.youtubeUrl,
      SITE_CONFIG.contact.facebookUrl,
      SITE_CONFIG.contact.instagramUrl,
      SITE_CONFIG.contact.tiktokUrl,
      SITE_CONFIG.contact.linkedinUrl,
    ],
  };
}
