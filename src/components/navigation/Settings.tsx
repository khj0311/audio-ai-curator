// import
import { cn } from '@/lib/utils';
import { useSettingsStore, type TextSizeType, type VoiceType } from '@/store/useSettingsStore';
import { Button } from '@components/ui/button';
import { useLayoutEffect, useRef, useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

import CheckIcon from '@assets/svgs/check.svg?react';
import GlobeIcon from '@assets/svgs/globe.svg?react';
import HeadphonesIcon from '@assets/svgs/headphones.svg?react';
import type { pageTypes } from '../layout/BaseLayout';
import { useLanguageStore } from '@/store/useLanguageStore';

const TabsContentStyle = 'flex flex-col gap-3 overflow-auto p-5 pb-0 text-sm';

const voiceTypeData: { name: string; value: VoiceType }[] = [
  { name: 'Male Voice', value: 'MALE' },
  { name: 'Female Voice', value: 'FEMALE' },
];

const playbackRateData: { name: string; value: number }[] = [
  { name: '2x', value: 2 },
  { name: '1.75x', value: 1.75 },
  { name: '1.5x', value: 1.5 },
  { name: '1.25x', value: 1.25 },
  { name: '1x', value: 1 },
  { name: '0.5x', value: 0.5 },
];

const textSizeData: { name: string; value: TextSizeType }[] = [
  { name: 'Small', value: 'xs' },
  { name: 'Normal', value: 'sm' },
  { name: 'Large', value: 'base' },
];

export default function Settings({ pageType }: { pageType: pageTypes }) {
  // Sheet Open Value
  const [open, setOpen] = useState<boolean>(false);
  // Selected Tab Value
  const [selectedTab, setSelectedTab] = useState<string>('language');

  // useSettingsStore
  const settings = useSettingsStore((s) => s.settings);
  const langCd = useSettingsStore((s) => s.settings.langCd);
  const setLangCd = useSettingsStore((s) => s.setLangCd);
  const setVoiceType = useSettingsStore((s) => s.setVoiceType);
  const setRate = useSettingsStore((s) => s.setRate);
  const setTextSize = useSettingsStore((s) => s.setTextSize);
  const languages = useLanguageStore((s) => s.languages);

  // Save Value
  const [saveLang, setSaveLang] = useState<string>(settings.langCd);
  const [saveVoice, setSaveVoice] = useState<VoiceType>(settings.voiceType);
  const [saveRate, setSaveRate] = useState<number>(settings.rate);
  const [saveText, setSaveText] = useState<TextSizeType>(settings.textSize);

  const onClickTrigger = (select: string) => {
    setSelectedTab(select);
    setSaveLang(settings.langCd);
    setSaveVoice(settings.voiceType);
    setSaveRate(settings.rate);
    setSaveText(settings.textSize);
    setOpen(true);
  };

  const onClickSave = () => {
    setLangCd(saveLang);
    setVoiceType(saveVoice);
    setRate(saveRate);
    setTextSize(saveText);
    setOpen(false);
  };

  const listRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    if (!open) return;
    const rafId = requestAnimationFrame(() => {
      const list = listRef.current;
      if (!list) return;

      const items = [...list.querySelectorAll('li')];
      const selectedItem = items.find((i) => i.id === `lang_${langCd}`);
      if (selectedItem) {
        const top = selectedItem.getBoundingClientRect().top - list.getBoundingClientRect().top - list.clientHeight / 2;
        list.scrollTo({ top });
      }
    });

    return () => cancelAnimationFrame(rafId);
  }, [langCd, open]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          size="icon"
          variant="ghost"
          className={cn('size-8 p-0 hover:bg-transparent')}
          value="language"
          onClick={() => onClickTrigger('language')}
        >
          <GlobeIcon className="size-6.5" />
        </Button>
      </SheetTrigger>
      {pageType !== 'chatbot' && (
        <SheetTrigger asChild>
          <Button
            size="icon"
            variant="ghost"
            className={cn('size-8 p-0 hover:bg-transparent')}
            value="audio"
            onClick={() => onClickTrigger('audio')}
          >
            <HeadphonesIcon className="size-6.5" fill="#000" />
          </Button>
        </SheetTrigger>
      )}
      <SheetContent className="container h-[75dvh] rounded-t-2xl" side="bottom" aria-describedby={undefined}>
        <SheetHeader className="border-none pb-2.5">
          <SheetTitle className="font-head text-lg font-bold">Settings</SheetTitle>
        </SheetHeader>
        <Tabs defaultValue="language" value={selectedTab} className="flex flex-col overflow-auto">
          <TabsList className="hide-scrollbar flex min-h-8 w-full overflow-x-auto rounded-none border-b border-b-[#f0f0f0] px-5">
            <TabsTrigger value="language" onClick={() => setSelectedTab('language')}>
              Language
            </TabsTrigger>
            {pageType !== 'chatbot' && (
              <TabsTrigger value="audio" onClick={() => setSelectedTab('audio')}>
                Audio
              </TabsTrigger>
            )}
            {pageType !== 'docents' && (
              <TabsTrigger value="textsize" onClick={() => setSelectedTab('textsize')}>
                Text Size
              </TabsTrigger>
            )}
          </TabsList>

          <div className="relative flex flex-1 flex-col justify-between overflow-auto">
            <TabsContent ref={listRef} value="language" className={TabsContentStyle}>
              <p>Choose your preferred language from 32 options.</p>

              {/* Main Languages */}
              <div className="flex flex-col gap-2">
                <p className="font-bold">[Language]</p>
                <ul className="flex flex-col gap-2">
                  {languages &&
                    languages.map((item) => (
                      <li
                        id={`lang_${item.code}`}
                        key={`lang_${item.localName}`}
                        value={item.code}
                        className={cn('flex items-center gap-1.5', {
                          'text-primary font-bold': item.code === saveLang,
                        })}
                        onClick={() => setSaveLang(item.code)}
                      >
                        {item.localName}
                        {item.code === saveLang && <CheckIcon className="stroke-primary size-4.5" />}
                      </li>
                    ))}
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="audio" className={TabsContentStyle}>
              <p>Select a voice type and playback speed.</p>

              {/* Voice Type */}
              <div className="flex flex-col gap-2">
                <p className="font-bold">[Voice Type]</p>
                <ul className="flex flex-col gap-2">
                  {voiceTypeData.map((item) => (
                    <li
                      key={`voiceType_${item.name}`}
                      value={item.value}
                      className={cn('flex items-center gap-1.5', {
                        'text-primary font-bold': item.value === saveVoice,
                      })}
                      onClick={() => setSaveVoice(item.value as VoiceType)}
                    >
                      {item.name}
                      {item.value === saveVoice && <CheckIcon className="stroke-primary size-4.5" />}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Playback Speed */}
              <div className="flex flex-col gap-2">
                <p className="flex gap-2 font-bold">[Playback Speed]</p>
                <ul className="flex flex-col gap-2">
                  {playbackRateData.map((item) => (
                    <li
                      key={`playback_${item.name}`}
                      value={item.value}
                      className={cn('flex items-center gap-1.5', {
                        'text-primary font-bold': item.value === saveRate,
                      })}
                      onClick={() => setSaveRate(item.value)}
                    >
                      {item.name}
                      {item.value === saveRate && <CheckIcon className="stroke-primary size-4.5" />}
                    </li>
                  ))}
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="textsize" className={TabsContentStyle}>
              <p>Adjust text size for transcript and chat.</p>

              {/* Text Size */}
              <div className="flex flex-col gap-2">
                <p className="font-bold">[Text Size]</p>
                <ul className="flex flex-col gap-2">
                  {textSizeData.map((item) => (
                    <li
                      key={`textsize_${item.name}`}
                      value={item.value}
                      className={cn(`flex items-center gap-1.5`, {
                        'text-primary font-bold': item.value === saveText,
                      })}
                      onClick={() => setSaveText(item.value)}
                    >
                      {item.name}
                      {item.value === saveText && <CheckIcon className="stroke-primary size-4.5" />}
                    </li>
                  ))}
                </ul>
              </div>
            </TabsContent>
          </div>

          <div className="relative h-20">
            <div className="fixed bottom-0 container h-20 w-full p-5 pt-3">
              <Button className="h-12 w-full rounded-full text-base font-bold" onClick={onClickSave}>
                OK
              </Button>
            </div>
          </div>
        </Tabs>
      </SheetContent>
    </Sheet>
  );
}
