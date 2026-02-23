import { FieldGroup, FieldSet } from '@/components/ui/field';
import type { AlignmentType, FontType, InputTextType, TypographyType } from '@/styler/types/style';
import AlignmentController from '../controller/AlignmentController';
import FontController from '../controller/FontController';
import InputTextController from '../controller/InputTextController';

interface TypographyPanelProps {
  path: string;
  options: TypographyType;
}

export default function TypographyPanel(props: TypographyPanelProps) {
  const { path, options } = props;

  return (
    <FieldSet>
      {Object.entries(options).map(([name, value]) => (
        <FieldGroup key={`panel_${path}_${name}`}>
          {name === 'font' && <FontController path={`${path}.${name}`} options={value as FontType} />}
          {name === 'inputText' && <InputTextController path={`${path}.${name}`} options={value as InputTextType} />}
          {name === 'alignment' && <AlignmentController path={`${path}.${name}`} type="typography" options={value as AlignmentType} />}
        </FieldGroup>
      ))}
    </FieldSet>
  );
}
