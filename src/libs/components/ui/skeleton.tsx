import { cn } from '@panel/utils';

export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('bg-border animate-pulse rounded-xl', className)}
      {...props}
    />
  );
}
