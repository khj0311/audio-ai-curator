// import
import AudioPlayer from '@/components/audioplayer/AudioPlayer';
import ImageCarousel from '@/components/carousel/ImageCarousel';
import TextSize from '@/components/detail/TextSize';
import FloatingNavigation from '@/components/navigation/FloatingNavigation';
import SwitchPopup from '@/components/popup/SwitchPopup';
import ToursSheet from '@/components/sheet/ToursSheet';
import { DocentDetailTutorial } from '@/components/tutorials/DocentDetailTutorial';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useApiGetDocentDetails } from '@/hooks/useApi';
import { useInitChatLog } from '@/hooks/useChatbot';
import { useScrollLock } from '@/hooks/useScrollLock';
import { buildJSXWithLineBreaks, cn, getDocentMatchedKeywordJSX } from '@/lib/utils';
import type { TourType } from '@/services/api/tours';
import { useCurrentShortStore, useDocentDetailsStore } from '@/store/useDocentStore';
import { useExploreStore } from '@/store/useExploreStore';
import { useQuickLinkStore } from '@/store/useQuickLinkStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useTourSelectionStore } from '@/store/useTourSelectionStore';
import { useTourDetailsStore } from '@/store/useTourStore';
import { useTutorialStore } from '@/store/useTutorialStore';
import { useEffect, useRef, useState, type JSX } from 'react';
import { Link, useParams } from 'react-router-dom';

// Icons
import ChevronCircleDownIcon from '@assets/svgs/chevron-circle-down.svg?react';

const SwitchDetails = () => {
  const tourDetails = useTourDetailsStore((s) => s.tourDetails);
  const setTourDetails = useTourDetailsStore((s) => s.setTourDetails);
  const docentDetails = useDocentDetailsStore((s) => s.docentDetails);

  const [tourType, setTourType] = useState<TourType | null>(null);
  const [tourPairId, setTourPairId] = useState<number | null>(null);
  const [docentPairId, setDocentPairId] = useState<number | null>(null);
  const setSelectedTourId = useTourSelectionStore((s) => s.setSelectedTourId);
  const setSelectedDocentId = useTourSelectionStore((s) => s.setSelectedDocentId);

  useEffect(() => {
    if (!tourDetails || !docentDetails) return;

    setTourType(tourDetails.type);
    setTourPairId(tourDetails.pairId);
    setDocentPairId(docentDetails.pairId);
  }, [docentDetails, tourDetails]);

  return (
    <>
      {tourPairId !== null && docentPairId !== null && (
        <div className="flex w-full items-center justify-center">
          <Link
            to={`/tours/${tourPairId}/docents/${docentPairId}`}
            className="border-b-secondary-foreground text-secondary-foreground border-b-2 text-base font-bold"
            onClick={() => {
              if (!tourDetails || !docentDetails) return;
              setTourDetails(null);
              setSelectedTourId(String(tourDetails.pairId));
              setSelectedDocentId(String(docentDetails.pairId));
            }}
          >
            {tourType !== null && tourType === 'LONG' ? 'Switch to Brief Version' : 'Switch to Detailed Version'}
          </Link>
        </div>
      )}
    </>
  );
};

// pages
export default function DocentDetailPage() {
  useInitChatLog();
  const { tourId, docentId } = useParams<{ tourId: string; docentId: string }>();
  const { isLoading } = useApiGetDocentDetails(tourId!, docentId!);
  const langCd = useSettingsStore((s) => s.settings.langCd);
  const docentDetails = useDocentDetailsStore((s) => s.docentDetails);

  const setIsClicked = useCurrentShortStore((s) => s.setIsClicked);
  const clickTimeout = useRef<number | undefined>(undefined);

  const audioParts = useCurrentShortStore((s) => s.audioParts);
  const audioPartIdx = useCurrentShortStore((s) => s.audioPartIdx);
  const setAudioPartIdx = useCurrentShortStore((s) => s.setAudioPartIdx);
  const clearAudioPartIdx = useCurrentShortStore((s) => s.clearAudioPartIdx);

  const delayParts = useCurrentShortStore((s) => s.delayParts);
  const setDelayPartIdx = useCurrentShortStore((s) => s.setDelayPartIdx);
  const clearDelayPartIdx = useCurrentShortStore((s) => s.clearDelayPartIdx);

  const quickLinks = useQuickLinkStore((s) => s.quickLinks);
  const textSize = useSettingsStore((s) => s.settings.textSize);

  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<boolean>(false);

  const [accordionOpen, setAccordionOpen] = useState<boolean>(true);
  const [tourSheetOpen, setTourSheetOpen] = useState<boolean>(false);
  const [paragraphs, setParagraphs] = useState<JSX.Element[]>([]);

  const to = useExploreStore((e) => e.to);
  const exTourId = useExploreStore((e) => e.tourId);
  const popupType = useExploreStore((e) => e.popupType);
  const open = useExploreStore((e) => e.open);
  const setOpen = useExploreStore((e) => e.setOpen);

  // Tutorial State
  const hasSeenDetailsTutorial = useTutorialStore((s) => s.tutorial.hasSeenDetails);
  useScrollLock(!hasSeenDetailsTutorial);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const contents = container.querySelectorAll('.docent-content');

    if (contents.length && !scrollRef.current) {
      const containerRect = container.getBoundingClientRect();
      const contentRect = contents[audioPartIdx].getBoundingClientRect();

      container.scrollTo({
        top: contentRect.top + (container.scrollTop - containerRect.top) - 16,
        behavior: 'smooth',
      });
    }
  }, [audioPartIdx]);

  useEffect(() => {
    if (!docentDetails) return;
    if (!quickLinks.length) {
      setParagraphs(docentDetails.paragraphs.map((p) => <>{buildJSXWithLineBreaks(p.content)}</>));
      return;
    }

    const keywordList = quickLinks;

    const existingIncludes = keywordList.filter((kw) => docentDetails.paragraphs.some((p) => p.content.includes(kw.keyword)));
    if (existingIncludes.length === 0) {
      setParagraphs(docentDetails.paragraphs.map((p) => <>{buildJSXWithLineBreaks(p.content)}</>));
      return;
    }

    setParagraphs(getDocentMatchedKeywordJSX(docentDetails.paragraphs, keywordList));
  }, [docentDetails, quickLinks]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.scrollTo({ top: 0 });
    scrollRef.current = true;
    setTimeout(() => {
      scrollRef.current = false;
    }, 300);

    return () => {
      clearAudioPartIdx();
      clearDelayPartIdx();
    };
  }, [clearAudioPartIdx, clearDelayPartIdx, docentId, tourId]);

  return (
    <>
      {docentDetails && (
        <section className="flex h-dvh flex-col bg-[#f0f0f0] pt-15">
          {/* Image Carousel */}
          <ImageCarousel docentDetails={docentDetails} />

          {/* Audio Player */}
          <AudioPlayer docentDetails={docentDetails} isLoading={isLoading} />

          {/* Main Content */}
          <div ref={containerRef} className="flex flex-auto flex-col gap-4 overflow-auto overscroll-auto px-5 pt-2.5 pb-42.5">
            <div className="flex flex-col gap-1">
              <p className="font-head text-center text-sm font-medium text-[#37383C]/80">{docentDetails.zoneTitle}</p>
              <h2 className="font-head text-center text-[1.375rem] font-bold">
                {`${docentDetails.code?.padStart(2, '0')}. `}
                {buildJSXWithLineBreaks(docentDetails.title)}
              </h2>
            </div>

            <div className="relative" dir={langCd === 'ar' ? 'rtl' : 'ltr'}>
              <div className="absolute top-0 z-10 ltr:right-0 rtl:left-0">
                <TextSize />
              </div>

              <Accordion
                type="single"
                collapsible
                value={accordionOpen ? 'content' : ''}
                onValueChange={(newValue) => setAccordionOpen(newValue === 'content')}
              >
                <AccordionItem value="content">
                  <AccordionTrigger className="min-h-7.5 items-center justify-start gap-2">
                    <p className="text-secondary-foreground text-base font-bold">Transcript</p>
                    <ChevronCircleDownIcon className="size-4" />
                  </AccordionTrigger>
                  <AccordionContent className={cn(`flex flex-col gap-4 pt-3.5 text-${textSize} text-[#292a2d]`)}>
                    {paragraphs.map((item, index) => (
                      <div
                        key={index}
                        className={cn(
                          'docent-content break-keep ltr:border-l-2 ltr:border-l-[#989ba2] ltr:pl-2.5 ltr:text-left rtl:border-r-2 rtl:border-r-[#989ba2] rtl:pr-2.5',
                          {
                            'ltr:border-l-primary rtl:border-r-primary rounded-sm bg-[#e6e6e6] p-3 font-bold ltr:border-l-4 rtl:border-r-4':
                              index === audioPartIdx,
                          },
                        )}
                        onClick={() => {
                          clearTimeout(clickTimeout.current);
                          setAudioPartIdx(index);
                          if (audioParts[index - 1] < delayParts[index - 1]) {
                            setDelayPartIdx(index - 1);
                          } else if (audioParts[index - 1] > delayParts[index - 1]) {
                            setDelayPartIdx(index + 1);
                          } else {
                            setDelayPartIdx(index);
                          }
                          setIsClicked(true);
                          clickTimeout.current = setTimeout(() => {
                            setIsClicked(false);
                          }, 150);
                        }}
                      >
                        {item}
                      </div>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* 컨텐츠 첫줄 말줄임 노출, 아코디언이 열려있을 경우에는 미노출 */}
            {!accordionOpen && docentDetails.paragraphs.length > 0 && (
              <div dir={langCd === 'ar' ? 'rtl' : 'ltr'} className={`line-clamp-1 shrink-0 wrap-break-word text-${textSize}`}>
                {docentDetails.paragraphs[0].content}
              </div>
            )}

            <SwitchDetails />
            <FloatingNavigation dir={langCd === 'ar' ? 'rtl' : 'ltr'} />
          </div>
        </section>
      )}

      {!hasSeenDetailsTutorial && <DocentDetailTutorial />}
      <ToursSheet open={tourSheetOpen} setOpen={setTourSheetOpen} />

      <SwitchPopup to={to} open={open} onOpenChange={setOpen} tourId={exTourId} popupType={popupType} />
    </>
  );
}
