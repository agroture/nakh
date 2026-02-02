import { AnimatedCheckbox, Label, RadioGroupItem } from '@panel/ui';
import { cn, localizeDigits } from '@panel/utils';
import { useLocale } from 'next-intl';

interface Props {
  id: string;
  name: string;
  checked: boolean;
}

export function TopicRadioItem({ checked, id, name }: Props) {
  const locale = useLocale();

  return (
    <div className="relative last:group-data-[even=true]:col-span-2">
      <RadioGroupItem value={id} id={id + name} className="peer sr-only" />
      <Label
        htmlFor={id + name}
        className={cn(
          'border-sail-500 bg-background flex w-full cursor-pointer items-center gap-4 rounded-xl border py-3 ps-4',
          checked && 'bg-sail-200',
        )}
      >
        <AnimatedCheckbox
          checked={checked}
          className="stroke-sail-700 size-5"
        />
        <div className="text-xs font-medium sm:text-sm">
          {localizeDigits(locale, name)}
        </div>
      </Label>
    </div>
  );
}
