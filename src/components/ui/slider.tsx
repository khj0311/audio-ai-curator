import * as React from 'react';
import * as SliderPrimitive from '@radix-ui/react-slider';

import { cn } from '@/lib/utils';

type SliderProps = React.ComponentProps<typeof SliderPrimitive.Root> & {
  segmentCount?: number[];
};

function buildSegmentWidth(segmentCount: number[]) {
  const stops = [0, ...segmentCount];
  if (stops[stops.length - 1] !== 100) stops.push(100);
  const parts: number[] = [];

  for (let i = 0; i < stops.length - 1; i++) {
    const start = stops[i];
    const end = stops[i + 1];

    const widthEnd = end - start;

    if (widthEnd > 0) parts.push(widthEnd);
  }

  return parts;
}

function Slider({ className, defaultValue, value, min = 0, max = 100, segmentCount = [], ...props }: SliderProps) {
  const _values = React.useMemo(
    () => (Array.isArray(value) ? value : Array.isArray(defaultValue) ? defaultValue : [min, max]),
    [value, defaultValue, min, max],
  );

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn(
        'relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col',
        className,
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className={cn(
          'relative grow overflow-hidden rounded-full bg-transparent data-[orientation=horizontal]:h-1 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5',
          {
            'bg-[#b8b8b8]': segmentCount.length === 0,
          },
        )}
      >
        {segmentCount.length > 0 && (
          <span className="absolute flex h-full w-full gap-0.5 bg-transparent">
            {buildSegmentWidth(segmentCount).map((count, index) => (
              <span key={`${count}_${index}`} className="h-full rounded-full bg-[#b8b8b8]" style={{ width: `${count}%` }} />
            ))}
          </span>
        )}
        <SliderPrimitive.Range
          data-slot="slider-range"
          className={cn('absolute bg-[#2189ff] data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full')}
        />
      </SliderPrimitive.Track>
      {Array.from({ length: _values.length }, (_, index) => (
        <SliderPrimitive.Thumb
          data-slot="slider-thumb"
          key={index}
          className="ring-ring/50 block size-2 shrink-0 rounded-full border border-[#2189ff] bg-[#2189ff] shadow-sm transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50"
        />
      ))}
    </SliderPrimitive.Root>
  );
}

export { Slider };
