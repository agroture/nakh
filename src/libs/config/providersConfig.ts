import {
  ErrorMessage,
  ForbiddenError,
  Language,
  UnauthorizedError,
  UnexpectedError,
} from '@panel/types';
import { getLanguageDirection } from '@panel/utils';
import { QueryClient } from '@tanstack/react-query';

import { DefaultToastOptions } from 'react-hot-toast';

function throwErrorFilter(error: Error) {
  return (
    error instanceof UnauthorizedError ||
    error instanceof ForbiddenError ||
    error instanceof UnexpectedError
  );
}

export function getQueryClientConfig() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        throwOnError: throwErrorFilter,
        retry: (_, error): boolean => {
          if (
            error.message == ErrorMessage.UNAUTHORIZED ||
            error.message == ErrorMessage.FORBIDDEN
          )
            return false;

          return true;
        },
      },
      mutations: {
        throwOnError: throwErrorFilter,
      },
    },
  });
}

export function getToasterConfig(lang: Language): DefaultToastOptions {
  return {
    error: {
      className:
        'text-destructive! font-semibold! border-destructive! dark:bg-slate-800!',
    },
    success: {
      className:
        'text-brand-700!  font-semibold! border-brand-500! dark:bg-slate-800!',
    },
    style: {
      fontSize: '13px',
      border: '1px dashed',
      padding: '6px 10px 6px 6px',
      borderRadius: '12px',
      fontWeight: 'semiBold',
      backgroundColor: 'hsl(var(--background))',
      color: 'hsl(var(--card-foreground))',
      direction: getLanguageDirection(lang),
    },
  };
}
