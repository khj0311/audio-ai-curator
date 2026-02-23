import { cn } from '@/lib/utils';
import { useSettingsStore, type TextSizeType } from '@/store/useSettingsStore';
import type { HTMLAttributes, MouseEvent } from 'react';

const TextSizeData: TextSizeType[] = ['xs', 'sm', 'base'];

const styles = {
  wrapper: 'box-border flex border border-[#aaa] bg-[rgba(255,255,255,0.1)] divide-x divide-[#aaa]',
  text: 'size-7 content-center text-center text-[#aaa]',
  active: 'bg-primary/20 text-primary font-bold',
};

export default function TextSize(props: HTMLAttributes<HTMLDivElement>) {
  const { className } = props;
  const textSize = useSettingsStore((s) => s.settings.textSize);
  const setTextSize = useSettingsStore((s) => s.setTextSize);

  const onClickTextSize = (e: MouseEvent<HTMLButtonElement>) => {
    const value = e.currentTarget.value as TextSizeType;
    setTextSize(value);
  };

  return (
    <div className={cn('textsize', styles.wrapper, className)}>
      {TextSizeData.map((size) => (
        <button
          key={`textsize-${size}-button`}
          value={size}
          className={cn(styles.text, `text-${size}`, { [`${styles.active}`]: textSize === size })}
          onClick={onClickTextSize}
        >
          A
        </button>
      ))}
    </div>
  );
}
