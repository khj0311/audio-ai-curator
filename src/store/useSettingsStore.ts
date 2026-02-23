import { create } from 'zustand';
import { ConsentStorage } from '@/lib/storage';

const getLocalStorageSettings = () => {
  return JSON.parse(localStorage.getItem(ConsentStorage.settings) || '{}');
};

const getInitialLangCd = () => {
  return getLocalStorageSettings().langCd ?? '';
};

const getInitialVoiceType = (): VoiceType => {
  const stored = getLocalStorageSettings().voiceType;
  return stored === 'FEMALE' || stored === 'MALE' ? stored : 'MALE';
};

const getInitialRate = () => {
  const stored = getLocalStorageSettings().rate;
  const parsed = stored ? Number(stored) : NaN;
  return Number.isFinite(parsed) ? parsed : 1;
};

const getInitialTextSize = (): TextSizeType => {
  const stored = getLocalStorageSettings().textSize;
  return stored === 'xs' || stored === 'sm' || stored === 'base' ? stored : 'sm';
};

export type VoiceType = 'MALE' | 'FEMALE';
export type TextSizeType = 'xs' | 'sm' | 'base';
export interface SettingsState {
  settings: {
    langCd: string;
    voiceType: VoiceType;
    rate: number;
    textSize: TextSizeType;
  };
}

export interface SettingsAction {
  setLangCd: (_: string) => void;
  setVoiceType: (_: VoiceType) => void;
  setRate: (_: number) => void;
  setTextSize: (_: TextSizeType) => void;
}

const initialSettings: SettingsState['settings'] = {
  langCd: getInitialLangCd(),
  voiceType: getInitialVoiceType(),
  rate: getInitialRate(),
  textSize: getInitialTextSize(),
};

export const useSettingsStore = create<SettingsState & SettingsAction>((set) => ({
  settings: initialSettings,
  setLangCd: (langCd) =>
    set((state) => {
      const next = { ...state.settings, langCd };
      localStorage.setItem(ConsentStorage.settings, JSON.stringify(next));
      return { settings: next };
    }),
  setVoiceType: (voiceType) =>
    set((state) => {
      const next = { ...state.settings, voiceType };
      localStorage.setItem(ConsentStorage.settings, JSON.stringify(next));
      return { settings: next };
    }),
  setRate: (rate) =>
    set((state) => {
      const next = { ...state.settings, rate };
      localStorage.setItem(ConsentStorage.settings, JSON.stringify(next));
      return { settings: next };
    }),
  setTextSize: (textSize) =>
    set((state) => {
      const next = { ...state.settings, textSize };
      localStorage.setItem(ConsentStorage.settings, JSON.stringify(next));
      return { settings: next };
    }),
}));
