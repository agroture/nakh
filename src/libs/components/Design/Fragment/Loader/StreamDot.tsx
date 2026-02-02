interface Props {
  size?: number;
  color?: string;
  speed?: number;
}

export function StreamDot({
  size = 80,
  color = 'var(--color-card)',
  speed = 2.5,
}: Props) {
  const dotSize = Math.floor(size * 0.2);

  return (
    <div
      className="relative flex items-center justify-between"
      style={{
        width: size,
        height: dotSize,
      }}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <div
          key={index}
          className="animate-stream absolute rounded-full"
          style={
            {
              '--duration': speed,
              '--size': size,
              'animationDelay': `-${speed * 0.2 * index}s`,
              'top': `calc(50% - ${dotSize / 2}px)`,
              'left': `calc(0px - ${dotSize / 2}px)`,
              'width': dotSize,
              'height': dotSize,
              'backgroundColor': color,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
