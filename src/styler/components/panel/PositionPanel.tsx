import { FieldGroup, FieldSet } from '@/components/ui/field';
import type { AlignmentType, PositionType } from '@/styler/types/style';
import AlignmentController from '../controller/AlignmentController';

interface PositionPanelProps {
  path: string;
  options: PositionType;
}

export default function PositionPanel(props: PositionPanelProps) {
  const { path, options } = props;

  return (
    <FieldSet>
      {Object.entries(options).map(([name, value]) => {
        return (
          <FieldGroup key={`panel_${name}`}>
            {name === 'alignment' && <AlignmentController path={`${path}.${name}`} options={value as unknown as AlignmentType} />}
          </FieldGroup>
        );
      })}
    </FieldSet>
  );
}
