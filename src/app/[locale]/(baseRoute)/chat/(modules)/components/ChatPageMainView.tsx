import type { AllMessageDTO, SelectedMessage } from '@chat/generics';
import { useDeleteMessage, useSendMessages } from '@chat/services';
import { useToast } from '@panel/context';
import { useTranslations } from 'next-intl';

import { useState, type MouseEvent, type RefObject } from 'react';

import { AllMessageView } from './AllMessageView';
import { MessageInputWrapper } from './MessageInputWrapper';

interface Props {
  allMessages: AllMessageDTO;
  containerRef: RefObject<HTMLDivElement | null>;
  onReachTop: () => void;
}

export function ChatPageMainView({
  allMessages,
  containerRef,
  onReachTop,
}: Props) {
  const { toast } = useToast();
  const t = useTranslations('common.interpretedCommandResponse');
  const [selectedMessage, setSelectedMessage] = useState<SelectedMessage>({
    id: null,
    type: null,
  });

  const deleteMessage = useDeleteMessage();

  const { mutateAsync, isPending } = useSendMessages({
    onSuccess: () => {
      setTimeout(() => {
        containerRef.current?.scroll({
          top: containerRef.current.scrollHeight,
          behavior: 'smooth',
        });
      }, 500);
    },
  });

  async function messageOptionHandler(e: MouseEvent<HTMLDivElement>) {
    const optionType = e.currentTarget.getAttribute('data-type');
    const messageId = Number(e.currentTarget.getAttribute('data-id'));
    if (messageId == undefined || optionType == undefined) return;

    switch (optionType) {
      case 'delete':
        deleteMessage.mutateAsync(messageId);
        break;

      case 'edit':
        setSelectedMessage({ id: messageId, type: 'edit' });
        break;

      case 'copy':
        const msg = allMessages.find(m => m.id === messageId);
        if (msg == undefined) return;

        try {
          await navigator.clipboard.writeText(msg?.content);
          toast.success(t('successful'), { position: 'top-center' });
        } catch {}
        break;

      case 'reply':
        setSelectedMessage({ id: messageId, type: 'reply' });
        break;

      default:
        break;
    }
  }

  return (
    <>
      <AllMessageView
        allMessages={allMessages}
        onReachTop={onReachTop}
        onMessageOption={messageOptionHandler}
        onSelectReplyMessage={id => setSelectedMessage({ id, type: 'reply' })}
        onRemoveSelectedMessage={() => {
          setSelectedMessage({ id: null, type: null });
        }}
      />

      <MessageInputWrapper
        containerRef={containerRef}
        isMessageSending={isPending}
        selectedType={selectedMessage.type}
        onSendMessage={mutateAsync}
        selectedMessage={allMessages.find(
          message => message.id === selectedMessage.id,
        )}
        onRemoveSelectedMessage={() =>
          setSelectedMessage({ id: null, type: null })
        }
      />
    </>
  );
}
