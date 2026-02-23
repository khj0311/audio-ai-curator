import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useUpdateStyle } from '@/styler/hooks/useStyleEditor';
import { fontTypeMap } from '@/styler/mapping/typography/font';
import type { FontTypes } from '@/styler/types/style';
import { useState } from 'react';

interface FontTypeControllerProps {
  path: string;
  value: FontTypes;
}

export default function FontTypeController(props: FontTypeControllerProps) {
  const { path, value } = props;
  const [fontType, setFontType] = useState<FontTypes>(value ?? 'body');

  useUpdateStyle(path, fontType);

  return (
    <Select value={fontType} onValueChange={(value) => setFontType(value as FontTypes)}>
      <SelectTrigger className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {fontTypeMap.map((f) => (
            <SelectItem key={`fontType_${f.value}`} value={f.value}>
              {f.displayName}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
