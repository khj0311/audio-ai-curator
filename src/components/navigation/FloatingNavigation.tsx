import { Link } from 'react-router-dom';

// import ChatbotIcon from '@assets/svgs/chatbot-black.svg?react';
import QrCodeIcon from '@assets/svgs/qrcode.svg?react';

interface FloatingProps {
  bottom?: number;
  dir?: 'ltr' | 'rtl';
}

export default function FloatingNavigation({ bottom = 5, dir = 'ltr' }: FloatingProps) {
  return (
    <div dir={dir} className="fixed z-40 ltr:right-5 rtl:left-5" style={{ bottom: `calc(var(--spacing) * ${bottom})` }}>
      <div className="flex flex-col items-end gap-2.5">
        <Link
          to={'/camera'}
          className="flex size-15 items-center justify-center rounded-full bg-[#006bea] shadow-[0px_2px_20px_0px_black/15]"
        >
          <QrCodeIcon className="size-8.5" />
        </Link>
        {/* <Link to={'/chatbot'} className="flex size-15 items-center justify-center rounded-full bg-white shadow-[0px_2px_20px_0px_black/15]">
          <ChatbotIcon className="size-8.5" />
        </Link> */}
      </div>
    </div>
  );
}
