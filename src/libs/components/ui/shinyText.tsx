import { cn } from '@panel/utils';

interface Props {
  className?: string;
  shimmerWidth?: number;
  children: React.ReactNode;
}

export function AnimatedShinyText({
  children,
  className,
  shimmerWidth = 100,
}: Props) {
  return (
    <p
      style={
        {
          '--shimmer-width': `${shimmerWidth}px`,
        } as React.CSSProperties
      }
      className={cn(
        'text-ui-accent-yellow/80 mx-auto max-w-md',
        'animate-shimmer [background-size:var(--shimmer-width)_100%] bg-clip-text [background-position:0_0] bg-no-repeat [transition:background-position_1s_cubic-bezier(.6,.6,0,1)_infinite]',
        'bg-linear-to-r from-transparent via-yellow-900 via-50% to-transparent',
        className,
      )}
    >
      {children}
    </p>
  );
}
