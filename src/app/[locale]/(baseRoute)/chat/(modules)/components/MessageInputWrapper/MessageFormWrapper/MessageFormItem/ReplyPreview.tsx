import type { MessageItemDTO } from '@chat/generics';
import { Icon } from '@panel/design';
import { Card } from '@panel/ui';
import { cn, getLanguageDirection } from '@panel/utils';
import { useLocale } from 'next-intl';

interface Props {
  selectedMessage: MessageItemDTO;
  onRemoveSelectedMessage: () => void;
}

export function ReplyPreview({
  selectedMessage: { sender, content },
  onRemoveSelectedMessage,
}: Props) {
  const locale = useLocale();

  return (
    <div className="flex w-full items-center justify-between">
      <Card
        dir={getLanguageDirection(locale)}
        className={cn(
          'flex w-full flex-col font-light',
          'text-sail-800 border-s-sail-400 w-full gap-1.5 rounded-none border-0 border-s-2 py-1 ps-2 text-sm text-pretty dark:border-s-slate-200',
        )}
      >
        <div className="flex items-center">
          <div className="flex items-center gap-0.5">
            <p className="text-xs font-bold">{sender}</p>
          </div>
        </div>

        <p className="text-secondary w-full text-xs font-medium text-balance wrap-break-word dark:text-slate-400">
          {content.length > 20 ? content.slice(0, 40).concat('...') : content}
        </p>
      </Card>
      <div
        className="flex aspect-square size-10 cursor-pointer flex-col items-center justify-center rounded-full"
        onClick={() => {
          onRemoveSelectedMessage();
        }}
      >
        <Icon name="X" className="size-5" />
      </div>
    </div>
  );
}
