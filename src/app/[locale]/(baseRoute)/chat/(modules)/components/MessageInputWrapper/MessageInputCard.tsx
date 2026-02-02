import { Card } from '@panel/ui';

import { RefObject, useEffect } from 'react';

interface Props {
  children: React.ReactNode;
  textInputRef: RefObject<HTMLTextAreaElement | null>;
}

export function MessageInputCard({ children, textInputRef }: Props) {
  useEffect(() => {
    const controller = new AbortController();

    textInputRef.current?.addEventListener(
      'focus',
      () => {
        setTimeout(() => {
          window.scrollTo({
            behavior: 'instant',
            top: document.documentElement.scrollHeight,
          });
          // document.documentElement.style.y = '500px';
        }, 100);
      },
      { signal: controller.signal },
    );

    return () => controller.abort();
  }, []);

  return (
    <Card
      dir="rtl"
      className="size-full overflow-hidden rounded-none rounded-t-3xl border-0 border-t px-3 pt-2 pb-3"
    >
      {children}
    </Card>
  );
}
