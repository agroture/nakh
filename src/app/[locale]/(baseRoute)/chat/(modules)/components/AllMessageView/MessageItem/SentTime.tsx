interface Props {
  timestamp: number;
}

export function SentTime({ timestamp }: Props) {
  const chatDate = new Date(timestamp);

  return (
    <div
      dir="ltr"
      className="text-sail-800 flex w-full items-center gap-4 font-mono text-[0.7rem] font-normal tabular-nums dark:text-slate-400"
    >
      {`${chatDate.toLocaleString('en', { hour: '2-digit', minute: '2-digit' })}`}
    </div>
  );
}
