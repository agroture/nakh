import type { ComponentProps } from 'react';

interface Props extends ComponentProps<'svg'> {}

export function ClockDoutoneIcon(props: Props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      {...props}
    >
      <circle opacity="0.4" cx="12" cy="12" r="10" fill="currentColor"></circle>
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="1.5"
      ></circle>
      <path
        d="M9.5 9.5L12.9999 12.9996M16 8L11 13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      ></path>
    </svg>
  );
}
