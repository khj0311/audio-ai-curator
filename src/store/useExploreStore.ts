import type { SwitchPopupTypes } from '@/components/popup/SwitchPopup';
import { ConsentStorage } from '@/lib/storage';
import { create } from 'zustand';

const getLocalStorageSelected = () => {
  return JSON.parse(localStorage.getItem(ConsentStorage.selected) ?? '{}');
};

const getInitialTourId = () => {
  const stored = getLocalStorageSelected().tourId;
  return stored ?? null;
};

export interface ExploreState {
  to: string | null;
  open: boolean;
  tourId: string | null;
  popupType: SwitchPopupTypes;
}

export interface ExploreAction {
  setTo: (_: string | null) => void;
  setOpen: (_: boolean) => void;
  setTourId: (_: string | null) => void;
  setPopupType: (_: SwitchPopupTypes) => void;
}

const initialExplore: ExploreState = {
  to: null,
  open: false,
  tourId: getInitialTourId(),
  popupType: 'scanToMain',
};

export const useExploreStore = create<ExploreState & ExploreAction>((set) => ({
  ...initialExplore,
  setTo: (to) => set({ to }),
  setOpen: (open) => set({ open }),
  setTourId: (tourId) => set({ tourId }),
  setPopupType: (popupType) => set({ popupType }),
}));
