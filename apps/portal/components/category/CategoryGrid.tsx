"use client";

import { NewsCategoryDto } from "@lapsi/portal-domain/models/news-category";
import { Badge } from "@lapsi/ui/components/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@lapsi/ui/components/card";
import { cn } from "@lapsi/ui/lib/utils";
import Link from "next/link";

interface CategoryGridProps {
  categories: NewsCategoryDto[];
  categoryCounts?: Record<number, number>;
  className?: string;
  columns?: 2 | 3 | 4;
  showCounts?: boolean;
}

export function CategoryGrid({
  categories,
  categoryCounts = {},
  className,
  columns = 3,
  showCounts = true,
}: CategoryGridProps) {
  const gridCols = {
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <div className={cn("grid gap-6", gridCols[columns], className)}>
      {categories.map((category) => {
        const newsCount = categoryCounts[category.id] || 0;

        return (
          <Link
            key={category.id}
            href={`/category/${category.slug}`}
            className="group"
          >
            <Card className="h-full transition-shadow hover:shadow-lg">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  {category.icon && (
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg text-xl"
                      style={{
                        backgroundColor: category.color || "#f3f4f6",
                        color: category.color ? "#ffffff" : "#374151",
                      }}
                    >
                      {category.icon}
                    </div>
                  )}

                  <div className="flex-1">
                    <CardTitle className="text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {category.nameLocalized || category.name}
                    </CardTitle>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                {category.description || category.descriptionLocalized ? (
                  <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mb-3">
                    {category.descriptionLocalized || category.description}
                  </p>
                ) : null}

                <div className="flex items-center justify-between">
                  {showCounts && (
                    <Badge
                      variant="secondary"
                      className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                    >
                      {newsCount} समाचार
                    </Badge>
                  )}

                  {category.color && (
                    <div
                      className="h-3 w-3 rounded-full ml-auto"
                      style={{ backgroundColor: category.color }}
                      aria-label="Category color"
                    />
                  )}
                </div>
              </CardContent>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
