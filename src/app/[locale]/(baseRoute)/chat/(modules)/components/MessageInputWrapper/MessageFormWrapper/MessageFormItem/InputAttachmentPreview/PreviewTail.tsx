import { formatBytes } from '@panel/utils';

interface Props {
  fileName: string;
  size: number;
}

export function PreviewTail({ fileName, size }: Props) {
  return (
    <div className="flex flex-col items-start text-xs">
      <p className="text-sm font-semibold">
        {fileName.length > 14 ? fileName.slice(0, 14).concat('...') : fileName}
      </p>
      <p
        dir="ltr"
        className="text-secondary font-mono text-xs dark:text-slate-400"
      >
        {formatBytes(size)}
      </p>
    </div>
  );
}
