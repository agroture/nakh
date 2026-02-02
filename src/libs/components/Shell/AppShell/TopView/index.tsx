'use client';

import type { TransformBackIcon } from '../generics';
import { NavBar } from './NavBar';

interface Props {
  hasPrevPath?: boolean;
  navIcon?: React.ReactNode;
  navTitle?: React.ReactNode;
  transformBackIcon?: TransformBackIcon;
}

export default function TopView({
  navIcon,
  navTitle,
  transformBackIcon,
  hasPrevPath = true,
}: Props) {
  return (
    <NavBar
      title={navTitle}
      navIcon={navIcon}
      hasPrevPath={hasPrevPath}
      transformBackIcon={transformBackIcon}
    />
  );
}
