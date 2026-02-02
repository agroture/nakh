import { cn } from '@panel/utils';

interface Props {
  size?: number;
  stroke?: number;
  className?: string;
}

export function LineLoader({ size = 20, stroke = 1, className }: Props) {
  const lines = Array.from({ length: 12 });

  return (
    <div
      className="relative flex items-center justify-center"
      style={{
        height: `${size}px`,
        width: `${size}px`,
      }}
    >
      {lines.map((_, index) => (
        <div
          key={index}
          className="absolute flex items-start"
          style={{
            height: '100%',
            width: `${stroke}px`,
            transform: `rotate(${(360 / 12) * index}deg)`,
          }}
        >
          <div
            className={cn(
              'animate-pulse-scale bg-secondary w-full rounded',
              className,
            )}
            style={{
              height: '22%',
              animationDelay: `calc(1s / -12 * ${index + 1})`,
              transformOrigin: 'center bottom',
            }}
          />
        </div>
      ))}
    </div>
  );
}
