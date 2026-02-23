import type { TourListDto } from '@/services/api/tours';
import { useTourSelectionStore } from '@/store/useTourSelectionStore';
import { useNavigate } from 'react-router-dom';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Photo } from '../ui/photo';

import ClockIcon from '@assets/svgs/clock.svg?react';
import HeadphonesIcon from '@assets/svgs/headphones.svg?react';

import './CardCarousel.css';
import { minuteFormat, spotsFormat } from '@/lib/utils';

interface CardCarouselProps {
  slides: TourListDto[];
}

export default function CardCarousel(props: CardCarouselProps) {
  const navigate = useNavigate();
  const selectedTourId = useTourSelectionStore((s) => s.selected.tourId);
  const setSelectedTourId = useTourSelectionStore((s) => s.setSelectedTourId);

  const { slides } = props;

  return (
    <div className="flex items-center">
      <Swiper
        className="card-carousel"
        modules={[Pagination]}
        initialSlide={
          selectedTourId
            ? Math.max(
                0,
                slides.findIndex((slide) => String(slide.id) === String(selectedTourId)),
              )
            : 0
        }
        // loop
        centeredSlides
        slidesPerView="auto" // 카드 너비만큼 자동
        pagination={{ clickable: true }}
      >
        {slides.map((slide) => (
          <SwiperSlide
            key={slide.id}
            onClick={() => {
              navigate(`/tours/${slide.id}`);
              setSelectedTourId(String(slide.id));
            }}
          >
            {/* Tour Thumbnail */}
            <Photo className="absolute top-0 left-0" src={slide.thumbnail} />
            {/* Dimmed */}
            <div className="absolute bottom-0 left-0 h-2/3 w-full bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.42)_100%)]" />

            <div className="relative z-20 flex h-full w-full flex-col justify-center">
              {/* Tour Information */}
              <div className="text-bold text-muted-foreground absolute top-0 right-0 z-20 flex items-center justify-center gap-1.5 rounded-md border border-white/40 bg-black/30 px-2 py-1.5 text-sm">
                <div className="flex items-center gap-1">
                  <ClockIcon className="size-4.5" stroke="#fff" />
                  {minuteFormat(slide.totalDuration)}
                </div>
                <div className="flex items-center gap-1">
                  <HeadphonesIcon className="size-4.5" fill="#fff" />
                  {spotsFormat(slide.totalCount)}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
