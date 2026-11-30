"use client";

import { NewsDto } from "@lapsi/portal-domain/models/news";
import { NewsCategoryDto } from "@lapsi/portal-domain/models/news-category";
import { PUBLIC_API_URL } from "@lapsi/shared/config";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { formatTimeAgo } from "@lapsi/shared/lib/utils";
import { Badge } from "@lapsi/ui/components/badge";
import { Card, CardContent } from "@lapsi/ui/components/card";
import ImageViewer from "@lapsi/ui/components/Image/image-viewer";
import { useEffect, useState } from "react";

// Custom hook for news home page data
const useNewsHomeData = () => {
  const { useGetPaginatedList: useGetCategories } =
    useApiService("news-category");
  const [featuredNews, setFeaturedNews] = useState<NewsDto[]>([]);
  const [breakingNews, setBreakingNews] = useState<NewsDto[]>([]);
  const [categoryCounts, setCategoryCounts] = useState<Record<string, number>>(
    {}
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all categories
  const { data: categoriesData, isLoading: categoriesLoading } =
    useGetCategories<NewsCategoryDto>({
      page: 1,
      pageSize: 20,
    });

  const categories = categoriesData?.data || [];

  const fetchNewsData = async (endpoint: string) => {
    try {
      const response = await fetch(
        `${PUBLIC_API_URL}/api/news-public/${endpoint}`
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
        const [featuredData, breakingData, countsData] = await Promise.all([
          fetchNewsData("featured"),
          fetchNewsData("breaking"),
          fetchNewsData("category-count"),
        ]);

        if (featuredData) setFeaturedNews(featuredData);
        if (breakingData) setBreakingNews(breakingData);
        if (countsData) setCategoryCounts(countsData);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch news data"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  return {
    featuredNews,
    breakingNews,
    categories,
    categoryCounts,
    loading: loading || categoriesLoading,
    error,
  };
};

export default function HomePage() {
  const {
    featuredNews,
    breakingNews,
    categories,
    categoryCounts,
    loading,
    error,
  } = useNewsHomeData();

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#DC143C] mx-auto"></div>
        <p className="mt-2 text-gray-600">समाचार लोड हुँदैछ...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600">समाचार लोड गर्न सकिएन: {error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#DC143C] to-[#DC143C]/80 text-white rounded-lg p-8 text-center">
        <h1 className="text-3xl font-bold mb-2">
          अभियान न्यूज पोर्टलमा स्वागत छ
        </h1>
        <p className="text-lg opacity-90">नेपालको भरपर्दो समाचार स्रोत</p>
        <p className="text-sm opacity-75 mt-2">
          Abhiyan News Portal - Nepal's Trusted News Source
        </p>
      </div>

      {/* Breaking News */}
      {breakingNews.length > 0 && (
        <div className="bg-[#DC143C] text-white p-4 rounded-lg">
          <div className="flex items-center space-x-4">
            <div className="bg-white text-[#DC143C] px-3 py-1 rounded font-bold text-sm animate-pulse">
              ब्रेकिङ न्यूज
            </div>
            <div className="flex-1 text-sm">
              {breakingNews.slice(0, 2).map((news: NewsDto, index: number) => (
                <span key={news.id}>
                  {news.titleLocalized || news.title}
                  {index < Math.min(breakingNews.length, 2) - 1 && " • "}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Featured News */}
      <div>
        <h2 className="text-2xl font-bold text-[#DC143C] mb-6">
          मुख्य समाचारहरू
        </h2>
        <div className="grid gap-6">
          {featuredNews.length > 0 ? (
            featuredNews.slice(0, 3).map((news: NewsDto) => {
              // Find category name
              const category = categories.find(
                (cat) => cat.id === news.newsCategoryId
              );
              const categoryName =
                category?.nameLocalized || category?.name || "समाचार";

              return (
                <Card
                  key={news.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <ImageViewer
                        imageGuid={news.featuredImage}
                        alt={news.featuredImageAlt || news.title || ""}
                        fill
                        divClassName="w-full h-48 md:h-full"
                        className=" object-cover"
                        priority
                      />
                    </div>
                    <div className="md:w-2/3 p-6">
                      <div className="flex items-center space-x-2 mb-3">
                        <Badge
                          variant="outline"
                          className="text-[#DC143C] border-[#DC143C]"
                        >
                          {categoryName}
                        </Badge>
                        <span className="text-sm text-gray-500">
                          {formatTimeAgo(
                            new Date(news.publishedAt || news.createdAt)
                          )}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-[#DC143C] transition-colors">
                        {news.titleLocalized || news.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {news.excerptLocalized || news.excerpt}
                      </p>
                      <div className="mt-4">
                        <span className="text-[#DC143C] text-sm font-medium hover:underline">
                          पूरा पढ्नुहोस् →
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600">कुनै मुख्य समाचार फेला परेन।</p>
            </div>
          )}
        </div>
      </div>

      {/* Categories Grid */}
      <div>
        <h2 className="text-2xl font-bold text-[#DC143C] mb-6">
          समाचार विभागहरू
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.length > 0 ? (
            categories.slice(0, 7).map((category: NewsCategoryDto) => {
              const count = categoryCounts[category.id] || 0;
              return (
                <Card
                  key={category.id}
                  className="text-center hover:shadow-md transition-shadow cursor-pointer"
                >
                  <CardContent className="p-4">
                    <div className="text-2xl mb-2">{category.icon || "📰"}</div>
                    <h3 className="font-medium text-gray-900">
                      {category.nameLocalized || category.name}
                    </h3>
                    <p className="text-sm text-gray-500">{count} समाचार</p>
                  </CardContent>
                </Card>
              );
            })
          ) : (
            <div className="col-span-full text-center py-8">
              <p className="text-gray-600">कुनै विभाग फेला परेन।</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
