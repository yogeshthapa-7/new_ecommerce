"use client";

import { PlacementBanner } from "../common/placement-banner";

export function Banner() {
  return (
    <section>
      <div className="container mx-auto">
        <PlacementBanner
          carouselClassName="w-full"
          itemClassName="m-2 relative aspect-[3/1]"
          overlayClassName="absolute inset-0 bg-black/40 flex items-end"
          className=""
        />
      </div>
    </section>
  );
}
