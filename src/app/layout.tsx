// src/app/layout.tsx
import './globals.css';

import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';

import { AuthProvider } from '@/components/auth/auth-provider';
import { ProtectedLayout } from '@/components/protected-layout';
import { ReactQueryProvider } from '@/components/react-query-provider';

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Locações - Painel',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={poppins.variable}>
        <AuthProvider>
          <ReactQueryProvider>
            <ProtectedLayout>{children}</ProtectedLayout>
          </ReactQueryProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
