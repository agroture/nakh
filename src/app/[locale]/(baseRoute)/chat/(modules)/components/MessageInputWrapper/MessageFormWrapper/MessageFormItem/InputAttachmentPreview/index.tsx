import type { AttachmentPreview, MessageForm } from '@chat/generics';
import { syncFilesToForm } from '@chat/utils/syncFilesToForm';

import type { Dispatch, SetStateAction } from 'react';

import { PreviewHead } from './PreviewHead';
import { PreviewTail } from './PreviewTail';

interface Props {
  form: MessageForm;
  previews: AttachmentPreview[];
  setPreviews: Dispatch<SetStateAction<AttachmentPreview[]>>;
}

export function InputAttachmentPreview({ form, previews, setPreviews }: Props) {
  return (
    <div className="w-full overflow-x-scroll mask-l-from-90%">
      <div className="relative flex min-w-screen items-center gap-2 divide-x overflow-x-scroll *:pe-2 dark:divide-slate-700">
        {previews.map(({ isImage, id, url, file }, index) => {
          return (
            <div
              key={`inputfile-${index}`}
              className="flex items-center justify-center gap-1"
            >
              <PreviewHead
                url={url}
                fileName={file.name}
                isImage={isImage}
                onClick={() => {
                  URL.revokeObjectURL(url);
                  const next = previews.filter(x => x.id !== id);
                  setPreviews(next);
                  syncFilesToForm(
                    form,
                    next.map(x => x.file),
                  );
                }}
              />
              <PreviewTail fileName={file.name} size={file.size} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
