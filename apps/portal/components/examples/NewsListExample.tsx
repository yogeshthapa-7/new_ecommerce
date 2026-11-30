"use client";

import { useCategoriesApi } from "@/api/categories.api";
import { useNewsPaginated, useNewsSearch } from "@/api/news";
import { Badge } from "@lapsi/ui/components/badge";
import { Button } from "@lapsi/ui/components/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@lapsi/ui/components/card";
import { Input } from "@lapsi/ui/components/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@lapsi/ui/components/select";
import { Skeleton } from "@lapsi/ui/components/skeleton";
import { ChevronLeft, ChevronRight, Filter, Search } from "lucide-react";
import { useState } from "react";

// Example component showing how to use the new API structure
export default function NewsListExample() {
  const [showSearch, setShowSearch] = useState(false);

  // Use the paginated news hook with initial parameters
  const newsQuery = useNewsPaginated({
    page: 1,
    pageSize: 12,
    sortBy: "publishedAt",
    sortOrder: "desc",
  });

  // Use categories for filtering
  const { getRootCategories } = useCategoriesApi();
  const categoriesQuery = getRootCategories();

  // Use search when search is active
  const searchHook = useNewsSearch(300); // 300ms debounce

  const {
    data: newsData,
    isLoading,
    error,
    params,
    setPage,
    setCategory,
    setSearch,
    setSortBy,
    toggleSortOrder,
    setFilters,
    resetFilters,
    hasNextPage,
    hasPrevPage,
    totalPages,
  } = newsQuery;

  const handleCategoryChange = (categoryId: string) => {
    if (categoryId === "all") {
      setCategory(0); // or handle "all categories"
    } else {
      setCategory(parseInt(categoryId));
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSearch(false);
    setSearch(searchHook.searchTerm);
  };

  if (error) {
    return (
      <Card className="max-w-4xl mx-auto">
        <CardContent className="p-6 text-center">
          <p className="text-red-600">समाचार लोड गर्न सकिएन: {error.message}</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            पुनः प्रयास गर्नुहोस्
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header with Search and Filters */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>समाचारहरू</CardTitle>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowSearch(!showSearch)}
              >
                <Search className="h-4 w-4 mr-2" />
                खोज्नुहोस्
              </Button>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                फिल्टर
              </Button>
            </div>
          </div>

          {/* Search Form */}
          {showSearch && (
            <form onSubmit={handleSearchSubmit} className="flex gap-2 pt-4">
              <Input
                type="text"
                placeholder="समाचार खोज्नुहोस्..."
                value={searchHook.searchTerm}
                onChange={(e) => searchHook.setSearchTerm(e.target.value)}
                className="flex-1"
              />
              <Button type="submit">खोज्नुहोस्</Button>
              {params.search && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    searchHook.setSearchTerm("");
                    setSearch("");
                  }}
                >
                  क्लियर गर्नुहोस्
                </Button>
              )}
            </form>
          )}
        </CardHeader>

        <CardContent>
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">श्रेणी:</span>
              <Select
                value={params.categoryId?.toString() || "all"}
                onValueChange={handleCategoryChange}
              >
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="श्रेणी छान्नुहोस्" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">सबै श्रेणी</SelectItem>
                  {categoriesQuery.data?.data?.data?.map((category: any) => (
                    <SelectItem
                      key={category.id}
                      value={category.id.toString()}
                    >
                      {category.nameLocalized || category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Sort Options */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">क्रमबद्ध:</span>
              <Select
                value={params.sortBy}
                onValueChange={(value) => setSortBy(value as any)}
              >
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="publishedAt">मिति अनुसार</SelectItem>
                  <SelectItem value="viewCount">लोकप्रियता अनुसार</SelectItem>
                  <SelectItem value="likeCount">मन पर्यो अनुसार</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm" onClick={toggleSortOrder}>
                {params.sortOrder === "desc" ? "↓" : "↑"}
              </Button>
            </div>

            {/* Feature Filters */}
            <div className="flex items-center gap-2">
              <Button
                variant={params.isBreaking ? "default" : "outline"}
                size="sm"
                onClick={() =>
                  setFilters({
                    isBreaking: !params.isBreaking,
                    isFeatured: params.isFeatured,
                  })
                }
              >
                ब्रेकिंग न्यूज
              </Button>
              <Button
                variant={params.isFeatured ? "default" : "outline"}
                size="sm"
                onClick={() =>
                  setFilters({
                    isBreaking: params.isBreaking,
                    isFeatured: !params.isFeatured,
                  })
                }
              >
                मुख्य समाचार
              </Button>
            </div>

            {/* Reset Filters */}
            <Button variant="ghost" size="sm" onClick={resetFilters}>
              रिसेट गर्नुहोस्
            </Button>
          </div>

          {/* Active Filters */}
          {(params.search ||
            params.categoryId ||
            params.isBreaking ||
            params.isFeatured) && (
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="text-sm text-gray-600">सक्रिय फिल्टरहरू:</span>
              {params.search && (
                <Badge variant="secondary">खोज: {params.search}</Badge>
              )}
              {params.categoryId && (
                <Badge variant="secondary">श्रेणी: {params.categoryId}</Badge>
              )}
              {params.isBreaking && (
                <Badge variant="destructive">ब्रेकिंग न्यूज</Badge>
              )}
              {params.isFeatured && (
                <Badge variant="default">मुख्य समाचार</Badge>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* News List */}
      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-4">
                <Skeleton className="h-48 w-full mb-4" />
                <Skeleton className="h-4 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/2" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {newsData?.data?.data.map((news: any) => (
            <Card key={news.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                {news.featuredImage && (
                  <img
                    src={news.featuredImage}
                    alt={news.featuredImageAlt || news.title}
                    className="w-full h-48 object-cover rounded-md mb-4"
                  />
                )}
                <div className="space-y-2">
                  {(news.isBreaking || news.isFeatured) && (
                    <div className="flex gap-2">
                      {news.isBreaking && (
                        <Badge variant="destructive" className="animate-pulse">
                          ब्रेकिंग
                        </Badge>
                      )}
                      {news.isFeatured && !news.isBreaking && (
                        <Badge variant="default">मुख्य</Badge>
                      )}
                    </div>
                  )}
                  <h3 className="font-semibold text-lg line-clamp-2">
                    {news.titleLocalized || news.title}
                  </h3>
                  {news.excerpt && (
                    <p className="text-gray-600 text-sm line-clamp-3">
                      {news.excerptLocalized || news.excerpt}
                    </p>
                  )}
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{news.authorName}</span>
                    <span>{news.viewCount?.toLocaleString()} पटक पढिएको</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Pagination */}
      {(newsData?.data?.data?.length || 0) > 0 && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">
                पृष्ठ {params.page} को {totalPages} - कुल{" "}
                {newsData?.data?.pagination.totalCount} समाचारहरू
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage(params.page! - 1)}
                  disabled={!hasPrevPage}
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  अघिल्लो
                </Button>
                <span className="px-3 py-1 text-sm">{params.page}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage(params.page! + 1)}
                  disabled={!hasNextPage}
                >
                  अर्को
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
