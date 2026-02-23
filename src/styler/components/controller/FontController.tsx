import { FieldGroup, FieldSet } from '@/components/ui/field';
import type { FontType } from '@/styler/types/style';
import FontSizeController from './typography/font/FontSizeController';
import FontTypeController from './typography/font/FontTypeController';
import FontWeightController from './typography/font/FontWeightController';
import LetterSpacingController from './typography/font/LetterSpacingController';
import LineHeightController from './typography/font/LineHeightController';

interface FontControllerProps {
  path: string;
  options: FontType;
}

export default function FontController(props: FontControllerProps) {
  const { path, options } = props;

  return (
    <FieldSet>
      {/* Font Type - Samsung Body, Samsung Head */}
      <FieldGroup>
        <FontTypeController path={`${path}.type`} value={options.type} />
      </FieldGroup>

      {/* Font Weight & Size */}
      <FieldGroup className="flex-row">
        {/* Font Weight */}
        <FontWeightController path={`${path}.weight`} type={options.type} value={options.weight} />

        {/* Font Size */}
        <FontSizeController path={`${path}.size`} value={options.size} />
      </FieldGroup>

      {/* Line Height & Letter Spacing */}
      <FieldGroup className="flex-row">
        {/* Line Height */}
        <LineHeightController path={`${path}.lineHeight`} size={options.size} value={options.lineHeight} />

        {/* LetterSpacing */}
        <LetterSpacingController path={`${path}.letterSpacing`} value={options.letterSpacing} />
      </FieldGroup>
    </FieldSet>
  );
}
