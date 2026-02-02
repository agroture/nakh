import { useCallback, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';

export function useToggle(defaultValue?: boolean): {
  toggleValue: boolean;
  toggle: () => void;
  setToggleValue: Dispatch<SetStateAction<boolean>>;
} {
  const [toggleValue, setToggleValue] = useState(!!defaultValue);

  const toggle = useCallback(() => {
    setToggleValue(x => !x);
  }, []);

  return { toggleValue, toggle, setToggleValue };
}
