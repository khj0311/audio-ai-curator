// import
import { cn } from '@/lib/utils';
import { useDocentDetailsStore } from '@/store/useDocentStore';
import { useTourDetailsStore } from '@/store/useTourStore';
import { useZoneStore, type ZoneTableProps } from '@/store/useZoneStore';
import { Button } from '@components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@components/ui/dialog';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import { useEffect, useState } from 'react';
import { Photo } from '../ui/photo';
import { Separator } from '../ui/separator';

import MapPinIcon from '@assets/svgs/map-pin.svg?react';

export const TourMapPopup = () => {
  const details = useTourDetailsStore((s) => s.tourDetails);
  const zoneTable = useZoneStore((s) => s.zoneTable);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="icon" variant="ghost" className={cn('size-8 p-0 hover:bg-transparent')}>
          <MapPinIcon className="size-6.5" stroke="#000" />
        </Button>
      </DialogTrigger>

      <DialogContent className="container">
        <VisuallyHidden>
          <DialogTitle />
        </VisuallyHidden>
        <DialogHeader variant="white" />
        <div className="flex flex-col gap-4">
          <div className="flex aspect-320/267 items-center justify-center overflow-hidden rounded-xl border border-[#8f8f8f]">
            {details && <Photo src={details.introImageUrl} />}
          </div>
          <div className="flex flex-col items-center justify-center gap-2.5 rounded-xl bg-white p-5 text-sm">
            <div className="flex w-full justify-between">
              <p className="font-bold">Zone</p>
              <p className="font-bold">Spot</p>
            </div>
            <Separator className="bg-[#ddd]" />
            {zoneTable.map((item) => (
              <div key={`tour_${item.id}_${item.title}`} className="flex w-full justify-between">
                <p className="font-bold">{item.title}</p>
                <p className="text-end">{item.spot}</p>
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export const DocentMapPopup = () => {
  const tourDetails = useTourDetailsStore((s) => s.tourDetails);
  const zoneTable = useZoneStore((s) => s.zoneTable);
  const docentDetails = useDocentDetailsStore((s) => s.docentDetails);
  const [detailsZoneTable, setDetailsZoneTable] = useState<ZoneTableProps | null>(null);

  useEffect(() => {
    if (!tourDetails || !docentDetails) return;

    const zone = tourDetails.zones.find((z) => z.docents.some((d) => d.id === docentDetails.id));
    if (zone) {
      const findSpot = zoneTable.find((z) => z.id === zone.id);
      setDetailsZoneTable(findSpot!);
    }
  }, [docentDetails, tourDetails, zoneTable]);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="icon" variant="ghost" className={cn('size-8 p-0 hover:bg-transparent')}>
          <MapPinIcon className="size-6.5" stroke="#000" />
        </Button>
      </DialogTrigger>

      <DialogContent className="container">
        <VisuallyHidden>
          <DialogTitle />
        </VisuallyHidden>
        <DialogHeader variant="white" />
        <div className="flex flex-col gap-4">
          <div className="flex aspect-32/21 items-center justify-center overflow-hidden rounded-xl border border-[#8f8f8f]">
            {docentDetails && <Photo src={docentDetails.mapImageUrl} />}
          </div>
          <div className="flex flex-col items-center justify-center gap-2.5 rounded-xl bg-white p-5 text-sm">
            <div className="flex w-full justify-between">
              <p className="font-bold">Zone</p>
              <p className="font-bold">Spot</p>
            </div>
            <Separator className="bg-[#ddd]" />
            {detailsZoneTable !== null && (
              <div className="flex w-full justify-between">
                <p className="font-bold">{detailsZoneTable.title}</p>
                {docentDetails && <p className="text-end">{docentDetails.code}</p>}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
