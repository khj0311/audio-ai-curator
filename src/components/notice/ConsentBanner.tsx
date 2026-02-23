import { useConsentStore } from '@/store/useConsentStore';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetTitle } from '../ui/sheet';
import CookiePolicy from './CookiePolicy';
import PrivacyPolicy from './PrivacyPolicy';

export default function ConsentBanner() {
  const consentBannerOpen = useConsentStore((s) => s.consentBannerOpen);
  const setConsentBannerOpen = useConsentStore((s) => s.setConsentBannerOpen);
  const setCookiePolicyOpen = useConsentStore((s) => s.setCookiePolicyOpen);
  const setPrivacyPolicyOpen = useConsentStore((s) => s.setPrivacyPolicyOpen);

  // Cookie Policy Handler
  const onClickCookiePolicy = () => {
    setCookiePolicyOpen(true);
  };

  // Privacy Policy Handler
  const onClickPrivacyPolicy = () => {
    setPrivacyPolicyOpen(true);
  };

  // Accept Handler
  const onClickAccept = async () => {
    setConsentBannerOpen(false);
    setCookiePolicyOpen(false);
    setPrivacyPolicyOpen(false);
  };

  return (
    <>
      <Sheet open={consentBannerOpen} onOpenChange={setConsentBannerOpen}>
        <SheetContent
          close={false}
          side="bottom"
          className="container max-h-[80dvh] rounded-t-2xl"
          onInteractOutside={(e) => e.preventDefault()}
          aria-describedby={undefined}
        >
          <SheetTitle className="p-5 pb-2 text-lg">Cookie Notice</SheetTitle>
          <div className="text-secondary-foreground flex flex-col gap-6 overflow-auto p-5 pt-2 text-sm">
            <div>
              This service uses only essential cookies required for basic functionality. These cookies do not store personal information.
            </div>
            <div>
              For more details, please refer to our&nbsp;
              <button className="text-foreground p-0 font-bold underline" onClick={onClickCookiePolicy}>
                Cookie Policy
              </button>
              &nbsp;and&nbsp;
              <button className="text-foreground p-0 font-bold underline" onClick={onClickPrivacyPolicy}>
                Privacy Policy
              </button>
              .
            </div>
            <div className="flex flex-col gap-2">
              <Button className="bg-foreground text-background min-h-10 rounded-full font-bold" onClick={onClickAccept}>
                OK
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
      <CookiePolicy />
      <PrivacyPolicy />
    </>
  );
}
