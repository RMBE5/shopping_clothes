import './globals.css';
import { Geist } from 'next/font/google';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export const metadata = {
  title: 'clothes',
  description: 'Clothes Admin & Storefront',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW" className={geistSans.variable} data-scroll-behavior="smooth">
      <body style={{ background: '#08080c' }}>{children}</body>
    </html>
  );
}
