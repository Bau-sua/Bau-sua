import { ui, defaultLocale, type Locale, type UiKey } from './ui';

// Deployed under a project page (https://bau-sua.github.io/Bau-sua/), so every
// internal URL has to carry the Astro base path. BASE_URL is '' when no base is
// configured and '/Bau-sua/' when it is.
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

export function withBase(path: string): string {
  if (/^[a-z]+:/i.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE}${clean}`;
}

export function stripBase(pathname: string): string {
  if (BASE && (pathname === BASE || pathname.startsWith(`${BASE}/`))) {
    return pathname.slice(BASE.length) || '/';
  }
  return pathname;
}

export function getLocaleFromUrl(url: URL): Locale {
  const [, maybe] = stripBase(url.pathname).split('/');
  if (maybe === 'es') return 'es';
  return 'en';
}

export function t(locale: Locale, key: UiKey): string {
  return ui[locale][key] ?? ui[defaultLocale][key];
}

export function localePath(locale: Locale, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'en') return withBase(clean === '' ? '/' : clean);
  return withBase(clean === '/' ? '/es/' : `/es${clean}`);
}

export function switchLocalePath(url: URL): string {
  const locale = getLocaleFromUrl(url);
  const path = stripBase(url.pathname);
  if (locale === 'es') {
    const next = path.replace(/^\/es(?=\/|$)/, '') || '/';
    return withBase(next);
  }
  return withBase(path === '/' ? '/es/' : `/es${path}`);
}

export function alternateLinks(pathname: string, site: URL | string): { en: string; es: string; xDefault: string } {
  const clean = stripBase(pathname).replace(/^\/es(?=\/|$)/, '') || '/';
  const enPath = clean === '/' ? '/' : clean;
  const esPath = clean === '/' ? '/es/' : `/es${clean}`;
  const en = new URL(withBase(enPath), site).toString();
  const es = new URL(withBase(esPath), site).toString();
  return { en, es, xDefault: en };
}
