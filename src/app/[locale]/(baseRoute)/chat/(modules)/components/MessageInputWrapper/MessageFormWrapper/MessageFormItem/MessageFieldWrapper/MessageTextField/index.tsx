import type { MessageForm } from '@chat/generics';
import { FormControl, FormField, FormItem } from '@panel/ui';

import type { RefObject } from 'react';

import { MessageTextarea } from './MessageTextarea';

interface Props {
  form: MessageForm;
  textInputRef: RefObject<HTMLTextAreaElement | null>;
}

export function MessageTextField({ form, textInputRef }: Props) {
  return (
    <FormField
      name="content"
      control={form.control}
      render={({ field }) => (
        <FormItem className="size-full flex-1">
          <FormControl>
            <MessageTextarea field={field} textInputRef={textInputRef} />
          </FormControl>
        </FormItem>
      )}
    />
  );
}
