import { useCurrentShortStore } from '@/store/useDocentStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useTokenStore } from '@/store/useTokenStore';
import { useTourSelectionStore } from '@/store/useTourSelectionStore';
import { useTourDetailsStore, useToursStore } from '@/store/useTourStore';
import { useEffect } from 'react';
import { useDocentDetail } from './queries/docent';
import { useQuickLink } from './queries/quicklink';
import { useTourDetails, useTours } from './queries/tours';

export function useApiGetTourList(options?: { enabled?: boolean }) {
  const enabled = options?.enabled ?? true;
  const tours = useToursStore((s) => s.tours);

  const getToken = useTokenStore((s) => s.getToken());
  const langCd = useSettingsStore((s) => s.settings.langCd);
  const voiceType = useSettingsStore((s) => s.settings.voiceType);

  const { refetch: apiGetTours } = useTours();

  useEffect(() => {
    if (!enabled) return;
    if (!getToken || !langCd || !voiceType) return;

    apiGetTours();
  }, [apiGetTours, enabled, getToken, langCd, tours, voiceType]);
}

export function useApiGetTourDetails(tourId: string, options?: { enabled?: boolean }) {
  const enabled = options?.enabled ?? true;
  const tours = useToursStore((s) => s.tours);
  useApiGetTourList({ enabled: enabled && tours === null });

  const getToken = useTokenStore((s) => s.getToken());
  const langCd = useSettingsStore((s) => s.settings.langCd);
  const voiceType = useSettingsStore((s) => s.settings.voiceType);
  const setSelectedTourId = useTourSelectionStore((s) => s.setSelectedTourId);

  const { refetch: apiGetTourDetails } = useTourDetails(tourId!);

  useEffect(() => {
    if (!enabled) return;
    if (!getToken || !tourId || !langCd || !voiceType) return;

    apiGetTourDetails();
    setSelectedTourId(tourId);
  }, [apiGetTourDetails, enabled, getToken, langCd, setSelectedTourId, tourId, voiceType]);
}

export function useApiGetDocentDetails(tourId: string, docentId: string) {
  const tourDetails = useTourDetailsStore((s) => s.tourDetails);
  useApiGetTourDetails(tourId!, { enabled: tourDetails === null });

  const getToken = useTokenStore((s) => s.getToken());
  const langCd = useSettingsStore((s) => s.settings.langCd);
  const voiceType = useSettingsStore((s) => s.settings.voiceType);
  const setSelectedZoneId = useTourSelectionStore((s) => s.setSelectedZoneId);
  const setSelectedDocentId = useTourSelectionStore((s) => s.setSelectedDocentId);
  const setAudioPartIdx = useCurrentShortStore((s) => s.setAudioPartIdx);

  const { refetch: apiGetDocentDetails, isLoading } = useDocentDetail(tourId!, docentId!);
  const { refetch: apiGetQuickLinks } = useQuickLink(docentId!, langCd!);

  useEffect(() => {
    if (!getToken || !tourId || !docentId || !langCd || !voiceType || tourDetails === null) return;

    apiGetDocentDetails();
    apiGetQuickLinks();
    setSelectedDocentId(docentId);
    setAudioPartIdx(0);

    const zoneId = tourDetails.zones.find((zone) => zone.docents.some((docent) => docent.id === Number(docentId)))?.id;
    if (zoneId !== undefined) setSelectedZoneId(String(zoneId));
  }, [
    apiGetDocentDetails,
    apiGetQuickLinks,
    docentId,
    getToken,
    langCd,
    setSelectedZoneId,
    setAudioPartIdx,
    setSelectedDocentId,
    tourDetails,
    tourId,
    voiceType,
  ]);

  return { isLoading };
}
