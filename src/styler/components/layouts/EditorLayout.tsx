import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import IntroPage from '@/pages/IntroPage';
import { useStyleEditor } from '@/styler/hooks/useStyleEditor';
import type { StyleSection } from '@/styler/types/style';
import { type HtmlHTMLAttributes } from 'react';
import ControllerPanel from '../panel/ControllerPanel';

interface EditorLayoutProps extends HtmlHTMLAttributes<HTMLDivElement> {
  root: string;
  title: string;
  config: StyleSection | null;
}

export default function EditorLayout(props: EditorLayoutProps) {
  const { saveToServer } = useStyleEditor();
  const { root, config } = props;
  // const [ifWidth, setIfWidth] = useState<number>(360);
  // const [ifHeight, setIfHeight] = useState<number>(740);

  return (
    <div className="flex h-full items-start justify-center gap-4">
      {/* Editor Box */}
      {/* pointer-events-none */}
      <div className="flex h-full flex-1 items-center justify-center">
        <div style={{ width: '360px', height: '740px' }}>
          <IntroPage editor />
        </div>
      </div>

      {/* Controller Box */}
      <div className="relative flex h-full max-w-125 flex-1 flex-col gap-3 overflow-auto border-l px-6">
        <p className="font-head text-xl font-bold">{root.split('.').join(' > ').toUpperCase()}</p>
        <Separator orientation="horizontal" />
        {config !== null &&
          Object.entries(config).map(([name, value]) => <ControllerPanel key={`panel_${name}`} path={root} name={name} options={value} />)}
        <Button onClick={() => saveToServer(root)}>SAVE</Button>
      </div>
    </div>
  );
}
