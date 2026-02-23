// Query option presets for consistent behavior across hooks
import type { UseQueryOptions, QueryKey } from '@tanstack/react-query';

// Always fetch fresh data on mount/focus/reconnect and don't keep cache
export const alwaysFresh = {
  enabled: false,
  staleTime: 0,
  gcTime: 0,
  refetchOnMount: 'always' as const,
  refetchOnReconnect: true,
  refetchOnWindowFocus: true,
} satisfies Partial<UseQueryOptions<unknown, unknown, unknown, QueryKey>>;
