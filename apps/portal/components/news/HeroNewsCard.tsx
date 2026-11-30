"use client";

import { NewsDto } from "@lapsi/portal-domain/models/news";
import { formatTimeAgo } from "@lapsi/shared/lib/utils";
import { Badge } from "@lapsi/ui/components/badge";
import { Button } from "@lapsi/ui/components/button";
import { Card, CardContent } from "@lapsi/ui/components/card";
import ImageViewer from "@lapsi/ui/components/Image/image-viewer";
import { cn } from "@lapsi/ui/lib/utils";
import { Calendar, Clock, Eye, Heart, Share2, User } from "lucide-react";
import Link from "next/link";

interface HeroNewsCardProps {
  news: NewsDto;
  className?: string;
  showInteractions?: boolean;
}

export function HeroNewsCard({
  news,
  className,
  showInteractions = true,
}: HeroNewsCardProps) {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("ne-NP", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  };

  return (
    <Card
      className={cn(
        "group relative overflow-hidden border-none bg-gradient-to-t from-black/80 via-black/20 to-transparent",
        className
      )}
    >
      <div className="relative aspect-[16/9] overflow-hidden">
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

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        {/* Breaking news badge */}
        {news.isBreaking && (
          <Badge
            variant="destructive"
            className="absolute left-4 top-4 bg-red-600 text-white animate-pulse"
          >
            ब्रेकिंग न्यूज
          </Badge>
        )}

        {/* Featured badge */}
        {news.isFeatured && !news.isBreaking && (
          <Badge
            variant="default"
            className="absolute left-4 top-4 bg-orange-600 text-white"
          >
            मुख्य समाचार
          </Badge>
        )}

        <CardContent className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="mb-2 flex items-center gap-2 text-sm text-gray-200">
            <User className="h-4 w-4" />
            <span>{news.authorName}</span>
            <span>•</span>
            <Calendar className="h-4 w-4" />
            {news.publishedAt && (
              <time dateTime={new Date(news.publishedAt!)?.toISOString()}>
                {news.publishedAt ? formatTimeAgo(news.publishedAt) : ""}
              </time>
            )}
            {news.readingTimeMinutes && (
              <>
                <span>•</span>
                <Clock className="h-4 w-4" />
                <span>{news.readingTimeMinutes} मिनेट पढ्ने समय</span>
              </>
            )}
          </div>

          <Link
            href={`/news/${news.slug || news.title?.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <h1 className="mb-3 text-2xl font-bold leading-tight transition-colors hover:text-orange-300 md:text-3xl">
              {news.titleLocalized || news.title}
            </h1>
          </Link>

          {news.excerpt && (
            <p className="mb-4 line-clamp-2 text-gray-200">
              {news.excerptLocalized || news.excerpt}
            </p>
          )}

          {showInteractions && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-sm text-gray-300">
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  <span>{news.viewCount.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="h-4 w-4" />
                  <span>{news.likeCount}</span>
                </div>
              </div>

              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20 hover:text-white"
              >
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          )}

          {news.location && (
            <div className="mt-2 text-xs text-gray-300">📍 {news.location}</div>
          )}
        </CardContent>
      </div>
    </Card>
  );
}
