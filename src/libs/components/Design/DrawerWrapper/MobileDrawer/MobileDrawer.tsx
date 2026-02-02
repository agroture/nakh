import { useDrawerRouter } from '@panel/hooks';
import { Drawer, DrawerTitle } from '@panel/ui';
import * as VisuallyHidden from '@radix-ui/react-visually-hidden';

import { useState } from 'react';

import { MobileDrawerTrigger } from './DrawerTrigger';
import { MobileDrawerContent } from './MobileDrawerContent';
import type { MobileDrawerProps } from './generics';

export function MobileDrawer({
  title,
  trigger,
  children,
  shouldExpand = false,
  drawerQuery,
  classNames,
  disabled = false,
  onClose,
  onTrigger,
  onConfirm,
  ...restProps
}: MobileDrawerProps) {
  const [isPointerDown, setIsPointerDown] = useState(false);
  const { key, value } = drawerQuery;
  const { pushQuery, isDrawerOpen, router } = useDrawerRouter();

  const handleAction = (callback?: () => void) => {
    if (isPointerDown || disabled) return;
    setIsPointerDown(true);
    callback?.();
    setTimeout(() => setIsPointerDown(false), 300);
  };

  const handleTrigger = () => {
    if (disabled) return;
    onTrigger?.();
    pushQuery(key, value);
  };

  return (
    <Drawer
      autoFocus
      noBodyStyles
      disablePreventScroll
      shouldScaleBackground={true}
      repositionInputs={false}
      preventScrollRestoration={false}
      {...restProps}
      open={isDrawerOpen(key, value)}
      dismissible={disabled ? false : (restProps.dismissible ?? false)}
    >
      <VisuallyHidden.Root>
        <DrawerTitle>{title ?? ''}</DrawerTitle>
      </VisuallyHidden.Root>
      <MobileDrawerTrigger
        trigger={trigger}
        disabled={disabled}
        className={classNames?.trigger}
        onTrigger={handleTrigger}
      />
      <MobileDrawerContent
        title={title}
        shouldExpand={shouldExpand}
        className={classNames?.drawerContent}
        onClose={() => {
          handleAction(onClose);
          if (!disabled) router.back();
        }}
        onConfirm={onConfirm ? () => handleAction(onConfirm) : undefined}
      >
        {children}
      </MobileDrawerContent>
    </Drawer>
  );
}
