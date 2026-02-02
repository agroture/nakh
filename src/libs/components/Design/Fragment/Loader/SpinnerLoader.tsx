interface Props {
  size?: number; // in px
  color?: string;
  speed?: number; // in seconds
  bgOpacity?: number; // between 0 and 1
}

export function SpinnerLoader({
  size = 40,
  color = 'black',
  bgOpacity = 0.1,
}: Props) {
  const strokeWidth = 5;
  const radius = 17.5;

  const containerStyle: React.CSSProperties = {
    height: `${size}px`,
    width: `${size}px`,
    transformOrigin: 'center',
    overflow: 'visible',
  };

  const sharedCircleProps = {
    cx: 20,
    cy: 20,
    r: radius,
    pathLength: 100,
    strokeWidth,
    fill: 'none',
  };

  return (
    <svg
      viewBox="0 0 40 40"
      style={containerStyle}
      className="animate-spin will-change-transform"
    >
      <circle
        {...sharedCircleProps}
        stroke={color}
        style={{ opacity: bgOpacity, transition: 'stroke 0.5s ease' }}
      />
      <circle
        {...sharedCircleProps}
        stroke={color}
        strokeDasharray="25, 75"
        strokeDashoffset={0}
        strokeLinecap="round"
        style={{
          transition: 'stroke 0.5s ease',
        }}
      />
    </svg>
  );
}
