import { cn } from '@panel/utils';

import clsx from 'clsx';
import { ComponentProps } from 'react';

import { MobileDrawer } from '../../DrawerWrapper';
import type { MobileDrawerProps } from '../../DrawerWrapper/MobileDrawer/generics';
import { RowItem } from '../RowItem/RowItem';

interface DrawerRowItemProps {
  children: React.ReactNode;
  drawerProps: Omit<MobileDrawerProps, 'children'>;
  rowItemProps: Omit<ComponentProps<typeof RowItem>, 'tail'>;
}

export function DrawerRowItem({
  children,
  drawerProps,
  rowItemProps,
}: DrawerRowItemProps) {
  const { classNames, ...restProps } = rowItemProps;
  return (
    <RowItem
      {...restProps}
      classNames={{
        main: cn('text-sm', classNames?.main),
        tail: clsx('', ''),
        head: cn(''),
      }}
      tail={<MobileDrawer {...drawerProps}>{children}</MobileDrawer>}
    />
  );
}
