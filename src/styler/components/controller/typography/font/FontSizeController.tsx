import { ButtonGroup } from '@/components/ui/button-group';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useUpdateStyle } from '@/styler/hooks/useStyleEditor';
import { fontSizeMap } from '@/styler/mapping/typography/font';
import { useState, type ChangeEvent, type KeyboardEvent } from 'react';

interface FontSizeControllerProps {
  path: string;
  value: number | string;
}

export default function FontSizeController(props: FontSizeControllerProps) {
  const { path, value } = props;

  const [fontSize, setFontSize] = useState<number | string>(value ?? 16);
  const [inputFontSize, setInputFontSize] = useState<number | string>(value);

  const onChangeFontSize = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputFontSize(value);
  };

  const onCommitFontSize = () => {
    if (isNaN(Number(inputFontSize)) || inputFontSize === '') {
      setInputFontSize(fontSize);
    } else {
      setFontSize(inputFontSize);
      setInputFontSize(inputFontSize);
    }
  };

  const onKeyDownFontSize = (e: KeyboardEvent<HTMLInputElement>) => {
    let changeValue = Number(inputFontSize);
    if (e.key.toLowerCase() === 'arrowup' && e.keyCode === 38) {
      ++changeValue;
      setFontSize(changeValue);
      setInputFontSize(changeValue);
    } else if (e.key.toLowerCase() === 'arrowdown' && e.keyCode === 40) {
      --changeValue;
      setFontSize(changeValue);
      setInputFontSize(changeValue);
    } else if (e.key.toLowerCase() === 'enter' && e.keyCode === 13) {
      e.currentTarget.blur();
    }
  };

  useUpdateStyle(`${path}`, fontSize);

  return (
    <ButtonGroup className="flex-1">
      <Input
        inputMode="text"
        type="text"
        value={inputFontSize}
        onChange={onChangeFontSize}
        onKeyDown={onKeyDownFontSize}
        onBlur={onCommitFontSize}
      />
      <Select
        value={String(inputFontSize)}
        onValueChange={(value) => {
          setFontSize(Number(value));
          setInputFontSize(Number(value));
        }}
      >
        <SelectTrigger selectType="icon">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {fontSizeMap.map((item) => (
              <SelectItem key={`fontSize_${item}`} value={String(item)}>
                {item}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </ButtonGroup>
  );
}
