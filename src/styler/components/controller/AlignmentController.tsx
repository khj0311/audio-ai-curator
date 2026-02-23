import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { Field, FieldContent, FieldGroup, FieldLabel } from '@/components/ui/field';
import { cn } from '@/lib/utils';
import { useUpdateStyle } from '@/styler/hooks/useStyleEditor';
import type { AlignHorizontalTypes, AlignmentType, AlignVerticalTypes } from '@/styler/types/style';
import {
  AlignCenterHorizontalIcon,
  AlignCenterVerticalIcon,
  AlignEndHorizontalIcon,
  AlignEndVerticalIcon,
  AlignStartHorizontalIcon,
  AlignStartVerticalIcon,
  ArrowDownToLineIcon,
  ArrowUpToLineIcon,
  FoldVerticalIcon,
  TextAlignCenterIcon,
  TextAlignEndIcon,
  TextAlignStartIcon,
} from 'lucide-react';
import { useState } from 'react';

const AlignmentMap = {
  position: {
    horizontal: [
      { value: 'start', displayName: 'Left', icon: AlignStartHorizontalIcon },
      { value: 'center', displayName: 'Center', icon: AlignCenterHorizontalIcon },
      { value: 'end', displayName: 'Right', icon: AlignEndHorizontalIcon },
    ],
    vertical: [
      { value: 'top', displayName: 'Top', icon: AlignStartVerticalIcon },
      { value: 'middle', displayName: 'Middle', icon: AlignCenterVerticalIcon },
      { value: 'bottom', displayName: 'Bottom', icon: AlignEndVerticalIcon },
    ],
  },
  typography: {
    horizontal: [
      { value: 'start', displayName: 'Left', icon: TextAlignStartIcon },
      { value: 'center', displayName: 'Center', icon: TextAlignCenterIcon },
      { value: 'end', displayName: 'Right', icon: TextAlignEndIcon },
    ],
    vertical: [
      { value: 'top', displayName: 'Top', icon: ArrowUpToLineIcon },
      { value: 'middle', displayName: 'Middle', icon: FoldVerticalIcon },
      { value: 'bottom', displayName: 'Bottom', icon: ArrowDownToLineIcon },
    ],
  },
};

interface AlignmentControllerProps {
  path: string;
  type?: 'position' | 'typography';
  options: AlignmentType;
}

export default function AlignmentController(props: AlignmentControllerProps) {
  const { path, type = 'position', options } = props;
  const [alignHorizontal, setAlignHorizontal] = useState<AlignHorizontalTypes>(options.horizontal);
  const [alignVertical, setAlignVertical] = useState<AlignVerticalTypes>(options.vertical);
  const alignMap = AlignmentMap[type];

  useUpdateStyle(`${path}.horizontal`, alignHorizontal);
  useUpdateStyle(`${path}.vertical`, alignVertical);

  return (
    <FieldGroup>
      <Field>
        <FieldLabel>Alignment</FieldLabel>
        <FieldContent className="flex flex-row">
          {Object.entries(options).map(([key]) => (
            <ButtonGroup key={`alignment_${key}`} className="flex-1">
              {alignMap[key as keyof typeof alignMap].map((align) => (
                <Button
                  key={`${key}_${align.value}`}
                  className={cn('bg-background hover:bg-muted h-7 min-w-16 flex-1 cursor-pointer border', {
                    'bg-muted': key === 'horizontal' ? alignHorizontal === align.value : alignVertical === align.value,
                  })}
                  onClick={() =>
                    key === 'horizontal'
                      ? setAlignHorizontal(align.value as AlignHorizontalTypes)
                      : setAlignVertical(align.value as AlignVerticalTypes)
                  }
                >
                  <align.icon color="black" />
                </Button>
              ))}
            </ButtonGroup>
          ))}
        </FieldContent>
      </Field>
    </FieldGroup>
  );
}
