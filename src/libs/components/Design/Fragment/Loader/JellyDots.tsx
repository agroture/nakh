interface Props {
  size?: number;
  color?: string;
  speed?: number;
}

export function JellyDots({ size = 80, color = 'var(--color-card)' }: Props) {
  const dotSize = Math.floor(size * 0.2);

  return (
    <>
      <div
        className="relative flex items-center justify-between"
        style={{
          width: size,
          height: dotSize,
          filter: 'url(#uib-jelly-ooze)',
        }}
      >
        {Array.from({ length: 5 }).map((_, index) => {
          return (
            <div
              key={index}
              className="animate-stream rounded-full"
              style={
                {
                  'position': 'absolute',
                  '--stream-size': size,
                  'animationDelay': `${2.6 * -0.2 * index}s`,
                  'top': `calc(50% - ${dotSize / 2}px)`,
                  'left': `calc(0px - ${dotSize / 2}px)`,
                  'width': dotSize,
                  'height': dotSize,
                  'backgroundColor': color,
                } as React.CSSProperties
              }
            />
          );
        })}
      </div>

      <svg width="0" height="0" className="absolute">
        <defs>
          <filter id="uib-jelly-ooze">
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation="3"
              result="blur-sm"
            />
            <feColorMatrix
              in="blur-sm"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="ooze"
            />
            <feBlend in="SourceGraphic" in2="ooze" />
          </filter>
        </defs>
      </svg>
    </>
  );
}
