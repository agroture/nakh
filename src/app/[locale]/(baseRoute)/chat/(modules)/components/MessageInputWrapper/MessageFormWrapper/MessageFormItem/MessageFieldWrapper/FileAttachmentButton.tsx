import type { AttachmentPreview, MessageForm } from '@chat/generics';
import { syncFilesToForm } from '@chat/utils/syncFilesToForm';
import { Button, FormField } from '@panel/ui';
import { cn } from '@panel/utils';
import { Link } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

import { useRef, type Dispatch, type SetStateAction } from 'react';

interface Props {
  form: MessageForm;
  disabled: boolean;
  previews: AttachmentPreview[];
  setPreviews: Dispatch<SetStateAction<AttachmentPreview[]>>;
}

export function FileAttachmentButton({
  previews,
  form,
  disabled,
  setPreviews,
}: Props) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const onFilesSelected = (fileList: FileList | null) => {
    if (!fileList) return;

    const nextFiles = [...previews.map(p => p.file), ...Array.from(fileList)];

    const nextPreviews = nextFiles.map(file => ({
      id: uuidv4(),
      file,
      url: URL.createObjectURL(file),
      isImage: file.type.startsWith('image/'),
    }));

    setPreviews(nextPreviews);
    syncFilesToForm(form, nextFiles);
  };

  return (
    <>
      <FormField
        name="files"
        control={form.control}
        render={({ field }) => (
          <input
            type="file"
            multiple
            hidden
            ref={el => {
              field.ref(el);
              fileInputRef.current = el;
            }}
            onChange={e => onFilesSelected(e.target.files)}
          />
        )}
      />

      <Button
        type="button"
        variant={'default'}
        disabled={disabled}
        className={cn(
          'group bg-sail-200 aspect-square size-10 cursor-pointer rounded-full',
          'text-sail-800 transition-colors transition-none duration-300 ease-out',
          disabled && 'cursor-not-allowed bg-gray-300 text-gray-700',
        )}
        onClick={() => fileInputRef.current?.click()}
      >
        <Link />
      </Button>
    </>
  );
}
