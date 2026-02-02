import type { AttachmentPreview, MessageForm } from '@chat/generics';

import { type Dispatch, type RefObject, type SetStateAction } from 'react';

import { FileAttachmentButton } from './FileAttachmentButton';
import { MessageTextField } from './MessageTextField';
import { SendMessageButton } from './SendMessageButton';

interface Props {
  form: MessageForm;
  isMessageSending: boolean;
  previews: AttachmentPreview[];
  setPreviews: Dispatch<SetStateAction<AttachmentPreview[]>>;
  textInputRef: RefObject<HTMLTextAreaElement | null>;
}

export function MessageFieldWrapper({
  form,
  previews,
  textInputRef,
  isMessageSending,
  setPreviews,
}: Props) {
  return (
    <div className="flex size-full items-center justify-between rounded-3xl border px-1.5 dark:border-slate-600">
      <SendMessageButton
        disabled={
          isMessageSending || form.getValues('content').trim().length == 0
        }
      />

      <MessageTextField form={form} textInputRef={textInputRef} />

      <FileAttachmentButton
        form={form}
        previews={previews}
        disabled={isMessageSending}
        setPreviews={setPreviews}
      />
    </div>
  );
}
