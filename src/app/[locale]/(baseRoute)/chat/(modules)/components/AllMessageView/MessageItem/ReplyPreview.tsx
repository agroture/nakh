import type { MessageItemDTO } from '@chat/generics';
import { getLanguageDirection } from '@panel/utils';
import { useLocale } from 'next-intl';

interface Props {
  selecteReply: MessageItemDTO;
}

export function ReplyPreview({ selecteReply: { sender, content } }: Props) {
  const locale = useLocale();

  return (
    <div
      dir={getLanguageDirection(locale)}
      className="bg-card/40 from-sail-50 to-sail-50/20 border-sail-400 flex flex-col justify-between overflow-hidden rounded-lg border-r-4 px-1 py-2 text-xs dark:border-r-slate-200 dark:bg-slate-300/20"
    >
      <p className="font-medium">{sender}</p>

      <p className="text-sail-900 w-full font-medium text-balance wrap-break-word dark:text-slate-50">
        {content.length > 16 ? content.slice(0, 16).concat('...') : content}
      </p>
    </div>
  );
}
