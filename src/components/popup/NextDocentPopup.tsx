import type { DocentNavigation } from '@/components/audioplayer/AudioPlayer';
import { useTourSelectionStore } from '@/store/useTourSelectionStore';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import type { Dispatch, SetStateAction } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Photo } from '../ui/photo';

interface NextDocentPopupProps {
  open: boolean;
  onOpenChange: Dispatch<SetStateAction<boolean>>;
  docentNav: DocentNavigation;
  nextMapImageUrl: string;
  nextRealImageUrl: string;
}

export default function NextDocentPopup(props: NextDocentPopupProps) {
  const navigate = useNavigate();
  const { open, onOpenChange, docentNav, nextMapImageUrl, nextRealImageUrl } = props;

  const selectedTourId = useTourSelectionStore((s) => s.selected.tourId);
  const nextDocent = docentNav.next;
  const nextDocentNo = nextDocent ? ` - No.${nextDocent?.code}` : '';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="container flex flex-col gap-1.5 bg-white py-6">
        <VisuallyHidden>
          <DialogTitle />
        </VisuallyHidden>
        <DialogHeader>
          <p className="font-head text-[1.375rem]/[1.82875rem] font-bold">Next Spot</p>
        </DialogHeader>

        {/* 스크롤 가능한 콘텐츠 영역 */}
        <div className="flex-1 overflow-y-auto">
          <p className="font-head text-base font-medium">Follow the guide below to proceed.</p>
          <p className="mt-5 text-base font-bold">
            {docentNav.nextZoneTitle}
            {nextDocentNo}
          </p>
          <div className="mt-2.5 flex aspect-32/21 items-center justify-center overflow-hidden rounded-xl">
            <Photo src={nextRealImageUrl} />
          </div>
          <div className="mt-4 flex aspect-32/21 items-center justify-center overflow-hidden rounded-xl">
            <Photo src={nextMapImageUrl} />
          </div>
        </div>

        {/* 하단 고정 버튼 */}
        <div className="mt-5 w-full shrink-0">
          <Button
            className="h-12 w-full rounded-full text-base font-bold"
            onClick={() => {
              navigate(`/tours/${selectedTourId}/docents/${nextDocent?.id}`);
              onOpenChange(false);
            }}
          >
            Continue
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
