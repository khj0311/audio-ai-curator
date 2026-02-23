import { postDocentDetail, type DocentDetailDto } from '@/services/api/docent';
import { useDocentDetailsStore } from '@/store/useDocentStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { alwaysFresh } from './presets';

export function useDocentDetail(tourId: string, docentId: string) {
  const setDocentDetail = useDocentDetailsStore((s) => s.setDocentDetails);
  const langCd = useSettingsStore((s) => s.settings.langCd);
  const voiceType = useSettingsStore((s) => s.settings.voiceType);

  const query = useQuery<DocentDetailDto>({
    queryKey: ['docent', 'details', tourId, docentId, langCd, voiceType],
    queryFn: () => postDocentDetail(tourId!, docentId!, { langCd, voiceType }),
    ...alwaysFresh,
  });

  useEffect(() => {
    if (query.data) setDocentDetail(query.data);
  }, [query.data, setDocentDetail]);

  return query;
}

// export function useDocentDetail(tourId?: string, docentId?: string) {
//   const queryClient = useQueryClient();
//   const setDocentDetail = useDocentDetailsStore((s) => s.setDocentDetail);
//   const langCd = useSettingsStore((s) => s.settings.langCd);
//   const voiceType = useSettingsStore((s) => s.settings.voiceType);

//   const {
//     mutate: baseMutate,
//     mutateAsync: baseMutateAsync,
//     ...mutation
//   } = useMutation({
//     mutationKey: ['docents', 'details', tourId, docentId, langCd, voiceType],
//     mutationFn: () => getDocentDetail(tourId!, docentId!, { langCd, voiceType }),
//     onSuccess: (data) => {
//       setDocentDetail(data);
//       queryClient.invalidateQueries({ queryKey: ['docents', 'details'] });
//     },
//   });

//   const safeMutate = useCallback(() => {
//     if (!tourId || !docentId) return;
//     baseMutate();
//   }, [baseMutate, docentId, tourId]);

//   const safeMutateAsync = useCallback(() => {
//     if (!tourId || !docentId) return Promise.resolve(undefined as never);
//     return baseMutateAsync();
//   }, [baseMutateAsync, docentId, tourId]);

//   return { ...mutation, mutate: safeMutate, mutateAsync: safeMutateAsync, canMutate: Boolean(tourId && docentId) };
// }
