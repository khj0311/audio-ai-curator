import { FieldSet } from '@/components/ui/field';
import type { FillType } from '@/styler/types/style';
import ColorController from '../controller/ColorController';

interface FillPanelProps {
  path: string;
  options: FillType;
}

export default function FillPanel(props: FillPanelProps) {
  // const { path, options } = props;

  return (
    <FieldSet>
      <div className="flex flex-col gap-2">
        {/* {options.map((value) => (
          <ColorController path={path} value={value} />
        ))} */}
      </div>
    </FieldSet>
  );
}
