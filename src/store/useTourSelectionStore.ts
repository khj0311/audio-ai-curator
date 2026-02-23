import { ConsentStorage } from '@/lib/storage';
import { create } from 'zustand';

type TourSelectionState = {
  selected: {
    tourId: string | null;
    zoneId: string | null;
    docentId: string | null;
  };
};

type TourSelectionAction = {
  setSelectedTourId: (id: string | null) => void;
  setSelectedZoneId: (id: string | null) => void;
  setSelectedDocentId: (id: string | null) => void;
  resetSelection: () => void;
};

const getLocalStorageSelected = () => {
  return JSON.parse(localStorage.getItem(ConsentStorage.selected) ?? '{}');
};

const getInitialTourId = () => {
  const stored = getLocalStorageSelected().tourId;
  return stored ?? null;
};

const getInitialZoneId = () => {
  const stored = getLocalStorageSelected().zoneId;
  return stored ?? null;
};

const getInitialDocentId = () => {
  const stored = getLocalStorageSelected().docentId;
  return stored ?? null;
};

const initialSelected: TourSelectionState['selected'] = {
  tourId: getInitialTourId(),
  zoneId: getInitialZoneId(),
  docentId: getInitialDocentId(),
};

export const useTourSelectionStore = create<TourSelectionState & TourSelectionAction>((set) => ({
  selected: initialSelected,
  setSelectedTourId: (tourId) =>
    set((state) => {
      const next = tourId === state.selected.tourId ? { ...state.selected } : { tourId, zoneId: null, docentId: null };
      localStorage.setItem(ConsentStorage.selected, JSON.stringify(next));
      return { selected: next };
    }),
  setSelectedZoneId: (zoneId) =>
    set((state) => {
      const next = zoneId === state.selected.zoneId ? { ...state.selected } : { ...state.selected, zoneId };
      localStorage.setItem(ConsentStorage.selected, JSON.stringify(next));
      return { selected: next };
    }),
  setSelectedDocentId: (docentId) =>
    set((state) => {
      const next = { ...state.selected, docentId };
      localStorage.setItem(ConsentStorage.selected, JSON.stringify(next));
      return { selected: next };
    }),
  resetSelection: () => {
    const base: TourSelectionState['selected'] = { tourId: null, zoneId: null, docentId: null };
    localStorage.setItem(ConsentStorage.selected, JSON.stringify(base));
    set({ selected: base });
  },
}));
