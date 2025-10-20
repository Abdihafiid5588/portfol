export function buildSrcSet(base, widths = [480, 768, 1024, 1600]) {
  if (!base) return undefined;
  // If base is a data URI, return undefined (browser will ignore srcSet)
  if (String(base).startsWith('data:')) return undefined;
  const [path, query = ''] = base.split('?');
  const extIndex = path.lastIndexOf('.');
  if (extIndex < 0) return undefined;
  const name = path.slice(0, extIndex);
  const ext = path.slice(extIndex);
  const q = query ? `?${query}` : '';
  return widths.map(w => `${name}-${w}${ext}${q} ${w}w`).join(', ');
}
