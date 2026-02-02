import type {
  AllMessageDTO,
  OnLongPressMessageCB,
  OnMessageReplyCB,
} from '@chat/generics';
import { useInView } from 'motion/react';

import { useEffect, useRef, type MouseEventHandler } from 'react';

import { MessageItemWrapper } from './MessageItemWrapper';
import { PressedMessageBackdrop } from './PressedMessageBackdrop';

interface Props {
  allMessages: AllMessageDTO;
  pressedMessage: number | null;
  onReachTop: () => void;
  onBackdropClick: () => void;
  onMessageOption: MouseEventHandler;
  onSelectReplyMessage: OnMessageReplyCB;
  onLongPressMessage: OnLongPressMessageCB;
}

export function AllMessageWrapper({
  allMessages,
  pressedMessage,
  onReachTop,
  onBackdropClick,
  onMessageOption,
  onLongPressMessage,
  onSelectReplyMessage,
}: Props) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sentinelRef, {
    margin: '0px 0px 20px 0px',
    once: false,
  });

  useEffect(() => {
    if (inView) onReachTop();
  }, [inView, onReachTop]);

  return (
    <div className="flex w-full flex-1 flex-col gap-2">
      <PressedMessageBackdrop
        pressedMessage={pressedMessage}
        onClick={onBackdropClick}
      />
      <div ref={sentinelRef} className="h-px" />

      <MessageItemWrapper
        allMessages={allMessages}
        pressedMessage={pressedMessage}
        onMessageOption={onMessageOption}
        onLongPressMessage={onLongPressMessage}
        onSelectReplyMessage={onSelectReplyMessage}
      />
    </div>
  );
}
