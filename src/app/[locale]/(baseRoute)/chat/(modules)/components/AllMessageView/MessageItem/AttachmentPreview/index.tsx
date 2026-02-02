import type { MessageAttachmentDTO } from '@chat/generics';

import { MessageCard } from '../MessageCard';
import { PreviewItem } from './PreviewItem';

interface Props {
  sender: string;
  direction: string;
  isFirstMessage: boolean;
  attachments: MessageAttachmentDTO;
  onReply: () => void;
}

export function AttachmentPreview({
  sender,
  direction,
  attachments,
  isFirstMessage,
  onReply,
}: Props) {
  return attachments.map(attachment => {
    return (
      <MessageCard
        key={`attachment-${attachment.id}`}
        direction={direction}
        isFirstMessage={false}
        onReply={onReply}
      >
        {isFirstMessage && (
          <p className="text-sail-800 text-[0.7rem] font-medium dark:text-slate-50">
            {sender}
          </p>
        )}
        <PreviewItem
          attachment={attachment}
          isImage={attachment.mimeType.startsWith('image')}
        />
      </MessageCard>
    );
  });
}
