import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useApiGetTourDetails } from '@/hooks/useApi';
import { useInitChatLog, useSendMessage } from '@/hooks/useChatbot';
import { buildJSXWithLineBreaks, cn } from '@/lib/utils';
import { useChatbotStore, type ChatRole } from '@/store/useChatbotStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useTourSelectionStore } from '@/store/useTourSelectionStore';
import { Fragment, useEffect, useRef, type ChangeEvent, type KeyboardEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

import SendIcon from '@assets/svgs/send.svg?react';
interface ChatBubbleProps {
  role: ChatRole;
  children: ReactNode;
  className?: string;
}

const ChatBubble = (props: ChatBubbleProps) => {
  const { role, children, className } = props;
  const langCd = useSettingsStore((s) => s.settings.langCd);
  const textSize = useSettingsStore((s) => s.settings.textSize);

  return (
    <div
      dir={langCd === 'ar' ? 'rtl' : 'ltr'}
      className={cn(`max-w-64 bg-[#e6e6e6] px-5 py-4 text-${textSize} self-start break-keep whitespace-normal`, className, {
        'rounded-xl rounded-bl-none': role !== 'user',
        'rounded-2xl rounded-br-none': role === 'user',
        'bg-primary text-primary-foreground self-end font-bold': role === 'user',
        'bg-destructive text-white': role === 'error',
      })}
    >
      {children}
    </div>
  );
};

const ChatLoading = () => {
  return (
    <ChatBubble role="chatbot">
      <div className="flex items-center gap-1.5 px-1.5 py-1.25">
        <span className="h-2 w-2 animate-bounce rounded-full bg-[#C2C4C8] [animation-delay:0s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-[#989BA2] [animation-delay:0.2s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-[#89888D] [animation-delay:0.4s]" />
      </div>
    </ChatBubble>
  );
};

const ChatInputBox = () => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const isLoading = useChatbotStore((s) => s.isLoading);
  const message = useChatbotStore((s) => s.message);
  const setMessage = useChatbotStore((s) => s.setMessage);
  const { sendMessage } = useSendMessage('NORMAL');

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
  };

  // Textarea Enter Keydown Handler
  const handleEnterDown = (e: KeyboardEvent) => {
    if (e.key.toLowerCase() !== 'enter') return;
    if (e.nativeEvent.isComposing) return;
    if (e.shiftKey) return;
    e.preventDefault();
    sendMessage({ message });
  };

  return (
    <div className="bg-background fixed bottom-0 m-auto flex max-h-64 min-h-18 w-screen max-w-180 flex-col items-center gap-1 border-t border-t-white/20 px-4 pt-3 pb-1">
      <div className="flex w-full gap-4">
        <Textarea
          ref={textareaRef}
          rows={1}
          className="hide-scrollbar bg-secondary max-h-16 min-h-10 resize-none items-center justify-center overflow-auto rounded-full border-none px-4 py-2 text-base font-bold placeholder:overflow-hidden placeholder:text-sm placeholder:leading-6 placeholder:font-normal placeholder:overflow-ellipsis placeholder:whitespace-nowrap placeholder:text-[#989ba2] placeholder-shown:overflow-hidden placeholder-shown:overflow-ellipsis placeholder-shown:whitespace-nowrap focus:placeholder:text-transparent focus-visible:ring-0"
          placeholder="Ask about The First Look 2026…"
          value={message}
          onChange={handleChange}
          onKeyDown={handleEnterDown}
        />
        <Button
          onClick={() => sendMessage({ message })}
          disabled={isLoading || message === ''}
          className={cn('bg-primary size-10 rounded-full p-2', {
            'bg-[#8F8F8F]': isLoading || message === '',
          })}
        >
          <SendIcon className="size-6" />
        </Button>
      </div>
      <p className="text-[10px] text-[#989BA2]">Content is AI-generated and may contain errors.</p>
    </div>
  );
};

const ChatKeywords = () => {
  const keywords = useChatbotStore((s) => s.keywords);
  const { sendMessage } = useSendMessage('RECOMMENDED');
  const textSize = useSettingsStore((s) => s.settings.textSize);

  const handleClick = (message: string) => {
    sendMessage({ message });
  };

  if (!keywords) return <></>;
  return (
    <div className="fixed bottom-23 m-auto flex w-full max-w-180 flex-col items-end-safe gap-2.5 px-5">
      {keywords.map((item, index) => (
        <Fragment key={`chatbot_keyword_${index}`}>
          {item.keyword && (
            <Button
              key={item.keyword}
              className={`bg-background border-primary text-primary h-auto w-auto max-w-[90%] rounded-full border px-5 py-3 text-end font-bold wrap-break-word break-keep whitespace-normal focus-visible:ring-0 text-${textSize}`}
              onClick={() => handleClick(item.keyword)}
            >
              {buildJSXWithLineBreaks(item.keyword)}
            </Button>
          )}
        </Fragment>
      ))}
    </div>
  );
};

export default function ChatbotPage() {
  useInitChatLog();
  const isLoading = useChatbotStore((s) => s.isLoading);
  const chatLogList = useChatbotStore((s) => s.chatLogList);
  const chatLogRef = useRef<HTMLDivElement>(null);
  const selectedTourId = useTourSelectionStore((s) => s.selected.tourId);
  useApiGetTourDetails(selectedTourId!);

  useEffect(() => {
    if (!chatLogRef.current) return;
    const logArea = chatLogRef.current;
    const top = logArea.scrollHeight - logArea.clientHeight;
    logArea.scrollTo({ top, behavior: 'smooth' });
  }, [chatLogList, isLoading]);

  return (
    <section className="h-dvh bg-[#f7f7f7] pt-15 pb-18">
      <div ref={chatLogRef} className="flex h-full w-full flex-col gap-3 overflow-auto p-5">
        {chatLogList.length > 0 &&
          chatLogList.map((item, index) => (
            <ChatBubble key={`${item.role}_${index}`} role={item.role}>
              {buildJSXWithLineBreaks(item.message)}
              {item.url && (
                <div className="mt-4">
                  <Link to={item.url} target="_blank" className="text-primary font-bold underline">
                    {item.title}
                  </Link>
                </div>
              )}
            </ChatBubble>
          ))}
        {isLoading && <ChatLoading />}
      </div>

      {chatLogList.length < 2 && <ChatKeywords />}
      <ChatInputBox />
    </section>
  );
}
