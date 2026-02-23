import { useEffect } from 'react';
import { useStyleConfigStore } from '@/styler/store/useStyleConfigStore';

export const useStyleEditor = () => {
  const previewConfig = useStyleConfigStore((s) => s.previewConfig);
  const setSourceConfig = useStyleConfigStore((s) => s.setSourceConfig);
  const updateSourceConfig = useStyleConfigStore((s) => s.updateSourceConfig);

  const saveToServer = async (path: string) => {
    const keys = path.split('.');
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const targetData = keys.reduce((acc: any, key) => acc[key], previewConfig);

    try {
      await fetch('/api/save-style', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ path, data: targetData }),
      });
    } catch (error) {
      console.error('Save failed', error);
    }
  };

  useEffect(() => {
    if (import.meta.hot) {
      import.meta.hot.accept('../../style-config.json', (newModule) => {
        if (newModule) {
          setSourceConfig(newModule.default);
        }
      });
    }
  }, [setSourceConfig]);

  return { previewConfig, updateSourceConfig, saveToServer };
};

export function useUpdateStyle(path: string, value: string | number | null) {
  const updatePreviewConfig = useStyleConfigStore((s) => s.updatePreviewConfig);

  useEffect(() => {
    updatePreviewConfig(path, value);
  }, [path, value, updatePreviewConfig]);
}
