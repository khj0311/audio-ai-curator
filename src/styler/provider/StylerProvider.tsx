import { useState, type HTMLAttributes, type MouseEvent } from 'react';
import { useStyleConfigStore } from '../store/useStyleConfigStore';

interface StylerProviderProps extends HTMLAttributes<HTMLDivElement> {
  configPath: string;
  editor?: boolean;
}

export default function StylerProvider({ configPath, editor = false, children, ...props }: StylerProviderProps) {
  const setConfigPath = useStyleConfigStore((s) => s.setSelectedPath);
  const [isHover, setIsHover] = useState<boolean>(false);

  const onMouseEnterButton = () => {
    setIsHover(true);
  };

  const onMouseLeaveButton = () => {
    setIsHover(false);
  };

  const onClickButton = (e: MouseEvent<HTMLDivElement>) => {
    const configPath = e.currentTarget.dataset.configPath;
    setConfigPath(String(configPath));
  };

  return (
    <div
      {...props}
      data-config-path={configPath}
      onMouseEnter={onMouseEnterButton}
      onMouseLeave={onMouseLeaveButton}
      onClick={onClickButton}
    >
      {children}
      {editor && isHover && <div className="absolute top-0 left-0 h-full w-full cursor-pointer border-2 border-purple-500" />}
    </div>
  );
}
