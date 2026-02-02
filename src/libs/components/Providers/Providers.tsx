import { ToastProvider } from '@panel/context';
import { NextIntlClientProvider } from 'next-intl';
import { ThemeProvider } from 'next-themes';

import QueryProvider from './QueryProvider';

interface Props {
  children: React.ReactNode;
}

export function Providers({ children }: Props) {
  return (
    <NextIntlClientProvider>
      <ToastProvider>
        <QueryProvider>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
            {children}
          </ThemeProvider>
        </QueryProvider>
      </ToastProvider>
    </NextIntlClientProvider>
  );
}
