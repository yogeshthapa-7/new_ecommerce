"use client";

import { useCartStore } from "@/lib/stores/cart-store";
import { useAuthStore } from "@lapsi/shared/stores/use-auth-store";
import { useCustomerAuthModalStore } from "@lapsi/shared/stores/use-customer-auth-modal-store";
import { Badge } from "@lapsi/ui/components";
import { Home, Package, Percent, ShoppingCart, User } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  href: string;
  icon: React.ElementType;
  labelKey: string;
  badge?: number;
  requiresAuth?: boolean;
}

export function BottomNav() {
  const t = useTranslations("navigation");
  const locale = useLocale();
  const pathname = usePathname();
  const cartItemCount = useCartStore((state) => state.getTotalItems());
  const token = useAuthStore((state) => state.token);
  const { openLogin } = useCustomerAuthModalStore();

  const navItems: NavItem[] = [
    { href: `/${locale}`, icon: Home, labelKey: "home" },
    { href: `/${locale}/products`, icon: Package, labelKey: "products" },
    { href: `/${locale}/deals`, icon: Percent, labelKey: "deals" },
    {
      href: `/${locale}/cart`,
      icon: ShoppingCart,
      labelKey: "cart",
      badge: cartItemCount,
    },
    {
      href: `/${locale}/customer-profile`,
      icon: User,
      labelKey: "account",
      requiresAuth: true,
    },
  ];

  const isActive = (href: string) => {
    if (href === `/${locale}`) {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  const handleAccountClick = (e: React.MouseEvent) => {
    if (!token) {
      e.preventDefault();
      openLogin(pathname);
    }
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-t">
      <div className="flex items-center justify-around h-16 px-2 pb-[env(safe-area-inset-bottom)]">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          if (item.requiresAuth && !token) {
            return (
              <button
                key={item.labelKey}
                onClick={handleAccountClick}
                className={`flex flex-col items-center justify-center flex-1 h-full gap-1 text-xs transition-colors ${
                  active
                    ? "text-red-600 dark:text-red-400"
                    : "text-muted-foreground hover:text-red-600 dark:hover:text-red-400"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="truncate">{t(item.labelKey)}</span>
              </button>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex flex-col items-center justify-center flex-1 h-full gap-1 text-xs transition-colors ${
                active
                  ? "text-red-600 dark:text-red-400"
                  : "text-muted-foreground hover:text-red-600 dark:hover:text-red-400"
              }`}
            >
              <div className="relative">
                <Icon className="h-5 w-5" />
                {item.badge !== undefined && item.badge > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-2 -right-2 h-4 w-4 min-w-4 rounded-full p-0 text-[10px] flex items-center justify-center"
                  >
                    {item.badge > 99 ? "99+" : item.badge}
                  </Badge>
                )}
              </div>
              <span className="truncate">{t(item.labelKey)}</span>
              {active && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-gradient-to-r from-red-500 to-red-700 rounded-full" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
