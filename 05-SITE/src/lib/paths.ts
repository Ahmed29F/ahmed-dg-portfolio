export type Locale = 'ar' | 'en';

export function getBasePath(): string {
  const raw = import.meta.env.BASE_URL || '/';
  return raw.endsWith('/') ? raw : `${raw}/`;
}

export function withBase(path: string): string {
  const base = getBasePath();
  if (!path) return base;
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('#')) {
    return path;
  }
  const clean = path.replace(/^\/+/, '');
  return `${base}${clean}`;
}

export function stripBase(pathname: string): string {
  const base = getBasePath();
  if (base !== '/' && pathname.startsWith(base)) {
    return '/' + pathname.slice(base.length);
  }
  return pathname.startsWith('/') ? pathname : `/${pathname}`;
}

export function switchLocalePath(currentPathname: string, targetLocale: Locale): string {
  const rel = stripBase(currentPathname);
  const replaced = rel.replace(/^\/(ar|en)(\/|$)/, `/${targetLocale}$2`);
  if (replaced === rel && !rel.startsWith(`/${targetLocale}`)) {
    return withBase(`${targetLocale}/`);
  }
  return withBase(replaced);
}

export function localeHref(locale: Locale, subPath = ''): string {
  const clean = subPath.replace(/^\/+/, '');
  return withBase(`${locale}/${clean}`);
}
