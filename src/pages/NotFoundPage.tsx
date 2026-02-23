import { Link } from 'react-router-dom';

import ErrorIcon from '@assets/svgs/error.svg?react';
import { useTourSelectionStore } from '@/store/useTourSelectionStore';

export default function NotFoundPage() {
  const selectedTourId = useTourSelectionStore((s) => s.selected.tourId);

  return (
    <section className="flex h-dvh flex-col items-center justify-center gap-6 bg-[#171719]">
      <ErrorIcon />

      <p className="font-head text-center text-sm font-bold text-white">
        The page you’re looking for
        <br />
        doesn’t exist or is no longer available.
      </p>

      <Link
        to={selectedTourId ? `/tours/${selectedTourId}/docents` : '/tours'}
        className="rounded-full bg-white px-6 py-3 text-sm font-bold text-black"
      >
        Go to List
      </Link>
    </section>
  );
}
