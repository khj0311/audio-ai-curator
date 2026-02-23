import { useConsentStore } from '@/store/useConsentStore';
import { Sheet, SheetContent, SheetTitle } from '../ui/sheet';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { TypographyLink, TypographyP } from '../ui/typography';

export default function CookiePolicy() {
  const cookiePolicyOpen = useConsentStore((s) => s.cookiePolicyOpen);
  const setCookiePolicyOpen = useConsentStore((s) => s.setCookiePolicyOpen);

  return (
    <Sheet open={cookiePolicyOpen} onOpenChange={setCookiePolicyOpen}>
      <SheetContent side="bottom" className="m-auto h-dvh max-w-[720px] gap-4" aria-describedby={undefined}>
        <SheetTitle className="font-head p-5 pb-2 text-lg">Cookie Policy</SheetTitle>
        <div className="text-secondary-foreground inline-block overflow-auto p-5 pt-2 text-sm">
          <TypographyP className="text-center text-base font-bold underline">
            Samsung The First Look 2026 AI Docent Cookie Policy
          </TypographyP>
          <TypographyP className="text-center">Updated on January 4, 2026</TypographyP>
          <TypographyP className="text-center">
            This Cookie Policy describes the different types of cookies that may be used in connection with Samsung The First Look 2026 AI
            Docent which is owned and controlled by Samsung Electronics Co., Ltd (“Samsung Electronics”). This Cookie Policy also describes
            how you can manage cookies.
          </TypographyP>
          <TypographyP>
            It’s important that you check back often for updates to the Policy as we may change it from time to time to reflect changes to
            our use of cookies. Please check the date at the top of this page to see when this Policy was last revised. Any changes to this
            Policy will become effective when we make the revised Policy available on our website.
          </TypographyP>
          <TypographyP>
            Samsung Electronics has offices across Europe, so we can ensure that your request or query will be handled by the data
            protection team based in your region. If you have any questions, the easiest way to contact us is through our Privacy Support
            Page at&nbsp;<TypographyLink href="https://www.samsung.com/request-desk">https://www.samsung.com/request-desk</TypographyLink>.
          </TypographyP>
          <TypographyP className="text-center">You can also contact us at:</TypographyP>
          <TypographyP className="text-center">
            European Data Protection Officer
            <br />
            Samsung Electronics (UK) Limited
            <br />
            Samsung House, 1000 Hillswood Drive, Chertsey, Surrey KT16 0PS
          </TypographyP>
          <TypographyP className="text-base font-bold">Cookies</TypographyP>
          <TypographyP>
            Cookies are small files that store information on your computer, TV, mobile phone, or other device. They enable the entity that
            put the cookie on your device to recognize you across different websites, services, devices, and/or browsing sessions.
          </TypographyP>
          <TypographyP>We use the following types of cookies on this website:</TypographyP>
          <TypographyP>
            <span className="font-bold">Essential Cookies</span>: enable you to receive the services you request via our website. Without
            these cookies, services that you have asked for cannot be provided. For example, we store a session token to maintain access
            during your visit. This is stored for up to 12 hours and deleted automatically afterward. These cookies are automatically
            enabled and cannot be turned off because they are essential to enable you to browse our website. Without these cookies this
            Samsung The First Look 2026 AI Docent website could not be provided.
          </TypographyP>
          <Table className="mt-4">
            <TableHeader>
              <TableRow>
                <TableHead>Cookie</TableHead>
                <TableHead>Domain</TableHead>
                <TableHead>Purpose</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>fl26_token</TableCell>
                <TableCell>firstlook26.novadocent.com</TableCell>
                <TableCell>to keep login session</TableCell>
              </TableRow>
            </TableBody>
          </Table>
          <TypographyP className="text-base font-bold">Other Local Storage</TypographyP>
          <TypographyP>
            We, along with certain third parties, may use other kinds of local storage technologies, such as Local Shared Objects (also
            referred to as “Flash cookies”) and HTML5 local storage, in connection with our services. These technologies are similar to the
            cookies discussed above in that they are stored on your device and can be used to store certain information about your
            activities and preferences. However, these technologies may make use of different parts of your device from standard cookies,
            and so you might not be able to control them using standard browser tools and settings. For information about disabling or
            deleting information contained in Flash cookies, please&nbsp;
            <TypographyLink href="http://www.allaboutcookies.org/manage-cookies/">click here.</TypographyLink>
          </TypographyP>
          <Table className="mt-4">
            <TableHeader>
              <TableRow>
                <TableHead>Key</TableHead>
                <TableHead>Storage</TableHead>
                <TableHead>Purpose</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Storage period</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>fl26_settings</TableCell>
                <TableCell>Local Storage</TableCell>
                <TableCell>to store user settings</TableCell>
                <TableCell>{`{ langCd: string, voiceType: string, rate: number, textSize: string }`}</TableCell>
                <TableCell>until cleared</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>fl26_selected</TableCell>
                <TableCell>Local Storage</TableCell>
                <TableCell>to store current tour and docent id</TableCell>
                <TableCell>{`{ tourId: string, zoneId: string, docentId: string }`}</TableCell>
                <TableCell>until cleared</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>fl26_tutorial</TableCell>
                <TableCell>Local Storage</TableCell>
                <TableCell>to store user has seen tutorials</TableCell>
                <TableCell>{`{ hasSeenDocents: boolean, hasSeenDetails: boolean }`}</TableCell>
                <TableCell>until cleared</TableCell>
              </TableRow>
            </TableBody>
          </Table>
          <TypographyP className="text-base font-bold">Managing Cookies and Other Technologies</TypographyP>
          <TypographyP>
            You can update your browser settings at any time, if you want to remove or block cookies from your device (consult your
            browser's "help" menu to learn how to remove or block cookies). Samsung Electronics is not responsible for your browser
            settings. You can find good and simple instructions on how to manage cookies on the different types of web browsers at&nbsp;
            <TypographyLink href="http://www.allaboutcookies.org">http://www.allaboutcookies.org</TypographyLink>.
          </TypographyP>
          <TypographyP>
            Please be aware that rejecting cookies may affect your ability to perform certain transactions on the website, and our ability
            to recognize your browser from one visit to the next.
          </TypographyP>
        </div>
      </SheetContent>
    </Sheet>
  );
}
