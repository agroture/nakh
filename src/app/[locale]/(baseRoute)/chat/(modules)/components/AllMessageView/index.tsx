import type { AllMessageDTO, OnMessageReplyCB } from '@chat/generics';
import { Icon, NotFound } from '@panel/design';
import { useTranslations } from 'next-intl';

import { useState, type MouseEventHandler } from 'react';

import { AllMessageWrapper } from './AllMessageWrapper';

interface Props {
  allMessages: AllMessageDTO;
  onReachTop: () => void;
  onMessageOption: MouseEventHandler;
  onSelectReplyMessage: OnMessageReplyCB;
  onRemoveSelectedMessage: () => void;
}

export function AllMessageView({
  allMessages,
  onReachTop,
  onMessageOption,
  onRemoveSelectedMessage,
  onSelectReplyMessage,
}: Props) {
  const t = useTranslations('chat.main');
  const [pressedMessage, setPressedMessage] = useState<number | null>(null);

  return (
    <div className="w-full flex-1 gap-2 px-2">
      {allMessages.length === 0 ? (
        <NotFound
          innerText={t('notFound')}
          icon={<Icon name="FolderSearch" className="text-secondary size-12" />}
        />
      ) : (
        <AllMessageWrapper
          allMessages={allMessages}
          pressedMessage={pressedMessage}
          onReachTop={onReachTop}
          onSelectReplyMessage={onSelectReplyMessage}
          onLongPressMessage={id => setPressedMessage(id)}
          onMessageOption={e => {
            onMessageOption(e);
            setPressedMessage(null);
          }}
          onBackdropClick={() => {
            setPressedMessage(null);
            onRemoveSelectedMessage();
          }}
        />
      )}
    </div>
  );
}
