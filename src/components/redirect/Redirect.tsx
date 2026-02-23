import type { SwitchPopupTypes } from '@/components/popup/SwitchPopup';
import SwitchPopup from '@/components/popup/SwitchPopup';
import { useShortLink } from '@/hooks/queries/shortlink';
import { useApiGetTourDetails } from '@/hooks/useApi';
import type { ShortLinkResDto } from '@/services/api/shortlink';
import { useTourSelectionStore } from '@/store/useTourSelectionStore';
import { useTourDetailsStore } from '@/store/useTourStore';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface RedirectProps {
  code: string;
  stayCallback?: () => void;
}

export function Redirect(props: RedirectProps) {
  const { code = '', stayCallback } = props;
  const navigate = useNavigate();
  const selectedTourId = useTourSelectionStore((s) => s.selected.tourId);
  const tourDetails = useTourDetailsStore((s) => s.tourDetails);

  const [to, setTo] = useState<string | null>(null);
  const [tourId, setTourId] = useState<string | null>(selectedTourId);
  const [popupType, setPopupType] = useState<SwitchPopupTypes>('scanToMain');
  const [switchPopupOpen, setSwitchPopupOpen] = useState<boolean>(false);
  const { refetch } = useShortLink(code!);
  useApiGetTourDetails(selectedTourId!);

  useEffect(() => {
    if (!code) return;

    const controller = new AbortController();

    const run = async () => {
      try {
        const res = await refetch();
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
              setSwitchPopupOpen(true);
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

            const isIncludeDocent = tourDetails.zones.some((zone) => zone.docents.some((docent) => docent.id === data.id));

            if (isIncludeDocent) {
              // 현재 도슨트가 투어 상세 데이터에 포함 될 경우
              navigate(`/tours/${selectedTourId}/docents/${data.id}`, { replace: true });
              return;
            } else {
              // 현재 도슨트가 투어 상세 데이터에 포함되어있지 않을 경우 -> 스위치 팝업 노출
              setTourId(String(data.mainTourId));
              setSwitchPopupOpen(true);
              return;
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
  }, [code, navigate, refetch, selectedTourId, tourDetails, tourId]);

  return (
    <SwitchPopup
      to={to}
      open={switchPopupOpen}
      onOpenChange={setSwitchPopupOpen}
      tourId={tourId}
      popupType={popupType}
      stayCallback={stayCallback}
    />
  );
}
