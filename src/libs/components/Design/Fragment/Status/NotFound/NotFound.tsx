interface Props {
  icon?: React.ReactNode;
  innerText: React.ReactNode;
}

export function NotFound({ innerText, icon }: Props) {
  return (
    <div className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2">
      {icon}
      <p className="text-secondary max-w-40 text-center text-xs font-medium text-balance dark:text-slate-500">
        {innerText}
      </p>
    </div>
  );
}
