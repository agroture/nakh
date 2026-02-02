import { Icon } from '@panel/design';
import { File } from 'lucide-react';
import Image from 'next/image';

interface Props {
  url: string;
  fileName: string;
  isImage: boolean;
  onClick: () => void;
}

export function PreviewHead({ fileName, isImage, url, onClick }: Props) {
  return (
    <div
      className="group bg-sail-200 relative flex aspect-square size-12 items-center justify-center overflow-hidden rounded-xl dark:bg-slate-700"
      onClick={onClick}
    >
      {isImage ? (
        <Image
          width={50}
          height={50}
          draggable={false}
          src={url}
          alt={fileName}
          className="size-full object-cover object-center"
        />
      ) : (
        <File className="size-6 dark:text-slate-400" />
      )}
      <div className="bg-sail-200/90 absolute inset-0 flex size-full items-center justify-center opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100 dark:bg-slate-700/90">
        <Icon name="TrashSimple" />
      </div>
    </div>
  );
}
