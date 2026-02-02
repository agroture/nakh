import { cn } from '@panel/utils';

interface Props {
  touched: boolean;
  isNumberInput: boolean;
  adornment?: React.ReactNode;
}

export function InputAdornment({ touched, adornment, isNumberInput }: Props) {
  return (
    !!adornment && (
      <div
        className={cn(
          'text-primary/40 group-focus-within:text-primary font-mono-secondary absolute end-3 top-1/2 -translate-y-1/2 antialiased transition-colors dark:text-slate-50/50 dark:group-focus-within:text-slate-50/50',
          touched && 'text-secondary dark:text-slate-50',
          isNumberInput && 'start-4',
        )}
      >
        {adornment}
      </div>
    )
  );
}
