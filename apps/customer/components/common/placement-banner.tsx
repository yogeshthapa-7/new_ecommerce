"use client";

import { BannerDto } from "@lapsi/ecommerce-domain/models/banner";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@lapsi/ui/components/carousel";
import ImageViewer from "@lapsi/ui/components/Image/image-viewer";
import Autoplay from "embla-carousel-autoplay";
import { useMemo } from "react";

interface PlacementBannerProps {
  placement?: string;
  pageSize?: number;
  autoplay?: boolean;
  autoplayDelay?: number;
  showNavigation?: boolean;
  className?: string;
  carouselClassName?: string;
  itemClassName?: string;
  showOverlay?: boolean;
  overlayClassName?: string;
}

export function PlacementBanner({
  placement,
  pageSize = 10,
  autoplay = true,
  autoplayDelay = 3000,
  showNavigation = true,
  className = "",
  carouselClassName = "h-[500px] lg:h-[400px]",
  itemClassName = "h-[500px] lg:h-[400px]",
  showOverlay = true,
  overlayClassName = "absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end",
}: PlacementBannerProps) {
  const { useGetPaginatedList: useGetBanners } = useApiService(
    "PublicBanner/Banner/GetActiveBannerPublic"
  );

  const { data: bannerData, isLoading: bannerLoading } =
    useGetBanners<BannerDto>({
      page: 1,
      pageSize,
      // filters: placement ? { placement } : undefined,
    });

  const banners = bannerData?.data || [];

  const carouselPlugins = useMemo(
    () =>
      autoplay
        ? [
            Autoplay({
              delay: autoplayDelay,
              stopOnInteraction: false,
            }),
          ]
        : [],
    [autoplay, autoplayDelay]
  );

  if (bannerLoading) {
    return (
      <div
        className={`w-full bg-gray-200 dark:bg-gray-800 rounded-3xl animate-pulse ${carouselClassName} ${className}`}
      />
    );
  }

  if (!banners.length) {
    return null;
  }

  return (
    <div className={`relative overflow-hidden rounded-3xl shadow-2xl ${className}`}>
      <Carousel className={carouselClassName} plugins={carouselPlugins}>
        <CarouselContent className={carouselClassName}>
          {banners.map((banner: BannerDto) => (
            <CarouselItem key={banner.id} className={`${itemClassName} pl-0`}>
              <div className={`relative w-full ${itemClassName}`}>
                {banner.imageGuid && (
                  <ImageViewer
                    imageGuid={banner.imageGuid}
                    alt={banner.title}
                    fill
                    divClassName="relative aspect-video overflow-hidden rounded-lg"
                    className="absolute inset-0 h-full w-full object-cover"
                    priority
                  />
                )}

                {showOverlay && (
                  <div className={overlayClassName}>
                    <div className="p-8 lg:p-12 text-white">
                      <h2 className="text-3xl lg:text-5xl font-bold mb-4">
                        {banner.title}
                      </h2>
                      {banner.description && (
                        <p className="text-lg lg:text-xl opacity-90 max-w-3xl">
                          {banner.description}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {showNavigation && (
          <>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </>
        )}
      </Carousel>
    </div>
  );
}
