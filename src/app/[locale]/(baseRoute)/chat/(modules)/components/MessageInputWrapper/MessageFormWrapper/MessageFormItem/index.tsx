import type {
  MessageItemDTO,
  MessageForm,
  AttachmentPreview,
  SelectedMessage,
} from '@chat/generics';

import { type Dispatch, type RefObject, type SetStateAction } from 'react';

import { InputAttachmentPreview } from './InputAttachmentPreview';
import { MessageFieldWrapper } from './MessageFieldWrapper';
import { ReplyPreview } from './ReplyPreview';

interface Props {
  form: MessageForm;
  isMessageSending: boolean;
  previews: AttachmentPreview[];
  selectedMessage?: MessageItemDTO;
  selectedType: SelectedMessage['type'];
  textInputRef: RefObject<HTMLTextAreaElement | null>;
  setPreviews: Dispatch<SetStateAction<AttachmentPreview[]>>;
  onRemoveSelectedMessage: () => void;
}

export function MessageFormItem({
  form,
  previews,
  textInputRef,
  selectedType,
  selectedMessage,
  isMessageSending,
  setPreviews,
  onRemoveSelectedMessage,
}: Props) {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-2">
      {previews.length > 0 && (
        <InputAttachmentPreview
          form={form}
          previews={previews}
          setPreviews={setPreviews}
        />
      )}

      {selectedType == 'reply' && selectedMessage != undefined && (
        <ReplyPreview
          selectedMessage={selectedMessage}
          onRemoveSelectedMessage={onRemoveSelectedMessage}
        />
      )}

      <MessageFieldWrapper
        form={form}
        previews={previews}
        textInputRef={textInputRef}
        isMessageSending={isMessageSending}
        setPreviews={setPreviews}
      />
    </div>
  );
}
