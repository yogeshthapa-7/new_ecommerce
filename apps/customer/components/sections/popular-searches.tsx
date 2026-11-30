"use client";

import { CATEGORY_PLACEHOLDER_IMAGE } from "@lapsi/ecommerce-domain/config/entities/category.config";
import { CategoryListDto } from "@lapsi/ecommerce-domain/models/category";
import { Search, TrendingUp } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";

export interface PopularSearchItem {
  id: string;
  keyword: string;
  imageUrl?: string;
  categorySlug?: string;
  count?: number;
  trending?: boolean;
}

export interface PopularSearchesProps {
  /**
   * Array of search keywords or sections to display
   */
  searches?: PopularSearchItem[];
  /**
   * Categories to map images from
   */
  categories?: CategoryListDto[];
  /**
   * Maximum number of items to display
   */
  maxItems?: number;
  /**
   * Show trending badge for trending items
   */
  showTrending?: boolean;
  /**
   * Show search count for each item
   */
  showCount?: boolean;
  /**
   * Custom title for the section (overrides translation)
   */
  title?: string;
  /**
   * Custom subtitle for the section (overrides translation)
   */
  subtitle?: string;
  /**
   * Base URL for search links (defaults to /products)
   */
  searchBasePath?: string;
}

const DEFAULT_SEARCHES: PopularSearchItem[] = [
  { id: "1", keyword: "Electronics", categorySlug: "electronics", count: 1250, trending: true },
  { id: "2", keyword: "Fashion", categorySlug: "fashion", count: 890 },
  { id: "3", keyword: "Home & Kitchen", categorySlug: "home-kitchen", count: 720, trending: true },
  { id: "4", keyword: "Beauty Products", categorySlug: "beauty-products", count: 650 },
  { id: "5", keyword: "Sports & Fitness", categorySlug: "sports-fitness", count: 540 },
  { id: "6", keyword: "Books", categorySlug: "books", count: 480 },
  { id: "7", keyword: "Toys & Games", categorySlug: "toys-games", count: 420 },
  { id: "8", keyword: "Health & Wellness", categorySlug: "health-wellness", count: 380, trending: true },
  { id: "9", keyword: "Mobile Accessories", categorySlug: "mobile-accessories", count: 340 },
  { id: "10", keyword: "Jewelry", categorySlug: "jewelry", count: 290 },
];

export function PopularSearches({
  searches = DEFAULT_SEARCHES,
  categories,
  maxItems = 10,
  showTrending = true,
  showCount = false,
  title,
  subtitle,
  searchBasePath = "/products",
}: PopularSearchesProps) {
  const t = useTranslations("homepage.popularSearches");
  const locale = useLocale();

  const displaySearches = searches.slice(0, maxItems);

  const getImageForSearch = (search: PopularSearchItem): string | null => {
    if (search.imageUrl) return search.imageUrl;
    if (categories && search.categorySlug) {
      const category = categories.find(
        (c) => c.slug?.toLowerCase() === search.categorySlug?.toLowerCase()
      );
      return category?.imageUrl || null;
    }
    return null;
  };

  return (
    <section className="py-6 lg:py-8 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <TrendingUp className="w-4 h-4" />
            {t("badge")}
          </div>
          <h2 className="text-2xl lg:text-3xl font-bold mb-3">
            {title || t("title")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {subtitle || t("subtitle")}
          </p>
        </div>

        {/* Popular Searches Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
          {displaySearches.map((search) => {
            const imageUrl = getImageForSearch(search);
            return (
              <Link
                key={search.id}
                href={`/${locale}${searchBasePath}?q=${encodeURIComponent(search.keyword)}`}
                className="group relative overflow-hidden rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                {/* Trending Badge */}
                {showTrending && search.trending && (
                  <div className="absolute top-2 right-2 z-10">
                    <div className="flex items-center gap-1 bg-destructive/90 text-white px-2 py-0.5 rounded-full text-xs font-medium">
                      <TrendingUp className="w-3 h-3" />
                      Hot
                    </div>
                  </div>
                )}

                {/* Image Section */}
                <div className="relative h-24 w-full overflow-hidden bg-muted">
                  {imageUrl ? (
                    <Image
                      src={imageUrl}
                      alt={search.keyword}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        e.currentTarget.src = CATEGORY_PLACEHOLDER_IMAGE;
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
                      <Search className="w-8 h-8 text-primary/60" />
                    </div>
                  )}
                </div>

                {/* Keyword */}
                <div className="p-3 text-center">
                  <div className="font-semibold text-sm group-hover:text-primary transition-colors line-clamp-2">
                    {search.keyword}
                  </div>

                  {/* Search Count */}
                  {showCount && search.count && (
                    <div className="text-xs text-muted-foreground mt-1">
                      {search.count.toLocaleString()} searches
                    </div>
                  )}
                </div>
              </Link>
            );
          })}
        </div>

        {/* Alternative: Tag/Pill Style Layout */}
        {/* Uncomment below for horizontal scrolling pill layout */}
        {/* <div className="flex flex-wrap gap-3 justify-center">
          {displaySearches.map((search) => (
            <Link
              key={search.id}
              href={`/${locale}${searchBasePath}?q=${encodeURIComponent(search.keyword)}`}
              className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-muted hover:bg-primary/10 border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-md"
            >
              <Hash className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="font-medium text-sm group-hover:text-primary transition-colors">
                {search.keyword}
              </span>
              {showTrending && search.trending && (
                <TrendingUp className="w-3.5 h-3.5 text-destructive" />
              )}
              {showCount && search.count && (
                <span className="text-xs text-muted-foreground">
                  ({search.count})
                </span>
              )}
            </Link>
          ))}
        </div> */}
      </div>
    </section>
  );
}
