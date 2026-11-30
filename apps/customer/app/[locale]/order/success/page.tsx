import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { OrderSuccessPage } from '@/components/pages/order-success-page';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'order' });

  return {
    title: t('success.meta.title'),
    description: t('success.meta.description'),
  };
}

export default function OrderSuccess() {
  return <OrderSuccessPage />;
}