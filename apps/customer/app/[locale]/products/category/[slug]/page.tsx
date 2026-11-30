import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

import CategoryProductsPage from '@/components/pages/category-products-page';

type Props = {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: 'products' });

  return {
    title: t('category.meta.title', { category: slug }),
    description: t('category.meta.description', { category: slug }),
  };
}

export default async function CategoryProductsPageRoute({ params, searchParams }: Props) {
  const { locale, slug } = await params;
  const resolvedSearchParams = await searchParams;

  if (!slug) {
    notFound();
  }

  return (
    <CategoryProductsPage
      locale={locale}
      categorySlug={slug}
      searchParams={resolvedSearchParams}
    />
  );
}