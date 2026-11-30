import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { Geist, Geist_Mono } from "next/font/google";

import { Toaster } from "@lapsi/ui/components/sonner";
import "@lapsi/ui/globals.css";
import { Providers } from "../../components/providers";
import { locales } from "../../lib/i18n/config";
import { CustomerAuthModal } from "../../components/auth/customer-auth-modal";

const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  // // Validate that the incoming `locale` parameter is valid
  // if (!locales.includes(locale)) {
  //   notFound();
  // }

  // Providing all messages to the client side is the easiest way to get started
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${fontSans.variable} ${fontMono.variable} font-sans antialiased`}
      >
        <Toaster richColors position="top-center" />
        <NextIntlClientProvider messages={messages}>
          <Providers>
            {children}
            <CustomerAuthModal />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
