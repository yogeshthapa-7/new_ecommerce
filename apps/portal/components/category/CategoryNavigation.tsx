"use client";

import { NewsCategoryDto } from "@lapsi/portal-domain/models/news-category";
import { Button } from "@lapsi/ui/components/button";
import { ScrollArea } from "@lapsi/ui/components/scroll-area";
import { cn } from "@lapsi/ui/lib/utils";
import { ChevronRight, Grid3X3 } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface CategoryNavigationProps {
  categories: NewsCategoryDto[];
  className?: string;
  variant?: "horizontal" | "vertical" | "dropdown";
  showCounts?: boolean;
  maxItems?: number;
}

export function CategoryNavigation({
  categories,
  className,
  variant = "horizontal",
  showCounts = false,
  maxItems,
}: CategoryNavigationProps) {
  const pathname = usePathname();

  const displayCategories = maxItems
    ? categories.slice(0, maxItems)
    : categories;

  const isActive = (categorySlug: string) => {
    return pathname.includes(`/category/${categorySlug}`);
  };

  if (variant === "vertical") {
    return (
      <nav className={cn("space-y-1", className)}>
        <Link href="/portal">
          <Button
            variant={pathname === "/portal" ? "default" : "ghost"}
            className="w-full justify-start"
          >
            <Grid3X3 className="mr-2 h-4 w-4" />
            सबै समाचार
          </Button>
        </Link>

        {displayCategories.map((category) => {
          const isActiveCategory = isActive(category.slug || "");

          return (
            <Link key={category.id} href={`/category/${category.slug}`}>
              <Button
                variant={isActiveCategory ? "default" : "ghost"}
                className="w-full justify-start"
              >
                {category.icon && (
                  <span className="mr-2 text-sm">{category.icon}</span>
                )}
                <span className="flex-1 text-left">
                  {category.nameLocalized || category.name}
                </span>
                <ChevronRight className="ml-1 h-3 w-3" />
              </Button>
            </Link>
          );
        })}
      </nav>
    );
  }

  if (variant === "dropdown") {
    return (
      <div className={cn("relative", className)}>
        <ScrollArea className="max-h-64">
          <div className="space-y-1 p-1">
            <Link href="/portal">
              <Button
                variant={pathname === "/portal" ? "default" : "ghost"}
                size="sm"
                className="w-full justify-start"
              >
                सबै समाचार
              </Button>
            </Link>

            {displayCategories.map((category) => {
              const isActiveCategory = isActive(category.slug!);

              return (
                <Link key={category.id} href={`/category/${category.slug}`}>
                  <Button
                    variant={isActiveCategory ? "default" : "ghost"}
                    size="sm"
                    className="w-full justify-start"
                  >
                    {category.icon && (
                      <span className="mr-2 text-sm">{category.icon}</span>
                    )}
                    <span className="flex-1 text-left">
                      {category.nameLocalized || category.name}
                    </span>
                  </Button>
                </Link>
              );
            })}
          </div>
        </ScrollArea>
      </div>
    );
  }

  // Horizontal variant (default)
  return (
    <nav className={cn("", className)}>
      <ScrollArea className="w-full">
        <div className="flex flex-wrap gap-2 pb-2">
          {displayCategories
            .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))
            .map((category) => {
              const isActiveCategory = isActive(category.slug!);

              return (
                <Link key={category.id} href={`/category/${category.slug}`}>
                  <Button
                    variant={isActiveCategory ? "default" : "outline"}
                    size="sm"
                    className="shrink-0 cursor-pointer"
                    style={
                      isActiveCategory
                        ? {
                            borderColor: category.color || "",
                            backgroundColor: category.color || "",
                          }
                        : {}
                    }
                  >
                    {category.icon && (
                      <span className="mr-1 text-sm">{category.icon}</span>
                    )}
                    {category.nameLocalized || category.name}
                  </Button>
                </Link>
              );
            })}
        </div>
      </ScrollArea>
    </nav>
  );
}
