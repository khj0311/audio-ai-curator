import type { TourDetailDto, TourListResDto } from '@/services/api/tours';
import { create } from 'zustand';

type ToursState = {
  tours: TourListResDto | null;
  setTours: (tours: TourListResDto | null) => void;
  clearTours: () => void;
};

export const useToursStore = create<ToursState>((set, get) => ({
  tours: null,
  setTours: (tours) => {
    if (JSON.stringify(get().tours) !== JSON.stringify(tours)) {
      set({ tours });
    }
  },
  clearTours: () => set({ tours: null }),
}));

type TourDetailsState = {
  tourDetails: TourDetailDto | null;
  setTourDetails: (tourDetails: TourDetailDto | null) => void;
  clearTourDetails: () => void;
};

export const useTourDetailsStore = create<TourDetailsState>((set) => ({
  tourDetails: null,
  setTourDetails: (tourDetails) => set({ tourDetails }),
  clearTourDetails: () => set({ tourDetails: null }),
}));
