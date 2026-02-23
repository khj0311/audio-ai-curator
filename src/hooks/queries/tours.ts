import { formatZoneDocents } from '@/lib/utils';
import { getTours, postTourDetails, type TourDetailDto, type TourListResDto } from '@/services/api/tours';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useTourDetailsStore, useToursStore } from '@/store/useTourStore';
import { useZoneStore } from '@/store/useZoneStore';
import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { alwaysFresh } from './presets';

export function useTours() {
  const setTours = useToursStore((s) => s.setTours);
  const langCd = useSettingsStore((s) => s.settings.langCd);
  const voiceType = useSettingsStore((s) => s.settings.voiceType);

  const query = useQuery<TourListResDto>({
    queryKey: ['tours', langCd, voiceType],
    queryFn: () => getTours({ langCd, voiceType }),
    ...alwaysFresh,
  });

  useEffect(() => {
    if (query.data) {
      const sortedData = query.data.page.content.sort((a, b) => {
        if (a.sortOrder > b.sortOrder) return 1;
        if (a.sortOrder < b.sortOrder) return -1;
        return 0;
      });
      setTours({ page: { ...query.data.page, content: sortedData } });
    }
  }, [query.data, setTours]);

  return query;
}

export function useTourDetails(tourId: string) {
  const setTourDetails = useTourDetailsStore((s) => s.setTourDetails);
  const setZoneTable = useZoneStore((s) => s.setZoneTable);
  const langCd = useSettingsStore((s) => s.settings.langCd);
  const voiceType = useSettingsStore((s) => s.settings.voiceType);

  const query = useQuery<TourDetailDto>({
    queryKey: ['tours', 'details', tourId, langCd, voiceType],
    queryFn: () => postTourDetails(tourId!, { langCd, voiceType }),
    ...alwaysFresh,
  });

  useEffect(() => {
    if (query.data) {
      setTourDetails(query.data);
      setZoneTable(formatZoneDocents(query.data.zones));
    }
  }, [query.data, setTourDetails, setZoneTable]);

  return query;
}
