import { FormMessage } from '@panel/ui';

import { ControllerFieldState } from 'react-hook-form';

interface Props {
  fieldState: ControllerFieldState;
}

export function FieldError({ fieldState }: Props) {
  return (
    fieldState.invalid && (
      <div className="animate-shake flex w-full items-center gap-2 ps-1 delay-75">
        <div className="bg-destructive size-1.5 min-h-1.5 min-w-1.5 animate-pulse rounded-full" />
        <FormMessage className="text-xs font-semibold" />
      </div>
    )
  );
}
