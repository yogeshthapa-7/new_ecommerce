"use client";

import MyAccount from "@/components/pages/my-account";
import { ReactNode, useState } from "react";
import { BottomNav } from "./bottom-nav";
import { Footer } from "./footer";
import { Header } from "./header";

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  // const { locale } = await params;
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header setIsOpen={setIsOpen} />
      {/* Set locale from params */}
      <MyAccount locale="en" isOpen={isOpen} setIsOpen={setIsOpen} />
      {/* Add pb-20 on mobile to account for bottom nav height (64px + buffer) */}
      <main className="flex-1 pb-20 md:pb-0">{children}</main>
      <Footer />
      {/* Mobile Bottom Navigation */}
      <BottomNav />
    </div>
  );
}
