import { ui, defaultLocale, type Locale, type UiKey } from './ui';

export function getLocaleFromUrl(url: URL): Locale {
  const [, maybe] = url.pathname.split('/');
  if (maybe === 'es') return 'es';
  return 'en';
}

export function t(locale: Locale, key: UiKey): string {
  return ui[locale][key] ?? ui[defaultLocale][key];
}

export function localePath(locale: Locale, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'en') return clean === '' ? '/' : clean;
  return clean === '/' ? '/es/' : `/es${clean}`;
}

export function switchLocalePath(url: URL): string {
  const locale = getLocaleFromUrl(url);
  const path = url.pathname;
  if (locale === 'es') {
    const next = path.replace(/^\/es(?=\/|$)/, '') || '/';
    return next;
  }
  return path === '/' ? '/es/' : `/es${path}`;
}

export function alternateLinks(pathname: string, site: URL | string): { en: string; es: string; xDefault: string } {
  const clean = pathname.replace(/^\/es(?=\/|$)/, '') || '/';
  const en = new URL(clean === '/' ? '/' : clean, site).toString();
  const es = new URL(clean === '/' ? '/es/' : `/es${clean}`, site).toString();
  return { en, es, xDefault: en };
}
