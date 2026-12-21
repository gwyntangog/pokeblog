export function withBase(path: string): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:') || path.startsWith('#')) {
    return path;
  }

  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;

  if (path === '/' || path === '') {
    return base;
  }

  const [pathname, query] = path.split('?');
  const clean = pathname.startsWith('/') ? pathname.slice(1) : pathname;
  return query ? `${base}${clean}?${query}` : `${base}${clean}`;
}
