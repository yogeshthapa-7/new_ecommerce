import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

import ProductDetailPage from '@/components/pages/product-detail-page';

type Props = {
  params: Promise<{ locale: string; id: string }>;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string; id: string }> }): Promise<Metadata> {
  const { locale, id } = await params;
  const t = await getTranslations({ locale, namespace: 'products' });

  return {
    title: t('detail.meta.title', { id }),
    description: t('detail.meta.description', { id }),
  };
}

export default async function ProductDetailPageRoute({ params }: Props) {
  const { locale, id } = await params;

  if (!id) {
    notFound();
  }

  return (
    <ProductDetailPage
      locale={locale}
      productId={id}
    />
  );
}