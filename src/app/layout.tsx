import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ConfigProvider } from 'antd';
import '../styles/globals.scss';
import '@fortawesome/fontawesome-svg-core/styles.css';

export const metadata: Metadata = {
  title: 'StarterApp - Your Ultimate Desktop Application',
  description: 'Download StarterApp for Windows - A powerful, free, and secure desktop application.',
  icons: {
    icon: '/images/starter.png',
    apple: '/images/starter.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ConfigProvider
          theme={{
            token: {
              colorPrimary: '#4A9EFF',
              borderRadius: 8,
              fontSize: 16,
              colorBgBase: '#1a1a1a',
              colorTextBase: '#ffffff',
            },
          }}
        >
          {children}
        </ConfigProvider>
      </body>
    </html>
  );
}


