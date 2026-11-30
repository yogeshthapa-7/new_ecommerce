import { redirect } from 'next/navigation';

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export default async function CategorySlugRedirect({ params }: Props) {
  const { locale, slug } = await params;

  // Redirect to the products category page
  redirect(`/${locale}/products/category/${slug}`);
}