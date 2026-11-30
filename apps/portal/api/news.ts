//XX:WIP:NOT USED YET: REMOVE IF NOT USED
"use client";

import { ListNewsDto, NewsDto } from "@lapsi/portal-domain/models/news";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";

// Types for API parameters
export interface NewsListParams {
  page?: number;
  pageSize?: number;
  search?: string;
  categoryId?: number;
  isBreaking?: boolean;
  isFeatured?: boolean;
  sortBy?: "publishedAt" | "viewCount" | "likeCount" | "createdAt";
  sortOrder?: "asc" | "desc";
  tags?: string;
  authorName?: string;
}

export interface NewsReactionData {
  emoji: string;
  label: string;
  labelNepali: string;
  count: number;
}

// News API Hook - Contains all news-related API operations
export const useNewsApi = () => {
  const queryClient = useQueryClient();
  const { useGetPaginatedList, useGetBySlug, useCreate, useUpdate, useDelete } =
    useApiService("news");

  // 1. Get single news by slug
  const getNewsBySlug = (slug: string) =>
    useQuery({
      queryKey: ["news", "detail", slug],
      queryFn: () => useGetBySlug<NewsDto>(slug),
      enabled: !!slug,
      staleTime: 5 * 60 * 1000, // 5 minutes
    });

  // 2. Get paginated news list with parameters
  const getNewsList = (params?: NewsListParams) =>
    useQuery({
      queryKey: ["news", "list", params],
      queryFn: () => useGetPaginatedList<ListNewsDto>(params || {}),
      staleTime: 2 * 60 * 1000, // 2 minutes
    });

  // 3. Get related news for a specific news item
  const getRelatedNews = (newsId: string, limit: number = 4) =>
    useQuery({
      queryKey: ["news", "related", newsId, limit],
      queryFn: () =>
        useGetPaginatedList<ListNewsDto>({
          page: 1,
          pageSize: limit,
        }),
      enabled: !!newsId,
    });

  // 4. Search news with debouncing
  const searchNews = (searchTerm: string, limit: number = 10) =>
    useQuery({
      queryKey: ["news", "search", searchTerm, limit],
      queryFn: () =>
        useGetPaginatedList<ListNewsDto>({
          pageSize: limit,
        }),
      enabled: searchTerm.length > 2, // Only search when term is longer than 2 chars
      staleTime: 30 * 1000, // 30 seconds
    });

  // 5. Get breaking news
  const getBreakingNews = (limit: number = 5) =>
    useQuery({
      queryKey: ["news", "breaking", limit],
      queryFn: () =>
        useGetPaginatedList<ListNewsDto>({
          pageSize: limit,
          sortBy: "publishedAt",
        }),
      refetchInterval: 60 * 1000, // Refetch every minute for breaking news
    });

  // 6. Get featured news
  const getFeaturedNews = (limit: number = 10) =>
    useQuery({
      queryKey: ["news", "featured", limit],
      queryFn: () =>
        useGetPaginatedList<ListNewsDto>({
          pageSize: limit,
          sortBy: "publishedAt",
        }),
    });

  // 7. Get trending news (based on view count)
  const getTrendingNews = (
    limit: number = 10,
    timeFrame: "day" | "week" | "month" = "day"
  ) =>
    useQuery({
      queryKey: ["news", "trending", timeFrame, limit],
      queryFn: () =>
        useGetPaginatedList<ListNewsDto>({
          pageSize: limit,
          sortBy: "viewCount",
          // Add timeframe logic here based on your API
        }),
      staleTime: 10 * 60 * 1000, // 10 minutes
    });

  // 8. Increment view count
  const incrementViewCount = useMutation({
    mutationFn: async (newsId: string) => {
      // Replace with your actual API call
      const response = await fetch(`/api/news/${newsId}/view`, {
        method: "POST",
      });
      if (!response.ok) throw new Error("Failed to increment view count");
      return response.json();
    },
    onSuccess: (_, newsId) => {
      // Invalidate related queries to refresh data
      queryClient.invalidateQueries({ queryKey: ["news", "detail"] });
      queryClient.invalidateQueries({ queryKey: ["news", "trending"] });
    },
  });

  // 9. Like/Unlike news
  const toggleLike = useMutation({
    mutationFn: async (newsId: string) => {
      const response = await fetch(`/api/news/${newsId}/like`, {
        method: "POST",
      });
      if (!response.ok) throw new Error("Failed to toggle like");
      return response.json();
    },
    onSuccess: (_, newsId) => {
      queryClient.invalidateQueries({ queryKey: ["news", "detail"] });
    },
  });

  // 10. Save/Unsave news for later
  const toggleSave = useMutation({
    mutationFn: async (newsId: string) => {
      const response = await fetch(`/api/news/${newsId}/save`, {
        method: "POST",
      });
      if (!response.ok) throw new Error("Failed to toggle save");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["news", "saved"] });
    },
  });

  return {
    // Query hooks
    getNewsBySlug,
    getNewsList,
    getRelatedNews,
    searchNews,
    getBreakingNews,
    getFeaturedNews,
    getTrendingNews,

    // Mutation hooks
    incrementViewCount,
    toggleLike,
    toggleSave,
  };
};

// Advanced hook for paginated news with state management
export const useNewsPaginated = (initialParams: NewsListParams = {}) => {
  const [params, setParams] = useState<NewsListParams>({
    page: 1,
    pageSize: 12,
    sortBy: "publishedAt",
    sortOrder: "desc",
    ...initialParams,
  });

  const query = useQuery({
    queryKey: ["news", "paginated", params],
    queryFn: () => {
      const { useGetPaginatedList } = useApiService("news");
      return useGetPaginatedList<ListNewsDto>(params);
    },
  });

  // Helper functions for easy parameter updates
  const updateParams = (newParams: Partial<NewsListParams>) => {
    setParams((prev) => ({ ...prev, ...newParams }));
  };

  const setPage = (page: number) => updateParams({ page });
  const setCategory = (categoryId: number) =>
    updateParams({ categoryId, page: 1 });
  const setSearch = (search: string) => updateParams({ search, page: 1 });
  const setSortBy = (sortBy: NewsListParams["sortBy"]) =>
    updateParams({ sortBy, page: 1 });
  const toggleSortOrder = () =>
    updateParams({
      sortOrder: params.sortOrder === "asc" ? "desc" : "asc",
      page: 1,
    });
  const setFilters = (
    filters: Pick<NewsListParams, "isBreaking" | "isFeatured">
  ) => updateParams({ ...filters, page: 1 });

  const resetFilters = () =>
    setParams({
      page: 1,
      pageSize: params.pageSize,
      sortBy: "publishedAt",
      sortOrder: "desc",
    });

  return {
    ...query,
    params,
    setParams: updateParams,

    // Helper functions
    setPage,
    setCategory,
    setSearch,
    setSortBy,
    toggleSortOrder,
    setFilters,
    resetFilters,

    // Pagination helpers
    nextPage: () => setPage((params.page || 1) + 1),
    prevPage: () => setPage(Math.max(1, (params.page || 1) - 1)),
    hasNextPage:
      query.data?.data?.pagination?.totalCount ||
      0 > (params.pageSize || 0) ||
      false,
    hasPrevPage: (params.page || 1) > 1,
    totalPages: Math.ceil(
      (query.data?.data?.pagination?.totalCount || 0) / (params.pageSize || 1)
    ),
    totalItems: query.data?.data?.pagination?.totalCount || 0,
  };
};

// Hook specifically for news search with debouncing
export const useNewsSearch = (debounceMs: number = 500) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

  // Debounce the search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [searchTerm, debounceMs]);

  const { searchNews } = useNewsApi();
  const searchQuery = searchNews(debouncedSearchTerm);

  return {
    searchTerm,
    setSearchTerm,
    isSearching: searchTerm !== debouncedSearchTerm,
    searchResults: searchQuery.data?.data || [],
    isLoading: searchQuery.isLoading,
    error: searchQuery.error,
  };
};
