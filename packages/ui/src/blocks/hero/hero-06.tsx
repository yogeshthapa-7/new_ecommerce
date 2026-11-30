"use client";
import { BackgroundPattern } from "@lapsi/ui/blocks/hero/background-pattern";
import { Button } from "@lapsi/ui/components/button";
import { ArrowUpRight } from "lucide-react";
import { useRouter } from "next/navigation";

const Hero06 = () => {
  const { push } = useRouter();
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <BackgroundPattern />

      <div className="relative z-10 text-center max-w-2xl">
        <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold !leading-[1.2] tracking-tight">
          vendor
        </h1>
        <h2 className="text-primary font-semibold">
          Become a Trusted Vendor Showcase your products .
        </h2>
        <p className="mt-6 text-[17px] md:text-lg">
          As a vendor on our platform, you’ll gain access to a thriving
          marketplace designed to help your business succeed. Whether
          you&apos;re a small artisan or a large supplier, our tools and support
          systems are built to help you manage your listings, process orders
          efficiently, and reach a broader audience.
        </p>
        <div className="mt-12 flex items-center justify-center gap-4">
          <Button
            size="lg"
            className="rounded-full text-base"
            onClick={() => push("/auth/login2")}
          >
            Login <ArrowUpRight className="!h-5 !w-5" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="rounded-full text-base shadow-none"
            onClick={() => push("/vendor-public/sign-up")}
          >
            Sign up
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Hero06;
