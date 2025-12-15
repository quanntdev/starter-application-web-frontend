import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { ConfigProvider } from 'antd';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '../../styles/globals.scss';
import '@fortawesome/fontawesome-svg-core/styles.css';

const locales = ['en', 'vi'];

export const metadata: Metadata = {
  title: 'StarterApp',
  description: 'Your Ultimate Desktop Application',
  icons: {
    icon: '/favicon.ico',
  },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: { locale: string };
}) {
  const { locale } = params;
  
  if (!locales.includes(locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <NextIntlClientProvider messages={messages}>
          <ConfigProvider
            theme={{
              token: {
                colorPrimary: '#667eea',
                borderRadius: 8,
                fontSize: 16,
              },
            }}
          >
            {children}
          </ConfigProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

