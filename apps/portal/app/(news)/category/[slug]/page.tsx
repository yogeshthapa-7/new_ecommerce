"use client";

import { useCategoriesApi } from "@/api/categories.api";
import { CategoryHeader } from "@/components/category/CategoryHeader";
import { CategoryNavigation } from "@/components/category/CategoryNavigation";
import { CompactNewsCard } from "@/components/news/CompactNewsCard";
import { StandardNewsCard } from "@/components/news/StandardNewsCard";
import { NewsPublicDto } from "@lapsi/portal-domain/models/news";
import { PUBLIC_API_URL } from "@lapsi/shared/config";
import { useIsMobile } from "@lapsi/shared/hooks/use-mobile";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@lapsi/ui/components/card";
import { Separator } from "@lapsi/ui/components/separator";
import { notFound } from "next/navigation";
import { use, useEffect, useState } from "react";

// Custom hook for category page data
const useCategoryPageData = (slug: string) => {
  const { getAllCategories } = useCategoriesApi();
  // useApiService("news-category");
  const [categoryNews, setCategoryNews] = useState<NewsPublicDto[]>([]);
  const [categoryCounts, setCategoryCounts] = useState<Record<string, number>>(
    {}
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all categories
  const { data: categoriesData, isLoading: categoriesLoading } =
    getAllCategories();

  const categories = categoriesData?.data || [];
  const category = categories.find((cat) => cat.slug === slug);

  // Fetch category counts
  useEffect(() => {
    const fetchCategoryCounts = async () => {
      try {
        const response = await fetch(
          `${PUBLIC_API_URL}/api/v1/NewsPublic/category-count`
        );
        if (response.ok) {
          const counts = await response.json();
          setCategoryCounts(counts);
        }
      } catch (err) {
        console.error("Error fetching category counts:", err);
      }
    };
    fetchCategoryCounts();
  }, []);

  // Fetch category news when category is found
  useEffect(() => {
    const fetchCategoryNews = async () => {
      if (!slug) return;

      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `${PUBLIC_API_URL}/api/v1/NewsPublic/category/slug/${slug}`
        );
        if (!response.ok) {
          throw new Error(`Failed to fetch news for category ${slug}`);
        }
        const newsData = await response.json();
        //const parsed = z.array(NewsPublicDto).parse(newsData);
        setCategoryNews(newsData || []);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch category news"
        );
        console.error("Error fetching category news:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryNews();
  }, [slug]);

  return {
    category,
    categories,
    categoryNews,
    categoryCounts,
    loading: loading || categoriesLoading,
    error,
  };
};

export default function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const mobile = useIsMobile();

  const { category, categories, categoryNews, categoryCounts, loading, error } =
    useCategoryPageData(slug);

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#DC143C] mx-auto"></div>
        <p className="mt-2 text-gray-600">समाचार लोड हुँदैछ...</p>
      </div>
    );
  }

  if (!category) {
    notFound();
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600">समाचार लोड गर्न सकिएन: {error}</p>
      </div>
    );
  }

  const newsCount = categoryNews.length;
  const [leadStory, ...restNews] = categoryNews;

  // Get other categories for navigation
  const otherCategories = categories.filter((cat) => cat.slug !== slug);

  return (
    <div className="space-y-8">
      {/* Category Header */}
      <CategoryHeader category={category} newsCount={newsCount} />

      {/* Category Navigation */}
      {!mobile && (
        <CategoryNavigation
          categories={categories}
          variant="horizontal"
          showCounts
        />
      )}

      <Separator />

      {/* Main Content */}
      <div>
        <div className="flex items-center justify-between m-3">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {category.nameLocalized || category.name} समाचारहरू
          </h2>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {newsCount == 1
              ? `${newsCount} समाचार फेला पर्यो `
              : `${newsCount} समाचारहरू फेला पर्यो `}
          </span>
        </div>

        {categoryNews.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-[65%_35%] gap-8">
            {/* Main Column */}
            <div className="space-y-8">
              {/* Lead story */}
              {leadStory && (
                <StandardNewsCard news={leadStory} variant="vertical" />
              )}

              {/* Article grid */}
              {restNews.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {restNews.map((news: NewsPublicDto) => (
                    <StandardNewsCard
                      key={news.slug}
                      news={news}
                      variant="vertical"
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:mr-[31px]">
              <div className="lg:sticky lg:top-4 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">लोकप्रिय समाचारहरू</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {categoryNews
                      .slice(0, 5)
                      .map((news: NewsPublicDto, index: number) => (
                        <div key={news.slug}>
                          <CompactNewsCard
                            news={news as any}
                            showImage={false}
                            showMeta={true}
                            className="border-0 p-0"
                          />
                          {index < categoryNews.slice(0, 5).length - 1 && (
                            <Separator className="mt-4" />
                          )}
                        </div>
                      ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">{category.icon}</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              कुनै समाचार फेला परेन
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              यस श्रेणीमा हाल कुनै समाचार उपलब्ध छैन।
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
