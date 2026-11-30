//XX:WIP:NOT USED YET: REMOVE IF NOT USED
"use client";

import { NewsCategoryDto } from "@lapsi/portal-domain/models/news-category";
import { ApiService, PaginatedRequest } from "@lapsi/shared/api/client";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { useQuery } from "@tanstack/react-query";

// Category types (you may need to create proper models for these)
export interface CategoryDto {
  id: number;
  name: string;
  nameLocalized?: string;
  slug: string;
  description?: string;
  descriptionLocalized?: string;
  parentCategoryId?: number;
  level: number;
  sortOrder: number;
  isActive: boolean;
  newsCount?: number;
  featuredImage?: string;
  metaTitle?: string;
  metaDescription?: string;
  children?: CategoryDto[];
  parent?: CategoryDto;
}

export interface CategoryListParams {
  page?: number;
  pageSize?: number;
  search?: string;
  parentCategoryId?: number | null; // null for root categories
  level?: number;
  isActive?: boolean;
  includeChildren?: boolean;
  includeNewsCount?: boolean;
}

// Categories API Hook
export const useCategoriesApi = () => {
  const apiService = useApiService("news-category");
  const api = new ApiService(
    `${process.env.NEXT_PUBLIC_API_URL}/api/v1/news-public`
  );

  const paginatedRequest: PaginatedRequest = {page:1,pageSize:10}
  return {
    // 1. Get all categories (for navigation/dropdown)
    getAllCategories: (includeInactive = false) =>
      useQuery({
        queryKey: ["categories", "all", includeInactive],
        queryFn: () =>
          api.getPaginatedList<NewsCategoryDto>(
            paginatedRequest,
            undefined,
            "categories"
          ),
        staleTime: 10 * 60 * 1000, // 10 minutes - categories don't change often
      }),

    // 2. Get root categories (for main navigation)
    getRootCategories: () =>
      useQuery({
        queryKey: ["categories", "root"],
        queryFn: async () => {
          const { useGetPaginatedList } = apiService;
          return useGetPaginatedList<CategoryDto>();
        },
        staleTime: 10 * 60 * 1000,
      }),

    // 3. Get category by ID with children
    getCategoryById: (id: number, includeChildren = true) =>
      useQuery({
        queryKey: ["categories", "detail", id, includeChildren],
        queryFn: async () => {
          const { useGetItem } = apiService;
          return useGetItem<CategoryDto>(id);
        },
        enabled: !!id,
        staleTime: 5 * 60 * 1000,
      }),

    // 4. Get category by slug
    getCategoryBySlug: (slug: string) =>
      useQuery({
        queryKey: ["categories", "slug", slug],
        queryFn: async () => {
          // This would need to be implemented in your API service
          const response = await fetch(`/api/categories/slug/${slug}`);
          if (!response.ok) throw new Error("Category not found");
          return response.json();
        },
        enabled: !!slug,
        staleTime: 5 * 60 * 1000,
      }),

    // 5. Get child categories
    getChildCategories: (parentCategoryId: number) =>
      useQuery({
        queryKey: ["categories", "children", parentCategoryId],
        queryFn: async () => {
          const { useGetPaginatedList } = apiService;
          return useGetPaginatedList<CategoryDto>();
        },
        enabled: !!parentCategoryId,
        staleTime: 10 * 60 * 1000,
      }),

    // 6. Get category hierarchy/breadcrumb
    getCategoryHierarchy: (categoryId: number) =>
      useQuery({
        queryKey: ["categories", "hierarchy", categoryId],
        queryFn: async () => {
          const response = await fetch(
            `/api/categories/${categoryId}/hierarchy`
          );
          if (!response.ok) throw new Error("Failed to get hierarchy");
          return response.json();
        },
        enabled: !!categoryId,
        staleTime: 10 * 60 * 1000,
      }),

    // 7. Get popular categories (by news count)
    getPopularCategories: (limit: number = 10) =>
      useQuery({
        queryKey: ["categories", "popular", limit],
        queryFn: async () => {
          const { useGetPaginatedList } = apiService;
          return useGetPaginatedList<CategoryDto>();
        },
        staleTime: 30 * 60 * 1000, // 30 minutes
      }),
  };
};

// Hook for category tree structure (useful for navigation components)
export const useCategoryTree = () => {
  const { getAllCategories } = useCategoriesApi();
  const categoriesQuery = getAllCategories();

  // Convert flat category list to tree structure
  const categoryTree = categoriesQuery.data
    ? buildCategoryTree((categoriesQuery?.data?.data as any) || [])
    : [];

  return {
    ...categoriesQuery,
    data: categoryTree,
    flatCategories: categoriesQuery.data || [],
  };
};

// Helper function to build tree from flat array
function buildCategoryTree(categories: CategoryDto[]): CategoryDto[] {
  const categoryMap = new Map<number, CategoryDto>();
  const rootCategories: CategoryDto[] = [];

  // First pass: create map of all categories
  categories.forEach((category) => {
    categoryMap.set(category.id, { ...category, children: [] });
  });

  // Second pass: build tree structure
  categories.forEach((category) => {
    const categoryWithChildren = categoryMap.get(category.id)!;

    if (category.parentCategoryId) {
      const parent = categoryMap.get(category.parentCategoryId);
      if (parent) {
        parent.children = parent.children || [];
        parent.children.push(categoryWithChildren);
      }
    } else {
      rootCategories.push(categoryWithChildren);
    }
  });

  // Sort categories by sortOrder
  const sortCategories = (cats: CategoryDto[]) => {
    cats.sort((a, b) => a.sortOrder - b.sortOrder);
    cats.forEach((cat) => {
      if (cat.children && cat.children.length > 0) {
        sortCategories(cat.children);
      }
    });
  };

  sortCategories(rootCategories);
  return rootCategories;
}

// Hook for category navigation breadcrumbs
export const useCategoryBreadcrumbs = (categoryId?: number) => {
  const { getCategoryHierarchy } = useCategoriesApi();

  return getCategoryHierarchy(categoryId!);
};
