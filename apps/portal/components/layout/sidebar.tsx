"use client";

import { CategoryCountDto } from "@lapsi/portal-domain/models/category-count";
import { NewsDto } from "@lapsi/portal-domain/models/news";
import { PUBLIC_API_URL } from "@lapsi/shared/config";
import { Badge } from "@lapsi/ui/components/badge";
import { Button } from "@lapsi/ui/components/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@lapsi/ui/components/card";
import { Separator } from "@lapsi/ui/components/separator";
import {
  Clock,
  ExternalLink,
  Eye,
  Heart,
  Share,
  TrendingUp,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Sidebar() {
  const [featuredNews, setFeaturedNews] = useState<NewsDto[]>([]);
  const [breakingNews, setBreakingNews] = useState<NewsDto[]>([]);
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
      try {
        setLoading(true);
        setError(null);
        const [featuredData, breakingNewsData, categoryCountData] =
          await Promise.all([
            fetchNewsData("featured"),
            fetchNewsData("breaking"),
            fetchNewsData("category-count"),
          ]);

        if (featuredData) setFeaturedNews(featuredData);
        if (breakingNewsData) setBreakingNews(breakingNewsData);
        if (categoryCountData) setCategoryCounts(categoryCountData);
        console.log(categoryCountData);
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

  return (
    <div className="space-y-6">
      {/* Featured News */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center space-x-2 text-[#DC143C]">
            <TrendingUp className="h-5 w-5" />
            <span>प्रमुख समाचार</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {featuredNews.map((news, index) => (
              <div key={news.id} className="space-y-2">
                <div className="flex items-start space-x-2">
                  <span className="text-[#DC143C] font-bold text-sm mt-1">
                    {index + 1}.
                  </span>
                  <div className="flex-1">
                    <Link href={`/news/${news.slug}`}>
                      <h4 className="text-sm font-medium leading-tight hover:text-[#DC143C] dark:hover:text-[#DC143C] cursor-pointer transition-colors">
                        {news.titleLocalized}
                      </h4>
                    </Link>

                    <div className="flex items-center justify-between mt-2">
                      <Badge variant="secondary" className="text-xs">
                        {news.categoryName}
                      </Badge>
                      <div className="flex items-center space-x-3 text-xs text-gray-500 dark:text-gray-400">
                        <span className="flex items-center space-x-1">
                          <Share className="h-3 w-3" />
                          <span>{news.shareCount}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Eye className="h-3 w-3" />
                          <span>{news.viewCount}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                {index < featuredNews.length - 1 && <Separator />}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Breaking News */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center space-x-2 text-[#DC143C]">
            <Clock className="h-5 w-5" />
            <span>ब्रेकिंग समाचार</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {breakingNews.map((news, index) => (
              <div key={index} className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-[#DC143C] rounded-full mt-2 flex-shrink-0"></div>
                <Link href={`/news/${news.slug}`}>
                  <p className="text-sm text-gray-700 dark:text-gray-300 hover:text-[#DC143C] dark:hover:text-[#DC143C] cursor-pointer transition-colors">
                    {news.titleLocalized || news.title}
                  </p>
                </Link>
              </div>
            ))}
          </div>
          <Button
            variant="outline"
            className="w-full mt-4 text-[#DC143C] border-[#DC143C] hover:bg-[#DC143C] hover:text-white"
          >
            थप समाचार हेर्नुहोस्
          </Button>
        </CardContent>
      </Card>

      {/* Categories */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center space-x-2 text-[#DC143C]">
            <Users className="h-5 w-5" />
            <span>समाचार विभागहरू</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {/* {categories.map((category, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors"
              >
                <span className="text-sm font-medium">{category.name}</span>
                <Badge className={category.color}>{category.count}</Badge>
              </div>
            ))} */}
            {/* {Object.entries(categoryCounts).map(([key, value]) => ( */}
            {categoryCounts.map((category) => (
              <Link href={`/category/${category.slug}`}>
                <div className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors">
                  <span className="text-sm font-medium">
                    {category.categoryName}
                  </span>
                  <Badge className="bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200">
                    {category.newsCount}
                  </Badge>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Social Media */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center space-x-2 text-[#DC143C]">
            <Heart className="h-5 w-5" />
            <span>हामीलाई फलो गर्नुहोस्</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 border-blue-600 dark:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20"
            >
              <span className="text-sm">Facebook</span>
            </Button>
            <Button
              variant="outline"
              className="flex items-center space-x-2 text-blue-400 dark:text-blue-300 border-blue-400 dark:border-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20"
            >
              <span className="text-sm">Twitter</span>
            </Button>
            <Button
              variant="outline"
              className="flex items-center space-x-2 text-red-600 dark:text-red-400 border-red-600 dark:border-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              <span className="text-sm">YouTube</span>
            </Button>
            <Button
              variant="outline"
              className="flex items-center space-x-2 text-pink-600 dark:text-pink-400 border-pink-600 dark:border-pink-400 hover:bg-pink-50 dark:hover:bg-pink-900/20"
            >
              <span className="text-sm">Instagram</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Advertisement Space */}
      <Card>
        <CardContent className="p-6">
          <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 rounded-lg p-8 text-center">
            <div className="text-gray-500 dark:text-gray-400 mb-2">
              <ExternalLink className="h-8 w-8 mx-auto mb-2" />
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">
              विज्ञापन स्थान
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Advertisement Space
            </p>
            <Button variant="outline" size="sm" className="mt-3 text-xs">
              विज्ञापन दिनुहोस्
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Weather Widget Placeholder */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-[#DC143C]">मौसम जानकारी</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center space-y-2">
            <div className="text-2xl">🌤️</div>
            <div className="space-y-1">
              <p className="font-medium">काठमाडौं</p>
              <p className="text-2xl font-bold text-[#DC143C]">२८°C</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                आंशिक बादल
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
