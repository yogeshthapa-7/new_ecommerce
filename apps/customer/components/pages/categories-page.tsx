"use client";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";

import { MainLayout } from "@/components/layout/main-layout";
import { CATEGORY_PLACEHOLDER_IMAGE } from "@lapsi/ecommerce-domain/config/entities/category.config";
import { CategoryDto } from "@lapsi/ecommerce-domain/models/category";
import { PUBLIC_API_URL } from "@lapsi/shared/config";
import { Badge } from "@lapsi/ui/components";
import { Card } from "@lapsi/ui/components/card";
import { useEffect, useState } from "react";

interface CategoriesPageProps {
  locale: string;
}

export default function CategoriesPage({ locale }: CategoriesPageProps) {
  const t = useTranslations();

  const [allCategory, setAllCategory] = useState<CategoryDto[]>([]);
  const [popularCategory, setPopularCategory] = useState<CategoryDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCategoryData = async (endpoint: string) => {
    try {
      const response = await fetch(
        `${PUBLIC_API_URL}/api/v1/public/category/${endpoint}`
      );
      if (!response.ok) {
        throw new Error(`Failed to fetch ${endpoint}`);
      }
      return response.json();
    } catch (err) {
      console.error(`Error fetching ${endpoint}:`, err);
      return null;
    }
  };
  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      setError(null);

      try {
        const [allCategory, popularCategory] = await Promise.all([
          fetchCategoryData("all"),
          fetchCategoryData("popular"),
        ]);

        if (allCategory) setAllCategory(allCategory);
        if (popularCategory) setPopularCategory(popularCategory);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            {t("navigation.categories")}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Discover products across our diverse range of categories. From
            electronics to traditional crafts, find everything you need from
            verified vendors across Nepal.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {allCategory.map((category) => (
            <Link
              key={category.id}
              href={`/${locale}/products/category/${category.slug}`}
              className="group"
            >
              <Card className="h-full overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={category.imageUrl || CATEGORY_PLACEHOLDER_IMAGE}
                    alt={category.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-semibold text-white mb-1">
                      {category.name}
                    </h3>
                    <p className="text-white/90 text-sm">
                      {category.description}
                    </p>
                  </div>
                  <Badge
                    variant="secondary"
                    className="absolute top-4 right-4 bg-white/20 text-white border-white/30"
                  >
                    {/* ToDo Fetch Dynamic Count */}
                    100 products
                  </Badge>
                </div>
                {/* <CardContent className="p-4">
                  <div className="flex flex-wrap gap-2">
                    {category.subcategories.slice(0, 3).map((sub) => (
                      <Badge key={sub.id} variant="outline" className="text-xs">
                        {sub.name}
                      </Badge>
                    ))}
                    {category.subcategories.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{category.subcategories.length - 3} more
                      </Badge>
                    )}
                  </div>
                </CardContent> */}
              </Card>
            </Link>
          ))}
        </div>

        {/* Featured Categories Section */}
        <div className="border-t pt-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 text-center">
            Popular Categories
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {popularCategory.map((subcat: CategoryDto) => (
              <Link
                key={subcat.id}
                href={`/${locale}/products/category/${subcat.slug}`}
                className="group p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-colors text-center"
              >
                <div className="text-sm font-medium text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {subcat.name}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {/* ToDo Fetch Dynamic Count */}
                  100 items
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Browse All Products CTA */}
        <div className="text-center mt-12">
          <Link
            href={`/${locale}/products`}
            className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
          >
            Browse All Products
          </Link>
        </div>
      </div>
    </MainLayout>
  );
}
