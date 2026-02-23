export function prettifySegment(segment?: string): string {
  if (!segment) return '';
  return segment
    .split('-')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}
