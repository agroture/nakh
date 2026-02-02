import type {
  MessageItemDTO,
  OnLongPressMessageCB,
  OnMessageReplyCB,
} from '@chat/generics';

import type { MouseEventHandler } from 'react';

import { AttachmentPreview } from './AttachmentPreview';
import { MessageCard } from './MessageCard';
import { ReplyPreview } from './ReplyPreview';
import { SentTime } from './SentTime';

interface Props {
  isPressed: boolean;
  isFirstMessage: boolean;
  messageItem: MessageItemDTO;
  currentReply?: MessageItemDTO;
  onMessageOption: MouseEventHandler;
  onSelectReplyMessage: OnMessageReplyCB;
  onLongPressMessage: OnLongPressMessageCB;
}

export function MessageItem({
  isPressed,
  messageItem,
  currentReply,
  isFirstMessage,
  onMessageOption,
  onLongPressMessage,
  onSelectReplyMessage,
}: Props) {
  const { content, direction, id, sender, timestamp, attachments } =
    messageItem;

  return (
    <li className="flex size-full flex-col items-start gap-1.5">
      <AttachmentPreview
        sender={sender}
        direction={direction}
        attachments={attachments}
        isFirstMessage={isFirstMessage}
        onReply={() => onSelectReplyMessage(id)}
      />

      <MessageCard
        id={id}
        isPressed={isPressed}
        direction={direction}
        isFirstMessage={isFirstMessage}
        onMessageOption={onMessageOption}
        onReply={() => onSelectReplyMessage(id)}
        onLongPress={() => onLongPressMessage(id)}
      >
        {isFirstMessage && attachments.length == 0 && (
          <p className="text-sail-800 text-[0.7rem] font-medium dark:text-slate-50">
            {sender}
          </p>
        )}

        {currentReply != undefined && (
          <ReplyPreview selecteReply={currentReply} />
        )}

        <p
          dir="auto"
          className="text-sail-900 w-full text-pretty whitespace-pre-wrap dark:text-slate-200"
        >
          {content}
        </p>

        <SentTime timestamp={timestamp} />
      </MessageCard>
    </li>
  );
}
