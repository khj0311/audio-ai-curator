import { Button } from '@/components/ui/button';
import { useTutorialStore } from '@/store/useTutorialStore';

import ChatbotIcon from '@assets/svgs/chatbot-black.svg?react';
import ChevronDownIcon from '@assets/svgs/chevron-down.svg?react';
import ChevronLeftIcon from '@assets/svgs/chevron-left.svg?react';
import GlobeWhiteIcon from '@assets/svgs/globe-white.svg?react';
import HeadphonesIcon from '@assets/svgs/headphones.svg?react';
import MapPinIcon from '@assets/svgs/map-pin.svg?react';
import QrCodeIcon from '@assets/svgs/qrcode.svg?react';
import ArrowLongIcon from '@assets/svgs/tutorial-arrow-long.svg?react';
import ArrowShortIcon from '@assets/svgs/tutorial-arrow-short.svg?react';

export const DocentListTutorial = () => {
  const setHasSeenDocentsTutorial = useTutorialStore((s) => s.setHasSeenDocentsTutorial);

  return (
    <div
      className="fixed top-0 left-0 z-50 flex h-svh w-full flex-col overflow-auto bg-black/80 text-white"
      onClick={() => setHasSeenDocentsTutorial(true)}
    >
      {/* Navigation */}
      <div className="container flex h-15 w-full shrink-0 items-center justify-between px-5">
        <div className="gap- mr-0 ml-auto flex items-center">
          <Button
            size="icon"
            variant="ghost"
            className="bg-primary relative mr-px size-11 rounded-full border border-white p-0 hover:bg-transparent"
          >
            <MapPinIcon className="size-6.5" stroke="#fff" />
            <span className="absolute -bottom-13 -left-10.5 flex h-8 -translate-x-1/2 -translate-y-1/2 items-end justify-end">
              <span className="font-head text-sm font-bold">Check locations</span>
              <ArrowShortIcon className="relative -top-3 size-6" fill="#fff" />
            </span>
          </Button>
          <div className="border-muted-foreground relative -mr-px flex items-center justify-center gap-2 rounded-lg border border-dashed p-0">
            <Button size="icon" variant="ghost" className="size-8 p-0 hover:bg-transparent">
              <GlobeWhiteIcon className="size-6.5" />
            </Button>
            <Button size="icon" variant="ghost" className="size-8 p-0 hover:bg-transparent">
              <HeadphonesIcon className="size-6.5" fill="#fff" />
            </Button>
            <span className="absolute top-8 right-0.5 flex w-80 flex-col items-end gap-1">
              <ArrowLongIcon className="relative -left-5.5 size-10.5" />
              <span className="font-head w-full text-end text-sm font-bold">Select language and voice type</span>
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container px-5 pt-17.5">
        <div className="flex flex-col overflow-hidden rounded-xl border border-white/40">
          <div className="flex flex-1 items-start justify-between gap-2 bg-white/40 px-5 py-3 text-sm font-medium">
            <div className="flex w-full items-start justify-between gap-2.5">
              <p className="font-head text-xl font-bold">Entrance</p>
              <div className="text-primary flex h-6 items-center justify-center gap-0.5 rounded-full bg-white px-2 py-1 font-bold">
                <HeadphonesIcon fill="#2189FF" className="text-primary size-4" />1
              </div>
            </div>
            <ChevronDownIcon className="pointer-events-none size-6 shrink-0 translate-y-0.5 rotate-180 transition-transform duration-200" />
          </div>
          <ul className="flex flex-col">
            <li className="flex min-h-12 w-full items-center justify-between bg-black/10 py-3 pr-4 pl-5">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1.5">
                  <p className="text-sm font-bold">No.01</p>|<p className="text-xs">01:00</p>
                </div>
                <h3 className="text-base font-bold">AI Gallery</h3>
              </div>
              <div className="flex size-8 min-h-8 min-w-8 items-center justify-center rounded-full bg-white/20">
                <ChevronLeftIcon fill="#f2f2f2" className="size-4 rotate-180" />
              </div>
            </li>
          </ul>
        </div>

        <div className="font-head mt-3 flex items-center justify-center text-sm font-bold">Tap a Zone, then choose an audio to listen</div>
      </div>

      {/* Tap Image */}
      <div className="flex h-full flex-col justify-center">
        <div className="mt-5 flex w-full items-center justify-center">
          <img className="size-24" src="/assets/images/docent-tutorial-tap.png" />
        </div>
      </div>

      {/* Floating */}
      <div className="sticky bottom-0 container h-43 shrink-0 p-5">
        <div className="font-head flex flex-col items-end gap-2.5 text-sm font-bold">
          <div className="flex items-center justify-end gap-3">
            <p>Scan QR to explore more</p>
            <div className="flex size-15 items-center justify-center rounded-full bg-[#006bea] shadow-[0px_2px_20px_0px_black/15]">
              <QrCodeIcon className="size-8.5" />
            </div>
          </div>
          <div className="flex items-center justify-end gap-3">
            <p>Ask chatbot for more details</p>
            <div className="flex size-15 items-center justify-center rounded-full bg-white shadow-[0px_2px_20px_0px_black/15]">
              <ChatbotIcon className="size-8.5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
