"use client";

import { NewsDto } from "@lapsi/portal-domain/models/news";
import { formatTimeAgo } from "@lapsi/shared/lib/utils";
import { Badge } from "@lapsi/ui/components/badge";
import { Card, CardContent } from "@lapsi/ui/components/card";
import ImageViewer from "@lapsi/ui/components/Image/image-viewer";
import { cn } from "@lapsi/ui/lib/utils";
import { Clock, Radio } from "lucide-react";
import Link from "next/link";

interface BreakingNewsCardProps {
  news: NewsDto;
  className?: string;
  variant?: "banner" | "card" | "ticker";
}

export function BreakingNewsCard({
  news,
  className,
  variant = "card",
}: BreakingNewsCardProps) {
  if (variant === "banner") {
    return (
      <div
        className={cn(
          "relative overflow-hidden bg-gradient-to-r from-red-600 via-red-500 to-orange-500 text-white",
          className
        )}
      >
        <div className="absolute inset-0 bg-red-600/20" />
        <div className="relative flex items-center gap-4 p-4">
          <div className="flex items-center gap-2">
            <Radio className="h-5 w-5 animate-pulse text-white" />
            <Badge
              variant="secondary"
              className="bg-white text-red-600 font-bold"
            >
              ब्रेकिंग न्यूज
            </Badge>
          </div>

          <div className="flex-1">
            <Link
              href={`/news/${news.slug || news.title?.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <h2 className="text-lg font-bold hover:text-yellow-200 transition-colors">
                {news.titleLocalized || news.title}
              </h2>
            </Link>
            <div className="mt-1 flex items-center gap-2 text-sm text-red-100">
              <Clock className="h-3 w-3" />
              {news.publishedAt && (
                <time dateTime={new Date(news.publishedAt!)?.toISOString()}>
                  {news.publishedAt ? formatTimeAgo(news.publishedAt) : ""}
                </time>
              )}
              {news.location && (
                <>
                  <span>•</span>
                  <span>📍 {news.location}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "ticker") {
    return (
      <div
        className={cn(
          "flex items-center gap-2 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20 p-2 text-sm",
          className
        )}
      >
        <Badge variant="destructive" className="animate-pulse text-xs">
          ब्रेकिंग
        </Badge>
        <Link
          href={`/news/${news.slug || news.title?.toLowerCase().replace(/\s+/g, "-")}`}
          className="flex-1 font-medium text-gray-900 dark:text-gray-100 hover:text-red-600 dark:hover:text-red-400"
        >
          {news.titleLocalized || news.title}
        </Link>
        {news.publishedAt && (
          <time dateTime={new Date(news.publishedAt!)?.toISOString()}>
            {news.publishedAt ? formatTimeAgo(news.publishedAt) : ""}
          </time>
        )}
      </div>
    );
  }

  return (
    <Card
      className={cn(
        "group overflow-hidden border-l-4 border-red-500 bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20",
        className
      )}
    >
      <CardContent className="p-4">
        <div className="mb-2 flex items-center gap-2">
          <Radio className="h-4 w-4 animate-pulse text-red-600" />
          <Badge variant="destructive" className="animate-pulse">
            ब्रेकिंग न्यूज
          </Badge>
          {news.publishedAt && (
            <time dateTime={new Date(news.publishedAt!)?.toISOString()}>
              {news.publishedAt ? formatTimeAgo(news.publishedAt) : ""}
            </time>
          )}
        </div>

        <div className="flex gap-3">
          {news.featuredImage && (
            <div className="relative aspect-square w-20 flex-shrink-0 overflow-hidden rounded-md">
              <ImageViewer
                imageGuid={news.featuredImage}
                alt={news.featuredImageAlt || news.title || ""}
                fill
                divClassName=""
                className="transition-transform duration-300 group-hover:scale-105 object-cover"
                priority
              />
            </div>
          )}

          <div className="flex-1 min-w-0">
            <Link
              href={`/news/${news.slug || news.title?.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <h3 className="mb-1 line-clamp-2 font-semibold text-gray-900 dark:text-gray-100 transition-colors hover:text-red-600 dark:hover:text-red-400">
                {news.titleLocalized || news.title}
              </h3>
            </Link>

            {news.excerpt && (
              <p className="line-clamp-2 text-sm text-gray-600 dark:text-gray-300">
                {news.excerptLocalized || news.excerpt}
              </p>
            )}

            <div className="mt-2 flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <span>{news.authorName}</span>
              {news.location && (
                <>
                  <span>•</span>
                  <span>📍 {news.location}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
