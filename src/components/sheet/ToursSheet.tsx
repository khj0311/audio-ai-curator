import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { cn, minuteFormat, spotsFormat } from '@/lib/utils';
import { useTourSelectionStore } from '@/store/useTourSelectionStore';
import { useToursStore } from '@/store/useTourStore';
import { useState, type Dispatch, type SetStateAction } from 'react';
import SwitchPopup from '../popup/SwitchPopup';

import ClockIcon from '@assets/svgs/clock.svg?react';
import HeadphonesIcon from '@assets/svgs/headphones.svg?react';

export default function ToursSheet({
  open: sheetOpen,
  setOpen: setSheetOpen,
}: {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}) {
  const tours = useToursStore((s) => s.tours?.page.content);
  const selectedTourId = useTourSelectionStore((s) => s.selected.tourId);

  const [destTour, setDestTour] = useState<string | null>(null);
  const [switchPopupOpen, setSwitchPopupOpen] = useState<boolean>(false);

  if (!tours) return <></>;
  return (
    <>
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="bg-secondary container max-h-[80dvh] rounded-t-2xl" side="bottom" aria-describedby={undefined}>
          <SheetHeader>
            <SheetTitle className="font-head text-lg font-bold">AI Docent Tours</SheetTitle>
          </SheetHeader>
          <ul className="flex h-auto max-h-[80dvh] w-full flex-col divide-y divide-[#ddd] overflow-auto text-black">
            {tours.map((item) => {
              const itemId = String(item.id);
              return (
                <li
                  key={itemId}
                  className={cn({
                    'bg-primary/10 text-primary': selectedTourId === itemId,
                  })}
                >
                  <button
                    className="flex min-h-28 w-full items-center justify-between gap-4 p-4 px-5"
                    onClick={() => {
                      if (selectedTourId === itemId) return;
                      setSwitchPopupOpen(true);
                      setDestTour(itemId);
                    }}
                  >
                    <div className="flex flex-col justify-between gap-3">
                      <div className="flex flex-col items-start text-start">
                        <div className="font-head text-lg font-bold">{item.title}</div>
                        <div className="text-sm">{item.summary}</div>
                      </div>
                      <div className="flex gap-3 text-sm">
                        <div className="flex gap-1">
                          <ClockIcon
                            className={cn('size-4.5 stroke-black', {
                              'stroke-primary': selectedTourId === itemId,
                            })}
                          />
                          {minuteFormat(item.totalDuration)}
                        </div>
                        <div className="flex gap-1">
                          <HeadphonesIcon
                            className={cn('size-4.5 fill-black', {
                              'fill-primary': selectedTourId === itemId,
                            })}
                          />
                          {spotsFormat(item.totalCount)}
                        </div>
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </SheetContent>
      </Sheet>

      <SwitchPopup
        to={destTour}
        open={switchPopupOpen}
        onOpenChange={setSwitchPopupOpen}
        popupType={'currentToOthers'}
        stayCallback={() => setSheetOpen(false)}
        switchCallback={() => setSheetOpen(false)}
      />
    </>
  );
}
