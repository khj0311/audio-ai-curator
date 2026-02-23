// import
import { cn } from '@/lib/utils';
import { useTourSelectionStore } from '@/store/useTourSelectionStore';
import { Button } from '@components/ui/button';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import type { pageTypes } from '../layout/BaseLayout';
import { DocentMapPopup, TourMapPopup } from '../popup/TourMapPopup';
import Settings from './Settings';

import ChevronLeftIcon from '@assets/svgs/chevron-left.svg?react';
import QRCodeSmallIcon from '@assets/svgs/qrcode-small.svg?react';

// components
interface NavigationProps {
  prev: string | null;
  pageType?: pageTypes;
}

const Navigation = ({ prev = null, pageType = null }: NavigationProps) => {
  const navigate = useNavigate();
  const selectedTourId = useTourSelectionStore((s) => s.selected.tourId);
  const { pathname } = useLocation();

  const onClickPrev = () => {
    if (pathname === '/chatbot') {
      if (selectedTourId === null) {
        navigate('/tours');
        return;
      }
    }
    if (!prev) return;
    if (prev === '-1') return navigate(-1);
    if (prev.includes(':tourId')) return navigate(prev.replace(':tourId', String(selectedTourId)));
    return navigate(prev);
  };

  return (
    <div className={cn('fixed z-40 container flex h-15 w-full items-center justify-between border-b border-b-[#eee] bg-white px-5')}>
      {pageType === 'chatbot' ? (
        <>
          {prev !== null && (
            <div className="flex h-9 items-center justify-center gap-2">
              <Button aria-label="Prev" onClick={onClickPrev} size="icon" variant="ghost">
                <ChevronLeftIcon fill="#000" className="size-6" />
              </Button>
              <div className="relative flex h-9 items-center justify-center gap-2">
                <p className="font-head text-base font-bold">AI Chatbot</p>
                <span className="font-head rounded-full bg-[#e1e2e4] px-1.5 py-1 text-[10px] font-bold">Beta</span>
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          {prev !== null && (
            <Button aria-label="Prev" onClick={onClickPrev} size="icon" variant="ghost">
              <ChevronLeftIcon fill="#000" className="size-6" />
            </Button>
          )}
        </>
      )}

      <div className={cn('mr-0 ml-auto flex items-center gap-2')}>
        {/* QR Scan Page Link */}
        {pageType === 'chatbot' && (
          <Link to={'/camera'}>
            <QRCodeSmallIcon />
          </Link>
        )}

        {/* Map Dialog */}
        {pageType === 'details' ? <DocentMapPopup /> : <TourMapPopup />}

        {/* Language & Voice & Text Size Settings Sheet */}
        <Settings pageType={pageType} />
      </div>
    </div>
  );
};

export default Navigation;
