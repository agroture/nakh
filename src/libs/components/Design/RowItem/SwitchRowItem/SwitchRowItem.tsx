import { Switch } from '@panel/ui';

import type { ComponentProps } from 'react';

import { RowItem } from '../RowItem/RowItem';

interface Props {
  rowItemProps: Omit<ComponentProps<typeof RowItem>, 'tail'>;
  switchProps: {
    isToggled: boolean;
    onCheckedChange: (value: boolean) => void;
  };
}

export function SwitchRowItem({ switchProps, rowItemProps }: Props) {
  const { classNames, ...restProps } = rowItemProps;

  return (
    <RowItem
      {...restProps}
      classNames={{
        ...classNames,
        head: 'font-bold',
      }}
      tail={
        <Switch
          checked={switchProps.isToggled}
          onCheckedChange={switchProps.onCheckedChange}
        />
      }
    />
  );
}
