"use client";

import { CategoryHeader } from "@/components/category/CategoryHeader";
import { CategoryNavigation } from "@/components/category/CategoryNavigation";
import { BreakingNewsCard } from "@/components/news/BreakingNewsCard";
import { CompactNewsCard } from "@/components/news/CompactNewsCard";
import { StandardNewsCard } from "@/components/news/StandardNewsCard";
import { NewsDto } from "@lapsi/portal-domain/models/news";
import { NewsCategoryDto } from "@lapsi/portal-domain/models/news-category";
import { PUBLIC_API_URL } from "@lapsi/shared/config";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { Button } from "@lapsi/ui/components/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@lapsi/ui/components/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@lapsi/ui/components/select";
import { ChevronLeft, ChevronRight, Filter } from "lucide-react";
import { use, useEffect, useState } from "react";

// Custom hook for category page data
const useCategoryPageData = (slug: string) => {
  const { useGetPaginatedList: useGetCategories } = useApiService(
    "news-public/categorieslistpublic"
  );
  const [category, setCategory] = useState<NewsCategoryDto | null>(null);
  const [categoryNews, setCategoryNews] = useState<NewsDto[]>([]);
  const [allCategories, setAllCategories] = useState<NewsCategoryDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all categories
  const { data: categoriesData, isLoading: categoriesLoading } =
    useGetCategories<NewsCategoryDto>({
      page: 1,
      pageSize: 20,
    });

  const fetchCategoryNews = async (categoryId: number) => {
    try {
      const response = await fetch(
        `${PUBLIC_API_URL}/api/news-public/category/${categoryId}`
      );
      if (!response.ok) {
        throw new Error(`Failed to fetch category news`);
      }
      return response.json();
    } catch (err) {
      console.error(`Error fetching category news:`, err);
      return [];
    }
  };

  useEffect(() => {
    const loadCategoryData = async () => {
      if (!categoriesData?.data || categoriesLoading) return;

      setLoading(true);
      setError(null);

      try {
        // Find category by slug
        const foundCategory = categoriesData.data.find(
          (cat: NewsCategoryDto) => cat.slug === slug
        );

        if (!foundCategory) {
          setError("Category not found");
          setCategory(null);
          setCategoryNews([]);
        } else {
          setCategory(foundCategory);
          setAllCategories(categoriesData.data);

          // Fetch news for this category
          const news = await fetchCategoryNews(foundCategory.id);
          setCategoryNews(news);
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load category data"
        );
      } finally {
        setLoading(false);
      }
    };

    loadCategoryData();
  }, [slug, categoriesData, categoriesLoading]);

  return {
    category,
    categoryNews,
    allCategories,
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
  const [sortBy, setSortBy] = useState("latest");
  const [currentPage, setCurrentPage] = useState(1);

  const { category, categoryNews, allCategories, loading, error } =
    useCategoryPageData(slug);

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#DC143C] mx-auto"></div>
        <p className="mt-2 text-gray-600">श्रेणी लोड हुँदैछ...</p>
      </div>
    );
  }

  if (error || !category) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-4 dark:text-white">
          श्रेणी फेला परेन
        </h1>
        <p className="text-gray-600 dark:text-white">
          {error || "माफ गर्नुहोस्, यो श्रेणी अवस्थित छैन।"}
        </p>
      </div>
    );
  }

  const breakingNews = categoryNews.filter((n) => n.isBreaking);
  const featuredNews = categoryNews.filter(
    (n) => n.isFeatured && !n.isBreaking
  );
  const regularNews = categoryNews.filter(
    (n) => !n.isFeatured && !n.isBreaking
  );

  return (
    <div className="space-y-8">
      {/* Category Header */}
      <CategoryHeader category={category} newsCount={categoryNews.length} />

      {/* Category Navigation */}
      <CategoryNavigation
        categories={allCategories}
        variant="horizontal"
        showCounts
      />

      {/* Breaking News */}
      {breakingNews.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-red-600">ब्रेकिंग न्यूज</h2>
          <div className="space-y-3">
            {breakingNews.map((news) => (
              <BreakingNewsCard key={news.id} news={news} variant="card" />
            ))}
          </div>
        </section>
      )}

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <span className="text-sm font-medium">क्रमबद्ध गर्नुहोस्:</span>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="latest">नयाँ पहिले</SelectItem>
                <SelectItem value="popular">लोकप्रिय</SelectItem>
                <SelectItem value="trending">ट्रेन्डिङ</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <p className="text-sm text-gray-500">
          कुल {categoryNews.length} समाचारहरू
        </p>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main News Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Featured News */}
          {featuredNews.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-gray-900">
                मुख्य समाचारहरू
              </h2>
              <div className="grid gap-6">
                {featuredNews.map((news) => (
                  <StandardNewsCard
                    key={news.id}
                    news={news}
                    variant="horizontal"
                  />
                ))}
              </div>
            </section>
          )}

          {/* Regular News */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900">अन्य समाचारहरू</h2>
            <div className="grid gap-6">
              {regularNews.map((news) => (
                <StandardNewsCard
                  key={news.id}
                  news={news}
                  variant="horizontal"
                />
              ))}
            </div>
          </section>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              अघिल्लो
            </Button>

            <div className="flex items-center gap-1">
              {[1, 2, 3].map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(page)}
                  className="w-8 h-8 p-0"
                >
                  {page}
                </Button>
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === 3}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              अर्को
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Most Read in Category */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                {category.nameLocalized} मा धेरै पढिएका
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {categoryNews.slice(0, 5).map((news, index) => (
                <div key={news.id}>
                  <CompactNewsCard
                    news={news}
                    showImage={false}
                    showMeta={false}
                  />
                  {index < 4 && <div className="h-px bg-gray-200 my-4" />}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Category Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">श्रेणी तथ्याङ्क</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-blue-600">
                    {categoryNews.length}
                  </p>
                  <p className="text-sm text-gray-600">कुल समाचार</p>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-green-600">
                    {breakingNews.length}
                  </p>
                  <p className="text-sm text-gray-600">ब्रेकिंग न्यूज</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
