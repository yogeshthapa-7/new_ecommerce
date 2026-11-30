import { MainLayout } from '@/components/layout/main-layout';
import DealsPage from '@/components/pages/deals-page';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function DealsPageRoute({ params }: Props) {
  const { locale } = await params;

  return (
    <MainLayout>
    <DealsPage locale={locale} />
    </MainLayout>
  );
}