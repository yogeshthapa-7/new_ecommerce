"use client";

import { CentreListDto } from "@lapsi/portal-domain/models/centreList";
import { NewsCategoryDto } from "@lapsi/portal-domain/models/news-category";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { ModeToggle } from "@lapsi/ui/blocks/chunks/mode-toggle";
import { Button } from "@lapsi/ui/components/button";
import { Input } from "@lapsi/ui/components/input";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@lapsi/ui/components/card";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@lapsi/ui/components/tooltip";
import { Calendar, Menu, Search } from "lucide-react";
import NepaliDate from "nepali-date-converter";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { MobileNav } from "./mobile-nav";

export function Header() {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const { useGetPaginatedList: useGetCategories } = useApiService(
    "news-public/categorieslistpublic"
  );
  const { data: categoriesData, isLoading: categoriesLoading } =
    useGetCategories<NewsCategoryDto>({
      page: 1,
      pageSize: 10,
    });
  const categories = categoriesData?.data || [];

  const [centreList, setCentreList] = useState<CentreListDto[]>([]);
  const { apiService: centreApiService } = useApiService(
    "centre-public/Centre"
  );
  useEffect(() => {
    const fetchCentreList = async () => {
      try {
        const response = await centreApiService.getPaginatedList<CentreListDto>(
          {
            page: 1,
            pageSize: 10,
          }
        );
        setCentreList(response.data || []);
      } catch (error) {
        console.error("Error fetching Centre:", error);
        toast.error("Failed to load Centre");
      }
    };
    fetchCentreList();
  }, []);
  const currentDate = new Date();
  // Ensure this library is installed
  const nepaliDateObj = new NepaliDate(currentDate);

  const nepaliMonths = [
    "बैशाख",
    "जेठ",
    "असार",
    "साउन",
    "भदौ",
    "आश्विन",
    "कार्तिक",
    "मंसिर",
    "पुष",
    "माघ",
    "फाल्गुण",
    "चैत्र",
  ];

  const nepaliWeekdays = [
    "आइतवार",
    "सोमवार",
    "मंगलवार",
    "बुधवार",
    "बिहीवार",
    "शुक्रवार",
    "शनिवार",
  ];

  function toNepaliDigits(strOrNum: string | number): string {
    const map: Record<string, string> = {
      "0": "०",
      "1": "१",
      "2": "२",
      "3": "३",
      "4": "४",
      "5": "५",
      "6": "६",
      "7": "७",
      "8": "८",
      "9": "९",
    };
    return strOrNum
      .toString()
      .split("")
      .map((char) => map[char] || char)
      .join("");
  }

  const bsYear = nepaliDateObj.getYear();
  const bsMonth = nepaliDateObj.getMonth();
  const bsDay = nepaliDateObj.getDate();
  const bsDayOfWeek = nepaliDateObj.getDay();

  const nepaliDate = ` ${nepaliWeekdays[bsDayOfWeek]}, ${nepaliMonths[bsMonth]} ${toNepaliDigits(bsDay)} , ${toNepaliDigits(bsYear)} `;

  return (
    <header className="bg-white dark:bg-gray-900 shadow-sm border-b dark:border-gray-700 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top bar with language toggle */}
        <div className="border-b dark:border-gray-700 py-2">
          <div className="flex justify-end items-center space-x-4">
            <div className="text-sm text-gray-600 dark:text-gray-300">
              <Tooltip>
                <TooltipTrigger> आज:{nepaliDate}</TooltipTrigger>
                <TooltipContent className=" m-1  bg-white dark:bg-[#121828] ">
                  <Card className="w-[100%] dark:bg-[#121828] ">
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center space-x-2 text-[#DC143C]">
                        <Calendar className="h-5 w-5" />
                        <span>आजको मिति</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <p className="text-sm font-medium">{nepaliDate}</p>
                        <p className="text-sm font-medium ">
                          {currentDate.toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                            weekday: "long",
                          })}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </TooltipContent>
              </Tooltip>
            </div>
            <div className="flex items-center space-x-2">
              {/* <div className="flex space-x-1">
                <Button variant="ghost" size="sm" className="text-xs">
                  नेपाली
                </Button>
                <Button variant="ghost" size="sm" className="text-xs">
                  English
                </Button>
              </div> */}
              <ModeToggle />
            </div>
          </div>
        </div>

        {/* Main header */}
        <div className="flex items-center justify-between h-16 static z-50">
          {/* Logo section */}
          <div className="flex items-center space-x-4">
            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setIsMobileNavOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </Button>

            {/* Logo */}
            <div className="flex items-center space-x-3">
              {/* Nepal flag inspired logo */}
              <div className="flex justify-center w-20 h-full">
                {/* <div className="w-10 h-8 bg-gradient-to-br from-[#DC143C] to-[#DC143C] relative">
                  <div className="absolute inset-0 border-r-8 border-r-[#003893] border-transparent"></div>
                  <div className="absolute top-1 left-1 w-2 h-2 border border-white rounded-full bg-white opacity-80"></div>
                  <div className="absolute bottom-1 right-1 w-1.5 h-1.5 bg-white rounded-full opacity-60"></div> */}
                {/* <img src="/AviyanLogo2.png" /> */}
                <Image
                  src="/AviyanLogo2.png"
                  alt="Aviyan Logo"
                  width={200}
                  height={60}
                />
              </div>
              <div className="flex flex-col">
                <Link href={"/"}>
                  <h1 className="text-2xl font-bold text-[#DC143C] leading-tight">
                    अभियान
                  </h1>
                  <span className="text-xs text-[#003893] font-medium tracking-wide">
                    ABHIYAN NEWS
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden lg:flex items-center space-x-8 ">
            {categories
              .slice(0, 9)
              .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))
              .map((item: NewsCategoryDto) => (
                <Link
                  key={item.id}
                  href={`/category/${item.slug}`}
                  className="text-gray-700 dark:text-gray-200 hover:text-[#DC143C] dark:hover:text-[#DC143C] font-medium transition-colors"
                >
                  {item.nameLocalized || item.name}
                </Link>
              ))}

            {categories.length > 9 && (
              <div className="relative group">
                <button className="text-gray-700 dark:text-gray-200 hover:text-[#DC143C] font-medium transition-colors">
                  ...
                </button>

                <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-600 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="py-2">
                    {categories.slice(9).map((item: NewsCategoryDto) => (
                      <Link
                        key={item.id}
                        href={`/category/${item.slug}`}
                        className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-[#DC143C] dark:hover:text-[#DC143C] transition-colors"
                      >
                        {item.nameLocalized || item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Organization Menu with Dropdown */}
            <div className="relative group">
              <button className="text-gray-700 dark:text-gray-200 hover:text-[#DC143C] dark:hover:text-[#DC143C] font-medium transition-colors flex items-center space-x-1">
                <span>संगठन</span>
                <svg
                  className="w-4 h-4 transition-transform group-hover:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Dropdown Menu */}
              <div className="absolute top-full right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-600 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-2">
                  <Link
                    href="/about"
                    className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-[#DC143C] dark:hover:text-[#DC143C] transition-colors"
                  >
                    संगठनको परिचय
                  </Link>
                  <Link
                    href="/about#mission"
                    className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-[#DC143C] dark:hover:text-[#DC143C] transition-colors"
                  >
                    लक्ष्य र दृष्टिकोण
                  </Link>

                  <div className="relative group/submenu">
                    <button className="flex justify-between items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-[#DC143C]">
                      केन्द्र
                      <svg
                        className="w-4 h-4 ml-2 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>

                    {/* Submenu */}
                    <div className="absolute left-full top-0 mt-0 ml-1 w-50 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-600 opacity-0 invisible group-hover/submenu:opacity-100 group-hover/submenu:visible transition-all duration-200">
                      {centreList.map((item: CentreListDto) => {
                        return (
                          <Link
                            key={item.id}
                            href={`/about/${item.id}`}
                            className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-[#DC143C]"
                          >
                            {item.centreName}
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  <Link
                    href="/about#departments"
                    className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-[#DC143C] dark:hover:text-[#DC143C] transition-colors"
                  >
                    विभागहरू
                  </Link>
                  <Link
                    href="/gallery"
                    className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-[#DC143C] dark:hover:text-[#DC143C] transition-colors"
                  >
                    फोटो ग्यालेरी
                  </Link>
                  <div className="border-t border-gray-100 dark:border-gray-600 my-1"></div>
                  <Link
                    href="/contact"
                    className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-[#DC143C] dark:hover:text-[#DC143C] transition-colors"
                  >
                    सम्पर्क
                  </Link>
                  <div className="border-t border-gray-100 dark:border-gray-600 my-1"></div>
                  <Link
                    href="/member-registration"
                    className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-[#DC143C] dark:hover:text-[#DC143C] transition-colors"
                  >
                    सदस्य बन्नुहाेस्
                  </Link>
                </div>
              </div>
            </div>
          </nav>

          {/* Search */}
          <div className="flex items-center space-x-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="search"
                placeholder="समाचार खोज्नुहोस्..."
                className="pl-10 pr-4 w-64 border-gray-300 dark:border-gray-600 focus:border-[#DC143C] focus:ring-[#DC143C] dark:bg-gray-800 dark:text-gray-200"
              />
            </div>

            {/* Mobile search button */}
            <Button variant="ghost" size="sm" className="md:hidden">
              <Search className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <MobileNav
        isOpen={isMobileNavOpen}
        onClose={() => setIsMobileNavOpen(false)}
      />
    </header>
  );
}
