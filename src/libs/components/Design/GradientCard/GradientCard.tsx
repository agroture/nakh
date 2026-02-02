import { cn } from '@panel/utils';

interface Props {
  className?: string;
  children: React.ReactNode;
}

export function GradientCard({ className, children }: Props) {
  return (
    <div
      className={cn(
        'from-sail-200 to-sail-400 ltr:bg-linear-to-lb grid aspect-square size-10 place-content-center rounded-xl rtl:bg-linear-to-bl dark:from-slate-500 dark:to-slate-400 dark:text-slate-50',
        className,
      )}
    >
      {children}
    </div>
  );
}
