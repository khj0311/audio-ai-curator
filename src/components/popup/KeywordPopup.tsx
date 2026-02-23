import { useSendMessage } from '@/hooks/useChatbot';
import { buildJSXWithLineBreaks } from '@/lib/utils';
import type { QuickLinkItem } from '@/services/api/quicklink';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import { useState } from 'react';
import { Link } from 'react-router-dom';
// import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '../ui/dialog';
import { useChatbotStore } from '@/store/useChatbotStore';

export default function KeywordPopup({ item, displayKeyword }: { item: QuickLinkItem; displayKeyword: string }) {
  // const navigate = useNavigate();
  const [open, setOpen] = useState<boolean>(false);
  const { answer, sendMessage } = useSendMessage('QUICKLINK');
  const isLoading = useChatbotStore((s) => s.isLoading);

  const handleClickTrigger = () => {
    if (item.keyword) {
      sendMessage({ message: item.keyword, quicklinkId: item.id });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="text-primary font-bold underline" onClick={handleClickTrigger}>
        {displayKeyword}
      </DialogTrigger>
      <DialogContent className="font-bold">
        <VisuallyHidden>
          <DialogTitle />
        </VisuallyHidden>
        <div className="flex flex-col gap-6 rounded-xl bg-white px-5 pt-10 pb-8">
          <div className="flex flex-col gap-4">
            <p className="font-head text-center text-lg font-bold">{item.keyword}</p>
            <div className="flex flex-col gap-4 text-center text-base font-normal break-keep">
              {!isLoading && answer ? (
                <>
                  <p>{buildJSXWithLineBreaks(answer)}</p>
                  {item.url && (
                    <Link to={item.url} target="_blank" className="text-primary text-base font-bold underline">
                      {item.title ? item.title : 'Learn more on Samsung.com'}
                    </Link>
                  )}
                  <p>Ask chatbot for details</p>
                </>
              ) : (
                <div className="flex min-h-12 w-full items-center justify-center gap-1.5 px-1.5 py-1.25">
                  <span className="size-2.5 animate-bounce rounded-full bg-[#C2C4C8] [animation-delay:0s]" />
                  <span className="size-2.5 animate-bounce rounded-full bg-[#989BA2] [animation-delay:0.2s]" />
                  <span className="size-2.5 animate-bounce rounded-full bg-[#89888D] [animation-delay:0.4s]" />
                </div>
              )}
            </div>
          </div>
          <div className="flex w-full items-center justify-center gap-4">
            <Button
              className="h-10 w-full shrink rounded-full border-black text-sm font-bold"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Close
            </Button>
            {/* <Button
              className="w-full h-10 text-sm font-bold rounded-full text-background bg-foreground shrink"
              onClick={() => {
                setOpen(false);
                navigate('/chatbot');
              }}
            >
              Go to Chatbot
            </Button> */}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
