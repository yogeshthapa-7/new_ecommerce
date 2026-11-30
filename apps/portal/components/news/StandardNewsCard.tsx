"use client";

import { NewsPublicDto } from "@lapsi/portal-domain/models/news";
import { formatTimeAgo } from "@lapsi/shared/lib/utils";
import { Badge } from "@lapsi/ui/components/badge";
import { Button } from "@lapsi/ui/components/button";
import { Card, CardContent, CardHeader } from "@lapsi/ui/components/card";
import ImageViewer from "@lapsi/ui/components/Image/image-viewer";
import { cn } from "@lapsi/ui/lib/utils";
import { Calendar, Clock, Eye, Heart, Share2, User } from "lucide-react";
import Link from "next/link";
import { ShareButtons } from "../interactive/ShareButtons";

interface StandardNewsCardProps {
  news: NewsPublicDto;
  className?: string;
  showInteractions?: boolean;
  variant?: "vertical" | "horizontal";
}

export function StandardNewsCard({
  news,
  className,
  showInteractions = true,
  variant = "vertical",
}: StandardNewsCardProps) {
  if (variant === "horizontal") {
    return (
      <Card
        className={cn(
          "group overflow-hidden transition-shadow hover:shadow-md  ",
          className
        )}
      >
        <div className="flex  gap-2 sm:gap-4 p-2 ">
          <div className="relative aspect-[4/3] w-22 sm:w-30 md:w-35 flex-shrink-0 overflow-hidden rounded-lg block my-auto sm:block sm:my-auto md:flex md:my-0">
            {news.featuredImage && (
              <ImageViewer
                imageGuid={news.featuredImage}
                alt={news.featuredImageAlt || news.title || ""}
                fill
                divClassName=""
                className="transition-transform duration-300 group-hover:scale-105 object-cover"
                priority
              />
            )}
          </div>

          <div className="flex flex-1 flex-col">
            <div className="mb-2 flex items-center gap-2">
              {news.isBreaking && (
                <Badge variant="destructive" className="text-xs">
                  ब्रेकिंग
                </Badge>
              )}
              {news.isFeatured && !news.isBreaking && (
                <Badge variant="default" className="text-xs bg-orange-600">
                  {news.categoryName}
                </Badge>
              )}
            </div>

            <Link
              href={`/news/${news.slug || news.title?.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <h3 className="mb-2 text-[15px]  sm:text-xs line-clamp-2 md:text-lg font-semibold transition-colors hover:text-blue-600 dark:hover:text-blue-400">
                {news.titleLocalized || news.title}
              </h3>
            </Link>

            {news.excerpt && (
              <p className="mb-3 line-clamp-2 text-[10px] sm:text-[15px]  text-gray-600 dark:text-gray-300">
                {news.excerptLocalized || news.excerpt}
              </p>
            )}

            <div className="mt-auto flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                <User className="h-3 w-3 hidden sm:flex" />
                <span className="hidden sm:flex">{news.authorName}</span>
                <span className="hidden sm:flex">•</span>
                {news.publishedAt && (
                  <time dateTime={new Date(news.publishedAt!)?.toISOString()}>
                    {news.publishedAt ? formatTimeAgo(news.publishedAt) : ""}
                  </time>
                )}
              </div>

              {showInteractions && (
                <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                  <div className="flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    <span>{news.viewCount}</span>
                  </div>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                    <Heart className="h-3 w-3" />
                  </Button>
                  <ShareButtons
                    title={news.titleLocalized || news.title || ""}
                    url={`/news/${news.slug}`}
                    className="dark:bg-transparent border-none"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card
      className={cn(
        "group overflow-hidden transition-shadow hover:shadow-lg",
        className
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {news.featuredImage && (
          <ImageViewer
            imageGuid={news.featuredImage}
            alt={news.featuredImageAlt || news.title || ""}
            fill
            divClassName=""
            className="transition-transform duration-300 group-hover:scale-105 object-cover"
            priority
          />
        )}

        {news.isBreaking && (
          <Badge
            variant="destructive"
            className="absolute left-3 top-3 bg-red-600 text-white"
          >
            ब्रेकिंग
          </Badge>
        )}
        {news.isFeatured && !news.isBreaking && (
          <Badge
            variant="default"
            className="absolute left-3 top-3 bg-orange-600 text-white"
          >
            मुख्य
          </Badge>
        )}
      </div>

      <CardHeader className="pb-2">
        <Link
          href={`/news/${news.slug || news.title?.toLowerCase().replace(/\s+/g, "-")}`}
        >
          <h3 className="line-clamp-2 text-lg font-semibold leading-tight transition-colors hover:text-blue-600 dark:hover:text-blue-400">
            {news.titleLocalized || news.title}
          </h3>
        </Link>
      </CardHeader>

      <CardContent className="pt-0">
        {news.excerpt && (
          <p className="mb-3 line-clamp-2 text-sm text-gray-600 dark:text-gray-300">
            {news.excerptLocalized || news.excerpt}
          </p>
        )}

        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
          <User className="h-3 w-3" />
          <span>{news.authorName}</span>
          <span>•</span>
          <Calendar className="h-3 w-3" />
          {news.publishedAt && (
            <time dateTime={new Date(news.publishedAt!)?.toISOString()}>
              {news.publishedAt ? formatTimeAgo(news.publishedAt) : ""}
            </time>
          )}
          {news.readingTimeMinutes && (
            <>
              <span>•</span>
              <Clock className="h-3 w-3" />
              <span>{news.readingTimeMinutes} मिनेट</span>
            </>
          )}
        </div>

        {showInteractions && (
          <div className="mt-3 flex items-center justify-between border-t pt-3">
            <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-1">
                <Eye className="h-4 w-4" />
                <span>{news.viewCount}</span>
              </div>
              <div className="flex items-center gap-1">
                <Heart className="h-4 w-4" />
                <span>{news.likeCount}</span>
              </div>
            </div>

            <Button variant="ghost" size="sm">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        )}

        {news.location && (
          <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
            📍 {news.location}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
