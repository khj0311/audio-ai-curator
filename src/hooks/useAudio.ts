import { useEffect, useState } from 'react';

type AudioItem = { audio: HTMLAudioElement; onLoaded: () => void };

export function usePreloadAudio(paragraphs: { audio: string }[]) {
  const [durations, setDurations] = useState<number[]>([]);
  const [totalDuration, setTotalDuration] = useState<number>(0);

  useEffect(() => {
    setDurations(paragraphs.map(() => 0));

    let cancelled = false;
    const items: AudioItem[] = [];

    paragraphs.forEach((p, idx) => {
      if (!p.audio) return;

      const audio = new Audio();
      audio.preload = 'auto';
      audio.src = p.audio;

      const onLoaded = () => {
        if (cancelled) return;
        const d = audio.duration || 0;
        setDurations((prev) => {
          const next = [...prev];
          next[idx] = d;
          return next;
        });
      };

      audio.addEventListener('loadedmetadata', onLoaded);
      items.push({ audio, onLoaded });
    });

    return () => {
      cancelled = true;
      items.forEach(({ audio, onLoaded }) => {
        audio.load();
        audio.removeEventListener('loadedmetadata', onLoaded);
        audio.removeAttribute('src');
      });
      setDurations([]);
    };
  }, [paragraphs]);

  useEffect(() => {
    setTotalDuration(
      durations.reduce((accumulator, currentValue) => {
        return accumulator + currentValue;
      }, 0),
    );
    return () => setTotalDuration(0);
  }, [durations]);

  return { totalDuration, durations };
}
