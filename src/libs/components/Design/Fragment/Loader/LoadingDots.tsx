import { cn } from '@panel/utils';

interface Props {
  color?: string;
  dotSize?: number;
  className?: string;
  containerSize?: number;
}

export function LoadingDots({
  className,
  dotSize = 8,
  containerSize = 40,
  color = 'var(--color-brand-500)',
}: Props) {
  return (
    <div
      style={{
        width: containerSize,
        height: containerSize,
      }}
      className="animate-smooth-rotate relative flex items-center justify-start"
    >
      {[...Array(6)].map((_, index) => (
        <div
          key={index}
          className={`animate-rotate-dot absolute top-0 left-0 flex h-full w-full items-start justify-center`}
          style={{ animationDelay: `${-0.1 * index}s` }}
        >
          <div
            style={{
              width: dotSize,
              height: dotSize,
              backgroundColor: color,
            }}
            className={cn('rounded-full', className)}
          ></div>
        </div>
      ))}
    </div>
  );
}
