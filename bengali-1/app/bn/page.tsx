import type { Metadata } from 'next';
import WeddingSite from '@/components/WeddingSite';
import { copy } from '@/lib/content';

export const metadata: Metadata = {
  title: { absolute: copy.bn.meta.title },
  description: copy.bn.meta.description,
  alternates: {
    canonical: '/bn',
    languages: { en: '/', bn: '/bn', 'x-default': '/' },
  },
  openGraph: {
    type: 'website',
    locale: 'bn_IN',
    title: copy.bn.meta.title,
    description: copy.bn.meta.description,
    url: '/bn',
  },
  twitter: {
    card: 'summary_large_image',
    title: copy.bn.meta.title,
    description: copy.bn.meta.description,
  },
};

export default function BengaliHomePage() {
  return <WeddingSite locale="bn" />;
}
