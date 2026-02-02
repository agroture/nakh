import { formatBytes } from '@panel/utils';

interface Props {
  originalName: string;
  size: number;
  createdAt: number;
}

export function PreviewDetail({ createdAt, originalName, size }: Props) {
  return (
    <div className="flex w-full flex-col text-start">
      <div className="flex flex-col items-start">
        <p className="text-xs font-semibold text-pretty dark:text-slate-50">
          {originalName.length > 20
            ? originalName.slice(0, 20).concat('...')
            : originalName}
        </p>
        <p
          dir="ltr"
          className="text-sail-900/50 font-mono text-xs font-semibold dark:text-slate-400"
        >
          {formatBytes(size)}
        </p>
      </div>

      <div
        dir="ltr"
        className="text-sail-800 flex w-full items-center gap-4 font-mono text-xs font-medium tabular-nums dark:text-slate-400"
      >
        {`${new Date(createdAt).toLocaleString('en', { hour: '2-digit', minute: '2-digit' })}`}
      </div>
    </div>
  );
}
