"use client";

import { LikeButton } from "@/components/interactive/LikeButton";
import { ReactionButtons } from "@/components/interactive/ReactionButtons";
import { SaveButton } from "@/components/interactive/SaveButton";
import { ShareButtons } from "@/components/interactive/ShareButtons";
import { StandardNewsCard } from "@/components/news/StandardNewsCard";
import { NewsDto } from "@lapsi/portal-domain/models/news";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { Badge } from "@lapsi/ui/components/badge";
import { Button } from "@lapsi/ui/components/button";
import ImageViewer from "@lapsi/ui/components/Image/image-viewer";
import { Separator } from "@lapsi/ui/components/separator";
import { ArrowLeft, Calendar, Clock, Eye, MapPin, User } from "lucide-react";
import Link from "next/link";
import { use, useEffect, useRef, useState } from "react";

export default function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { useGetBySlug } = useApiService("news-public");
  const { useGetRelatedNews } = useApiService("news-public/GetRelatedNews");

  const {
    data: news,
    isLoading: newsLoading,
    error,
  } = useGetBySlug<NewsDto>(slug);
  const [isShrunk, setIsShrunk] = useState(false);
  const shrunk = useRef(false);

  useEffect(() => {
    const article = document.getElementById("article");

    if (!article) return;

    const handleScroll = () => {
      const scrollTop = article.scrollTop;
      console.log("js shrink", shrunk.current);
      // console.log(`shrink?  ${shrunk.current} ${scrollTop}`);

      const shrinkClasses = "text-2xl md:text-3xl";
      const expandClasses = "text-4xl md:text-5xl";
      if (scrollTop > 50) {
        if (shrunk.current) return;
        shrunk.current = true;
        expandClasses
          .split(" ")
          .forEach((item) =>
            document
              .querySelector("#article #header h1")
              ?.classList.remove(item)
          );

        shrinkClasses
          .split(" ")
          .forEach((item) =>
            document.querySelector("#article #header h1")?.classList.add(item)
          );

        article.scrollBy({ top: 50, behavior: "smooth" });
      } else {
        if (!shrunk.current) return;
        article.scrollBy({ top: -50, behavior: "smooth" });

        shrinkClasses
          .split(" ")
          .forEach((item) =>
            document
              .querySelector("#article #header h1")
              ?.classList.remove(item)
          );
        expandClasses
          .split(" ")
          .forEach((item) =>
            document.querySelector("#article #header h1")?.classList.add(item)
          );
        shrunk.current = false;

        // setIsShrunk(false);
      }
    };

    article.addEventListener("scroll", handleScroll);

    return () => {
      article.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const { data: relatedNewsData } = useGetRelatedNews<NewsDto>(slug);

  const relatedNews = relatedNewsData?.data || [];

  if (newsLoading) {
    return (
      <div className="max-w-4xl  p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-3/4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            <div className="h-4 bg-gray-200 rounded w-4/6"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !news) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          समाचार फेला परेन
        </h1>
        <p className="text-gray-600 mb-6">
          माफ गर्नुहोस्, यो समाचार अवस्थित छैन वा हटाइएको हुन सक्छ।
        </p>
        <Link href="/">
          <Button variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            मुख्य पृष्ठमा फर्कनुहोस्
          </Button>
        </Link>
      </div>
    );
  }
  // At this point, news is guaranteed to be defined
  const currentNews = news;
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Back button */}
      <Link href="/">
        <Button variant="outline" size="sm">
          <ArrowLeft className="h-4 w-4 mr-2" />
          पछाडि जानुहोस्
        </Button>
      </Link>

      <article
        id="article"
        className="space-y-6 overflow-y-auto h-[93vh] box-border"
      >
        {/* Header */}
        <div className="flex items-center gap-2">
          {currentNews.isBreaking && (
            <Badge variant="destructive" className="animate-pulse mt-2">
              ब्रेकिंग न्यूज
            </Badge>
          )}
          {currentNews.isFeatured && !currentNews.isBreaking && (
            <Badge variant="default" className="bg-orange-600 mt-2">
              {currentNews.categoryName}
            </Badge>
          )}
        </div>
        <header id="header" className="space-y-4 sticky top-0 z-40  ">
          <h1
            className={`font-bold p-2 leading-tight transition-all duration-300 ease-in-out bg-white dark:bg-[#121828]  ${
              isShrunk ? "text-2xl md:text-3xl" : "text-4xl md:text-5xl "
            }`}
          >
            {currentNews.titleLocalized || currentNews.title}
          </h1>
        </header>
        {currentNews.excerpt && (
          <p className="text-xl text-white-600 leading-relaxed">
            {currentNews.excerptLocalized || currentNews.excerpt}
          </p>
        )}

        {/* Article Meta */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-white-500">
          <div className="flex items-center gap-1">
            <User className="h-4 w-4" />
            <span>{currentNews.authorName}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {/* <time dateTime={currentNews.publishedAt?.toISOString()}>
                {currentNews.publishedAt ? formatDate(currentNews.publishedAt) : ""}
              </time> */}
          </div>
          {currentNews.readingTimeMinutes && (
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{currentNews.readingTimeMinutes} मिनेट पढ्ने समय</span>
            </div>
          )}
          {currentNews.location && (
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              <span>{currentNews.location}</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <Eye className="h-4 w-4" />
            <span>{currentNews.viewCount?.toLocaleString()} पटक पढिएको</span>
          </div>
        </div>

        {/* Article Actions */}
        <div className="flex items-center justify-between border-y border-gray-200 py-4">
          <div className="flex items-center gap-2">
            <LikeButton
              newsId={currentNews.id}
              initialLikeCount={currentNews.likeCount || 0}
              showCount
            />
            <SaveButton newsId={currentNews.id} showText />
          </div>
          <ShareButtons
            title={currentNews.titleLocalized || currentNews.title || ""}
            url={`/news/${currentNews.slug}`}
            showText
          />
        </div>

        {/* Featured Image */}
        {currentNews.featuredImage && (
          <ImageViewer
            imageGuid={currentNews.featuredImage}
            alt={currentNews.featuredImageAlt || currentNews.title || ""}
            fill
            divClassName="relative aspect-video overflow-hidden rounded-lg "
            priority
          />
        )}

        {/* Article Content */}
        <div
          className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-p:leading-relaxed"
          dangerouslySetInnerHTML={{
            __html: currentNews.contentLocalized || currentNews.content || "",
          }}
        />

        {/* Article Footer */}
        <footer className="border-t border-gray-200 pt-6 space-y-6">
          {/* Tags */}
          {currentNews.tags && (
            <div className="space-y-2">
              <h4 className="font-medium text-gray-900 dark:text-white">
                ट्यागहरू:
              </h4>
              <div className="flex flex-wrap gap-2">
                {typeof currentNews.tags === "string"
                  ? currentNews.tags.split(",").map((tag, index) => (
                      <Badge key={index} variant="secondary">
                        #{tag.trim()}
                      </Badge>
                    ))
                  : (currentNews.tags as any[])?.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        #{tag}
                      </Badge>
                    ))}
              </div>
            </div>
          )}

          {/* Source */}
          {currentNews.source && (
            <div className="text-sm text-gray-600 border-l-4 border-gray-300 pl-4">
              <strong>स्रोत:</strong> {currentNews.source}
              {currentNews.sourceUrl && (
                <Link
                  href={currentNews.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-2 text-blue-600 hover:underline"
                >
                  मूल लिङ्क
                </Link>
              )}
            </div>
          )}

          {/* Reactions */}
          <div className="space-y-3">
            <h4 className="font-medium text-gray-900 dark:text-white">
              यस समाचारमा तपाईँको प्रतिक्रिया:
            </h4>
            <ReactionButtons
              newsId={currentNews.id}
              reactions={[
                {
                  emoji: "👍",
                  label: "Like",
                  labelNepali: "मन पर्यो",
                  count: 45,
                },
                {
                  emoji: "❤️",
                  label: "Love",
                  labelNepali: "मायालु",
                  count: 23,
                },
                { emoji: "😮", label: "Wow", labelNepali: "वाह", count: 12 },
                { emoji: "😢", label: "Sad", labelNepali: "दुःख", count: 5 },
              ]}
              variant="expanded"
            />
          </div>

          {/* Share Again */}
          <div className="text-center py-4">
            <p className="text-gray-600 mb-3 dark:text-white">
              यो समाचार साझा गर्नुहोस्:
            </p>
            <ShareButtons
              title={currentNews.titleLocalized || currentNews.title || ""}
              url={`/news/${currentNews.slug}`}
              variant="inline"
              showText
            />
          </div>
        </footer>
      </article>

      <Separator className="my-12" />

      {/* Related News */}
      {relatedNews.length > 0 && (
        <section className="space-y-6">
          <h3 className="text-2xl font-bold text-white-900">
            सम्बन्धित समाचारहरू
          </h3>
          <div className="grid gap-6 md:grid-cols-2">
            {relatedNews.map((relatedNewsItem: NewsDto) => (
              <StandardNewsCard
                key={relatedNewsItem.id}
                news={relatedNewsItem}
                variant="vertical"
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
