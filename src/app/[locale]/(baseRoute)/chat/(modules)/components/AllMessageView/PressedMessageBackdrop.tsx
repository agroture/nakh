import { cn } from '@panel/utils';

interface Props {
  pressedMessage: number | null;
  onClick: () => void;
}

export function PressedMessageBackdrop({ pressedMessage, onClick }: Props) {
  return (
    <div
      className={cn(
        'hidden bg-slate-800/70',
        pressedMessage != undefined &&
          'fixed inset-0 top-0 right-0 left-1/2 z-20 block min-h-screen w-screen max-w-md -translate-x-1/2 cursor-pointer opacity-100 backdrop-blur-xs transition-opacity',
      )}
      onClick={onClick}
    ></div>
  );
}
