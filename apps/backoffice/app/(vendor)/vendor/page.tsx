"use client";
// import Banner_08 from "@lapsi/ui/blocks/components/banners/banner-08";
import Banner_08 from "@lapsi/ui/blocks/banners/banner-08";
import Dashboard from "./dashboard/page";
import Link from "next/link";

export default function Page() {
  return (
    <div>
      <Banner_08 variant="danger" badgeText="Pending">
        <span>
          You need to complete the
          <span className="font-bold"> registration process</span> before adding
          products.
          <Link
            href="/vendor/register"
            className="ml-1.5 whitespace-nowrap underline hover:text-teal-100"
          >
            Fill your Details →
          </Link>
        </span>
      </Banner_08>
      <div className="grayscale-100 pointer-events-none cursor-not-allowed">
        <Dashboard />
      </div>
    </div>
  );
}
