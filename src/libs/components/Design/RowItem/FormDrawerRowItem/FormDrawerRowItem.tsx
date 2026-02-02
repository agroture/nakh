import { ComponentProps } from 'react';

import type { MobileDrawerProps } from '../../DrawerWrapper';
import { FormWrapper, type FormWrapperProps } from '../../Form';
import { DrawerRowItem } from '../DrawerRowItem';
import { RowItem } from '../RowItem';

interface Props {
  children: React.ReactNode;
  drawerProps: Omit<MobileDrawerProps, 'children'>;
  rowItemProps: Omit<ComponentProps<typeof RowItem>, 'tail'>;
  formWrapperProps: Omit<FormWrapperProps<any>, 'children'> & {
    form: any;
  };
}

export function FormDrawerRowItem({
  children,
  drawerProps,
  rowItemProps,
  formWrapperProps,
}: Props) {
  return (
    <DrawerRowItem
      drawerProps={drawerProps as MobileDrawerProps}
      rowItemProps={rowItemProps}
    >
      <FormWrapper {...formWrapperProps}>{children}</FormWrapper>
    </DrawerRowItem>
  );
}
