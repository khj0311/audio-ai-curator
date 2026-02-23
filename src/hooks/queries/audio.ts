import { postDocentAudioPlay, type DocentAudioPlayReqDto, type DocentAudioPlayResDto } from '@/services/api/audio';
import { useQuery } from '@tanstack/react-query';
import { alwaysFresh } from './presets';

export function useDocentAudioStart(params: DocentAudioPlayReqDto) {
  return useQuery<DocentAudioPlayResDto>({
    queryKey: ['dashboards', 'audio', 'start', params],
    queryFn: () => postDocentAudioPlay(params),
    ...alwaysFresh,
  });
}
