import KeywordPopup from '@/components/popup/KeywordPopup';
import type { ParagraphsDto } from '@/services/api/docent';
import type { QuickLinkItem } from '@/services/api/quicklink';
import type { ZoneListDto } from '@/services/api/tours';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const durationFormat = (seconds: number): string => {
  const rounded = Math.round(seconds);
  const hrs = Math.floor(rounded / 3600);
  const mins = Math.floor((rounded % 3600) / 60);
  const secs = rounded % 60;

  const paddedHrs = hrs > 0 ? String(hrs).padStart(2, '0') + ':' : '';
  const paddedMinutes = String(mins).padStart(2, '0');
  const paddedSeconds = String(secs).padStart(2, '0');

  return `${paddedHrs}${paddedMinutes}:${paddedSeconds}`;
};

export const minuteFormat = (seconds: number, round: boolean = false): string => {
  if (!seconds) return '0 min';
  const rounded = Math.floor(seconds);
  const mins = round ? Math.round(rounded / 60) : Math.floor(rounded / 60);

  return `${mins} min`;
};

export const spotsFormat = (count: number): string => {
  if (!count) return '0 spots';
  return `${count} spots`;
};

export const setCookie = (name: string, value: string) => {
  const day = 5;
  const maxAge = day * 24 * 60 * 60;
  document.cookie = `${name}=${value}; path=/; max-age=${maxAge}; SameSite=Lax;`;
};

export const getCookie = (name: string): string | null => {
  const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
  return match ? match[2] : null;
};

const normalizeLineBreaks = (text: string) =>
  text
    .replace(/\\r\\n|\\n|\\r/g, '\n') // API 응답이 이스케이프된 줄바꿈 문자열일 때
    .replace(/\r\n|\r/g, '\n'); // 실제 줄바꿈 코드

const splitLines = (text: string) => normalizeLineBreaks(text).split('\n');

export const buildJSXWithLineBreaks = (text: string | null): React.ReactNode[] => {
  if (!text || text === null || text === 'null') return [];

  const lines = splitLines(text);
  return lines.flatMap((line, idx) => {
    if (idx === lines.length - 1) return [line];
    return [line, <br key={`br-${idx}`} />];
  });
};

export const formatZoneDocents = (zones: ZoneListDto[]) => {
  const pad = (id: number) => id.toString().padStart(2, '0');

  const toRangeString = (ids: number[]) => {
    const sorted = [...ids].sort((a, b) => a - b);
    const ranges: string[] = [];

    for (let i = 0; i < sorted.length; i += 1) {
      const start = sorted[i];
      let end = start;

      while (i + 1 < sorted.length && sorted[i + 1] === end + 1) {
        end = sorted[i + 1];
        i += 1;
      }

      ranges.push(start === end ? pad(start) : `${pad(start)}-${pad(end)}`);
    }

    return ranges.join(', ');
  };

  return zones.map((zone) => ({
    id: zone.id,
    title: zone.title,
    spot: toRangeString(zone.docents.map((d) => Number(d.code))),
  }));
};

export const getDocentMatchedKeywordJSX = (paragraphs: ParagraphsDto[], keywords: QuickLinkItem[]) => {
  const escapeRegExp = (value: QuickLinkItem) => value.keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const escapedKeywords = keywords.map(escapeRegExp).filter(Boolean);
  if (escapedKeywords.length === 0) {
    return paragraphs.map((p) => <>{buildJSXWithLineBreaks(p.content)}</>);
  }

  const regex = new RegExp(`(${escapedKeywords.join('|')})`, 'gi');
  const highlightedKeywords = new Set<string>();

  return paragraphs.map((item, paragraphIdx) => {
    const parts = item.content.split(regex);

    return (
      <span key={paragraphIdx}>
        {parts.map((part, idx) => {
          const matchedKeyword = keywords.find((kw) => kw.keyword.toLowerCase() === part.toLowerCase());
          if (matchedKeyword && !highlightedKeywords.has(matchedKeyword.keyword)) {
            highlightedKeywords.add(matchedKeyword.keyword);
            return <KeywordPopup key={`${paragraphIdx}-${idx}`} item={matchedKeyword} displayKeyword={part} />;
          }
          return <span key={`${paragraphIdx}-${idx}`}>{buildJSXWithLineBreaks(part)}</span>;
        })}
      </span>
    );
  });
};
