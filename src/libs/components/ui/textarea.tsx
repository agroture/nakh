import { cn } from '@panel/utils';

import * as React from 'react';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        rows={1}
        className={cn(
          'bg-background placeholder:text-primary flex h-full min-h-full w-full resize-y overflow-auto rounded-md px-3 py-2 text-sm font-normal ring-transparent outline-transparent placeholder:text-base focus-within:ring-0 focus-within:outline-hidden focus:ring-transparent active:outline-hidden disabled:cursor-not-allowed disabled:resize-none disabled:border-0 disabled:opacity-50',
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Textarea.displayName = 'Textarea';

export { Textarea };
