import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

import CategoriesPage from '@/components/pages/categories-page';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'navigation' });

  return {
    title: `${t('categories')} - Kalankash`,
    description: 'Browse all product categories on Kalankash marketplace',
  };
}

export default async function CategoriesPageRoute({ params }: Props) {
  const { locale } = await params;

  return (
    <CategoriesPage locale={locale} />
  );
}