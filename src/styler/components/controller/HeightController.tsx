import { ButtonGroup } from '@/components/ui/button-group';
import { Field, FieldContent, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useStyleConfigStore } from '@/styler/store/useStyleConfigStore';
import type { HeightDataType } from '@/styler/types/style';
import { useEffect, useState, type ChangeEvent, type Dispatch, type SetStateAction } from 'react';

const options = [
  { value: 'scale', displayName: '디자인 스케일' },
  { value: 'custom', displayName: '직접 입력' },
  { value: 'preset', displayName: '프리셋' },
];
const units = ['px', '%', 'vw', 'rem', 'em', 'vh'];
const presets = ['auto', 'fit-content', 'min-content', 'max-content'];

type OptionType = (typeof options)[number]['value'];
type UnitType = (typeof units)[number];
type PresetType = (typeof presets)[number];

const OptionsSelect = ({ option, setOption }: { option: string; setOption: Dispatch<SetStateAction<OptionType>> }) => {
  return (
    <Select defaultValue={option ?? options[0].value} onValueChange={(value) => setOption(value)}>
      <SelectTrigger className="min-w-32">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {options.map((o) => (
            <SelectItem key={`options_${o.value}`} value={o.value}>
              {o.displayName}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

const UnitSelect = ({ unit, setUnit }: { unit: string | null; setUnit: Dispatch<SetStateAction<UnitType>> }) => {
  return (
    <Select defaultValue={unit ?? units[0]} onValueChange={(value) => setUnit(value)}>
      <SelectTrigger className="min-w-32">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {units.map((o) => (
            <SelectItem key={`units_${o}`} value={o}>
              {o}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

const PresetSelect = ({ preset, setPreset }: { preset: string | null; setPreset: Dispatch<SetStateAction<PresetType>> }) => {
  return (
    <Select defaultValue={preset ?? presets[0]} onValueChange={(value) => setPreset(value)}>
      <SelectTrigger className="min-w-32">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {presets.map((o) => (
            <SelectItem key={`presets_${o}`} value={o}>
              {o}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

interface HeightControllerProps {
  path: string;
  data: HeightDataType;
}

const findValue = (value: number | string) => {
  if (typeof value === 'number') return value;
  if (typeof value === 'string') {
    const unit = units.find((u) => String(value).indexOf(u) > -1);
    if (unit) {
      return value.split(unit)[0];
    }

    const preset = presets.find((p) => String(value).indexOf(p) > -1);
    if (preset) {
      return value;
    }
  }
};

export default function HeightController(props: HeightControllerProps) {
  const updatePreviewConfig = useStyleConfigStore((s) => s.updatePreviewConfig);

  const { path, data } = props;
  const [stHeight, setStHeight] = useState<string | number | undefined>(findValue(data.value));
  const [stOption, setStOption] = useState<OptionType>(data.option);
  const [stUnit, setStUnit] = useState<UnitType>(units.find((u) => String(data.value).indexOf(u) > -1) ?? 'px');
  const [stPreset, setStPreset] = useState<PresetType>(presets.find((p) => String(data.value).indexOf(p) > -1) ?? 'auto');

  const onChangeHeight = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setStHeight(Number(value));
  };

  useEffect(() => {
    if (stOption === 'scale') {
      updatePreviewConfig(`${path}.height`, { value: Number(stHeight), option: 'scale' });
    } else if (stOption === 'custom') {
      updatePreviewConfig(`${path}.height`, { value: `${stHeight}${stUnit}`, option: 'custom' });
    } else {
      updatePreviewConfig(`${path}.height`, { value: stPreset, option: 'preset' });
    }
  }, [path, stHeight, stOption, stPreset, stUnit, updatePreviewConfig]);

  return (
    <FieldGroup>
      <Field>
        <FieldLabel>Height</FieldLabel>
        <FieldContent className="flex flex-row">
          <ButtonGroup>
            <OptionsSelect option={stOption} setOption={setStOption} />
            {stOption !== 'preset' && <Input min={1} type="number" value={stHeight} onChange={onChangeHeight} />}
            {stOption === 'custom' && <UnitSelect unit={stUnit} setUnit={setStUnit} />}
            {stOption === 'preset' && <PresetSelect preset={stPreset} setPreset={setStPreset} />}
          </ButtonGroup>
        </FieldContent>
      </Field>
    </FieldGroup>
  );
}
