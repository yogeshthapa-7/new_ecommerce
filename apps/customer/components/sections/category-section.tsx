"use client";

import { CATEGORY_PLACEHOLDER_IMAGE } from "@lapsi/ecommerce-domain/config/entities/category.config";
import { CategoryListDto } from "@lapsi/ecommerce-domain/models/category";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";

export function CategorySection() {
  const t = useTranslations("homepage.categories");
  const locale = useLocale();

  const { useGetPaginatedList: useGetCategories } =
    useApiService("public/category");
  const { data: categoriesData, isLoading: categoriesLoading } =
    useGetCategories<CategoryListDto>({
      page: 1,
      pageSize: 10,
    });

  return (
    <section className="py-6 lg:py-8 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-8">
          <h2 className="text-2xl lg:text-3xl font-bold mb-3">{t("title")}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            {t("subtitle")}
          </p>
        </div>

        {/* Horizontal Scrolling Categories */}
        <div className="relative">
          <div className="overflow-x-auto overflow-y-hidden scrollbar-hide scroll-smooth pb-4">
            <div className="flex gap-6 min-w-max px-1">
              {categoriesData?.data.map((category) => {
                return (
                  <Link
                    key={category.id}
                    href={`/${locale}/products/category/${category.slug}`}
                    className="group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex-shrink-0 w-[280px] md:w-[320px]"
                  >
                    {/* Category Image */}
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={category.imageUrl || CATEGORY_PLACEHOLDER_IMAGE}
                        alt={category.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />

                      {/* Floating Elements */}
                      <div className="absolute top-4 right-4 z-10">
                        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                          <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>

                    {/* Category Info */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {/* ToDo Fetch Dynamic Counts */}
                        10 Products
                      </p>

                      {/* Hover Effect */}
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="flex items-center text-primary font-medium text-sm">
                          Explore Now
                          <ArrowRight className="ml-1 w-4 h-4" />
                        </div>
                      </div>
                    </div>

                    {/* Decorative Corner */}
                    <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-white/10 to-transparent"></div>
                  </Link>
                );
              })}

              {/* View More Categories Card */}
              <Link
                href={`/${locale}/categories`}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-2 border-dashed border-primary/30 hover:border-primary/60 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex-shrink-0 w-[280px] md:w-[320px] flex flex-col items-center justify-center gap-4 p-6"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
                  <ArrowRight className="w-8 h-8 text-primary group-hover:translate-x-1 transition-transform" />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    View All Categories
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Explore all product categories
                  </p>
                </div>
              </Link>
            </div>
          </div>

          {/* Scroll Fade Indicators */}
          <div className="absolute top-0 right-0 h-full w-12 bg-gradient-to-l from-muted/30 to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
