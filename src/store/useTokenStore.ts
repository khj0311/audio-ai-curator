import { ConsentStorage } from '@/lib/storage';
import { getCookie, setCookie } from '@/lib/utils';
import { create } from 'zustand';

const parseCookieToken = (raw: string | null) => {
  if (!raw) return null;
  try {
    const decoded = decodeURIComponent(raw);
    const parsed = JSON.parse(decoded);
    if (parsed && typeof parsed.token === 'string') return parsed.token;
  } catch {
    // raw string token
  }
  return raw;
};

const getInitialToken = (): string | null => parseCookieToken(getCookie(ConsentStorage.token));

export interface tokenState {
  token: string | null;
  setToken: (_: string | null) => void;
  clearToken: () => void;
  getToken: () => string | null;
}

export const useTokenStore = create<tokenState>((set) => ({
  token: getInitialToken(),
  setToken: (token) =>
    set(() => {
      setCookie(ConsentStorage.token, token ?? '');
      return { token: token ?? null };
    }),
  clearToken: () =>
    set(() => {
      setCookie(ConsentStorage.token, '');
      return { token: null };
    }),
  getToken: () => {
    return parseCookieToken(getCookie(ConsentStorage.token));
  },
}));
