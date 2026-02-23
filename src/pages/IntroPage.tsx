// import
import { StyledIntroButton, StyledIntroDescription, StyledIntroTitle } from '@/components/pages/intro';
import { Photo } from '@/components/ui/photo';
// import { IntroCopy } from '@/data/introCopydeck';
import { cn } from '@/lib/utils';
// import { useSettingsStore } from '@/store/useSettingsStore';
import { useTokenStore } from '@/store/useTokenStore';
import { useTourSelectionStore } from '@/store/useTourSelectionStore';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface IntroPageProps {
  editor?: boolean;
}

// pages
export default function IntroPage(props: IntroPageProps) {
  const { editor = false } = props;

  // const lang = useSettingsStore((s) => s.settings.langCd);
  // const { desc, subDesc } = lang in IntroCopy ? IntroCopy[lang as keyof typeof IntroCopy] : IntroCopy.en;

  const getToken = useTokenStore((s) => s.getToken());
  const currTourId = useTourSelectionStore((s) => s.selected.tourId);
  const navigate = useNavigate();

  useEffect(() => {
    if (editor) return;
    if (!getToken || !currTourId) return;
    navigate(`/tours/${currTourId}/docents`, { replace: true });
  }, [currTourId, editor, getToken, navigate]);

  if (!editor && getToken && currTourId) {
    return null;
  }

  return (
    <section
      className={cn('bg-background flex flex-col', {
        'h-auto min-h-dvh w-auto': !editor,
        'h-[inherit] w-[inherit] border': editor,
      })}
    >
      <div className="relative aspect-9/5 w-full shrink-0 overflow-hidden">
        <Photo src="/assets/images/docent-intro-image.jpg" />
        <div className="absolute bottom-0 h-11 w-full bg-[linear-gradient(180deg,rgba(12,14,34,0)_0%,#0C0E22_100%)]" />
      </div>

      <div className="mt-7.5 flex h-full flex-1 flex-col justify-between gap-12.5 px-5 pb-7.5">
        <div className="flex flex-col gap-4">
          <StyledIntroTitle editor={editor} />
          <StyledIntroDescription editor={editor} />
        </div>

        <StyledIntroButton editor={editor} />
      </div>
    </section>
  );
}
