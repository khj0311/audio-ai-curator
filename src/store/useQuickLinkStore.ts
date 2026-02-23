import type { QuickLinkItem } from '@/services/api/quicklink';
import { create } from 'zustand';

export interface QuickLinkState {
  quickLinks: QuickLinkItem[];
  setQuickLinks: (_: QuickLinkItem[]) => void;
}

export const useQuickLinkStore = create<QuickLinkState>((set) => ({
  quickLinks: [],
  setQuickLinks: (quickLinks) => set({ quickLinks }),
}));
