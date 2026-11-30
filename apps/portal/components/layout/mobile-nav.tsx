"use client";

import { NewsCategoryDto } from "@lapsi/portal-domain/models/news-category";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { Button } from "@lapsi/ui/components/button";
import { Input } from "@lapsi/ui/components/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@lapsi/ui/components/sheet";
import { Search, Users, X } from "lucide-react";
import { useState } from "react";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const { useGetPaginatedList: useGetCategories } = useApiService(
    "news-public/categorieslistpublic"
  );
  const { data: categoriesData, isLoading: categoriesLoading } =
    useGetCategories<NewsCategoryDto>({
      page: 1,
      pageSize: 10,
    });
  const categories = categoriesData?.data || [];

  // const navigationItems = [
  //   { icon: Home, label: "मुख्य", labelEn: "Home", href: "/" },
  //   { icon: Users, label: "राजनीति", labelEn: "Politics", href: "/politics" },
  //   { icon: Trophy, label: "खेलकुद", labelEn: "Sports", href: "/sports" },
  //   {
  //     icon: Music,
  //     label: "मनोरञ्जन",
  //     labelEn: "Entertainment",
  //     href: "/entertainment",
  //   },
  //   {
  //     icon: Laptop,
  //     label: "प्रविधि",
  //     labelEn: "Technology",
  //     href: "/technology",
  //   },
  //   {
  //     icon: Building,
  //     label: "व्यापार",
  //     labelEn: "Business",
  //     href: "/business",
  //   },
  //   {
  //     icon: Building,
  //     label: "विकास निमार्ण",
  //     labelEn: "Development",
  //     href: "/development",
  //   },
  //   {
  //     icon: Globe,
  //     label: "अन्तर्राष्ट्रिय",
  //     labelEn: "International",
  //     href: "/international",
  //   },
  // ];

  const organizationItems = [
    {
      label: "संगठनको परिचय",
      labelEn: "About Organization",
      href: "/about",
    },
    {
      label: "लक्ष्य र दृष्टिकोण",
      labelEn: "Mission & Vision",
      href: "/about#mission",
    },
    {
      label: "संगठन संरचना",
      labelEn: "Organization Structure",
      href: "/about#structure",
    },
    {
      label: "विभागहरू",
      labelEn: "Departments",
      href: "/about#departments",
    },
    {
      label: "फोटो ग्यालेरी",
      labelEn: "Photo Gallery",
      href: "/gallery",
    },
    { label: "सम्पर्क", labelEn: "Contact", href: "/contact" },
    {
      label: "सदस्य बन्नुहाेस्",
      labelEn: "Member-Registration",
      href: "/member-registration",
    },
  ];

  return (
    <Sheet open={isOpen}>
      <SheetContent
        side="left"
        className="w-80 p-0"
        style={{ overflow: "scroll" }}
      >
        <SheetHeader className="p-6 border-b bg-gradient-to-r from-[#DC143C] to-[#DC143C]/90">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-white text-xl font-bold">
              अभियान न्यूज
            </SheetTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </SheetHeader>

        <div className="flex flex-col h-full">
          {/* Search Section */}
          <div className="p-4 border-b">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="search"
                placeholder="समाचार खोज्नुहोस्..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 border-gray-300 focus:border-[#DC143C] focus:ring-[#DC143C]"
              />
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 p-4">
            <div className="space-y-4">
              {/* Main Navigation */}
              <div className="space-y-2">
                {categories.map((item, index) => {
                  const Icon = Users;
                  return (
                    <a
                      key={index}
                      href={item.slug}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-100 transition-colors group"
                      onClick={onClose}
                    >
                      {/* <Icon className="h-5 w-5 text-[#DC143C] group-hover:text-[#DC143C]/80" /> */}
                      {item.icon && <span className="mr-2">{item.icon}</span>}
                      <div className="flex flex-col">
                        <span className="font-medium text-gray-900 group-hover:text-[#DC143C]">
                          {item.nameLocalized || item.name}
                        </span>
                        <span className="text-xs text-gray-500">
                          {item.nameLocalized || item.name}
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>

              {/* Organization Section */}
              <div className="border-t pt-4">
                <h3 className="px-3 text-sm font-semibold text-gray-700 mb-2 dark:text-white">
                  संगठन / Organization
                </h3>
                <div className="space-y-1">
                  {organizationItems.map((item, index) => (
                    <a
                      key={index}
                      href={item.href}
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 transition-colors group"
                      onClick={onClose}
                    >
                      <div className="w-2 h-2 bg-[#DC143C] rounded-full opacity-60 group-hover:opacity-100"></div>
                      <div className="flex flex-col">
                        <span className="text-sm text-gray-900 group-hover:text-[#DC143C] dark:text-[#DC143C]/80">
                          {item.label}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-white">
                          {item.labelEn}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Language Toggle */}
          <div className="p-4 border-t bg-gray-50">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">
                भाषा / Language
              </span>
              <div className="flex space-x-1">
                <Button variant="outline" size="sm" className="text-xs">
                  नेपाली
                </Button>
                <Button variant="ghost" size="sm" className="text-xs">
                  English
                </Button>
              </div>
            </div>
          </div>

          {/* Footer info */}
          <div className="p-4 border-t">
            <div className="text-center">
              <div className="text-sm text-gray-600 mb-2 dark:text-white">
                आज:{" "}
                {new Date().toLocaleDateString("ne-NP", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  weekday: "long",
                })}
              </div>
              <div className="text-xs text-gray-500 dark:text-white">
                © २०८१ अभियान न्यूज
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
