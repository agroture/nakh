import { Dispatch, SetStateAction } from 'react';

import { Icon } from '../../Icon';

interface Props {
  isFieldVisible: boolean;
  setIsFieldVisible?: Dispatch<SetStateAction<boolean>>;
}

export function PrivateModeIcon({ isFieldVisible, setIsFieldVisible }: Props) {
  return (
    <div
      className="text-primary/40 absolute start-2 top-1/2 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center dark:text-slate-50/50 dark:group-focus-within:text-slate-50/50"
      onClick={() => {
        if (setIsFieldVisible == undefined) return;
        setIsFieldVisible(prevState => !prevState);
      }}
    >
      {isFieldVisible ? (
        <Icon name="Eye" color="current" />
      ) : (
        <Icon name="EyeClosed" color="current" />
      )}
    </div>
  );
}
