import { buildJSXWithLineBreaks, cn } from '@/lib/utils';
import StylerProvider from '@/styler/provider/StylerProvider';
import { useStyleConfigStore } from '@/styler/store/useStyleConfigStore';
import { toTw } from '@/styler/utils/style';
import { Fragment, useMemo, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';

export const StyledIntroTitle = ({ editor = false }: { editor?: boolean }) => {
  const previewConfig = useStyleConfigStore((s) => s.previewConfig.intro.title);
  const textConfig = previewConfig.typography.inputText.text.value;
  const fontConfig = previewConfig.typography.font;
  const alignConfig = previewConfig.typography.alignment;

  const wrapperClass = cn(
    'relative flex w-full',
    `items-${alignConfig.vertical}`,
    `justify-${alignConfig.horizontal}`,
    `text-${alignConfig.horizontal}`,
  );

  const textClassName = cn(
    'leading-normal wrap-break-word',
    `font-${fontConfig.type} font-${fontConfig.weight} text-[${fontConfig.size}px] tracking-[${fontConfig.letterSpacing}]`,
    fontConfig.lineHeight.value !== null && `leading-[${fontConfig.lineHeight.value}px]`,
  );

  return (
    <StylerProvider configPath="intro.title" editor={editor} className={wrapperClass}>
      <h1 className={textClassName} style={{ wordBreak: 'break-word' }}>
        <span dangerouslySetInnerHTML={{ __html: textConfig }} />
      </h1>
    </StylerProvider>
  );
};

type SortableItem = { id: string; value: string; order: number };

export const StyledIntroDescription = ({ editor = false }: { editor?: boolean }) => {
  const previewConfig = useStyleConfigStore((s) => s.previewConfig.intro.description);
  const textConfig = previewConfig.typography.inputText;
  const fontConfig = previewConfig.typography.font;
  const alignConfig = previewConfig.typography.alignment;

  const wrapperClass = cn(
    'relative flex w-full',
    `items-${alignConfig.vertical}`,
    `justify-${alignConfig.horizontal}`,
    `text-${alignConfig.horizontal}`,
  );

  const textClassName = cn(
    'leading-normal wrap-break-word text-foreground',
    `font-${fontConfig.type} font-${fontConfig.weight} text-[${fontConfig.size}px] tracking-[${fontConfig.letterSpacing}]`,
    fontConfig.lineHeight.value !== null && `leading-[${fontConfig.lineHeight.value}px]`,
  );

  const sortedItems = useMemo(() => {
    const items: SortableItem[] = [];
    Object.entries(textConfig).map(([key, value]) => {
      items.push({ id: key, value: value.value, order: value.order });
    });

    return items.sort((a, b) => a.order - b.order);
  }, [textConfig]);

  return (
    <StylerProvider configPath="intro.description" editor={editor} className={wrapperClass}>
      <p className={textClassName}>
        {sortedItems.map((item, index) => (
          <Fragment key={`intro.description_${index}`}>
            {item.id === 'text' ? (
              <>
                <span dangerouslySetInnerHTML={{ __html: buildJSXWithLineBreaks(item.value) }} />
                {index === 0 && <br />}
              </>
            ) : (
              <>
                <span className="highlight-text font-bold" dangerouslySetInnerHTML={{ __html: buildJSXWithLineBreaks(item.value) }} />
                {index === 0 && <br />}
              </>
            )}
          </Fragment>
        ))}
      </p>
    </StylerProvider>
  );
};

export const StyledIntroButton = ({ editor = false }: { editor?: boolean }) => {
  const previewConfig = useStyleConfigStore((s) => s.previewConfig.intro.button);
  const setConfigPath = useStyleConfigStore((s) => s.setSelectedPath);
  const resizingConfig = previewConfig.layout.resizing;
  const alignmentConfig = previewConfig.position.alignment;

  const [isHover, setIsHover] = useState<boolean>(false);

  const wrapperClassName = cn('relative flex w-full', `items-${alignmentConfig.vertical} justify-${alignmentConfig.horizontal}`);

  const buttonClassName = cn(
    'relative bg-primary text-primary-foreground flex h-18 w-full items-center justify-center rounded-full text-[1.625rem] font-bold',
    resizingConfig.width && toTw('w', resizingConfig.width),
    resizingConfig.height && resizingConfig.height && toTw('h', resizingConfig.height),
    // style.padding && style.padding.top && toTw('pt', style.padding.top),
    // style.padding && style.padding.right && toTw('pr', style.padding.right),
    // style.padding && style.padding.bottom && toTw('pb', style.padding.bottom),
    // style.padding && style.padding.left && toTw('pl', style.padding.left),
  );

  const onClickButton = (e: MouseEvent<HTMLDivElement>) => {
    const configPath = e.currentTarget.dataset.configPath;
    setConfigPath(String(configPath));
  };

  const onMouseEnterButton = () => {
    setIsHover(true);
  };

  const onMouseLeaveButton = () => {
    setIsHover(false);
  };

  return (
    <div
      className={cn(wrapperClassName)}
      data-config-path={'intro.button'}
      onMouseEnter={onMouseEnterButton}
      onMouseLeave={onMouseLeaveButton}
      onClick={onClickButton}
    >
      <Link
        to={editor ? '#' : '/tours'}
        tabIndex={editor ? -1 : 0}
        className={buttonClassName}
        onClick={(e) => editor && e.preventDefault()}
      >
        Start
        {editor && isHover && <div className="absolute top-0 left-0 h-full w-full cursor-pointer border-2 border-purple-500" />}
      </Link>
    </div>
  );
};
