import CardCarousel from '@/components/carousel/CardCarousel';
import { Photo } from '@/components/ui/photo';
import { useApiGetTourList } from '@/hooks/useApi';
import { useToursStore } from '@/store/useTourStore';

export default function ToursPage() {
  useApiGetTourList();

  const tours = useToursStore((s) => s.tours?.page.content);

  if (!tours) return <></>;
  return (
    <section className="bg-secondary flex min-h-dvh flex-col justify-center">
      {/* 그라데이션 오버레이 */}
      <div className="pointer-events-none fixed inset-x-0 top-0 container h-full w-full">
        <Photo src="/assets/images/docent-tours-background.jpg" />
      </div>

      <div className="mb-6 flex w-full flex-col gap-1 p-6">
        <div className="font-head text-[1.875rem]/[2.5rem] font-bold text-white">
          Select a tour
          <br />
          to explore!
        </div>
      </div>
      <CardCarousel slides={tours} />
    </section>
  );
}
