import type { TransformBackIcon } from '../../generics';
import NavbarItems from './NavbarItems';

interface Props {
  isScroll?: boolean;
  pageTitle?: string;
  hasPrevPath?: boolean;
  title?: React.ReactNode;
  navIcon?: React.ReactNode;
  transformBackIcon?: TransformBackIcon;
}

export function NavBar({
  title,
  navIcon,
  hasPrevPath = false,
  transformBackIcon,
}: Props) {
  const shouldRenderNav = navIcon || hasPrevPath || title;

  if (!shouldRenderNav) return null;
  return (
    <div className="bg-background sticky top-0 z-50 mx-auto flex w-full max-w-md border-b dark:border-b-slate-600 dark:bg-slate-800">
      <NavbarItems
        title={title}
        navIcon={navIcon}
        hasPrevPath={hasPrevPath}
        transformBackIcon={transformBackIcon}
      />
    </div>
  );
}
