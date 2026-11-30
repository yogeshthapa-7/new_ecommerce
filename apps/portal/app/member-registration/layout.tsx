import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

export default function MemberRegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-blue-50  dark:from-[#121828] dark:via-[#1E293B] dark:to-[#111827]">
      {/* Header */}
      <Header />

      {/* Main content area - full width without sidebar */}
      <main className="container mx-auto px-4 py-8 ">{children}</main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
