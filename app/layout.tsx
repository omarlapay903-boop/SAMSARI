import type { Metadata } from 'next';
import { Playfair_Display, Lato } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/hooks/useAuth';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const lato = Lato({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-lato',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Samsari - Le savoir-faire marocain',
  description: 'Connectez-vous avec des maâlems certifiés pour vos travaux traditionnels.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${playfair.variable} ${lato.variable}`}>
      <body className="font-body bg-samsari-sable text-samsari-noir">
        <AuthProvider>{children}</AuthProvider>   // ← IMPÉRATIF
      </body>
    </html>
  );
}