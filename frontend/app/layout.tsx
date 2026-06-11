// @ts-ignore: side-effect import of CSS modules for Next.js global styles
import './globals.css';
import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'VBS parts — б/у автозапчасти',
  description: 'Веб-приложение для реализации запчастей вторичного использования',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
