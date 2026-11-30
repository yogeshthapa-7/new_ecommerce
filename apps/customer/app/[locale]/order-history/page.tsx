import OrderHistory from "@/components/pages/order-history";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function OrderHistoryRoute({ params }: Props) {
  const { locale } = await params;

  return (
    <OrderHistory locale={locale} />
  );
}