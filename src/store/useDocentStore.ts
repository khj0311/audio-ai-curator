import type { DocentDetailDto } from '@/services/api/docent';
import { create } from 'zustand';

type DocentDetailsState = {
  docentDetails: DocentDetailDto | null;
  setDocentDetails: (docentDetailDto: DocentDetailDto) => void;
  clearDocentDetails: () => void;
};

export const useDocentDetailsStore = create<DocentDetailsState>((set) => ({
  docentDetails: null,
  setDocentDetails: (docentDetails) => set({ docentDetails }),
  clearDocentDetails: () => set({ docentDetails: null }),
}));

type CurrentShortState = {
  isClicked: boolean;
  setIsClicked: (_: boolean) => void;
  audioParts: number[];
  setAudioParts: (_: number[]) => void;
  audioPartIdx: number;
  setAudioPartIdx: (_: number) => void;
  clearAudioPartIdx: () => void;
  delayParts: number[];
  setDelayParts: (_: number[]) => void;
  delayPartIdx: number;
  setDelayPartIdx: (_: number) => void;
  clearDelayPartIdx: () => void;
};

export const useCurrentShortStore = create<CurrentShortState>((set) => ({
  isClicked: false,
  setIsClicked: (isClicked) => set({ isClicked }),
  audioParts: [],
  setAudioParts: (audioParts) => set({ audioParts }),
  audioPartIdx: 0,
  setAudioPartIdx: (audioPartIdx) => set({ audioPartIdx }),
  clearAudioPartIdx: () => set({ audioPartIdx: 0 }),
  delayParts: [],
  setDelayParts: (delayParts) => set({ delayParts }),
  delayPartIdx: 0,
  setDelayPartIdx: (delayPartIdx) => set({ delayPartIdx }),
  clearDelayPartIdx: () => set({ delayPartIdx: 0 }),
}));
