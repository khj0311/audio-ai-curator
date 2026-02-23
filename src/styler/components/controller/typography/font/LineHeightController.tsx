import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useUpdateStyle } from '@/styler/hooks/useStyleEditor';
import type { LineHeightModeTypes, LineHeightTypes } from '@/styler/types/style';
import { useMemo, useState, type ChangeEvent, type KeyboardEvent } from 'react';

interface LineHeightControllerProps {
  path: string;
  size: string | number;
  value: LineHeightTypes;
}

export default function LineHeightController(props: LineHeightControllerProps) {
  const { path, size, value } = props;

  const [isLineHeightFocused, setIsLineHeightFocused] = useState<boolean>(false);
  const [lineHeightMode, setLineHeightMode] = useState<LineHeightModeTypes>(value.mode);
  const [lineHeight, setLineHeight] = useState<string>(value?.mode === 'manual' && value.value !== null ? String(value.value) : '');

  const numericFontSize = Number(size) || 16;
  const autoLineHeight = useMemo(() => Math.floor(numericFontSize * 1.18), [numericFontSize]);

  const onChangeLineHeight = (e: ChangeEvent<HTMLInputElement>) => {
    setLineHeightMode('manual');
    setLineHeight(e.target.value);
  };

  const onCommitLineHeight = () => {
    const raw = lineHeight.trim();
    if (raw === '') {
      setLineHeightMode('auto');
      setLineHeight('');
      return;
    }

    const parsed = Number(raw);
    if (Number.isNaN(parsed)) {
      if (lineHeightMode === 'manual') {
        setLineHeight(String(value?.value ?? autoLineHeight));
      } else {
        setLineHeight('');
      }
      return;
    }

    setLineHeightMode('manual');
    setLineHeight(String(parsed));
  };

  const onKeyDownLineHeight = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown' && e.key !== 'Enter') return;

    if (e.key === 'Enter') {
      e.currentTarget.blur();
      return;
    }

    e.preventDefault();
    const base = lineHeight.trim() === '' ? autoLineHeight : Number(lineHeight);
    const safeBase = Number.isNaN(base) ? autoLineHeight : base;
    const next = e.key === 'ArrowUp' ? safeBase + 1 : safeBase - 1;

    setLineHeightMode('manual');
    setLineHeight(String(next));
  };

  useUpdateStyle(`${path}.mode`, lineHeightMode);
  useUpdateStyle(`${path}.value`, lineHeightMode === 'manual' ? Number(lineHeight || autoLineHeight) : null);

  return (
    <Field>
      <FieldLabel>Line Height</FieldLabel>
      <Input
        type="text"
        value={lineHeightMode === 'manual' ? lineHeight : ''}
        placeholder={lineHeightMode === 'auto' ? (isLineHeightFocused ? String(autoLineHeight) : 'Auto') : ''}
        onFocus={() => setIsLineHeightFocused(true)}
        onBlur={() => {
          setIsLineHeightFocused(false);
          onCommitLineHeight();
        }}
        onChange={onChangeLineHeight}
        onKeyDown={onKeyDownLineHeight}
      />
    </Field>
  );
}
