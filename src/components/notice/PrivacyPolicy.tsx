import { useConsentStore } from '@/store/useConsentStore';
import { Sheet, SheetContent, SheetTitle } from '../ui/sheet';
import { TypographyLink, TypographyP } from '../ui/typography';
import { useRef } from 'react';

export default function PrivacyPolicy() {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const minorsRef = useRef<HTMLParagraphElement | null>(null);
  const privacyPolicyOpen = useConsentStore((s) => s.privacyPolicyOpen);
  const setPrivacyPolicyOpen = useConsentStore((s) => s.setPrivacyPolicyOpen);

  const onClickMinors = () => {
    const contentArea = contentRef.current;
    if (!minorsRef.current || !contentArea) return;

    const top = contentArea.scrollTop + minorsRef.current.getBoundingClientRect().top - 88;
    contentArea.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <Sheet open={privacyPolicyOpen} onOpenChange={setPrivacyPolicyOpen}>
      <SheetContent side="bottom" className="m-auto h-dvh max-w-[720px] gap-4" aria-describedby={undefined}>
        <SheetTitle className="font-head p-5 pb-2 text-lg">Privacy Policy</SheetTitle>
        <div ref={contentRef} className="text-secondary-foreground inline-block overflow-auto p-5 pt-2 text-sm">
          <TypographyP className="text-center text-base font-bold underline">
            Samsung The First Look 2026 AI Docent U.S. Privacy Notice
          </TypographyP>

          <TypographyP>Effective Date: [January 4, 2026]</TypographyP>

          <TypographyP>
            Samsung Electronics Co., Ltd., along with our affiliates and subsidiaries (collectively, “
            <span className="font-bold">Samsung</span>”), respects your concerns about privacy. This Samsung The First Look 2026 AI Docent
            Privacy Notice (this “<span className="font-bold">Privacy Notice</span>”) applies to the personal information we obtain through
            Samsung The First Look 2026 AI Docent (the “<span className="font-bold">Service</span>”). It does not apply to information
            collected by other apps, websites or services provided by Samsung. If you are a minor (under 18 years old), please refer to our
            Samsung The First Look 2026 AI Docent{' '}
            <span className="font-bold underline" onClick={onClickMinors}>
              U.S. Privacy Notice for Minors
            </span>{' '}
            with a parent or guardian, which will help you understand better what information we collect and how we use it.
          </TypographyP>

          <TypographyP>
            This Privacy Notice supplements the Samsung Privacy Policy (available at{' '}
            <TypographyLink href="https://www.samsung.com/us/account/privacy-policy">
              https://www.samsung.com/us/account/privacy-policy
            </TypographyLink>
            ) (“<span className="font-bold">Samsung Privacy Policy</span>”) and provides additional information about how we may collect,
            use and share your personal information in connection with the Service. In the event any portion of this Privacy Notice
            conflicts with the Samsung Privacy Policy, the relevant provisions of this Privacy Notice will govern.
          </TypographyP>

          <TypographyP className="text-base font-bold">Information We Obtain</TypographyP>
          <TypographyP>
            Through the Service, we may obtain information about you in various ways. The types of personal information we may obtain
            include:
          </TypographyP>
          <TypographyP className="font-bold underline">Information We Obtain By Automated Means</TypographyP>
          <ul className="mt-4 ml-6 list-disc">
            <li className="mb-2">
              Information about your Service-enabled devices, such as browser and operating system information, including IP address and
              Service-generated session identifiers, as well as diagnostic and error information related to loading and performance;
            </li>
            <li className="mb-2">
              Information about your usage of the Service, including about how, when, and for how long you use the Service. We do not
              collect information about third-party devices, third-party apps on your devices, the websites you visit outside the Service,
              or the searches you run.
            </li>
            <li className="mb-2">
              We do not collect or track your precise or approximate geolocation information, and the Service does not request access to
              your device’s location features.
            </li>
            <li className="mb-2">
              When you interact with our AI chatbot or use features within the Service, we collect the communications you send and receive,
              along with related usage data. This includes diagnostic, technical, and error information, the time and duration of your
              interactions, session information (we store a temporary session identifier to maintain your access during your use of the
              Service), AI chatbot conversation logs, and chatbot usage metrics such as the number of questions asked and chatbot entry
              events.
            </li>
            <li className="mb-2">
              We also use cookies and similar technologies that we have set on your device or within the Service, limited to strictly
              necessary cookies required to operate the Service. These cookies do not include analytics, advertising, or third-party
              tracking cookies.
            </li>
            <li className="mb-2">
              As to the AI chatbot conversation logs, please note that logs are used only for service improvement and troubleshooting, and
              chatbot data will not be used to train AI models.
            </li>
          </ul>
          <TypographyP>
            We also may collect other information about you, and your use of the Service in ways that we describe to you at the time of
            collection or otherwise with your consent.
          </TypographyP>

          <TypographyP className="text-base font-bold">How We Use the Information We Obtain</TypographyP>
          <TypographyP>
            We may use the information we obtain through the Service for the purposes described in the Samsung Privacy Policy and to:
          </TypographyP>
          <ul className="mt-4 ml-6 list-disc">
            <li className="mb-2">provide you with the Service;</li>
            <li className="mb-2">
              improve and optimize your experience with the Service, including analyzing usage patterns such as page views, audio plays, and
              chatbot interactions to enhance usability and performance;
            </li>
            <li className="mb-2">respond to your requests, inquiries, and instructions made through or about the Service;</li>
            <li className="mb-2">
              maintain the security, stability, and performance of the Service, including diagnosing technical issues, monitoring errors,
              and managing session continuity;
            </li>
            <li className="mb-2">protect the rights, property, and safety of the Service, our users, and our personnel;</li>
            <li className="mb-2">
              comply with applicable legal and regulatory requirements, including responding to lawful requests by competent authorities
            </li>
          </ul>

          <TypographyP className="text-base font-bold">Information Sharing</TypographyP>
          <TypographyP>
            As you use the Service, we share the types of information we collect (as described above) to the following entities for the
            purposes described above.
          </TypographyP>
          <ol className="mt-4 ml-6 list-decimal">
            <li className="mb-2">
              Subsidiaries and Affiliates: Samsung branded and non-branded subsidiaries and affiliates which we control or own;
            </li>
            <li className="mb-2">
              Business Partners: Third parties who we work with when necessary to support the Service. These partners process information
              only to deliver features you request.
            </li>
            <li className="mb-2">
              Service Providers/Processors: Carefully selected companies that provide services for or on behalf of us. These providers are
              also committed to protecting your information.
            </li>
            <li className="mb-2">
              Other Parties When Required by Law or as Necessary to Protect Our Services: For example, it may be necessary by law, legal
              process, or court order from governmental authorities to disclose your information. They may also seek your information from
              us for the purposes of law enforcement, national security, anti-terrorism, or other issues that are related to public
              security.
            </li>
            <li className="mb-2">
              Other Parties with Your Consent or at Your Direction: In addition to the disclosures described in this Privacy Notice, we
              share information about you with third parties when you separately consent to or request such sharing.
            </li>
          </ol>

          <TypographyP className="text-base font-bold">Notice To California Residents</TypographyP>
          <TypographyP>
            If you are a California consumer, for more information about your privacy rights, please see the California Consumer Privacy
            Statement (available at{' '}
            <TypographyLink href="https://www.samsung.com/us/account/privacy-policy/california">
              https://www.samsung.com/us/account/privacy-policy/california
            </TypographyLink>
            ).
          </TypographyP>

          <TypographyP className="text-base font-bold">State Law Privacy Rights</TypographyP>
          <TypographyP>
            If you reside in certain states, you may have rights and choices concerning your personal information. For more information
            about privacy rights that may be available to you under applicable laws, please see the What Are Your Rights? section of the
            Samsung Privacy Policy and the State Law Privacy Rights section of the US Supplement to the Samsung Privacy Policy.
          </TypographyP>

          <TypographyP className="text-base font-bold">How Long We Keep Your Information</TypographyP>
          <TypographyP>
            As stated above, this Privacy Notice supplements the Samsung Privacy Policy, which describes our information retention
            practices.
          </TypographyP>

          <TypographyP className="text-base font-bold">Updates to This Privacy Notice</TypographyP>
          <TypographyP>
            We may update this Privacy Notice from time to time and without prior notice to you to reflect changes in our personal
            information practices with respect to the Service or changes in applicable law. We will provide you with advanced noticed of any
            material changes by notifying you through the Service or email if we have one. We will indicate at the top of this Privacy
            Notice when it was most recently updated.
          </TypographyP>

          <TypographyP ref={minorsRef} className="mt-8! text-center text-base font-bold underline">
            Samsung The First Look 2026 AI Docent U.S. Privacy Notice for Minors
          </TypographyP>

          <TypographyP>
            We (Samsung Electronics Co., Ltd. and our related companies) care about your privacy. This Privacy Notice will explain how we
            handle information about you when you use Samsung The First Look 2026 AI Docent (the “Service”). If you have any questions while
            reading this Privacy Notice, we recommend you sit with a parent or guardian to help you review and understand this Privacy
            Notice.
          </TypographyP>

          <TypographyP>
            Please note that this is a simplified version of the Samsung The First Look 2026 AI Docent U.S. Privacy Notice made for minors
            (those under 18 years of age), not a substitute.
          </TypographyP>

          <TypographyP className="text-base font-bold">Information We Get</TypographyP>
          <TypographyP>
            When you use the Service, we may collect, and you might share with us, certain information about you. These include:
          </TypographyP>
          <TypographyP className="font-bold underline">Information We Get Automatically</TypographyP>
          <ul className="mt-4 ml-6 list-disc">
            <li className="mb-2">
              Information about what you’re using: This includes information about your browser and operating system, your IP address, a
              temporary session identifier created by the Service, and basic technical information that helps us fix loading or performance
              issues.
            </li>
            <li className="mb-2">
              Information about how you use the Service: How, when, and for how long you use the Service. We do not collect information
              about other devices you use, apps on your device, or websites you visit outside the Service.
            </li>
            <li className="mb-2">
              When you use the AI chatbot, we collect the messages you send and receive, as well as information like how long you used the
              chatbot and how many questions you asked. Chatbot logs are used only to improve the Service and fix problems, and are not used
              to train AI models.
            </li>
            <li className="mb-2">
              We also use strictly necessary cookies that help the Service work. These cookies do not track you or show ads.
            </li>
          </ul>

          <TypographyP>
            We may also collect other information about you, your devices and apps, and how you use the Service when you allow us. When we
            do, we will explain it to you.
          </TypographyP>

          <TypographyP>
            The Samsung Privacy Policy (available at
            <TypographyLink href="https://www.samsung.com/us/account/privacy-policy">
              https://www.samsung.com/us/account/privacy-policy
            </TypographyLink>
            ) (“<span className="font-bold">Samsung Privacy Policy</span>”) also describes other information we may collect automatically
            when you use the Service, including through technology called cookies and third-party analytics services.
          </TypographyP>

          <TypographyP className="text-base font-bold">How We Use the Information</TypographyP>
          <TypographyP>
            We may use the information we get through the Service for the purposes below. We may not use your information for some of the
            purposes depending on how old you are. For example, if you’re under 13, we won’t use your information for personalized ads or
            marketing.
          </TypographyP>
          <ul className="mt-4 ml-6 list-disc">
            <li className="mb-2">let you use the Service;</li>
            <li className="mb-2">make the service better; </li>
            <li className="mb-2">let you ask questions and give instructions through or about the Service and respond to them;</li>
            <li className="mb-2">keep the Service safe and working properly, including fixing errors and ensuring stable performance;</li>
            <li className="mb-2">follow legal rules or respond to official requests when required.</li>
          </ul>

          <TypographyP className="text-base font-bold">Sharing Your Information</TypographyP>
          <TypographyP>
            Where applicable, we may share your information with other Samsung companies, business partners, and service providers that help
            us run the Service. Sometimes, we are required by law to share information for legal purposes, or public safety. Additionally,
            we may share your information when you give us permission or request it.
          </TypographyP>
          <TypographyP>
            Specifically, business partners are other companies who control and manage your information. They are: Third parties who we work
            with when necessary to support the Service. These partners process information only to deliver features you request.
          </TypographyP>
          <TypographyP>
            If you don't understand, please ask your parent or guardian to help you understand who we share your information with.
          </TypographyP>

          <TypographyP className="text-base font-bold">How Long We Keep Your Information</TypographyP>
          <TypographyP>
            We don’t keep your personal information if we don’t need it. Your information will be kept for as long as it is needed to
            provide you with the Service, as required by law (government rules) or contracts (promises we made to other companies), or only
            for as long as necessary for one of the purposes above.
          </TypographyP>
          <TypographyP>
            Once it is no longer needed, we will either delete it or anonymize it (meaning we won’t know it’s your information).
          </TypographyP>

          <TypographyP className="text-base font-bold">What Can You Ask Us To Do With Your Information?</TypographyP>
          <TypographyP>
            Depending on where you live, for this Service you (or your parent or guardian) have the right to ask us to:
          </TypographyP>
          <ul className="mt-4 ml-6 list-disc">
            <li className="mb-2">
              give you a copy of the information we have about you and in a way other devices can read this information
            </li>
            <li className="mb-2">update or fix your information</li>
            <li className="mb-2">delete your information</li>
          </ul>

          <TypographyP>
            You (or if you’re under 13, your parent or guardian) can make these requests by calling us at 1-800-SAMSUNG (1-800-726-7864) or
            on the Privacy Rights Portal (available at
            <TypographyLink href="https://www.samsung.com/us/privacy/rights/">https://www.samsung.com/us/privacy/rights/</TypographyLink>).
            If you ask us to delete or stop using your information, some parts of the Service might not work as expected. Always talk to
            your parents or guardian if you are not sure.
          </TypographyP>

          <TypographyP className="text-base font-bold">Updates to This Privacy Notice</TypographyP>
          <TypographyP>
            We may update this Privacy Notice from time to time. If we make significant changes, we will let you know before we update this
            Privacy Notice through the Service or email if we have one. You can always see when we last made changes to this Privacy Notice
            by checking the date at the top.
          </TypographyP>
        </div>
      </SheetContent>
    </Sheet>
  );
}
