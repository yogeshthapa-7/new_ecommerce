"use client";
import { MenuProps, SiteHeader } from "@lapsi/ui/blocks/layouts";
import { AppSidebar } from "@lapsi/ui/blocks/layouts/app-sidebar";
import {
  SidebarInset,
  SidebarProvider,
} from "@lapsi/ui/blocks/layouts/sidebar";
import { useAuth } from "@lapsi/shared/stores/use-auth-store";
import { BookOpen, Bot, Settings2, SquareTerminal } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const menu: MenuProps[] = [
  {
    title: "News Management",
    url: "#",
    icon: SquareTerminal,
    isActive: true,
    items: [
      {
        title: "News Category",
        url: "/news-category",
      },
      {
        title: "News",
        url: "/news",
      },
    ],
  },
  {
    title: "Master Data",
    url: "#",
    icon: Bot,
    items: [
      {
        title: "Province",
        url: "/province",
      },
      {
        title: "District",
        url: "/district",
      },
      {
        title: "Municipality",
        url: "/municipality",
      },
    ],
  },
  {
    title: "Organization",
    url: "#",
    icon: BookOpen,
    items: [
      {
        title: "Department",
        url: "/department",
      },
      {
        title: "Designation",
        url: "/designation",
      },
      {
        title: "Centre",
        url: "/centre",
      },
      {
        title: "Centre Member Assignment",
        url: "/centre-designation-assignment",
      },
      {
        title: "Members",
        url: "/member",
      },
      {
        title: "Organization Profile",
        url: "/organization-profile",
      },
    ],
  },
  {
    title: "Site Management",
    role: "administrator",
    url: "#",
    icon: BookOpen,
    items: [
      {
        title: "Banner",
        url: "/banner",
      },
      {
        title: "Advertisement",
        url: "/advertisement",
      },
      {
        title: "Photo Gallery",
        url: "/photo-gallery",
      },
    ],
  },
  {
    title: "Settings",
    role: "administrator",
    url: "#",
    icon: Settings2,
    items: [
      {
        title: "General",
        url: "#",
      },
      {
        title: "Dashboards",
        url: "#",
      },
      {
        title: "Usage",
        url: "#",
      },
      {
        title: "Users",
        url: "#",
      },
    ],
  },
];

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/auth/login2");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 80)",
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
