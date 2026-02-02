import type { CraeteTopicForm } from '@createTopic/generics';
import { FormFieldItem, Icon, RowItem } from '@panel/design';
import { useTranslations } from 'next-intl';

interface Props {
  form: CraeteTopicForm;
}

export function TopicNameField({ form }: Props) {
  const t = useTranslations('createTopic.main.topicName');

  return (
    <div className="flex w-full flex-col items-start gap-3">
      <RowItem
        classNames={{
          main: 'py-0',
        }}
        head={{
          title: t('title'),
        }}
      />
      <FormFieldItem
        autoFocus={false}
        fieldName={'newName'}
        formControl={form.control}
        adornment={<Icon name="ChatText" size="lg" color="current" />}
        placeholder={t('placeholder')}
      />
    </div>
  );
}
