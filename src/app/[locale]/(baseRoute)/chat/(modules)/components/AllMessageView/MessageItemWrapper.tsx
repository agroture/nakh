import type {
  AllMessageDTO,
  OnLongPressMessageCB,
  OnMessageReplyCB,
} from '@chat/generics';
import { groupMessages } from '@chat/utils';

import type { MouseEventHandler } from 'react';

import { MessageItem } from './MessageItem';
import { UserProfilePic } from './UserProfilePic';

interface Props {
  allMessages: AllMessageDTO;
  pressedMessage: number | null;
  onMessageOption: MouseEventHandler;
  onSelectReplyMessage: OnMessageReplyCB;
  onLongPressMessage: OnLongPressMessageCB;
}

export function MessageItemWrapper({
  allMessages,
  pressedMessage,
  onMessageOption,
  onLongPressMessage,
  onSelectReplyMessage,
}: Props) {
  const groupedMessages = groupMessages(allMessages);

  return groupedMessages.map(group => {
    return (
      <div
        dir={group.direction}
        key={`${group.sender}-${group.messages[0].id}`}
        className={'flex w-full items-stretch justify-end gap-1.5'}
      >
        {group.direction == 'ltr' && <UserProfilePic sender={group.sender} />}
        <ul className="flex w-full flex-col gap-1.5">
          {group.messages.map((message, index) => {
            const currentReply = allMessages.find(
              msg => msg.id === message.replyId,
            );

            return (
              <MessageItem
                key={message.id}
                messageItem={message}
                isFirstMessage={index == 0}
                currentReply={currentReply}
                isPressed={message.id == pressedMessage}
                onMessageOption={onMessageOption}
                onLongPressMessage={onLongPressMessage}
                onSelectReplyMessage={onSelectReplyMessage}
              />
            );
          })}
        </ul>
      </div>
    );
  });
}
