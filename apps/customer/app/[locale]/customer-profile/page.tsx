import MyAccount from "@/components/pages/my-account";

type Props = {
  params: Promise<{ locale: string }>;
  // isOpen: boolean;
  // setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export default async function MyAccountRoute({ params }: Props) {
  const { locale } = await params;

  return <MyAccount locale={locale} isOpen={true} setIsOpen={() => {}} />;
}
