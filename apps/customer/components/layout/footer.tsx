"use client";

import { Button } from "@lapsi/ui/components/button";
import { Input } from "@lapsi/ui/components/input";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";

export function Footer() {
  const t = useTranslations("navigation");
  const locale = useLocale();


  let footerSections = [
    {
      title: "Shop",
      links: [
        { href: `/${locale}/categories`, label: "All Categories" },
        { href: `/${locale}/deals`, label: "Special Deals" },
        { href: `/${locale}/new-arrivals`, label: "New Arrivals" },
        { href: `/${locale}/bestsellers`, label: "Best Sellers" },
      ],
    },
    {
      title: "Customer Care",
      links: [
        { href: `/${locale}/contact`, label: "Contact Us" },
        { href: `/${locale}/shipping`, label: "Shipping Info" },
        { href: `/${locale}/returns`, label: "Returns & Exchanges" },
        { href: `/${locale}/faq`, label: "FAQ" },
      ],
    },
    {
      title: "Company",
      links: [
        { href: `/${locale}/about`, label: "About Us" },
        { href: `/${locale}/careers`, label: "Careers" },
        { href: `/${locale}/press`, label: "Press" },
        { href: `/${locale}/vendors`, label: "Become a Vendor" },
      ],
    },
    {
      title: "Legal",
      links: [
        { href: `/${locale}/privacy`, label: "Privacy Policy" },
        { href: `/${locale}/terms`, label: "Terms of Service" },
        { href: `/${locale}/cookies`, label: "Cookie Policy" },
        { href: `/${locale}/gdpr`, label: "GDPR" },
      ],
    },
  ];
  // xx: disable footer sections for now TODO: re-enable later
  footerSections = [];
  return (
    <footer className="bg-gradient-to-b from-white to-red-50/30 dark:from-gray-900 dark:to-red-950/10 border-t mt-8">
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-3">
              <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center shadow-md">
                <span className="font-bold text-white text-base">
                  K
                </span>
              </div>
              <span className="font-bold text-lg bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent">Kalankash</span>
            </div>
            <p className="text-muted-foreground mb-3 text-xs leading-relaxed">
              Nepal's premier multi-vendor eCommerce platform connecting buyers
              with verified sellers.
            </p>

            {/* Contact Info */}
            <div className="space-y-1.5 text-xs text-muted-foreground">
              <div className="flex items-center space-x-2">
                <MapPin className="h-3.5 w-3.5" />
                <span>Kathmandu, Nepal</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-3.5 w-3.5" />
                <span>+977-01-5400869</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-3.5 w-3.5" />
                <span>kalankashnepal@gmail.com</span>
              </div>

              <div className="flex items-center space-x-2">
                <Mail className="h-3.5 w-3.5" />
                <span>support@kalankash.com</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-1 mt-3">
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30">
                <Facebook className="h-3.5 w-3.5" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30">
                <Twitter className="h-3.5 w-3.5" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30">
                <Instagram className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold mb-2 text-sm text-red-700 dark:text-red-400">{section.title}</h3>
              <ul className="space-y-1.5">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-xs text-muted-foreground hover:text-red-600 dark:hover:text-red-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="border-t mt-5 pt-5 bg-gradient-to-r from-red-50/50 to-transparent dark:from-red-950/20 dark:to-transparent rounded-lg p-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <div>
              <h3 className="font-semibold text-sm text-red-700 dark:text-red-400">Stay Updated</h3>
              <p className="text-xs text-muted-foreground">
                Subscribe for special offers and updates.
              </p>
            </div>
            <div className="flex w-full md:w-auto gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="w-full md:w-[280px] h-9 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500"
              />
              <Button size="sm" className="h-9 bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white">Subscribe</Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t mt-5 pt-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © 2024 Kalankash. All rights reserved.
          </p>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span>Secure payments by</span>
            <div className="flex gap-2">
              <span className="font-semibold text-green-600 dark:text-green-400">eSewa</span>
              <span>•</span>
              <span className="font-semibold text-red-600 dark:text-red-400">Khalti</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
