"use client";

import { CategoryNavigation } from "@/components/category/CategoryNavigation";
import { BreakingNewsCard } from "@/components/news/BreakingNewsCard";
import { CompactNewsCard } from "@/components/news/CompactNewsCard";
import { HeroNewsCard } from "@/components/news/HeroNewsCard";
import { StandardNewsCard } from "@/components/news/StandardNewsCard";
import { CategoryCountDto } from "@lapsi/portal-domain/models/category-count";
import { NewsDto } from "@lapsi/portal-domain/models/news";
import { NewsCategoryDto } from "@lapsi/portal-domain/models/news-category";
import { PUBLIC_API_URL } from "@lapsi/shared/config";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { useIsMobile } from "@lapsi/shared/hooks/use-mobile";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@lapsi/ui/components/card";
import { Separator } from "@lapsi/ui/components/separator";
import { useEffect, useState } from "react";

// Custom hooks for NewsPublic API using fetch and useState
const useNewsPublicData = () => {
  const [todayNews, setTodayNews] = useState<NewsDto[]>([]);
  const [breakingNews, setBreakingNews] = useState<NewsDto[]>([]);
  const [featuredNews, setFeaturedNews] = useState<NewsDto[]>([]);
  const [categoryCounts, setCategoryCounts] = useState<CategoryCountDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchNewsData = async (endpoint: string) => {
    try {
      const response = await fetch(
        `${PUBLIC_API_URL}/api/v1/news-public/${endpoint}`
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
        const [todayData, breakingData, featuredData, countsData] =
          await Promise.all([
            fetchNewsData("today"),
            fetchNewsData("breaking"),
            fetchNewsData("featured"),
            fetchNewsData("category-count"),
          ]);

        if (todayData) setTodayNews(todayData.data);
        if (breakingData) setBreakingNews(breakingData);
        if (featuredData) setFeaturedNews(featuredData);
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
    todayNews,
    breakingNews,
    featuredNews,
    categoryCounts,
    loading,
    error,
  };
};

export default function NewsHomePage() {
  const mobile = useIsMobile();
  // Fetch news data from NewsPublic API
  const { useGetPaginatedList: useGetCategories } = useApiService(
    "news-public/categorieslistpublic"
  );
  const newsPublicData = useNewsPublicData();

  const { data: categoriesData, isLoading: categoriesLoading } =
    useGetCategories<NewsCategoryDto>({
      page: 1,
      pageSize: 10,
    });

  // Process API data
  const categories = categoriesData?.data || [];
  const {
    todayNews,
    breakingNews,
    featuredNews,
    loading: newsLoading,
  } = newsPublicData;

  const heroNews = featuredNews[0]; // First featured news as hero
  const regularNews = todayNews
    .filter(
      (n: NewsDto) =>
        !breakingNews.some((bn: NewsDto) => bn.id === n.id) &&
        !featuredNews.some((fn: NewsDto) => fn.id === n.id)
    )
    .slice(0, 6);
  const mostReadNews = todayNews.slice(0, 15);

  // Loading states
  const isLoading = newsLoading || categoriesLoading;

  return (
    <div className="space-y-8">
      {/* Site Header */}
      <div className="bg-gradient-to-r from-[#DC143C] to-[#DC143C]/80 text-white rounded-lg p-8 text-center">
        <h1 className="text-3xl font-bold mb-2">देश बनाउने अभियान</h1>
        <p className="text-lg opacity-90">नेपालको भरपर्दो समाचार स्रोत</p>
        <p className="text-sm opacity-75 mt-2">Nepal's Trusted News Source</p>
      </div>

      {/* Category Navigation */}
      <CategoryNavigation
        categories={categories}
        variant="horizontal"
        showCounts
      />

      {/* Breaking News */}
      {breakingNews.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#DC143C]">ब्रेकिंग न्यूज</h2>
          <div className="space-y-3">
            {breakingNews.slice(0, 5).map((news: NewsDto) => (
              <BreakingNewsCard key={news.id} news={news} variant="banner" />
            ))}
          </div>
        </div>
      )}

      {/* Hero News */}
      {heroNews && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#DC143C]">मुख्य समाचार</h2>
          <HeroNewsCard news={heroNews} />
        </div>
      )}

      <Separator />

      {/* Loading State */}
      {isLoading && (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#DC143C] mx-auto"></div>
          <p className="mt-2 text-gray-600">समाचार लोड हुँदैछ...</p>
        </div>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3  gap-4">
        {/* Main News Column */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xl font-bold   text-[#DC143C] ">
            ताजा समाचारहरू
          </h3>
          <div className="grid gap-4">
            {todayNews.map((news: NewsDto) => (
              <StandardNewsCard
                key={news.id}
                news={news}
                variant="horizontal"
              />
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Most Read */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">धेरै पढिएका</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {mostReadNews.map((news: NewsDto, index: number) => (
                <div key={news.id}>
                  <CompactNewsCard
                    news={news}
                    showImage={false}
                    showMeta={false}
                    className="border-0 p-0"
                  />
                  {index < mostReadNews.length - 1 && (
                    <Separator className="mt-4" />
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
