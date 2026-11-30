import { redirect } from 'next/navigation';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function CategoryRedirect({ params }: Props) {
  const { locale } = await params;

  // Redirect to the categories page
  redirect(`/${locale}/categories`);
}