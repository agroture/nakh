import { Textarea } from '@panel/ui';
import { cn } from '@panel/utils';
import { useTranslations } from 'next-intl';

import { useEffect, useCallback, type RefObject, type InputEvent } from 'react';
import type { ControllerRenderProps } from 'react-hook-form';

interface FormValues {
  content: string;
}

interface Props {
  field: ControllerRenderProps<FormValues, 'content'>;
  textInputRef: RefObject<HTMLTextAreaElement | null>;
}

export function MessageTextarea({ field, textInputRef }: Props) {
  const t = useTranslations('chat.main.messageField');
  const adjustTextareaHeight = useCallback(() => {
    const textarea = textInputRef.current;
    if (!textarea) return;

    textarea.style.height = 'auto';
    textarea.style.height = `${textarea.scrollHeight}px`;
  }, [textInputRef]);

  useEffect(() => {
    adjustTextareaHeight();
  }, [field.value, adjustTextareaHeight]);

  const handleInput = (e: InputEvent<HTMLTextAreaElement>) => {
    adjustTextareaHeight();
    field.onChange(e);
  };

  return (
    <Textarea
      placeholder={t('placeholder')}
      className={cn(
        'max-h-32 resize-none scroll-pb-10 py-4',
        'placeholder:text-primary/30 font-semibold',
        'bg-transparent font-normal dark:text-slate-50',
        'placeholder:text-sm placeholder:font-medium dark:placeholder:text-slate-50/30',
      )}
      {...field}
      value={field.value}
      ref={textInputRef}
      onInput={handleInput}
    />
  );
}
