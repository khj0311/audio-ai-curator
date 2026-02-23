import { useShortLink } from '@/hooks/queries/shortlink';
import { useApiGetTourDetails } from '@/hooks/useApi';
import type { ShortLinkResDto } from '@/services/api/shortlink';
import { useExploreStore } from '@/store/useExploreStore';
import { useTourSelectionStore } from '@/store/useTourSelectionStore';
import { useTourDetailsStore } from '@/store/useTourStore';
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function ExploreRedirect() {
  const { docentId } = useParams<{ docentId: string }>();
  const navigate = useNavigate();
  const selectedDocentId = useTourSelectionStore((s) => s.selected.docentId);
  const selectedTourId = useTourSelectionStore((s) => s.selected.tourId);
  const tourDetails = useTourDetailsStore((s) => s.tourDetails);

  const setTo = useExploreStore((e) => e.setTo);
  const tourId = useExploreStore((e) => e.tourId);
  const setTourId = useExploreStore((e) => e.setTourId);
  const setPopupType = useExploreStore((e) => e.setPopupType);
  const setOpen = useExploreStore((e) => e.setOpen);

  const { refetch } = useShortLink(docentId!);
  useApiGetTourDetails(selectedTourId!);

  useEffect(() => {
    if (!docentId) return;

    const controller = new AbortController();

    const run = async () => {
      try {
        const res = await refetch();
        if (res.isError) throw new Error('QR 정보 조회 실패');

        const data = res.data as ShortLinkResDto;

        if (data) {
          // destType === 'MAIN'일 경우
          if (data.destType === 'MAIN') {
            navigate('/', { replace: true });
            return;
          }

          // destType === 'TOUR'일 경우
          if (data.destType === 'TOUR') {
            setTo(String(data.id));
            setPopupType('scanToOthers');

            // 기존 선택된 투어가 없을 경우 -> 해당 도슨트 리스트로 이동
            if (selectedTourId === null || selectedTourId === 'null') {
              navigate(`/tours/${data.id}/docents`, { replace: true });
              return;
            }

            if (String(data.id) !== selectedTourId) {
              // 기존 선택된 투어값과 id가 다를 경우 -> 스위치 팝업 노출
              setOpen(true);
              navigate(`/tours/${selectedTourId}/docents`, { replace: true });
              return;
            } else {
              // 기존 선택된 투어값과 id가 같을 경우 -> 해당 도슨트 리스트로 이동
              navigate(`/tours/${data.id}/docents`, { replace: true });
              return;
            }
          }

          // destType === 'DOCENT'일 경우
          if (data.destType === 'DOCENT') {
            // 최초 진입 시 투어값 없을 경우
            if (!tourId) {
              setTourId(String(data.mainTourId));
              navigate(`/tours/${data.mainTourId}/docents/${data.id}`, { replace: true });
              return;
            }

            // 상세 데이터가 없거나 아직 못 받았을 때
            if (!tourDetails) return;

            setTo(String(data.id));
            setPopupType('scanToMain');
            setTourId(String(data.mainTourId));

            const isIncludeDocent = tourDetails.zones.some((zone) => zone.docents.some((docent) => docent.id === data.id));

            if (!isIncludeDocent) {
              setOpen(true);
              navigate(`/tours/${selectedTourId}/docents/${selectedDocentId}`, { replace: true });
            } else {
              navigate(`/tours/${data.mainTourId}/docents/${data.id}`, { replace: true });
            }
          }
        } else {
          // 모든 경우의 수의 예외 경우 -> not-found 페이지로 강제 이동
          return navigate('/not-found', { replace: true });
        }
      } catch {
        if (controller.signal.aborted) return;
        navigate('/not-found', { replace: true });
      }
    };

    run();

    return () => controller.abort();
  }, [docentId, navigate, refetch, selectedDocentId, selectedTourId, setOpen, setPopupType, setTo, setTourId, tourDetails, tourId]);

  return null;
}
