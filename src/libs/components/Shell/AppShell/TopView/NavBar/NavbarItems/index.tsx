import type { TransformBackIcon } from '../../../generics';
import { BackButton } from './BackButton';
import NavIcons from './NavIcons';
import NavTitle from './NavTitle';

interface Props {
  isScroll?: boolean;
  pageTitle?: string;
  hasPrevPath?: boolean;
  title?: React.ReactNode;
  navIcon?: React.ReactNode;
  transformBackIcon?: TransformBackIcon;
}

export default function NavbarItems({
  title,
  navIcon,
  hasPrevPath,
  transformBackIcon,
}: Props) {
  return (
    <nav className="z-20 mx-auto flex h-16 w-full transform-gpu items-center justify-between">
      {hasPrevPath && (
        <div className="flex h-full items-center gap-1">
          <BackButton transformBackIcon={transformBackIcon} />
        </div>
      )}
      <NavTitle content={title} hasPrevPath={hasPrevPath} />
      <NavIcons InnerIcons={navIcon} />
    </nav>
  );
}
