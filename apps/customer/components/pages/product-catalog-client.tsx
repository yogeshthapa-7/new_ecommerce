"use client";

import {
  ChevronLeft,
  ChevronRight,
  Filter,
  Grid,
  List,
  Loader2,
  Search,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { Badge } from "@lapsi/ui/components/badge";
import { Button } from "@lapsi/ui/components/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@lapsi/ui/components/card";
import { Checkbox } from "@lapsi/ui/components/checkbox";
import { Input } from "@lapsi/ui/components/input";
import { Label } from "@lapsi/ui/components/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@lapsi/ui/components/select";
import { Skeleton } from "@lapsi/ui/components/skeleton";
import { Slider } from "@lapsi/ui/components/slider";

import { ProductDto } from "@lapsi/ecommerce-domain/models/product";
import {
  DEFAULT_MAX_PRICE,
  filterStateToUrlParams,
  ProductFilterState,
} from "@lapsi/shared/utils/filter-builder";
import ProductCard_04 from "../product/product-card-04";

interface Category {
  id: number;
  name: string;
}

interface ProductCatalogClientProps {
  products: ProductDto[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  categories: Category[];
  filterState: ProductFilterState;
  sortBy: string;
  sortDirection: "asc" | "desc";
  isLoading: boolean;
  onFilterChange: (updates: Partial<ProductFilterState>) => void;
  onSortChange: (sortBy: string, direction: "asc" | "desc") => void;
  onPageChange: (page: number) => void;
  onClearFilters: () => void;
}

export default function ProductCatalogClient({
  products,
  totalCount,
  currentPage,
  pageSize,
  categories,
  filterState,
  sortBy,
  sortDirection,
  isLoading,
  onFilterChange,
  onSortChange,
  onPageChange,
  onClearFilters,
}: ProductCatalogClientProps) {
  const t = useTranslations();
  const router = useRouter();

  // View state (kept local as it's UI-only)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Calculate total pages
  const totalPages = Math.ceil(totalCount / pageSize);

  // Check if any filters are active
  const hasActiveFilters =
    (filterState.search && filterState.search.trim() !== "") ||
    (filterState.categoryId && filterState.categoryId > 0) ||
    (filterState.minPrice && filterState.minPrice > 0) ||
    (filterState.maxPrice && filterState.maxPrice < DEFAULT_MAX_PRICE) ||
    filterState.inStockOnly ||
    filterState.freeShippingOnly;

  // Update URL when filters change (for shareable URLs)
  useEffect(() => {
    const params = filterStateToUrlParams(filterState);

    // Add sort to URL if not default
    if (sortBy !== "id") params.set("sort", sortBy);

    const newUrl = params.toString() ? `?${params.toString()}` : "";
    router.replace(newUrl, { scroll: false });
  }, [filterState, sortBy, router]);

  // Map UI sort options to API sort fields
  const handleSortOptionChange = (option: string) => {
    switch (option) {
      case "priceAsc":
        onSortChange("price", "asc");
        break;
      case "priceDesc":
        onSortChange("price", "desc");
        break;
      case "newest":
        onSortChange("createdAt", "desc");
        break;
      case "featured":
      default:
        onSortChange("isFeatured", "desc");
        break;
    }
  };

  // Get current sort option for display
  const getCurrentSortOption = () => {
    if (sortBy === "price" && sortDirection === "asc") return "priceAsc";
    if (sortBy === "price" && sortDirection === "desc") return "priceDesc";
    if (sortBy === "createdAt") return "newest";
    return "featured";
  };

  // Loading skeleton for product cards
  const ProductSkeleton = () => (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
      <Skeleton className="h-48 w-full" />
      <div className="p-4 space-y-3">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-6 w-1/3" />
        <div className="flex gap-2">
          <Skeleton className="h-10 flex-1" />
          <Skeleton className="h-10 flex-1" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Filters Sidebar */}
      <div className="lg:w-70 space-y-6">
        {/* Search */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              {t("navigation.search")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              placeholder={t("navigation.search")}
              value={filterState.search || ""}
              onChange={(e) => onFilterChange({ search: e.target.value })}
            />
          </CardContent>
        </Card>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                {t("products.filters.title")}
              </span>
              <Button variant="ghost" size="sm" onClick={onClearFilters}>
                {t("products.filters.clear")}
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Category Filter - using ID instead of name */}
            <div>
              <Label className="text-sm font-medium mb-3 block">
                {t("products.filters.category")}
              </Label>
              <Select
                value={filterState.categoryId?.toString() || "all"}
                onValueChange={(value) =>
                  onFilterChange({
                    categoryId: value === "all" ? undefined : parseInt(value),
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem
                      key={category.id}
                      value={category.id.toString()}
                    >
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Price Range */}
            <div>
              <Label className="text-sm font-medium mb-3 block">
                {t("products.filters.price")}
              </Label>
              <div className="px-2">
                <Slider
                  value={[
                    filterState.minPrice ?? 0,
                    filterState.maxPrice ?? DEFAULT_MAX_PRICE,
                  ]}
                  onValueChange={([min, max]) =>
                    onFilterChange({ minPrice: min, maxPrice: max })
                  }
                  max={DEFAULT_MAX_PRICE}
                  min={0}
                  step={500}
                  className="mb-2"
                />
                <div className="flex justify-between text-sm text-gray-500">
                  <span>
                    Rs. {(filterState.minPrice ?? 0).toLocaleString()}
                  </span>
                  <span>
                    Rs.{" "}
                    {(filterState.maxPrice ?? DEFAULT_MAX_PRICE).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Stock Filter */}
            <div className="flex items-center space-x-2">
              <Checkbox
                id="inStock"
                checked={filterState.inStockOnly || false}
                onCheckedChange={(checked) =>
                  onFilterChange({ inStockOnly: checked === true })
                }
              />
              <Label htmlFor="inStock">{t("products.filters.inStock")}</Label>
            </div>

            {/* Free Shipping Filter */}
            <div className="flex items-center space-x-2">
              <Checkbox
                id="freeShipping"
                checked={filterState.freeShippingOnly || false}
                onCheckedChange={(checked) =>
                  onFilterChange({ freeShippingOnly: checked === true })
                }
              />
              <Label htmlFor="freeShipping">
                {t("products.filters.freeShipping")}
              </Label>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Products Area */}
      <div className="flex-1">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex items-center gap-2">
            {isLoading ? (
              <Skeleton className="h-5 w-32" />
            ) : (
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {totalCount} products found
              </span>
            )}
            {hasActiveFilters && <Badge variant="secondary">Filtered</Badge>}
          </div>

          <div className="flex items-center gap-4">
            {/* Sort */}
            <Select
              value={getCurrentSortOption()}
              onValueChange={handleSortOptionChange}
            >
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">
                  {t("products.sort.featured")}
                </SelectItem>
                <SelectItem value="newest">
                  {t("products.sort.newest")}
                </SelectItem>
                <SelectItem value="priceAsc">
                  {t("products.sort.priceAsc")}
                </SelectItem>
                <SelectItem value="priceDesc">
                  {t("products.sort.priceDesc")}
                </SelectItem>
              </SelectContent>
            </Select>

            {/* View Toggle */}
            <div className="flex border rounded-lg">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="rounded-r-none"
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="rounded-l-none"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
                : "space-y-4"
            }
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        ) : products.length === 0 ? (
          /* Empty State */
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
              {t("products.catalog.noProducts")}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {t("products.catalog.tryDifferentFilters")}
            </p>
            <Button onClick={onClearFilters}>
              {t("products.filters.clear")}
            </Button>
          </div>
        ) : (
          /* Products Grid/List */
          <>
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
                  : "space-y-4"
              }
            >
              {products.map((product) => (
                <div
                  key={product.id}
                  className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  <ProductCard_04
                    id={product.id}
                    name={product.name}
                    vendorName={product.vendorName || "Unknown Vendor"}
                    productImage={
                      product.productImage ||
                      `https://picsum.photos/400/300?random=${product.id}`
                    }
                    price={product.price}
                    salePrice={product.salePrice ?? 0}
                    discount={
                      product.salePrice
                        ? Math.round(
                            ((product.price - product.salePrice) /
                              product.price) *
                              100
                          )
                        : undefined
                    }
                    isNew={product.isNew}
                    isFeatured={product.isFeatured}
                    isOnSale={product.isOnSale}
                    rating={4.5}
                    reviewCount={(Math.floor(product.id * 7.5) % 100) + 10}
                    locale="en"
                    isInWishlist={false}
                    onToggleWishlist={(id) =>
                      console.log("Toggled wishlist for:", id)
                    }
                    onAddToCart={() => product.id}
                    tagText={false}
                  />
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4 mt-8">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onPageChange(currentPage - 1)}
                  disabled={currentPage === 1 || isLoading}
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Previous
                </Button>

                <div className="flex items-center gap-2">
                  {/* Show page numbers */}
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum: number;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (currentPage <= 3) {
                      pageNum = i + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = currentPage - 2 + i;
                    }

                    return (
                      <Button
                        key={pageNum}
                        variant={
                          currentPage === pageNum ? "default" : "outline"
                        }
                        size="sm"
                        onClick={() => onPageChange(pageNum)}
                        disabled={isLoading}
                        className="w-10"
                      >
                        {pageNum}
                      </Button>
                    );
                  })}

                  {totalPages > 5 && currentPage < totalPages - 2 && (
                    <>
                      <span className="text-gray-400">...</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onPageChange(totalPages)}
                        disabled={isLoading}
                        className="w-10"
                      >
                        {totalPages}
                      </Button>
                    </>
                  )}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onPageChange(currentPage + 1)}
                  disabled={currentPage >= totalPages || isLoading}
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            )}

            {/* Results summary */}
            <div className="text-center text-sm text-gray-500 mt-4">
              Showing {(currentPage - 1) * pageSize + 1} -{" "}
              {Math.min(currentPage * pageSize, totalCount)} of {totalCount}{" "}
              products
            </div>
          </>
        )}
      </div>
    </div>
  );
}
