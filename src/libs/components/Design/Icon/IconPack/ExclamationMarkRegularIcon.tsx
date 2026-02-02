import type { ComponentProps } from 'react';

interface Props extends ComponentProps<'svg'> {}

export function ExclamationMarkRegularIcon(props: Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" {...props}>
      <rect width={256} height={256} fill="none" />
      <circle cx={128} cy={200} r={16} />
      <line
        x1={128}
        y1={48}
        x2={128}
        y2={152}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={16}
      />
    </svg>
  );
}
