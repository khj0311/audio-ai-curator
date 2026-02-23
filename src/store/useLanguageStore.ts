import type { LanguageItemDto } from '@/services/api/language';
import { create } from 'zustand';

export interface LanguagesState {
  languages: LanguageItemDto[];
  setLanguages: (_: LanguageItemDto[]) => void;
}

export const useLanguageStore = create<LanguagesState>((set) => ({
  languages: [],
  setLanguages: (languages) => set({ languages }),
}));
