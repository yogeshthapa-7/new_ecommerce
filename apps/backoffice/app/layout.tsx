import "@lapsi/ui/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kalankash | Admin",
  description: "Kalankash eCommerce Platform",
};

import ReactQueryProvider from "@lapsi/shared/helpers/query-client-provider";
import { ZodProvider } from "@lapsi/shared/lib/zod/zod-provider";
import {
  AppSidebar,
  SidebarInset,
  SidebarProvider,
  SiteHeader,
  ThemeProvider
} from "@lapsi/ui/blocks/layouts";
import { Toaster } from "@lapsi/ui/components/sonner";
import { NuqsAdapter } from "@lapsi/ui/lib/nuqs";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
              {/* Used for global custom message handling */}
              <ZodProvider>
              <Toaster richColors position="top-center" />
               <SidebarProvider
                style={
                  {
                    "--sidebar-width": "calc(var(--spacing) * 72)",
                    "--header-height": "calc(var(--spacing) * 12)",
                  } as React.CSSProperties
                }
              >
                <AppSidebar />
                <SidebarInset>
                  <SiteHeader />
                  <div className="flex flex-1 flex-col">
                    <div className="@container/main flex flex-1 flex-col gap-2 pt-1">
                      <section className="pt-4 px-4 lg:px-6">
                        {children}
                      </section>
                    </div>
                  </div>
                </SidebarInset>
              </SidebarProvider>
              </ZodProvider>
            </ThemeProvider>
          </ReactQueryProvider>
        </NuqsAdapter>
      </body>
    </html>
  );
}
