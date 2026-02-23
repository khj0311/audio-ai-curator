import { FieldLegend, FieldSet } from '@/components/ui/field';
import type { FillType, LayoutType, PositionType, TypographyType } from '@/styler/types/style';
import { toUpperCaseFirstLetter } from '@/styler/utils/string';
import PositionPanel from './PositionPanel';
import TypographyPanel from './TypographyPanel';
import FillPanel from './FillPanel';

interface ControllerPanelProps {
  path: string;
  name: string;
  options: PositionType | LayoutType | TypographyType | FillType;
}

export default function ControllerPanel(props: ControllerPanelProps) {
  const { path, name, options } = props;
  const configPath = `${path}.${name}`;

  return (
    <FieldSet>
      <FieldLegend className="font-head font-bold">{toUpperCaseFirstLetter(name)}</FieldLegend>
      {name === 'position' && <PositionPanel path={configPath} options={options as PositionType} />}
      {name === 'typography' && <TypographyPanel path={configPath} options={options as TypographyType} />}
      {name === 'fill' && <FillPanel path={configPath} options={options as FillType} />}
    </FieldSet>
  );
}
