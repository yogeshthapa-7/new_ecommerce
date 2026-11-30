import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { CheckoutPage } from '@/components/pages/checkout-page';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'checkout' });

  return {
    title: t('meta.title'),
    description: t('meta.description'),
  };
}

export default function Checkout() {
  return <CheckoutPage />;
}