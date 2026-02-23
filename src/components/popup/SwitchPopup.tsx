import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import type { Dispatch, SetStateAction } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogTitle } from '../ui/dialog';
import { useTourSelectionStore } from '@/store/useTourSelectionStore';

export type SwitchPopupTypes = 'currentToOthers' | 'scanToMain' | 'scanToOthers';
interface SwitchPopupProps {
  to: string | null;
  open: boolean;
  onOpenChange: Dispatch<SetStateAction<boolean>> | ((_: boolean) => void);
  popupType?: SwitchPopupTypes;
  tourId?: string | null;
  stayCallback?: () => void;
  switchCallback?: () => void;
}

const description: { [key in SwitchPopupTypes]: string } = {
  currentToOthers: 'Do you want to end the current tour and switch to another?',
  scanToMain: 'This audio isn’t part of<br/>your current tour.<br/>Switch to the main tour to listen?',
  scanToOthers: 'This tour is different from<br/>your current one.<br/>Do you want to switch another?',
};

export default function SwitchPopup(props: SwitchPopupProps) {
  const { to, open, onOpenChange, popupType = 'currentToOthers', tourId, stayCallback, switchCallback } = props;
  const setSelectedTourId = useTourSelectionStore((s) => s.setSelectedTourId);
  const setSelectedDocentId = useTourSelectionStore((s) => s.setSelectedDocentId);

  const navigate = useNavigate();

  const handleClickStay = () => {
    onOpenChange(false);
    if (stayCallback) stayCallback();
  };

  const handleClickSwitch = () => {
    onOpenChange(false);
    if (to) {
      if (popupType !== 'scanToMain') {
        setSelectedTourId(String(to));
        navigate(`/tours/${to}/docents`);
      } else {
        if (tourId) {
          setSelectedTourId(String(tourId));
          setSelectedDocentId(String(to));
          navigate(`/tours/${tourId}/docents/${to}`);
        }
      }
    }
    if (switchCallback) switchCallback();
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
            <Button className="h-10 w-full shrink rounded-full border-black text-sm font-bold" variant="outline" onClick={handleClickStay}>
              Stay
            </Button>
            <Button className="text-background bg-foreground h-10 w-full shrink rounded-full text-sm font-bold" onClick={handleClickSwitch}>
              Switch
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
