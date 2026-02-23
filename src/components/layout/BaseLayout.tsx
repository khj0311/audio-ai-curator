// import
import { useLanguages } from '@/hooks/queries/language';
import { getAccessToken } from '@/services/api/token';
import { useConsentStore } from '@/store/useConsentStore';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useTokenStore } from '@/store/useTokenStore';
import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Navigation from '../navigation';
import ConsentBanner from '../notice/ConsentBanner';
import { useTutorialStore } from '@/store/useTutorialStore';
import { useTourDetailsStore } from '@/store/useTourStore';

export type pageTypes = 'index' | 'docents' | 'details' | 'chatbot' | null;

// component
const BaseLayout = ({
  showNav,
  prevHref = null,
  pageType = null,
}: {
  showNav: boolean;
  prevHref?: string | null;
  pageType?: pageTypes;
}) => {
  const getToken = useTokenStore((s) => s.getToken());
  const { refetch } = useLanguages();
  const setToken = useTokenStore((s) => s.setToken);
  const langCd = useSettingsStore((s) => s.settings.langCd);
  const setLangCd = useSettingsStore((s) => s.setLangCd);
  const setConsentBannerOpen = useConsentStore((s) => s.setConsentBannerOpen);
  const languages = useLanguageStore((s) => s.languages);
  const setVoiceType = useSettingsStore((s) => s.setVoiceType);
  const hasSeenDocents = useTutorialStore((s) => s.tutorial.hasSeenDocents);
  const tourDetails = useTourDetailsStore((s) => s.tourDetails);

  useEffect(() => {
    if (getToken) return;

    const run = async () => {
      try {
        const res = await getAccessToken();
        const { accessToken } = res.data;
        if (!accessToken) throw new Error('Invalid Response');

        setToken(accessToken);
        setLangCd(langCd);
      } catch {
        throw new Error('Invalid Response');
      }
    };

    run();
  }, [getToken, langCd, setLangCd, setToken]);

  useEffect(() => {
    if (langCd) document.documentElement.setAttribute('lang', langCd);
    if (!getToken) return;
    if (languages && languages.length > 0) return;

    const language = navigator.language;

    const run = async function () {
      try {
        const res = await refetch();
        if (res.isError) return;

        if (res.data && res.data.length > 0 && !langCd) {
          setLangCd(res.data.find((item) => language.startsWith(item.code))?.code || 'en');
        }
      } catch {
        throw new Error('Language API Error');
      }
    };

    run();
  }, [getToken, langCd, languages, refetch, setLangCd]);

  useEffect(() => {
    if (getToken === null) {
      setConsentBannerOpen(true);
    }
  }, [getToken, setConsentBannerOpen]);

  useEffect(() => {
    // A 투어(Male) 접속 > 오디오 설정에서 Female 변경 > B투어(Male) 접속 시, 오디오 설정 값 Female 유지.
    // 투어 최초 진입 시: 투어 디폴트 목소리 적용
    // 투어 변경 시: 유저가 설정한 목소리 값 유지
    if (!getToken || !tourDetails) return;

    if (!hasSeenDocents) {
      setVoiceType(tourDetails.defVoiceType);
    }
  }, [getToken, hasSeenDocents, setVoiceType, tourDetails]);

  return (
    <>
      <div className="container">
        {showNav && <Navigation prev={prevHref} pageType={pageType} />}
        <Outlet />
      </div>
      <ConsentBanner />
    </>
  );
};

export default BaseLayout;
