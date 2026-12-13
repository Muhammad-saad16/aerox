import { Archivo, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Canvas from '@/components/Canvas';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

export const metadata = {
  metadataBase: new URL('https://aerox-erp.vercel.app'),
  title: { default: 'Aerox ERP · Aerospace, Robotics & AI', template: '%s · Aerox ERP' },
  description:
    'Aerox ERP designs SAR antenna arrays, satellite ground terminals, autonomous robots and the AI software and intelligent ERP that connect them. From orbit to ground.',
  icons: { icon: '/images/aerox-logo.svg' },
  openGraph: { title: 'Aerox ERP · From orbit to ground', images: ['/images/projects/ground-station.jpg'] },
};

export const viewport = { themeColor: '#eceeea' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${archivo.variable} ${mono.variable}`}>
      <body>
        {children}
        <Canvas />
      </body>
    </html>
  );
}
