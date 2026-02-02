import { routing } from '@i18n/routing';
import { Providers } from '@panel/providers';
import '@styles/globals.css';
import { Metadata, type Viewport } from 'next';
import { Locale, hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

interface Props {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  userScalable: false,
  themeColor: '#bdddfb',
};

export async function generateMetadata(
  props: Omit<Props, 'children'>,
): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({
    locale: locale as Locale,
    namespace: 'common',
  });

  const APP_TITLE_TEMPLATE = `${t('meta.title')}`;

  const metadataBase = new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  );

  return {
    metadataBase,
    title: {
      default: t('meta.title'),
      template: APP_TITLE_TEMPLATE,
    },
    description: t('meta.description'),
    applicationName: t('meta.title'),
    appleWebApp: {
      capable: true,
      statusBarStyle: 'default',
      title: t('meta.title'),
    },
    formatDetection: {
      telephone: false,
    },
    manifest: '/manifest.json',
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="flex h-full flex-col">
        <main className="flex h-full flex-col">
          <Providers>{children}</Providers>
        </main>
      </body>
    </html>
  );
}
