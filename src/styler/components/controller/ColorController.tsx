import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import type { FillType } from '@/styler/types/style';
import { Alpha, hsvaToHex, hsvaToRgbaString } from '@uiw/react-color';
import { PercentIcon } from 'lucide-react';
import { Fragment, useEffect, useState } from 'react';
import ColorPicker from './fill/ColorPicker';

interface ColorControllerProps {
  path: string;
  value: FillType;
}

export default function ColorController(props: ColorControllerProps) {
  const { path, value } = props;

  const [open, setOpen] = useState<boolean>(true);
  const [hsva, setHsva] = useState({ h: 0, s: 0, v: 68, a: 1 });
  const [hex, setHex] = useState<string>('#000');

  useEffect(() => {
    if (value.type === 'solid' && value.solid !== null) {
      setHex(hsvaToHex(hsva));
    }
  }, [hsva, path, value]);

  return (
    <InputGroup className="h-7">
      <InputGroupAddon>
        <Popover open={open}>
          <PopoverTrigger asChild>
            <button className={cn('size-3 cursor-pointer rounded-xs p-0')}>
              <Alpha
                hsva={hsva}
                width={12}
                height={12}
                style={{
                  borderRadius: '2px',
                }}
                bgProps={{ style: { background: 'transparent' } }}
                innerProps={{
                  style: {
                    borderRadius: '2px',
                    background: hsvaToRgbaString(hsva),
                  },
                }}
                pointer={() => <Fragment />}
              />
            </button>
          </PopoverTrigger>
          <PopoverContent align="center" side="left" className="w-auto" sideOffset={16}>
            <ColorPicker
              color={hsva}
              className="border-none! shadow-none!"
              showTriangle={false}
              showColorPreview={false}
              onChange={(color) => setHsva(color.hsva)}
            />
          </PopoverContent>
        </Popover>
      </InputGroupAddon>
      <InputGroupInput className="flex-1 shrink" />
      <Separator orientation="vertical" />
      <InputGroupInput className="max-w-12" />
      <InputGroupAddon align="inline-end">
        <PercentIcon className="stroke-black" />
      </InputGroupAddon>
    </InputGroup>
  );
}
