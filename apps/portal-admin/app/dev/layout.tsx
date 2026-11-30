"use client";
import { MenuProps, SiteHeader } from "@lapsi/ui/blocks/layouts";
import { AppSidebar } from "@lapsi/ui/blocks/layouts/app-sidebar";
import {
  SidebarInset,
  SidebarProvider,
} from "@lapsi/ui/blocks/layouts/sidebar";
import { SquareTerminal } from "lucide-react";

const menu: MenuProps[] = [
  {
    title: "CRUD Operations",
    url: "#",
    icon: SquareTerminal,
    isActive: true,
    items: [
      {
        title: "Create Entity",
        url: "/dev/create",
      },
      {
        title: "Read Entity",
        url: "/dev/read",
      },
      {
        title: "Update Entity",
        url: "/dev/update",
      },
      {
        title: "Delete Entity",
        url: "/dev/delete",
      },
    ],
  },
];

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar menu={menu} />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2 pt-1">
            <section className="pt-4 px-4 lg:px-6">{children}</section>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
