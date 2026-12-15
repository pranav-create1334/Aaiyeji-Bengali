import type { Metadata } from 'next';
import WeddingSite from '@/components/WeddingSite';
import { copy } from '@/lib/content';

export const metadata: Metadata = {
  title: { absolute: copy.en.meta.title },
  description: copy.en.meta.description,
  alternates: {
    canonical: '/en',
    languages: { bn: '/', en: '/en', 'x-default': '/' },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    title: copy.en.meta.title,
    description: copy.en.meta.description,
    url: '/en',
  },
  twitter: {
    card: 'summary_large_image',
    title: copy.en.meta.title,
    description: copy.en.meta.description,
  },
};

export default function EnglishHomePage() {
  return <WeddingSite locale="en" />;
}
