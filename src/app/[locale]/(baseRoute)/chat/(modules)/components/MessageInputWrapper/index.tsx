import type {
  MessageItemDTO,
  MutateSendMessage,
  SelectedMessage,
} from '@chat/generics';

import { useRef, type RefObject } from 'react';

import { AnimatedScrollButtons } from './AnimatedScrollButtons';
import { MessageFormWrapper } from './MessageFormWrapper';
import { MessageInputCard } from './MessageInputCard';

interface Props {
  isMessageSending: boolean;
  selectedMessage?: MessageItemDTO;
  selectedType: SelectedMessage['type'];
  onSendMessage: MutateSendMessage;
  containerRef: RefObject<HTMLDivElement | null>;
  onRemoveSelectedMessage: () => void;
}

export function MessageInputWrapper({
  containerRef,
  selectedType,
  selectedMessage,
  isMessageSending,
  onSendMessage,
  onRemoveSelectedMessage,
}: Props) {
  const textInputRef = useRef<HTMLTextAreaElement | null>(null);

  return (
    <div className="fixed bottom-0 left-1/2 z-10 flex w-full max-w-md -translate-x-1/2 flex-col gap-2">
      <AnimatedScrollButtons containerRef={containerRef} />
      <MessageInputCard textInputRef={textInputRef}>
        <MessageFormWrapper
          selectedType={selectedType}
          textInputRef={textInputRef}
          selectedMessage={selectedMessage}
          isMessageSending={isMessageSending}
          onSendMessage={onSendMessage}
          onRemoveSelectedMessage={onRemoveSelectedMessage}
        />
      </MessageInputCard>
    </div>
  );
}
