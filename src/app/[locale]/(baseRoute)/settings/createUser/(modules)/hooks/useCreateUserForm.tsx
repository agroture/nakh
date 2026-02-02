import { AuthNameLength, UserNameLength } from '@createUser/generics';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { z } from 'zod';

import { useForm } from 'react-hook-form';

export function useCreateUserForm() {
  const t = useTranslations('createUser.main');

  const createUserSchema = z.object({
    authKey: z
      .string({ message: t('authKey.required') })
      .trim()
      .min(AuthNameLength.MIN, {
        message: t('authKey.min', {
          min: AuthNameLength.MIN,
        }),
      })
      .max(AuthNameLength.MAX, {
        message: t('authKey.max', {
          max: AuthNameLength.MAX,
        }),
      }),
    name: z
      .string({ message: t('name.required') })
      .trim()
      .min(UserNameLength.MIN, {
        message: t('name.min', {
          min: UserNameLength.MIN,
        }),
      })
      .max(UserNameLength.MAX, {
        message: t('name.max', {
          max: UserNameLength.MAX,
        }),
      }),
  });

  const form = useForm({
    resolver: zodResolver(createUserSchema),
    defaultValues: {
      authKey: '',
      name: '',
    },
  });

  return { form };
}
