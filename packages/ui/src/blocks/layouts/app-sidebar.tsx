"use client";

import {
  BookOpen,
  Bot,
  Command,
  Frame,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
} from "lucide-react";
import * as React from "react";

import { useAuth } from "@lapsi/shared/stores/use-auth-store";
import {
  MenuProps,
  NavMain,
  NavProjects,
  NavUser,
  TeamSwitcher,
} from "@lapsi/ui/blocks/layouts";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@lapsi/ui/blocks/layouts/sidebar";

// This is sample data.
const data = {
  user: {
    name: "Sam",
    email: "sam@admin.com",
    avatar:
      "https://lh3.googleusercontent.com/a/ACg8ocL9AOJe8kcHU79VF4QlBaPDoSX31K_QS_Q4iHDmuJqVassq0WhT=s360-c-no",
  },
  teams: [
    {
      name: "Abhiyan",
      logo: "/admin_logo.png",
      plan: "Admin",
    },
    {
      name: "Abhiyan",
      logo: "/admin_logo.png",
      plan: "Vendor",
    },
  ],
  projects: [
    {
      name: "Vendor Dashboard",
      url: "/vendor/dashboard",
      icon: PieChart,
    },
    {
      name: "Financial Dashboard",
      url: "/vendor/finance",
      icon: Frame,
    },
    {
      name: "Vendor Performance",
      url: "#",
      icon: Map,
    },
  ],
};

const menu: MenuProps[] = [
  {
    title: "Vendor Management",
    url: "#",
    icon: SquareTerminal,
    isActive: true,
    role: "administrator",
    items: [
      {
        title: "Pending Requests",
        url: "",
      },
      {
        title: "Settings",
        url: "#",
      },
    ],
  },
  {
    title: "Product Management",
    url: "#",
    icon: Bot,
    role: "administrator,vendor",
    items: [
      {
        title: "Products",
        url: "/product",
      },
      {
        title: "Categories",
        url: "/category",
      },
      {
        title: "Attributes",
        url: "/attributes",
      },
      {
        title: "Product Tags",
        url: "/productTag",
      },
      {
        title: "Reviews",
        url: "/review",
      },
    ],
  },
  {
    title: "Order Management",
    role: "administrator,vendor",
    url: "#",
    icon: BookOpen,
    items: [
      {
        title: "Orders",
        url: "/orders",
      },
      {
        title: "Vendor Orders",
        url: "Orders",
      },
      {
        title: "Order Tracking",
        url: "#",
      },
      {
        title: "Pending Orders",
        url: "#",
      },
      {
        title: "In-Progress Orders",
        url: "#",
      },
      {
        title: "Completed Orders",
        url: "#",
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
        title: "Billing",
        url: "#",
      },
      {
        title: "Users",
        url: "/user",
      },
    ],
  },
];

type AppSidebarProps = React.ComponentProps<typeof Sidebar> & {
  menu?: MenuProps[];
};

export function AppSidebar({ ...props }: AppSidebarProps) {
  const { user } = useAuth();
  const role = user?.role || "";
  const navMain = props.menu ?? menu; //TODO: filter after proper role mgmg. .filter((x) => !x.role || x.role.includes(role));
  const team = role === "vendor" ? data.teams[1] : data.teams[0];
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={[team!]} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navMain} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
