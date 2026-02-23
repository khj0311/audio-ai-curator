import { useLocation, useMatches, type UIMatch } from 'react-router-dom';
import type { RouteHandle, RouteMeta } from '../types/route';
import { prettifySegment } from '../utils/segment';

export interface BreadcrumbsItemProps {
  label: string;
  to?: string;
}

export interface UseRouteMetaResult {
  meta: RouteMeta;
  title: string;
  breadcrumbsItems: BreadcrumbsItemProps[];
}

export function useRouteMeta(): UseRouteMetaResult {
  type UIMatchWithBase = UIMatch<unknown, RouteHandle> & { pathnameBase?: string };
  const matches = useMatches() as UIMatchWithBase[];
  const location = useLocation();

  const metaStack: RouteMeta[] = matches.map((m) => {
    const handle: RouteHandle | undefined = m.handle;
    if (!handle) return {};
    return {
      ...(handle.meta || {}),
      title: handle.meta?.title ?? handle.title,
      breadcrumb: handle.meta?.breadcrumb ?? handle.breadcrumb,
    } as RouteMeta;
  });

  const meta = [...metaStack].reverse().reduce<RouteMeta>(
    (acc, m) => ({
      ...acc,
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      ...Object.fromEntries(Object.entries(m).filter(([_, v]) => v !== undefined)),
    }),
    {},
  );

  const pathSegments = location.pathname.split('/').filter(Boolean);
  const fallbackTitle = prettifySegment(pathSegments[pathSegments.length - 1]) || 'Home';
  const title = meta.title || fallbackTitle;

  const breadcrumbsItems = matches
    .map<BreadcrumbsItemProps | null>((m) => {
      const handle: RouteHandle | undefined = m.handle;
      const label = handle?.meta?.breadcrumb || handle?.meta?.title || handle?.breadcrumb || handle?.title;
      const base = m.pathnameBase ?? m.pathname ?? '';

      if (label) return { label: String(label), to: base };

      const segment = String(base).split('/').filter(Boolean).pop();
      if (!segment) return null;
      return { label: prettifySegment(segment), to: base };
    })
    .filter((v): v is BreadcrumbsItemProps => v !== null);

  return { meta, title, breadcrumbsItems };
}
