import { useRouter } from '@i18n/navigation';
import { Icon } from '@panel/design';

import type { TransformBackIcon } from '../../../generics';

interface Props {
  transformBackIcon?: TransformBackIcon;
}

export function BackButton({ transformBackIcon }: Props) {
  const router = useRouter();

  function handleClick() {
    if (transformBackIcon?.isTransformed) transformBackIcon.transformedAction();
    else router.back();
  }

  return (
    <button
      onClick={handleClick}
      className="flex h-full min-w-12 cursor-pointer items-center justify-center ps-2"
    >
      {transformBackIcon?.isTransformed ? (
        transformBackIcon.transformedIcon
      ) : (
        <Icon name="CaretLeft" size={'lg'} className="rtl:rotate-180" />
      )}
    </button>
  );
}
