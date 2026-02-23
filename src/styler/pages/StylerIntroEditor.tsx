import EditorLayout from '../components/layouts/EditorLayout';
import { useStyleConfigStore, type StyleConfig } from '../store/useStyleConfigStore';
import type { StyleSection } from '../types/style';

const getByPath = (obj: StyleConfig, path: string): StyleSection | null =>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  path.split('.').reduce((acc, key) => (acc as any)?.[key], obj) as StyleSection | null;

export default function StylerIntroEditor() {
  const selectedPath = useStyleConfigStore((s) => s.selectedPath);
  const previewConfig = useStyleConfigStore((s) => s.previewConfig);
  const selectedConfig = selectedPath ? getByPath(previewConfig, selectedPath) : {};

  return <EditorLayout root={selectedPath ? selectedPath : 'intro'} title={'Intro'} config={selectedConfig} />;
}
