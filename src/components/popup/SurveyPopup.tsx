import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import { type Dispatch, type SetStateAction } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogTitle } from '../ui/dialog';

interface SwitchPopupProps {
  open: boolean;
  onOpenChange: Dispatch<SetStateAction<boolean>>;
}

export default function SurveyPopup(props: SwitchPopupProps) {
  const { open, onOpenChange } = props;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <VisuallyHidden>
          <DialogTitle />
        </VisuallyHidden>
        <div className="flex flex-col gap-6 rounded-xl bg-white px-5 pt-10 pb-8">
          <p className="font-head text-center text-lg font-bold">Rate Your Experience</p>
          <p className="text-center">Please take a brief satisfaction survey to share your experience with the AI Docent.</p>
          <div className="flex w-full items-center justify-center gap-4">
            <Button
              className="h-10 w-full shrink rounded-full border-black text-sm font-bold"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Back to Audio
            </Button>
            <Link
              to="https://forms.gle/XxeAfayxM1krupAK8"
              target="_blank"
              className="text-background bg-foreground inline-flex h-10 w-full items-center justify-center rounded-full px-4 py-2 text-sm font-bold"
            >
              Start Survey
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
