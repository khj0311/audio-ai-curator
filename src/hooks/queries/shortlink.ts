import { getShortLink, type ShortLinkResDto } from '@/services/api/shortlink';
import { useQuery } from '@tanstack/react-query';
import { alwaysFresh } from './presets';

export function useShortLink(code: string) {
  return useQuery<ShortLinkResDto>({
    queryKey: ['short-link', code],
    queryFn: () => getShortLink(code),
    ...alwaysFresh,
  });
}
