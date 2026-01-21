import React from 'react';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-toastify/dist/ReactToastify.css';
import '@/sass/style.scss';
import { RootLayoutClient } from './RootLayoutClient';
import { inter, outfit, urbanist } from '@/config/fonts';
import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';

export const metadata: Metadata = {
  title: 'GoSaaS - SaaS Landing Page Template',
  description: 'GoSaaS - Modern SaaS Landing Page Template',
  charset: 'UTF-8',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1.0,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html 
      lang="en" 
      suppressHydrationWarning
      className={`${inter.variable} ${outfit.variable} ${urbanist.variable}`}
    >
      <body suppressHydrationWarning>
        <RootLayoutClient>
          {children}
        </RootLayoutClient>
      </body>
    </html>
  );
}
