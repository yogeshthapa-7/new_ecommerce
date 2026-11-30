import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { WishlistPage } from '@/components/pages/wishlist-page';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'wishlist' });

  return {
    title: t('meta.title'),
    description: t('meta.description'),
  };
}

export default function Wishlist() {
  return <WishlistPage />;
}