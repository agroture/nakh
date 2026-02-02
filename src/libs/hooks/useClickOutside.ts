import { useEffect } from 'react';

type UseClickOutsideOptions = {
  onClickOutside: () => void;
};

export function useClickOutside(
  ref: React.RefObject<HTMLElement | null>,
  options: UseClickOutsideOptions,
) {
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref?.current && !ref?.current.contains(event.target as Node)) {
        options.onClickOutside();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [ref, options]);
}
