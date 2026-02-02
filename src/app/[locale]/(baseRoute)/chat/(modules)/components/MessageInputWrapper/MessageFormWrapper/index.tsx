import {
  type AttachmentPreview,
  type MessageItemDTO,
  type MutateSendMessage,
  type SelectedMessage,
} from '@chat/generics';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormWrapper } from '@panel/design';
import { useLocale, useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { z } from 'zod';

import { useEffect, useState, type RefObject } from 'react';
import { useForm } from 'react-hook-form';

import { MessageFormItem } from './MessageFormItem';

interface Props {
  isMessageSending: boolean;
  selectedMessage?: MessageItemDTO;
  selectedType: SelectedMessage['type'];
  textInputRef: RefObject<HTMLTextAreaElement | null>;
  onSendMessage: MutateSendMessage;
  onRemoveSelectedMessage: () => void;
}

export function MessageFormWrapper({
  textInputRef,
  selectedType,
  selectedMessage,
  isMessageSending,
  onSendMessage,
  onRemoveSelectedMessage,
}: Props) {
  const locale = useLocale();
  const t = useTranslations('chat.main.messageField');
  const [previews, setPreviews] = useState<AttachmentPreview[]>([]);

  const searchParams = useSearchParams();
  const topicId = parseInt(searchParams.get('topicId')!);

  const formSchema = z.object({
    content: z.string({ required_error: t('required') }).trim(),
    files: z.instanceof(FileList).optional(),
  });

  const form = useForm({
    resolver: zodResolver(formSchema),
    mode: 'onSubmit',
    defaultValues: {
      content: '',
      files: undefined,
    },
  });

  useEffect(() => {
    if (selectedType == 'edit' && selectedMessage != undefined) {
      form.setValue('content', selectedMessage.content);
    }
  }, [selectedMessage]);

  const formSubmitHandler = form.handleSubmit(({ content, files }) => {
    if (isMessageSending || content.length === 0) return;

    const isEditing = selectedType == 'edit';

    onSendMessage({
      topicId,
      content,
      id: isEditing ? selectedMessage?.id : undefined,
      timestamp: isEditing ? selectedMessage?.timestamp : undefined,
      replyId: isEditing
        ? selectedMessage!.replyId
        : (selectedMessage?.id ?? null),
      files: files ? Array.from(files) : [],
    });

    onRemoveSelectedMessage();
    textInputRef.current?.blur();
    setPreviews([]);
    form.reset();
  });

  return (
    <FormWrapper lang={locale} form={form} onConfirm={formSubmitHandler}>
      <MessageFormItem
        form={form}
        previews={previews}
        selectedType={selectedType}
        textInputRef={textInputRef}
        selectedMessage={selectedMessage}
        isMessageSending={isMessageSending}
        setPreviews={setPreviews}
        onRemoveSelectedMessage={onRemoveSelectedMessage}
      />
    </FormWrapper>
  );
}
