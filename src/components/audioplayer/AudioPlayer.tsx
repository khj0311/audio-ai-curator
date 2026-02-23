// import
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Slider } from '@/components/ui/slider';
import { useDocentAudioStart } from '@/hooks/queries/audio';
import { usePreloadAudio } from '@/hooks/useAudio';
import { useDocentNavigation } from '@/hooks/useDocentNavigation';
import { buildJSXWithLineBreaks, cn, durationFormat } from '@/lib/utils';
import type { DocentDetailDto } from '@/services/api/docent';
import type { DocentListDto } from '@/services/api/tours';
import { useCurrentShortStore } from '@/store/useDocentStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useTourSelectionStore } from '@/store/useTourSelectionStore';
import { useTourDetailsStore } from '@/store/useTourStore';
import { useEffect, useLayoutEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import { useNavigate } from 'react-router-dom';
import NextDocentPopup from '../popup/NextDocentPopup';
import SurveyPopup from '../popup/SurveyPopup';
import { Button } from '../ui/button';

import IndentBackwardIcon from '@assets/svgs/indent-backward.svg?react';
import IndentForwardIcon from '@assets/svgs/indent-forward.svg?react';
import ListVideoIcon from '@assets/svgs/list-video.svg?react';
import LoadingIcon from '@assets/svgs/loading.svg?react';
import PauseIcon from '@assets/svgs/pause.svg?react';
import PlayIcon from '@assets/svgs/play.svg?react';
import SkipBackwardIcon from '@assets/svgs/skip-backward.svg?react';
import SkipForwardIcon from '@assets/svgs/skip-forward.svg?react';

interface DocentListSheetProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  docents: DocentListDto[];
}

const DocentListSheet = (props: DocentListSheetProps) => {
  const { open, setOpen, docents } = props;
  const navigate = useNavigate();
  const selectedTourId = useTourSelectionStore((s) => s.selected.tourId);
  const selectedDocentId = useTourSelectionStore((s) => s.selected.docentId);
  const setSelectedDocentId = useTourSelectionStore((s) => s.setSelectedDocentId);

  const listRef = useRef<HTMLUListElement | null>(null);

  useLayoutEffect(() => {
    if (!open) return;
    const rafId = requestAnimationFrame(() => {
      const list = listRef.current;
      if (!list) return;

      const items = [...list.querySelectorAll('li')];
      const selectedItem = items.find((i) => i.id === `docent_item_${selectedDocentId}`);
      if (selectedItem) {
        const top = selectedItem.getBoundingClientRect().top - list.getBoundingClientRect().top - list.clientHeight / 2;
        list.scrollTo({ top });
      }
    });

    return () => cancelAnimationFrame(rafId);
  }, [selectedDocentId, open]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger>
        <ListVideoIcon stroke="#000" fill="#000" className="size-6" />
      </SheetTrigger>
      <SheetContent side="bottom" className="container max-h-[80dvh] rounded-t-2xl bg-white" aria-describedby={undefined}>
        <SheetHeader>
          <SheetTitle className="font-head text-lg font-bold">List</SheetTitle>
        </SheetHeader>
        <ul ref={listRef} className="flex max-h-[80dvh] w-full flex-col overflow-auto">
          {docents.map((item) => (
            <li
              id={`docent_item_${item.id}`}
              key={item.title}
              role="button"
              className={cn('line-clamp-2 min-h-15 w-full p-5 text-sm font-bold wrap-break-word', {
                'text-primary bg-[#f5f7fe]': String(item.id) === selectedDocentId,
              })}
              onClick={() => {
                if (String(item.id) === selectedDocentId) return;
                navigate(`/tours/${selectedTourId}/docents/${item.id}`);
                setSelectedDocentId(`${item.id}`);
                setOpen(false);
              }}
            >
              {`${item.code.toString().padStart(2, '0')}. `}
              {buildJSXWithLineBreaks(item.title.replace(/\\r\\n|\\n|\\r/g, '').replace(/\r\n|\r|\n/g, ''))}
            </li>
          ))}
        </ul>
      </SheetContent>
    </Sheet>
  );
};

export interface DocentNavigation {
  docents: DocentListDto[];
  prev: DocentListDto | null;
  next: DocentListDto | null;
  nextZoneTitle: string;
}

interface AudioPlayerProps {
  docentDetails: DocentDetailDto;
  isLoading: boolean;
}

export default function AudioPlayer(props: AudioPlayerProps) {
  const navigate = useNavigate();
  const { docentDetails, isLoading } = props;
  const tourDetails = useTourDetailsStore((s) => s.tourDetails);
  const docentNavigation = useDocentNavigation(tourDetails, String(docentDetails.id));

  const rate = useSettingsStore((s) => s.settings.rate);
  const voiceType = useSettingsStore((s) => s.settings.voiceType);
  const { totalDuration, durations } = usePreloadAudio(docentDetails.paragraphs);

  const pendingSeekRef = useRef<number | null>(null);
  const scrubWasPlayingRef = useRef<boolean>(false);
  const pendingAutoPlayRef = useRef<boolean>(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [audioSrc, setAudioSrc] = useState<string | null>(null);
  const [audioLoaded, setAudioLoaded] = useState<boolean>(false);
  const [audioPlaying, setAudioPlaying] = useState<boolean>(false);
  const [audioCurrentTime, setAudioCurrentTime] = useState<number>(0);

  const audioParts = useCurrentShortStore((s) => s.audioParts);
  const setAudioParts = useCurrentShortStore((s) => s.setAudioParts);
  const audioPartIdx = useCurrentShortStore((s) => s.audioPartIdx);
  const setAudioPartIdx = useCurrentShortStore((s) => s.setAudioPartIdx);

  const delayParts = useCurrentShortStore((s) => s.delayParts);
  const setDelayParts = useCurrentShortStore((s) => s.setDelayParts);
  const setDelayPartIdx = useCurrentShortStore((s) => s.setDelayPartIdx);

  const setIsClicked = useCurrentShortStore((s) => s.setIsClicked);
  const clickTimeout = useRef<number | undefined>(undefined);

  const [recordId, setRecordId] = useState<number | null>(null);

  const [sheetOpen, setSheetOpen] = useState<boolean>(false);
  const [nextPopupOpen, setNextPopupOpen] = useState<boolean>(false);
  const [surveyPopupOpen, setSurveyPopupOpen] = useState<boolean>(false);

  const selectedTourId = useTourSelectionStore((s) => s.selected.tourId);
  const selectedZoneId = useTourSelectionStore((s) => s.selected.zoneId);
  const selectedDocentId = useTourSelectionStore((s) => s.selected.docentId);
  const { refetch: postAudioRecord } = useDocentAudioStart({
    tourId: selectedTourId!,
    zoneId: selectedZoneId!,
    docentId: selectedDocentId!,
  });

  // Progress Slider Handler
  const handleScrubStart = () => {
    const audio = audioRef.current;
    if (!audio) return;
    scrubWasPlayingRef.current = !audio.paused;
    if (!audio.paused) {
      audio.pause();
    }
  };

  const handleScrubEnd = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (scrubWasPlayingRef.current) {
      void audio.play().catch(() => {
        // play failed (unsupported source or blocked)
      });
    }
    scrubWasPlayingRef.current = false;
  };

  const handleSeekPercent = (percent: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const clamped = Math.min(Math.max(percent, 0), 100);
    const next = (clamped / 100) * totalDuration;
    const nextIndex = audioParts.findIndex((part) => next < part);
    const resolvedIndex = nextIndex === -1 ? durations.length - 1 : nextIndex;
    const segmentStart = resolvedIndex === 0 ? 0 : (audioParts[resolvedIndex - 1] ?? 0);
    const segmentDuration = durations[resolvedIndex] ?? 0;
    const offset = Math.min(Math.max(next - segmentStart, 0), segmentDuration || 0);
    const shouldAutoPlay = !audio.paused;

    setAudioCurrentTime(next);

    if (resolvedIndex === audioPartIdx) {
      audio.currentTime = offset;
      if (shouldAutoPlay && audio.paused) {
        void audio.play().catch(() => {
          // play can fail due to browser policies
        });
      }
      return;
    }

    pendingSeekRef.current = offset;
    pendingAutoPlayRef.current = shouldAutoPlay;
    setAudioPartIdx(resolvedIndex);
  };

  // Audio Action Button Handler
  const handleClickPlayAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      void audio.play().catch(() => {
        // play failed (unsupported source or blocked)
      });
      if (recordId === null) {
        const res = await postAudioRecord();
        if (res.data) {
          setRecordId(res.data.recordId);
        }
      }
    } else {
      audio.pause();
    }
  };

  const handleJumpSegment = (direction: -1 | 1) => {
    clearTimeout(clickTimeout.current);
    const audio = audioRef.current;
    if (!audioParts.length || !audio) return;
    if ((direction === -1 && audioPartIdx === 0) || (direction === 1 && audioPartIdx === audioParts.length)) return;
    const shouldAutoPlay = !audio.paused;
    setIsClicked(true);
    clickTimeout.current = setTimeout(() => {
      setIsClicked(false);
    }, 150);

    const nextIndex = audioPartIdx + direction;
    setAudioPartIdx(nextIndex);
    if (audioParts[nextIndex - 1] < delayParts[nextIndex - 1]) {
      setDelayPartIdx(nextIndex - 1);
    } else if (audioParts[nextIndex - 1] > delayParts[nextIndex - 1]) {
      setDelayPartIdx(nextIndex + 1);
    } else {
      setDelayPartIdx(nextIndex);
    }

    pendingSeekRef.current = 0;
    pendingAutoPlayRef.current = shouldAutoPlay;
  };

  // 도슨트 상세 isLoading === true 시 초기화
  useEffect(() => {
    if (!isLoading) return;
    setAudioPartIdx(0);
    setDelayPartIdx(0);
    setAudioLoaded(false);
    setAudioPlaying(false);
    setAudioCurrentTime(0);
    setNextPopupOpen(false);
    setSurveyPopupOpen(false);
    pendingSeekRef.current = 0;
    pendingAutoPlayRef.current = false;
    if (audioRef.current) audioRef.current.pause();
  }, [docentDetails, isLoading, setAudioPartIdx, setDelayPartIdx]);

  // audioPartIdx 변경 시 오디오 위치 동기화
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const paragraph = docentDetails.paragraphs[audioPartIdx];
    if (!paragraph) return;

    setAudioSrc(paragraph.audio);
    if (!audio.paused) {
      pendingAutoPlayRef.current = true;
    }
  }, [audioPartIdx, audioParts, delayParts, docentDetails.paragraphs, setDelayPartIdx]);

  // Audio, Delay Parts 설정
  useEffect(() => {
    const paragraphs = docentDetails.paragraphs;
    if (durations.length !== paragraphs.length) return;
    const absoluteParts: number[] = [];
    const absoluteDelays: number[] = [];

    durations.forEach((item, idx) => {
      const delay = idx < paragraphs.length - 1 ? (paragraphs[idx + 1].audioDelaySec ?? 0) : 0;
      const start = item + delay;

      if (idx === 0) {
        absoluteParts.push(item);
        absoluteDelays.push(start);
      } else {
        absoluteParts.push(absoluteParts[idx - 1] + item);
        absoluteDelays.push(absoluteParts[idx - 1] + start);
      }
    });

    setAudioParts(absoluteParts);
    setDelayParts(absoluteDelays);
  }, [docentDetails.paragraphs, durations, setAudioParts, setDelayParts]);

  // Audio Add Event Listener
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoaded = () => {
      setAudioLoaded(true);
      audio.playbackRate = rate;
      audio.volume = voiceType === 'FEMALE' ? 1 : 0.5;
      const segmentStart = audioPartIdx === 0 ? 0 : (audioParts[audioPartIdx - 1] ?? 0);
      const pendingSeek = pendingSeekRef.current ?? 0;
      const safeSeek = Number.isFinite(pendingSeek) ? pendingSeek : 0;
      if (audio.currentTime !== safeSeek) {
        audio.currentTime = safeSeek;
      }
      setAudioCurrentTime(segmentStart + safeSeek);
      pendingSeekRef.current = null;

      if (pendingAutoPlayRef.current) {
        pendingAutoPlayRef.current = false;
        void audio.play().catch(() => {
          // play can fail due to browser policies
        });
      }
    };
    const handleTime = () => {
      const segmentStart = audioPartIdx === 0 ? 0 : (audioParts[audioPartIdx - 1] ?? 0);
      const next = segmentStart + audio.currentTime;
      const nextIndex = audioParts.findIndex((part) => next < part);
      const resolvedIndex = nextIndex === -1 ? durations.length - 1 : nextIndex;
      if (resolvedIndex > 0 && next < delayParts[resolvedIndex - 1]) {
        setDelayPartIdx(audioPartIdx - 1);
      } else {
        setDelayPartIdx(audioPartIdx);
      }
      setAudioCurrentTime(next);
    };
    const handlePlay = () => setAudioPlaying(true);
    const handlePause = () => setAudioPlaying(false);
    const handleEnded = () => {
      if (audioPartIdx < durations.length - 1) {
        pendingSeekRef.current = 0;
        pendingAutoPlayRef.current = true;

        setAudioPartIdx(audioPartIdx + 1);
        return;
      }

      setAudioPartIdx(0);
      setDelayPartIdx(0);
      setAudioCurrentTime(0);
      setAudioPlaying(false);
      if (docentNavigation.next === null) {
        setSurveyPopupOpen(true);
      } else {
        setNextPopupOpen(true);
      }
    };

    audio.addEventListener('loadedmetadata', handleLoaded);
    audio.addEventListener('timeupdate', handleTime);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoaded);
      audio.removeEventListener('timeupdate', handleTime);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [
    audioPartIdx,
    audioParts,
    delayParts,
    docentNavigation.next,
    durations.length,
    rate,
    setAudioPartIdx,
    setDelayPartIdx,
    totalDuration,
    voiceType,
  ]);

  // Audio Playback Rate 적용
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.playbackRate = rate;
  }, [rate]);

  useEffect(() => setRecordId(null), [docentDetails.id]);

  const progressRatio = totalDuration ? Math.min(audioCurrentTime / totalDuration, 1) : 0;
  const progressPercent = Number.isFinite(progressRatio) ? progressRatio * 100 : 0;

  return (
    <div className="relative container min-h-21">
      <div className="fixed z-10 container h-21 w-full bg-[#e6e6e6] px-5 pt-3 pb-2.5">
        <audio ref={audioRef} src={audioSrc ?? docentDetails.audio} preload="metadata" />
        <div className="flex flex-col gap-1.5">
          <Slider
            segmentCount={audioParts.map((item) => (totalDuration ? (item / totalDuration) * 100 : 0))}
            step={0.05}
            value={[progressPercent]}
            onValueChange={(e) => handleSeekPercent(e[0])}
            onPointerDown={handleScrubStart}
            onPointerUp={handleScrubEnd}
            onPointerCancel={handleScrubEnd}
            onBlur={handleScrubEnd}
          />
          <div className="text-secondary flex justify-between text-xs">
            {/* Current Time */}
            <p className="text-[#8f8f8f]">{audioCurrentTime ? durationFormat(audioCurrentTime) : '00:00'}</p>
            {/* Total Duration */}
            <p className="text-black">{totalDuration ? durationFormat(totalDuration) : '00:00'}</p>
          </div>
        </div>
        <div className="relative -top-1 flex items-center justify-center gap-5">
          {/* Go To Previous Docent */}
          <Button
            variant="ghost"
            className="size-6"
            disabled={docentNavigation.prev === null}
            onClick={() => {
              navigate(`/tours/${selectedTourId}/docents/${docentNavigation.prev?.id}`);
            }}
          >
            <SkipBackwardIcon
              className={cn('size-6 fill-[#757575]', {
                'fill-primary': docentNavigation.prev !== null,
              })}
            />
          </Button>

          {/* Short Backward Button */}
          <Button variant="ghost" className="size-6" disabled={audioPartIdx === 0} onClick={() => handleJumpSegment(-1)}>
            <IndentBackwardIcon
              className={cn('size-6 fill-[#757575]', {
                'fill-primary': audioPartIdx > 0,
              })}
            />
          </Button>

          {/* Play/Pause Button */}
          <Button
            variant="ghost"
            className={cn('size-10 rounded-full p-2', {
              'bg-primary': audioLoaded,
              'bg-secondary-foreground/50': !audioLoaded,
            })}
            onClick={handleClickPlayAudio}
          >
            {audioLoaded ? (
              audioPlaying ? (
                <PauseIcon className="size-6" />
              ) : (
                <PlayIcon className="size-6" />
              )
            ) : (
              <LoadingIcon className="size-6 animate-spin" color="white" />
            )}
          </Button>

          {/* Short Forward Button */}
          <Button variant="ghost" className="size-6" disabled={audioPartIdx === audioParts.length - 1} onClick={() => handleJumpSegment(1)}>
            <IndentForwardIcon
              className={cn('size-6 fill-[#757575]', {
                'fill-primary': audioPartIdx < audioParts.length - 1,
              })}
            />
          </Button>

          {/* Go To Next Docent */}
          <Button
            variant="ghost"
            className="size-6"
            disabled={docentNavigation.next === null}
            onClick={() => {
              navigate(`/tours/${selectedTourId}/docents/${docentNavigation.next?.id}`);
            }}
          >
            <SkipForwardIcon
              className={cn('size-6 fill-[#757575]', {
                'fill-primary': docentNavigation.next !== null,
              })}
            />
          </Button>

          <div className="absolute right-0 flex flex-col items-center justify-center">
            <DocentListSheet open={sheetOpen} setOpen={setSheetOpen} docents={docentNavigation.docents} />
          </div>
        </div>
      </div>

      {docentDetails && docentNavigation.next !== null && (
        <NextDocentPopup
          open={nextPopupOpen}
          onOpenChange={setNextPopupOpen}
          docentNav={docentNavigation}
          nextMapImageUrl={docentDetails.nextMapImageUrl}
          nextRealImageUrl={docentDetails.nextRealImageUrl}
        />
      )}
      <SurveyPopup open={surveyPopupOpen} onOpenChange={setSurveyPopupOpen} />
    </div>
  );
}
