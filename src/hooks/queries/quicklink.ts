import { getQuickLink, type QuickLinkResDto } from '@/services/api/quicklink';
import { useQuery } from '@tanstack/react-query';
import { alwaysFresh } from './presets';
import { useEffect } from 'react';
import { useQuickLinkStore } from '@/store/useQuickLinkStore';

export function useQuickLink(docentId: string, langCd: string) {
  const setQuickLinks = useQuickLinkStore((s) => s.setQuickLinks);

  const query = useQuery<QuickLinkResDto>({
    queryKey: ['quick-link', docentId, langCd],
    queryFn: () => getQuickLink(docentId, { langCd }),
    ...alwaysFresh,
  });

  useEffect(() => {
    if (query.data) {
      setQuickLinks(query.data.links);
    }
  }, [query.data, setQuickLinks]);

  return query;
}
