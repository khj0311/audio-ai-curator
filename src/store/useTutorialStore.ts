import { ConsentStorage } from '@/lib/storage';
import { create } from 'zustand';

const getLocalStorageTutorial = () => {
  return JSON.parse(localStorage.getItem(ConsentStorage.tutorial) || '{}');
};

// Docent List
const getInitialHasSeenDocents = (): boolean => {
  const stored = getLocalStorageTutorial().hasSeenDocents;
  return stored === true ? true : false;
};

// Docent Details
const getInitialHasSeenDetails = (): boolean => {
  const stored = getLocalStorageTutorial().hasSeenDetails;
  return stored === true ? true : false;
};

export interface TutorialState {
  tutorial: {
    hasSeenDocents: boolean;
    hasSeenDetails: boolean;
  };
}

export interface TutorialAction {
  setHasSeenDocentsTutorial: (_: boolean) => void;
  setHasSeenDetailsTutorial: (_: boolean) => void;
}

const initialTutorial: TutorialState['tutorial'] = {
  hasSeenDocents: getInitialHasSeenDocents(),
  hasSeenDetails: getInitialHasSeenDetails(),
};

export const useTutorialStore = create<TutorialState & TutorialAction>((set) => ({
  tutorial: initialTutorial,
  setHasSeenDocentsTutorial: (hasSeenDocents) =>
    set((state) => {
      const next = { ...state.tutorial, hasSeenDocents };
      localStorage.setItem(ConsentStorage.tutorial, JSON.stringify(next));
      return { tutorial: next };
    }),
  setHasSeenDetailsTutorial: (hasSeenDetails) =>
    set((state) => {
      const next = { ...state.tutorial, hasSeenDetails };
      localStorage.setItem(ConsentStorage.tutorial, JSON.stringify(next));
      return { tutorial: next };
    }),
}));
