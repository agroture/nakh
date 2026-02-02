import { Drawer } from '@panel/ui';

import { ComponentProps } from 'react';

export type BaseDrawerProps = Omit<
  ComponentProps<typeof Drawer>,
  'open' | 'onClose' | 'children' | 'fadeFromIndex'
>;

interface StyleProps {
  trigger?: string;
  drawerContent?: string;
}

export interface MobileDrawerProps extends BaseDrawerProps {
  disabled?: boolean;
  shouldExpand?: boolean;
  title?: string;
  trigger?: React.ReactNode;
  children: React.ReactNode;
  drawerQuery: {
    key: string;
    value?: string;
  };
  classNames?: StyleProps;
  onTrigger?: () => void;
  onClose?: () => void;
  onConfirm?: () => void;
}
