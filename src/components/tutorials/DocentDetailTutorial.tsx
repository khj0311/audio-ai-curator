import { Button } from '@/components/ui/button';
import { useTutorialStore } from '@/store/useTutorialStore';
import { Slider } from '../ui/slider';

import HeadphonesIcon from '@assets/svgs/headphones.svg?react';
import IndentBackwardIcon from '@assets/svgs/indent-backward.svg?react';
import IndentForwardIcon from '@assets/svgs/indent-forward.svg?react';
import ListVideoIcon from '@assets/svgs/list-video.svg?react';
import PlayIcon from '@assets/svgs/play.svg?react';
import SkipBackwardIcon from '@assets/svgs/skip-backward.svg?react';
import SkipForwardIcon from '@assets/svgs/skip-forward.svg?react';
import ArrowShortIcon from '@assets/svgs/tutorial-arrow-short.svg?react';

export const DocentDetailTutorial = () => {
  const setHasSeenDetailsTutorial = useTutorialStore((s) => s.setHasSeenDetailsTutorial);

  return (
    <div
      className="fixed top-0 left-0 z-50 flex h-svh w-full flex-col overflow-auto bg-black/80 text-white"
      onClick={() => setHasSeenDetailsTutorial(true)}
    >
      {/* Navigation */}
      <div className="container flex h-15 w-full shrink-0 items-center justify-between px-5">
        <div className="gap- mr-0 ml-auto flex items-center">
          <div className="bg-primary relative left-1.5 flex size-11 items-center justify-center rounded-full">
            <Button size="icon" variant="ghost" className="size-8 p-0 hover:bg-transparent">
              <HeadphonesIcon className="size-6.5" fill="#fff" />
            </Button>
            <span className="absolute top-11 right-1.5 flex w-44.5 flex-col items-end gap-1">
              <ArrowShortIcon className="relative -left-2 size-6" fill="#fff" />
              <span className="font-head w-full text-center text-sm font-bold">
                Adjust playback speed,
                <br />
                text size, and more
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Carousel */}
      <div className="relative container flex aspect-2/1 flex-col items-center justify-end">
        <div className="font-head mb-3 flex items-center justify-center text-sm font-bold">Press play to start</div>
      </div>

      {/* Content */}
      <div className="container">
        <div className="relative container min-h-21">
          <div className="h-21 w-full bg-[#E6E6E6] px-5 pt-3 pb-2.5">
            {/* Progress Bar */}
            <div className="flex flex-col gap-1.5">
              <Slider segmentCount={[18.75, 69]} step={0.1} value={[0]} />
              <div className="text-secondary flex justify-between text-xs">
                <p className="text-[#8f8f8f]">00:00</p>
                <p className="text-black">01:00</p>
              </div>
            </div>

            {/* Audio Button Wrapper */}
            <div className="relative -top-1 flex items-center justify-center gap-5">
              <SkipBackwardIcon className="relative left-1.5 size-6" fill="#757575" />
              <IndentBackwardIcon className="relative left-1.5 size-6" fill="#757575" />
              <div className="bg-primary relative left-1.5 size-10 rounded-full p-2">
                <PlayIcon className="size-6" />
              </div>
              <div className="-mr-2px relative flex items-center justify-center rounded-sm border-2 border-dashed border-[#555] p-1">
                <IndentForwardIcon className="size-6" fill="#2189ff" />
                <span className="absolute top-9 left-1/2 flex w-42 -translate-x-1/2 flex-col items-center gap-1">
                  <ArrowShortIcon className="relative size-6 rotate-y-180" fill="#555" />
                  <span className="font-head w-full text-center text-sm font-bold">
                    Tap a section <br />
                    or use this button <br />
                    to jump between parts
                  </span>
                </span>
              </div>
              <SkipForwardIcon className="relative -left-1.5 size-6" fill="#2189ff" />

              {/* Playback Rate */}
              <div className="absolute right-0">
                <ListVideoIcon stroke="#000" fill="#000" className="size-6" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Text */}
      <div className="relative mx-auto mt-32 flex w-full max-w-180 items-center px-5">
        <div className="border-primary w-full rounded-sm border border-l-4 bg-[#e6e6e6] p-3 text-base font-bold">
          <p className="text-sm text-black">
            Hello, and welcome to The First Look 2026. The exhibition theme for this year is "Your Companion to AI Living".
          </p>
        </div>
        <img className="absolute right-0 size-15" src="/assets/images/docent-tutorial-tap2.png" />
      </div>
    </div>
  );
};
