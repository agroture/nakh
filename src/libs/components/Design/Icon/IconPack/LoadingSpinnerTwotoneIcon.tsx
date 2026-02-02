import type { ComponentProps } from 'react';

interface Props extends ComponentProps<'svg'> {}

export function LoadingSpinnerTwotoneIcon(props: Props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      {...props}
    >
      <path
        d="M12 3V6"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <path
        opacity={0.4}
        d="M12 18V21"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <path
        opacity={0.4}
        d="M21 12L18 12"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <path
        d="M6 12L3 12"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <path
        opacity={0.4}
        d="M18.3635 5.63672L16.2422 7.75804"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <path
        d="M7.75804 16.2422L5.63672 18.3635"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <path
        opacity={0.4}
        d="M18.3635 18.3635L16.2422 16.2422"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <path
        d="M7.75804 7.75804L5.63672 5.63672"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </svg>
  );
}
