import { ButtonGroup } from '@/components/ui/button-group';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useUpdateStyle } from '@/styler/hooks/useStyleEditor';
import { fontWeightMap } from '@/styler/mapping/typography/font';
import type { FontTypes, FontWeightTypes } from '@/styler/types/style';
import { useState } from 'react';

interface FontWeightControllerProps {
  path: string;
  type: FontTypes;
  value: FontWeightTypes;
}

export default function FontWeightController(props: FontWeightControllerProps) {
  const { path, type, value } = props;
  const [fontWeight, setFontWeight] = useState<FontWeightTypes>(value ?? 'regular');

  useUpdateStyle(path, fontWeight);

  return (
    <ButtonGroup className="flex-1">
      <Select value={fontWeight} onValueChange={(value) => setFontWeight(value as FontWeightTypes)}>
        <SelectTrigger className="min-w-32 flex-1">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {fontWeightMap[type].map((w) => (
              <SelectItem key={`fontWeight_${w.value}`} value={w.value}>
                {w.displayName}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </ButtonGroup>
  );
}
