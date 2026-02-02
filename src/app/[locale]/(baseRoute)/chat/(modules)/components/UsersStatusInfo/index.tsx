'use client';

import { useAllUsersStatus } from '@chat/services';
import { Icon } from '@panel/design';
import { useClickOutside } from '@panel/hooks';
import { cn } from '@panel/utils';

import { useRef, useState } from 'react';

import { UserStatusItem } from './UserStatusItem';

export function UserStatusInfo() {
  const [showStatus, setShowStatus] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  useClickOutside(modalRef, {
    onClickOutside: () => {
      setShowStatus(false);
    },
  });

  const { data } = useAllUsersStatus();

  return (
    <div className="">
      <div
        className="relative grid place-content-center px-1"
        onClick={() => {
          if (showStatus == true) return;
          setShowStatus(prevState => !prevState);
        }}
      >
        <Icon name="UserMultiple" size={'lg'} />
      </div>

      {data != undefined && (
        <div
          ref={modalRef}
          className={cn(
            'flex origin-left scale-0 items-center justify-center gap-4 divide-y overflow-hidden opacity-0 blur-[1px] transition-all *:pb-4 dark:divide-slate-600',
            'bg-background fixed top-14 left-6 z-20 w-70 -translate-x-20 -translate-y-10 skew-20 flex-col px-2 py-4 drop-shadow-2xl duration-300 ease-out dark:bg-slate-700',
            showStatus &&
              'translate-x-0 translate-y-0 scale-100 skew-0 rounded-2xl opacity-100 blur-none',
          )}
        >
          {data.map((userStatus, index) => {
            return <UserStatusItem key={index} userStatus={userStatus} />;
          })}
        </div>
      )}
    </div>
  );
}
