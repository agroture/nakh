import { BottomFloatedButton } from '@panel/design';
import { useTranslations } from 'next-intl';

interface Props {
  isPending: boolean;
  onClick: () => void;
}

export function SubmitButton({ isPending, onClick }: Props) {
  const t = useTranslations('deleteTopic.main');

  return (
    <BottomFloatedButton
      iconName="Check"
      hasBackground={true}
      isPending={isPending}
      type="submit"
      onClick={onClick}
    >
      <p className="font-semibold">{t('submit')}</p>
    </BottomFloatedButton>
  );
}
