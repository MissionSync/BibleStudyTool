import type { Metadata } from 'next';
import { LandingContent } from '@/components/landing/LandingContent';
import { LandingRedirect } from '@/components/landing/LandingRedirect';

const description = 'A contemplative space for Scripture study and personal reflection';

export const metadata: Metadata = {
  title: 'Bible Notes Journal',
  description,
  openGraph: {
    title: 'Bible Notes Journal',
    description,
    type: 'website',
    url: '/',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Bible Notes Journal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bible Notes Journal',
    description,
    images: ['/og-image.png'],
  },
};

export default function LandingPage() {
  return (
    <LandingRedirect>
      <LandingContent />
    </LandingRedirect>
  );
}
