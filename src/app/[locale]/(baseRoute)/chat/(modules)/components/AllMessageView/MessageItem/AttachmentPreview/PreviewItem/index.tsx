import type { MessageAttachmentDTO } from '@chat/generics';
import { downloadFile } from '@chat/utils';
import { Icon } from '@panel/design';
import { cn } from '@panel/utils';
import Image from 'next/image';

import { PreviewDetail } from './PreviewDetail';

interface Props {
  isImage: boolean;
  attachment: MessageAttachmentDTO[number];
}

export function PreviewItem({ isImage, attachment }: Props) {
  const { id, size, createdAt, originalName } = attachment;

  return (
    <div
      className={cn(
        'flex h-fit w-full items-center justify-between gap-2',
        isImage && 'flex-col',
      )}
    >
      <div
        onClick={() => downloadFile(`/api/attachments/${id}`, originalName)}
        className={cn(
          'bg-sail-300 flex aspect-square size-12 cursor-pointer items-center justify-center rounded-full dark:bg-slate-700',
          isImage && 'size-52 rounded-lg',
        )}
      >
        {isImage ? (
          <Image
            src={`/api/attachments/${id}`}
            alt={originalName}
            width={200}
            height={200}
            placeholder="blur"
            blurDataURL="/img/images.jpeg"
            className="size-full rounded-lg object-cover"
          />
        ) : (
          <Icon name="ArrowUp" className="rotate-180" />
        )}
      </div>

      <PreviewDetail
        size={size}
        createdAt={createdAt}
        originalName={originalName}
      />
    </div>
  );
}
