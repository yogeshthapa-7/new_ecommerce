import "@lapsi/ui/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "अभियान",
  description: "अभियान न्यूज पोर्टल",
};

import StartUp from "@lapsi/shared/config/startup.config";
import ReactQueryProvider from "@lapsi/shared/helpers/query-client-provider";
import { ThemeProvider } from "@lapsi/ui/blocks/layouts";
import { Toaster } from "@lapsi/ui/components/sonner";
import { NuqsAdapter } from "@lapsi/ui/lib/nuqs";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  StartUp();

  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className="font-sans antialiased">
        <NuqsAdapter>
          <ReactQueryProvider>
            <ThemeProvider
              attribute="class"
              defaultTheme="system"
              enableSystem
              disableTransitionOnChange
            >
              <Toaster richColors position="top-center" />
              {children}
            </ThemeProvider>
          </ReactQueryProvider>
        </NuqsAdapter>
      </body>
    </html>
  );
}
