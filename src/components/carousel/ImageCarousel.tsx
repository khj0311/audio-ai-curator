import type { DocentDetailDto } from '@/services/api/docent';
import { useCurrentShortStore } from '@/store/useDocentStore';
import { useEffect, useRef, useState } from 'react';
import { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Photo } from '../ui/photo';

interface SwiperSlideProps {
  id: number;
  src: string;
}

interface ImageCarouselProps {
  docentDetails: DocentDetailDto;
}

export default function ImageCarousel(props: ImageCarouselProps) {
  const { docentDetails } = props;
  const [slides, setSlides] = useState<SwiperSlideProps[]>([]);
  const delayPartIdx = useCurrentShortStore((s) => s.delayPartIdx);

  const swiperRef = useRef<SwiperType | null>(null);
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  useEffect(() => {
    setSlides(
      docentDetails.paragraphs.reduce<SwiperSlideProps[]>((acc, item, idx) => {
        if (!item.usingPrevImage) acc.push({ id: idx, src: item.image });
        return acc;
      }, []),
    );
  }, [docentDetails.paragraphs]);

  useEffect(() => {
    if (!swiperRef.current || !docentDetails.paragraphs.length) return;

    const findBaseIndex = (paragraphIdx: number) => {
      for (let i = paragraphIdx; i >= 0; i -= 1) {
        if (docentDetails.paragraphs[i] && !docentDetails.paragraphs[i].usingPrevImage) return i;
      }
      return 0;
    };

    const baseIdx = findBaseIndex(delayPartIdx);
    const slideIdx = slides.findIndex((slide) => slide.id === baseIdx);
    if (slideIdx >= 0) {
      swiperRef.current.slideTo(slideIdx);
    }
  }, [delayPartIdx, docentDetails.paragraphs, slides]);

  useEffect(() => {
    if (!swiperRef.current) return;
    swiperRef.current.slideTo(0);
    setCurrentSlide(slides.length ? 1 : 0);
  }, [slides]);

  return (
    <section className="relative aspect-2/1">
      <div className="fixed z-10 m-auto w-full max-w-180 bg-transparent">
        <Swiper
          className="image-carousel"
          centeredSlides
          slidesPerView={1}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            setCurrentSlide(swiper.activeIndex + 1);
          }}
          onSlideChangeTransitionEnd={(swiper) => setCurrentSlide(swiper.activeIndex + 1)}
        >
          {slides.map((slide) => (
            <SwiperSlide
              key={slide.id}
              className="relative flex aspect-2/1 flex-[0_0_100%] items-center justify-center overflow-hidden"
              style={{ display: 'flex' }}
            >
              <Photo src={slide.src} />
            </SwiperSlide>
          ))}
          {slides.length > 1 && (
            <div className="absolute bottom-0 z-10 flex w-full items-center justify-end p-4 pr-5">
              <div className="flex min-w-9 justify-center gap-0.5 rounded-sm bg-black/50 px-1 py-0.5 text-[0.6875rem]/[1.125rem] font-bold text-white">
                <div>{currentSlide}</div>
                <div>/</div>
                <div>{slides.length}</div>
              </div>
            </div>
          )}
        </Swiper>
      </div>
    </section>
  );
}
