import { BottomFloatedButton } from '@panel/design';
import { useTranslations } from 'next-intl';

interface Props {
  isPending: boolean;
}

export function SubmitButton({ isPending }: Props) {
  const t = useTranslations('createTopic.main');

  return (
    <BottomFloatedButton
      iconName="Check"
      hasBackground={true}
      isPending={isPending}
      type="submit"
    >
      <p className="font-semibold">{t('submit')}</p>
    </BottomFloatedButton>
  );
}
