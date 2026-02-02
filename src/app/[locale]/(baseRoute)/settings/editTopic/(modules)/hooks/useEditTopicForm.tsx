import { TopicNameLength } from '@createTopic/generics';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { z } from 'zod';

import { useForm } from 'react-hook-form';

export function useEditTopicForm() {
  const t = useTranslations('editTopic.main');

  const passwordFormSchema = z.object({
    topicId: z.number({ message: '' }),
    newName: z
      .string({ message: t('name.required') })
      .trim()
      .min(TopicNameLength.MIN, {
        message: t('name.min', {
          min: TopicNameLength.MIN,
        }),
      })
      .max(TopicNameLength.MAX, {
        message: t('name.max', {
          max: TopicNameLength.MAX,
        }),
      }),
  });

  const form = useForm({
    resolver: zodResolver(passwordFormSchema),
    defaultValues: {
      topicId: 0,
      newName: '',
    },
  });

  return { form };
}
