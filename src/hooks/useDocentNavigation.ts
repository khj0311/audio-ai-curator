import type { DocentNavigation } from '@/components/audioplayer/AudioPlayer';
import type { DocentListDto, TourDetailDto } from '@/services/api/tours';
import { useMemo } from 'react';

export function useDocentNavigation(tourDetails: TourDetailDto | null, docentId?: string) {
  return useMemo<DocentNavigation>(() => {
    if (!tourDetails) return { docents: [], prev: null, next: null, nextZoneTitle: '' };

    const docents: DocentListDto[] = [];
    const zoneByDocentId = new Map<string, string>();

    tourDetails.zones.forEach((zone) => {
      zone.docents.forEach((docent) => {
        docents.push(docent);
        zoneByDocentId.set(String(docent.id), zone.title);
      });
    });

    const idx = docents.findIndex((item) => String(item.id) === docentId);
    const prev = idx > 0 ? docents[idx - 1] : null;
    const next = idx >= 0 && idx < docents.length - 1 ? docents[idx + 1] : null;
    const nextZoneTitle = next ? (zoneByDocentId.get(String(next.id)) ?? '') : '';

    return { docents, prev, next, nextZoneTitle };
  }, [docentId, tourDetails]);
}
