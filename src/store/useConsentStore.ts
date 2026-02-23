import { create } from 'zustand';

export interface ConsentOpenProps {
  // Main Banner Status
  consentBannerOpen: boolean;
  setConsentBannerOpen: (_: boolean) => void;
  // Cookie Policy Status
  cookiePolicyOpen: boolean;
  setCookiePolicyOpen: (_: boolean) => void;
  // Privacy Policy Status
  privacyPolicyOpen: boolean;
  setPrivacyPolicyOpen: (_: boolean) => void;
}

export const useConsentStore = create<ConsentOpenProps>((set) => ({
  // Main Banner Store
  consentBannerOpen: false,
  setConsentBannerOpen: (consentBannerOpen) => set({ consentBannerOpen }),
  // Cookie Policy Store
  cookiePolicyOpen: false,
  setCookiePolicyOpen: (cookiePolicyOpen) => set({ cookiePolicyOpen }),
  // Privacy Policy Store
  privacyPolicyOpen: false,
  setPrivacyPolicyOpen: (privacyPolicyOpen) => set({ privacyPolicyOpen }),
}));
