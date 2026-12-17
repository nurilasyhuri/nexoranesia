import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { CartDrawer } from '@/components/CartDrawer';
import { WhatsAppWidget } from '@/components/WhatsAppWidget';
import { AnalyticsTracker } from '@/components/AnalyticsTracker';
import { COMPANY_INFO } from '@/data/ecosystem';

export const metadata: Metadata = {
  metadataBase: new URL('https://nexoranesia.com'),
  title: `Kursus Robotika, Coding Anak, Jual Kit STEM & Jasa Lab Sekolah - ${COMPANY_INFO.name}`,
  description: `Lembaga kursus coding & robotika anak, supplier jual kit robotika & komponen Arduino/ESP32, jasa ekstrakurikuler & vendor pembuatan Lab STEM sekolah di Indonesia.`,
  keywords: [
    'NEXORANESIA',
    'kursus coding anak',
    'kursus robotika Malang',
    'biaya kursus robotika anak',
    'jasa ekstrakurikuler robotika sekolah',
    'vendor pembuatan lab stem sekolah',
    'supplier toko jual kit robotika Indonesia',
    'distributor komponen Arduino ESP32',
    'jasa pembuatan robot custom',
    'mentoring olimpiade robot WRO FLL',
    'pelatihan guru informatika',
  ],
  authors: [{ name: 'NEXORANESIA Digital Ecosystem' }],
  creator: 'PT Nexoranesia Teknologi Nusantara',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    title: "NEXORANESIA: Robotika & Edukasi STEAM Terpadu",
    description: 'Ekosistem Pendidikan, Robotika, Komponen, dan Solusi Rekayasa di Indonesia.',
    url: 'https://nexoranesia.com',
    siteName: 'NEXORANESIA Ecosystem',
    locale: 'id_ID',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-[#FAF8F5] text-[#3A1E1A] antialiased min-h-screen flex flex-col selection:bg-[#FF7A3D] selection:text-white">
        <CartProvider>
          {children}
          <CartDrawer />
          <WhatsAppWidget />
          <AnalyticsTracker />
        </CartProvider>
      </body>
    </html>
  );
}
