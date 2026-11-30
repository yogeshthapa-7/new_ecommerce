"use client";

import { Button } from "@lapsi/ui/components/button";
import { ArrowRight, Zap } from "lucide-react";
import { useLocale } from "next-intl";
import Link from "next/link";
import { PlacementBanner } from "../common/placement-banner";

export function PromoBanner() {
  const locale = useLocale();

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Mega Sale Banner */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-500 via-red-600 to-red-700 p-8 lg:p-12 text-white">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              {/* <div className="absolute top-0 left-0 w-full h-full">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute bg-white rounded-full animate-pulse"
                    style={{
                      width: Math.random() * 8 + 4 + 'px',
                      height: Math.random() * 8 + 4 + 'px',
                      top: Math.random() * 100 + '%',
                      left: Math.random() * 100 + '%',
                      animationDelay: Math.random() * 2 + 's',
                    }}
                  />
                ))}
              </div> */}
            </div>

            <Link href={"/en/deals"}>
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <Zap className="w-4 h-4" />
                  Limited Time Offer
                </div>

                <h3 className="text-3xl lg:text-4xl font-bold mb-4">
                  Mega Sale
                  <br />
                  Up to 70% Off
                </h3>

                <p className="text-white/90 mb-6 text-lg">
                  Don't miss out on incredible deals across all categories. Sale
                  ends in 3 days!
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    size="lg"
                    className="bg-white text-gray-900 hover:bg-gray-100 font-semibold"
                    asChild
                  >
                    <Link href={`/${locale}/deals`}>
                      Shop Sale Now
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                  </Button>
                </div>

                {/* Sale Timer */}
                <div className="mt-8 grid grid-cols-3 gap-4 text-center">
                  <div className="bg-white/20 rounded-lg p-3 backdrop-blur-sm">
                    <div className="text-2xl font-bold">02</div>
                    <div className="text-xs text-white/80">Days</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3 backdrop-blur-sm">
                    <div className="text-2xl font-bold">14</div>
                    <div className="text-xs text-white/80">Hours</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3 backdrop-blur-sm">
                    <div className="text-2xl font-bold">35</div>
                    <div className="text-xs text-white/80">Minutes</div>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Banner */}
          <PlacementBanner
            placement="promo"
            carouselClassName="w-full h-[420px] lg:h-[480px]"
            itemClassName="h-[420px] lg:h-[480px]"
            overlayClassName="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent flex items-end"
            className=""
          />
        </div>
      </div>
    </section>
  );
}
