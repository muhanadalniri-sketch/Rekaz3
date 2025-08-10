export const metadata = {
  title: 'Rekaz Web',
  description: 'Minimal PWA template for Vercel with offline support'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="manifest" href="/manifest.webmanifest" />
        <meta name="theme-color" content="#1E90FF" />
      </head>
      <body style={{fontFamily:'-apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif', background:'#0b0f14', color:'#fff', margin:0}}>
        <SWRegister />
        {children}
      </body>
    </html>
  );
}

'use client';
import { useEffect } from 'react';

function SWRegister() {
  useEffect(() => {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(console.error);
    }
  }, []);
  return null;
}
