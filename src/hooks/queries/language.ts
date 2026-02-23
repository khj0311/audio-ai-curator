import { getLanguages, type LanguageItemDto } from '@/services/api/language';
import { useQuery } from '@tanstack/react-query';
import { alwaysFresh } from './presets';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useEffect } from 'react';

export function useLanguages() {
  const setLanguages = useLanguageStore((s) => s.setLanguages);

  const query = useQuery<LanguageItemDto[]>({
    queryKey: ['common', 'language'],
    queryFn: () => getLanguages(),
    ...alwaysFresh,
  });

  useEffect(() => {
    if (query.data) {
      const langData = query.data.sort((a, b) => {
        if (a.sortOrder > b.sortOrder) return 1;
        if (a.sortOrder < b.sortOrder) return -1;
        return 0;
      });
      setLanguages(langData);
    }
  }, [query.data, setLanguages]);

  return query;
}
