import type { MouseEventHandler } from 'react';

interface Props {
  id: number;
  type: string;
  icon: React.ReactNode;
  innerText: string;
  onClick?: MouseEventHandler;
}

export function OptionItem({ id, type, icon, innerText, onClick }: Props) {
  return (
    <div
      data-id={id}
      data-type={type}
      className="text-secondary flex w-full cursor-pointer items-center justify-center gap-2 py-2.5 dark:text-slate-400"
      onClick={onClick}
    >
      {icon}
      <div className="w-full text-xs font-semibold">{innerText}</div>
    </div>
  );
}
