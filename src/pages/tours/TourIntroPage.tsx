import StayPopup from '@/components/popup/StayPopup';
import { Button } from '@/components/ui/button';
import { Photo } from '@/components/ui/photo';
import { useApiGetTourDetails } from '@/hooks/useApi';
import { minuteFormat, spotsFormat } from '@/lib/utils';
import { useTokenStore } from '@/store/useTokenStore';
import { useTourSelectionStore } from '@/store/useTourSelectionStore';
import { useTourDetailsStore } from '@/store/useTourStore';
import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

// Icons
import ChevronLeftIcon from '@assets/svgs/chevron-left.svg?react';
import ClockIcon from '@assets/svgs/clock.svg?react';
import HeadphonesIcon from '@assets/svgs/headphones.svg?react';
import MapPinIcon from '@assets/svgs/map-pin.svg?react';

import './TourIntroPage.css';

interface TourIntroProps {
  setIsStart: Dispatch<SetStateAction<boolean>>;
}

const TourIntro = (props: TourIntroProps) => {
  const { setIsStart } = props;
  const navigate = useNavigate();
  const details = useTourDetailsStore((s) => s.tourDetails);

  if (!details) return <></>;
  return (
    <section className="flex min-h-dvh flex-col">
      {/* Map Image */}
      <div className="flex aspect-6/5 h-auto w-full shrink-0 items-center justify-center overflow-hidden object-cover">
        <Photo src={details.introGifImageUrl} />
      </div>

      <div className="mt-5 flex h-full flex-col justify-between gap-4 px-5 pb-5">
        <div className="flex flex-col gap-2.5">
          <div className="flex flex-col">
            {/* Title */}
            <h2 className="font-head text-[1.625rem] font-bold" style={{ wordBreak: 'break-word' }}>
              {details.title}
            </h2>

            {/* Description */}
            <p className="font-head text-sm font-medium">{details.summary}</p>
          </div>

          {/* Information */}
          <div className="flex gap-3 text-sm">
            <div className="flex items-center gap-1 font-bold">
              <ClockIcon className="size-4.5" stroke="#000" />
              <p>{minuteFormat(details.totalDuration)}</p>
            </div>
            <div className="flex items-center gap-1 font-bold">
              <HeadphonesIcon className="size-4.5" fill="#000" />
              <p>{spotsFormat(details.totalCount)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Wrapper */}
      <div className="relative h-22 w-full">
        <div className="bg-background fixed bottom-0 container flex h-22 w-full items-center gap-4 p-5">
          <Button
            variant="ghost"
            className="size-12 rounded-full bg-[#ddd]"
            onClick={() => {
              navigate('/tours');
            }}
          >
            <ChevronLeftIcon fill="#000" className="size-5.5" />
          </Button>
          <Button
            className="h-12 w-full shrink rounded-full bg-[#2189ff] px-12 py-3 text-base font-bold"
            onClick={() => {
              setIsStart(true);
            }}
          >
            Next
          </Button>
        </div>
      </div>
    </section>
  );
};

const TourGuide = () => {
  const navigate = useNavigate();
  const details = useTourDetailsStore((s) => s.tourDetails);
  const selectedTourId = useTourSelectionStore((s) => s.selected.tourId);

  if (!details) return <></>;
  return (
    <section className="flex min-h-dvh flex-col">
      {/* Title & Description */}
      <div className="flex w-full flex-col px-5 pt-7.5">
        <h2 className="font-head text-[1.625rem] font-bold">Tour Start</h2>
        <p className="font-head text-base font-medium">Follow the path shown below.</p>
      </div>

      <div className="mt-5 flex h-full flex-1 flex-col justify-between gap-5 px-5 pb-5">
        <div className="flex flex-col gap-4">
          {/* Current Map Image */}
          <div className="flex w-full flex-col items-start justify-center gap-1.5">
            <div className="flex gap-1">
              <MapPinIcon className="size-5" stroke="#000" />
              <p className="font-head text-lg/[1.496rem] font-bold">Entrance</p>
            </div>
            <div className="flex aspect-video w-full items-center overflow-hidden rounded-xl">
              <Photo src={details.entranceImageUrl} />
            </div>
          </div>

          {/* Next Map Image */}
          <div className="flex w-full flex-col items-start justify-center gap-1.5">
            <div className="flex gap-1">
              <MapPinIcon className="size-5" stroke="#000" />
              <p className="font-head text-lg/[1.496rem] font-bold">Intro Hall</p>
            </div>
            <div className="flex aspect-video w-full items-center overflow-hidden rounded-xl">
              <Photo src={details.startImageUrl} />
            </div>
          </div>
        </div>
      </div>
      <div className="relative h-22 w-full">
        <div className="bg-background fixed bottom-0 container h-22 w-full p-5">
          {/* Next Button */}
          <Button
            className="h-12 w-full shrink rounded-full bg-[#2189ff] px-20 py-3 text-base font-bold"
            onClick={() => {
              navigate(`/tours/${selectedTourId}/docents`);
            }}
          >
            Continue
          </Button>
        </div>
      </div>
    </section>
  );
};

export default function TourIntroPage() {
  const getToken = useTokenStore((s) => s.getToken());
  const navigate = useNavigate();
  const { tourId } = useParams<{ tourId: string }>();
  useApiGetTourDetails(tourId!);
  const selectedTourId = useTourSelectionStore((s) => s.selected.tourId);
  const setSelectedTourId = useTourSelectionStore((s) => s.setSelectedTourId);

  const [isStart, setIsStart] = useState<boolean>(false);
  const [diffPopupOpen, setDiffPopupOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!getToken) return;

    // 선택된 투어가 없을 경우 접속한 투어ID로 selectedTourId 설정
    if (selectedTourId === null) {
      setSelectedTourId(tourId!);
      return;
    }
    // 기존에 선택된 투어가 있고, 다른 투어ID로 접속할 경우 스위치팝업 열기
    if (tourId !== selectedTourId) {
      setDiffPopupOpen(true);
    }
  }, [getToken, selectedTourId, setSelectedTourId, tourId]);

  return (
    <>
      {!isStart ? <TourIntro setIsStart={setIsStart} /> : <TourGuide />}

      {/* 현재 투어와 다른 투어일 경우의 스위치 팝업 */}
      <StayPopup
        to={tourId!}
        open={diffPopupOpen}
        onOpenChange={setDiffPopupOpen}
        // Go Back 버튼 콜백
        callback={() => navigate(`/tours/${selectedTourId}/docents`)}
      />
    </>
  );
}
