import initialConfig from '@/style-config.json';
import { create } from 'zustand';

export type StyleConfig = typeof initialConfig;

type StyleConfigState = {
  selectedPath: string | null;
  previewConfig: StyleConfig;
  sourceConfig: StyleConfig;
};

type StyleConfigActions = {
  setSelectedPath: (_: string) => void;
  setPreviewConfig: (config: StyleConfig) => void;
  updatePreviewConfig: (path: string, value: unknown) => void;
  setSourceConfig: (config: StyleConfig) => void;
  updateSourceConfig: (path: string, value: unknown) => void;
};

const cloneConfig = (config: StyleConfig): StyleConfig => JSON.parse(JSON.stringify(config)) as StyleConfig;

export const useStyleConfigStore = create<StyleConfigState & StyleConfigActions>((set) => ({
  selectedPath: null,
  setSelectedPath: (selectedPath) => set({ selectedPath }),
  // Preview Config
  previewConfig: initialConfig,
  setPreviewConfig: (config) => set({ previewConfig: config }),
  updatePreviewConfig: (path, value) =>
    set((state) => {
      const next = cloneConfig(state.previewConfig);
      const keys = path.split('.');
      let current: Record<string, unknown> = next as unknown as Record<string, unknown>;
      for (let i = 0; i < keys.length - 1; i += 1) {
        current = current[keys[i]] as Record<string, unknown>;
      }
      current[keys[keys.length - 1]] = value;
      return { previewConfig: next };
    }),
  // Source Config
  sourceConfig: initialConfig,
  setSourceConfig: (config) => set({ sourceConfig: config }),
  updateSourceConfig: (path, value) =>
    set((state) => {
      const next = cloneConfig(state.sourceConfig);
      const keys = path.split('.');
      let current: Record<string, unknown> = next as unknown as Record<string, unknown>;
      for (let i = 0; i < keys.length - 1; i += 1) {
        current = current[keys[i]] as Record<string, unknown>;
      }
      current[keys[keys.length - 1]] = value;
      return { sourceConfig: next };
    }),
}));
