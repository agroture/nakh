import { TopicNameLength } from '@createTopic/generics';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { z } from 'zod';

import { useForm } from 'react-hook-form';

export function useCreateTopicForm() {
  const t = useTranslations('createTopic.main.topicName');

  const passwordFormSchema = z.object({
    newName: z
      .string({ message: t('required') })
      .trim()
      .min(TopicNameLength.MIN, {
        message: t('min', {
          min: TopicNameLength.MIN,
        }),
      })
      .max(TopicNameLength.MAX, {
        message: t('max', {
          max: TopicNameLength.MAX,
        }),
      }),
  });

  const form = useForm({
    resolver: zodResolver(passwordFormSchema),
    defaultValues: {
      newName: '',
    },
  });

  return { form };
}
