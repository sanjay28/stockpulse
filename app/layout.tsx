import type { Metadata } from 'next';
import './globals.css';
import ThemeProvider from '@/providers/ThemeProvider';

export const metadata: Metadata = {
  title: 'StockPulse — Real-Time Inventory Tracking for Retail',
  description:
    'A real-time inventory dashboard for retail. Live stock levels, low-stock alerts, barcode scanning, and supplier auto-reorder in one clean dashboard.',
  keywords: ['inventory', 'retail', 'stock tracking', 'barcode', 'warehouse', 'point of sale'],
  authors: [{ name: 'Sujeeth M', url: 'https://sujeethm.com' }],
  metadataBase: new URL('https://stockpulse.sujeethm.com'),
  openGraph: {
    title: 'StockPulse — Real-Time Inventory Tracking for Retail',
    description: 'Live stock levels, low-stock alerts, barcode scanning, and supplier auto-reorder.',
    type: 'website',
    url: 'https://sujeethm.com/stockpulse',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StockPulse',
    description: 'Real-time inventory tracking for retail.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
