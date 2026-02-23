import { useTourSelectionStore } from '@/store/useTourSelectionStore';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import type { Dispatch, SetStateAction } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogTitle } from '../ui/dialog';

type StayPopupTypes = 'prevToCurrent';
interface StayPopupProps {
  to: string;
  open: boolean;
  onOpenChange: Dispatch<SetStateAction<boolean>>;
  popupType?: StayPopupTypes;
  callback?: () => void;
}

const description: { [key in StayPopupTypes]: string } = {
  prevToCurrent: 'This tour is different from your previous one.<br/>Do you want to go back or stay?',
};

export default function StayPopup(props: StayPopupProps) {
  const { to, open, onOpenChange, popupType = 'prevToCurrent', callback } = props;

  const navigate = useNavigate();
  const setSelectedTourId = useTourSelectionStore((s) => s.setSelectedTourId);

  const handleClickGoBack = () => {
    onOpenChange(false);
    if (callback) callback();
  };

  const handleClickStay = () => {
    onOpenChange(false);
    setSelectedTourId(to);
    if (to) navigate(`/tours/${to}/docents`);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <VisuallyHidden>
          <DialogTitle />
        </VisuallyHidden>
        <div className="flex flex-col gap-6 rounded-xl bg-white px-5 pt-10 pb-8">
          <p className="text-center" dangerouslySetInnerHTML={{ __html: description[popupType] }} />
          <div className="flex w-full items-center justify-center gap-4">
            <Button
              className="h-10 w-full shrink rounded-full border-black text-sm font-bold"
              variant="outline"
              onClick={handleClickGoBack}
            >
              Go Back
            </Button>
            <Button className="text-background bg-foreground h-10 w-full shrink rounded-full text-sm font-bold" onClick={handleClickStay}>
              Stay
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
