"use client";

import { NewsDto } from "@lapsi/portal-domain/models/news";
import { formatTimeAgo } from "@lapsi/shared/lib/utils";
import { Badge } from "@lapsi/ui/components/badge";
import ImageViewer from "@lapsi/ui/components/Image/image-viewer";
import { cn } from "@lapsi/ui/lib/utils";
import { Calendar, Eye, User } from "lucide-react";
import Link from "next/link";

interface CompactNewsCardProps {
  news: NewsDto;
  className?: string;
  showImage?: boolean;
  showMeta?: boolean;
}

export function CompactNewsCard({
  news,
  className,
  showImage = true,
  showMeta = true,
}: CompactNewsCardProps) {
  return (
    <article
      className={cn(
        "group flex gap-3 border-b border-gray-100 dark:border-gray-700 py-3 last:border-b-0",
        className
      )}
    >
      {showImage && news.featuredImage && (
        <div className="relative aspect-square w-16 flex-shrink-0 overflow-hidden rounded-md">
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
        <div className="mb-1 flex items-center gap-2">
          {news.isBreaking && (
            <Badge variant="destructive" className="h-4 text-xs">
              ब्रेकिंग
            </Badge>
          )}
          {news.isFeatured && !news.isBreaking && (
            <Badge variant="default" className="h-4 bg-orange-600 text-xs">
              मुख्य
            </Badge>
          )}
        </div>
        <Link
          href={`/news/${news.slug || news.title?.toLowerCase().replace(/\s+/g, "-")}`}
        >
          <h4 className="mb-1 line-clamp-2 text-sm font-medium leading-tight transition-colors hover:text-blue-600 dark:hover:text-blue-400">
            {news.titleLocalized || news.title}
          </h4>
        </Link>
        <span className="text-[13px] text-gray-500">
          .{" "}
          {news.publishedAt && (
            <time dateTime={new Date(news.publishedAt!)?.toISOString()}>
              {news.publishedAt ? formatTimeAgo(news.publishedAt) : ""}
            </time>
          )}
        </span>
        {showMeta && (
          <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
            <User className="h-3 w-3" />
            <span className="truncate">{news.authorName}</span>

            <span>•</span>
            <Calendar className="h-3 w-3" />

            {news.publishedAt && (
              <time dateTime={new Date(news.publishedAt!)?.toISOString()}>
                {news.publishedAt ? formatTimeAgo(news.publishedAt) : ""}
              </time>
            )}
            <span>•</span>
            <Eye className="h-3 w-3" />
            <span>{news.viewCount}</span>
          </div>
        )}
        {news.location && (
          <div className="mt-1 text-xs text-gray-400 dark:text-gray-500">
            📍 {news.location}
          </div>
        )}
      </div>
    </article>
  );
}
