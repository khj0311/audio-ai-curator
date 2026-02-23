import FloatingNavigation from '@/components/navigation/FloatingNavigation';
import StayPopup from '@/components/popup/StayPopup';
import ToursSheet from '@/components/sheet/ToursSheet';
import { DocentListTutorial } from '@/components/tutorials/DocentListTutorial';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useApiGetTourDetails } from '@/hooks/useApi';
import { useInitChatLog } from '@/hooks/useChatbot';
import { useScrollLock } from '@/hooks/useScrollLock';
import { buildJSXWithLineBreaks, cn, durationFormat } from '@/lib/utils';
import { useTourSelectionStore } from '@/store/useTourSelectionStore';
import { useTourDetailsStore } from '@/store/useTourStore';
import { useTutorialStore } from '@/store/useTutorialStore';
import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

// Icons
import ChevronDownIcon from '@assets/svgs/chevron-down.svg?react';
import ChevronLeftIcon from '@assets/svgs/chevron-left.svg?react';
import HeadphonesIcon from '@assets/svgs/headphones.svg?react';
import ListIcon from '@assets/svgs/list.svg?react';
import { useExploreStore } from '@/store/useExploreStore';
import SwitchPopup from '@/components/popup/SwitchPopup';

const Docents = ({ setSheetOpen }: { setSheetOpen: Dispatch<SetStateAction<boolean>> }) => {
  const details = useTourDetailsStore((s) => s.tourDetails);
  const selectedTourId = useTourSelectionStore((s) => s.selected.tourId);
  const selectedZoneId = useTourSelectionStore((s) => s.selected.zoneId);

  if (!details) return;
  return (
    <>
      {/* Tour Sheet Trigger */}
      <div className="z-10 mt-5">
        <div
          className="font-head flex w-full items-start justify-between gap-4 text-[1.375rem]/[1.82875rem] font-bold"
          onClick={() => setSheetOpen(true)}
        >
          <div className="flex min-w-0 flex-1 items-start gap-2">
            <span style={{ wordBreak: 'break-word' }}>{details.title}</span>
            <span className="inline-flex h-6 shrink-0 items-center justify-center rounded-full bg-white px-2.5 pt-0.5 text-[0.875rem] leading-none font-bold text-[#213DC7]">
              Now
            </span>
          </div>
          <ListIcon className="text-muted-foreground pointer-events-none size-6 shrink-0 translate-y-0.5 transition-transform duration-200" />
        </div>
      </div>

      {/* Docent List */}
      <div className="z-10 flex flex-col gap-2.5">
        {details.zones.map((zone, index) => (
          <Accordion
            key={`${zone.title}_${index}`}
            type="single"
            collapsible
            defaultValue={selectedZoneId !== null ? `zone_${selectedZoneId}` : `zone_${details.zones[0].id}`}
          >
            <AccordionItem
              value={`zone_${zone.id}`}
              className="overflow-hidden rounded-xl border border-white/40 [&[data-state=open]_.accordion-chevron]:rotate-180"
            >
              <AccordionTrigger className="flex w-full items-start justify-between gap-2 rounded-none bg-white/40 px-5 py-3 text-sm font-medium hover:no-underline">
                <div className="flex w-full items-start gap-2.5">
                  <p className="font-head line-clamp-2 pr-2 text-xl font-bold wrap-break-word">{zone.title}</p>
                  <div className="ml-auto flex shrink-0 items-center gap-2">
                    <div className="text-primary flex h-6 min-w-10 items-center justify-center gap-0.5 rounded-full bg-white px-2 py-1 font-bold">
                      <HeadphonesIcon className="fill-primary size-4" />
                      {zone.docents.length}
                    </div>
                    <ChevronDownIcon className="accordion-chevron pointer-events-none size-6 shrink-0 translate-y-0.5 transition-transform duration-200" />
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="bg-black/10">
                <ul className="flex flex-col">
                  {zone.docents.map((docent, index) => (
                    <Link
                      key={`${docent.title}_${index}`}
                      className={cn('flex min-h-12 w-full items-center justify-between py-3 pr-4 pl-5', {
                        'border-b border-b-white/40': index < zone.docents.length - 1,
                      })}
                      to={`/tours/${selectedTourId}/docents/${docent.id}`}
                    >
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1.5">
                          <p className="text-sm font-bold">{`No.${docent.code}`}</p>|
                          <p className="text-xs">{durationFormat(docent.duration)}</p>
                        </div>
                        <h3 className="text-base font-bold">{buildJSXWithLineBreaks(docent.title)}</h3>
                      </div>
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-black/20">
                        <ChevronLeftIcon fill="#f2f2f2" className="size-4 rotate-180" />
                      </div>
                    </Link>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        ))}
      </div>
    </>
  );
};

export default function DocentsPage() {
  useInitChatLog();
  const { tourId } = useParams<{ tourId: string }>();
  useApiGetTourDetails(tourId!);

  const to = useExploreStore((e) => e.to);
  const exTourId = useExploreStore((e) => e.tourId);
  const popupType = useExploreStore((e) => e.popupType);
  const open = useExploreStore((e) => e.open);
  const setOpen = useExploreStore((e) => e.setOpen);

  const navigate = useNavigate();
  const selectedTourId = useTourSelectionStore((s) => s.selected.tourId);
  const setSelectedTourId = useTourSelectionStore((s) => s.setSelectedTourId);
  const [tourSheetOpen, setTourSheetOpen] = useState<boolean>(false);
  const [stayPopupOpen, setStayPopupOpen] = useState<boolean>(false);

  const timeoutRef = useRef<number | undefined>(undefined);

  // Tutorial State
  const hasSeenDocentsTutorial = useTutorialStore((s) => s.tutorial.hasSeenDocents);
  useScrollLock(!hasSeenDocentsTutorial);

  useEffect(() => {
    // 선택된 투어가 없을 경우 접속한 투어ID로 selectedTourId 설정
    if (selectedTourId === null) {
      setSelectedTourId(tourId!);
      return;
    }

    // 기존에 선택된 투어가 있고, 다른 투어ID로 접속할 경우 스위치팝업 열기
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setStayPopupOpen(false);
      if (tourId !== selectedTourId) {
        setStayPopupOpen(true);
      }
    }, 150);
  }, [selectedTourId, setSelectedTourId, tourId]);

  return (
    <>
      <section className="flex flex-col gap-5 p-5 pt-15 pb-42.5 text-white">
        <div className="fixed top-1/2 left-1/2 z-0 container h-full w-full -translate-x-1/2 -translate-y-1/2 bg-[linear-gradient(347.73deg,#8ae1b8_-11.05%,#020dcb_97.58%)]" />
        {!hasSeenDocentsTutorial && <DocentListTutorial />}
        <ToursSheet open={tourSheetOpen} setOpen={setTourSheetOpen} />
        <Docents setSheetOpen={setTourSheetOpen} />
      </section>

      {/* 현재 투어와 다른 투어일 경우의 스위치 팝업 */}
      <StayPopup
        to={tourId!}
        open={stayPopupOpen}
        onOpenChange={setStayPopupOpen}
        // Go back 버튼 콜백
        callback={() => navigate(`/tours/${selectedTourId}/docents`)}
      />

      <SwitchPopup to={to} open={open} onOpenChange={setOpen} tourId={exTourId} popupType={popupType} />

      <FloatingNavigation />
    </>
  );
}
