"use client";

import { NewsCategoryDto } from "@lapsi/portal-domain/models/news-category";
import { Badge } from "@lapsi/ui/components/badge";
import { cn } from "@lapsi/ui/lib/utils";

interface CategoryHeaderProps {
  category: NewsCategoryDto;
  newsCount?: number;
  className?: string;
  showDescription?: boolean;
}

export function CategoryHeader({
  category,
  newsCount,
  className,
  showDescription = true,
}: CategoryHeaderProps) {
  return (
    <div
      className={cn(
        "border-b border-gray-200 dark:border-gray-700 pb-6",
        className
      )}
    >
      <div className="flex items-center gap-4">
        {category.icon && (
          <div
            className="flex h-12 w-12 items-center justify-center rounded-full text-2xl"
            style={{ backgroundColor: category.color || "#e5e7eb" }}
          >
            {category.icon}
          </div>
        )}

        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              {category.nameLocalized || category.name}
            </h1>

            {category.color && (
              <div
                className="h-4 w-4 rounded-full"
                style={{ backgroundColor: category.color }}
                aria-label="Category color"
              />
            )}
          </div>

          <div className="flex items-center gap-2">
            {newsCount !== undefined && (
              <Badge
                variant="secondary"
                className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200"
              >
                {newsCount} समाचारहरू
              </Badge>
            )}

            <Badge
              variant="outline"
              className="text-gray-600 dark:text-gray-400"
            >
              {category.slug}
            </Badge>
          </div>
        </div>
      </div>

      {showDescription &&
        (category.description || category.descriptionLocalized) && (
          <div className="mt-4">
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              {category.descriptionLocalized || category.description}
            </p>
          </div>
        )}
    </div>
  );
}
