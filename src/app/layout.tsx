import type { Metadata } from 'next';
import { Fragment_Mono } from 'next/font/google';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import SmoothScroll from '@/components/SmoothScroll';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';

// The exact Inter Display latin woff2 files the original site serves
// (Inter Display isn't on next/font/google's list yet).
const display = localFont({
  src: [
    { path: '../fonts/InterDisplay-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/InterDisplay-Bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-display',
  display: 'swap',
});

const mono = Fragment_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'MixCars® — Luxury Car Dealership in Bangkok',
    template: 'MixCars® — %s',
  },
  description:
    'Discover a curated selection of luxury vehicles built for performance. Book a visit in Bangkok.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <body className="antialiased">
        <Navbar />
        <SmoothScroll>{children}</SmoothScroll>
        <Footer />
      </body>
    </html>
  );
}
