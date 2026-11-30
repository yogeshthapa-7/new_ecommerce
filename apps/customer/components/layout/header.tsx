"use client";

import { useCartStore } from "@/lib/stores/cart-store";
import { useAuthStore } from "@lapsi/shared/stores/use-auth-store";
import { useCustomerAuthModalStore } from "@lapsi/shared/stores/use-customer-auth-modal-store";
import { Badge } from "@lapsi/ui/components";
import { Button } from "@lapsi/ui/components/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@lapsi/ui/components/dropdown-menu";
import { Input } from "@lapsi/ui/components/input";
import { Globe, Search, ShoppingCart, User } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { ThemeToggle } from "../ui/theme-toggle";

type HeaderProps = {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const languages = [
  { code: "en", name: "English", flag: "EN" },
  { code: "ne", name: "नेपाली", flag: "NP" },
];
export function Header({ setIsOpen }: HeaderProps) {
  const t = useTranslations("navigation");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const token = useAuthStore((state) => state.token);
  const { openLogin, openSignup } = useCustomerAuthModalStore();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(
        `/${locale}/products?search=${encodeURIComponent(searchQuery.trim())}`
      );
    }
  };

  const cartItemCount = useCartStore((items) => items.getTotalItems());

  const switchLocale = (newLocale: string) => {
    const segments = pathname.split("/");
    segments[1] = newLocale;
    router.push(segments.join("/"));
  };

  const currentLanguage = languages.find((lang) => lang.code === locale);

  const navigationItems = [
    { href: `/${locale}`, label: t("home") },
    { href: `/${locale}/products`, label: "Products" },
    { href: `/${locale}/categories`, label: t("categories") },
    { href: `/${locale}/deals`, label: t("deals") },
    { href: `/${locale}/contact`, label: t("contact") },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {/* Top bar */}
      {/* <div className="border-b bg-gradient-to-r from-red-600 to-red-700 px-4 py-2 text-center text-sm text-white">
        Free shipping on orders over Rs. 2,000 across Nepal
      </div> */}

      {/* Main header */}
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <Link href={`/${locale}`} className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center shadow-md">
                <span className="font-bold text-white text-lg">
                  K
                </span>
              </div>
              <span className="hidden font-bold sm:inline-block text-xl bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent">
                Kalankash
              </span>
            </Link>
          </div>

          {/* Search bar - Hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder={t("search")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 focus:ring-2 focus:ring-red-500 focus:border-red-500"
              />
            </form>
          </div>

          {/* Right side actions */}
          <div className="flex items-center space-x-2">
            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Language Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2">
                  <Globe className="h-4 w-4" />
                  <span className="hidden sm:inline">
                    {currentLanguage?.flag}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang.code}
                    onClick={() => switchLocale(lang.code)}
                    className="cursor-pointer"
                  >
                    <span className="mr-2">{lang.flag}</span>
                    {lang.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Account - Hidden on mobile (shown in bottom nav) */}
            {!token ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="hidden md:flex gap-2">
                    <User className="h-4 w-4" />
                    <span className="hidden sm:inline">{t("account")}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => openLogin(pathname)}>
                    {t("login")}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => openSignup(pathname)}>
                    {t("register")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                className="hidden md:flex gap-2"
                onClick={() => setIsOpen(true)}
              >
                <img
                  src="https://api.dicebear.com/9.x/avataaars/svg?flip=false"
                  alt="avatar"
                  className="h-8 w-8 rounded-full border object-cover"
                />

                <span className="hidden sm:inline font-medium">
                  {/* {username} */} {"Shubekshya"}
                </span>
              </Button>
            )}

            {/* Cart - Hidden on mobile (shown in bottom nav) */}
            <Button
              variant="ghost"
              size="sm"
              className="hidden md:flex gap-2 relative"
              asChild
            >
              <Link href={`/${locale}/cart`}>
                <ShoppingCart className="h-4 w-4" />
                <span className="hidden sm:inline">{t("cart")}</span>
                {cartItemCount > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs"
                  >
                    {cartItemCount}
                  </Badge>
                )}
              </Link>
            </Button>
          </div>
        </div>

        {/* Mobile Search Bar - Visible only on mobile */}
        <div className="md:hidden px-2 pb-3">
          <form onSubmit={handleSearch} className="relative w-full">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder={t("searchMobile")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 h-10 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
          </form>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 py-2 border-t">
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground hover:text-red-600 transition-colors relative group"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-red-700 group-hover:w-full transition-all duration-300"></span>
            </Link>
          ))}
        </nav>
        {/* <MyAccountDrawer isOpen={isOpen} setIsOpen={setIsOpen} /> */}
      </div>
    </header>
  );
}
