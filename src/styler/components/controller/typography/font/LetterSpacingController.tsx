import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useUpdateStyle } from '@/styler/hooks/useStyleEditor';
import { useEffect, useMemo, useState, type ChangeEvent, type KeyboardEvent } from 'react';

const DEFAULT_VALUE = '0px';
const LETTER_SPACING_RE = /^-?\d+(\.\d+)?(px|rem|em)$/i;

const parseLS = (raw: string) => {
  const m = raw.trim().match(/^(-?\d+(\.\d+)?)(px|rem|em)$/i);
  if (!m) return null;
  return { num: Number(m[1]), unit: m[3].toLowerCase() as 'px' | 'rem' | 'em' };
};

interface LetterSpacingControllerProps {
  path: string;
  value: string;
}

export default function LetterSpacingController(props: LetterSpacingControllerProps) {
  const { path, value = DEFAULT_VALUE } = props;

  const initialValue = LETTER_SPACING_RE.test(value.trim()) ? value.trim() : DEFAULT_VALUE;
  const [letterSpacing, setLetterSpacing] = useState<string>(initialValue);

  const normalized = useMemo(() => {
    const v = letterSpacing.trim();
    if (v === '') return DEFAULT_VALUE;
    return LETTER_SPACING_RE.test(v) ? v : null;
  }, [letterSpacing]);

  // Legacy values such as "10%" are normalized to 0px.
  useEffect(() => {
    if (value.trim() !== initialValue) {
      setLetterSpacing(initialValue);
    }
  }, [initialValue, value]);

  const onChangeLetterSpacing = (e: ChangeEvent<HTMLInputElement>) => {
    setLetterSpacing(e.target.value);
  };

  const onKeyDownLetterSpacing = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown' && e.key !== 'Enter') return;
    if (e.key === 'Enter') {
      e.currentTarget.blur();
      return;
    }

    e.preventDefault();
    const base = parseLS(letterSpacing) ?? parseLS(DEFAULT_VALUE)!;
    const next = e.key === 'ArrowUp' ? base.num + 1 : base.num - 1;
    setLetterSpacing(`${next}${base.unit}`);
  };

  const onCommitLetterSpacing = () => {
    if (!normalized) {
      setLetterSpacing(DEFAULT_VALUE);
      return;
    }
    setLetterSpacing(normalized);
  };

  useUpdateStyle(path, normalized ?? DEFAULT_VALUE);

  return (
    <Field>
      <FieldLabel>Letter Spacing</FieldLabel>
      <Input
        type="text"
        value={letterSpacing}
        placeholder="0px"
        onChange={onChangeLetterSpacing}
        onBlur={onCommitLetterSpacing}
        onKeyDown={onKeyDownLetterSpacing}
      />
    </Field>
  );
}
