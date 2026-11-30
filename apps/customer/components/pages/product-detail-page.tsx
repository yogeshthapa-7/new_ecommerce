"use client";

import {
  ArrowLeft,
  Heart,
  Share2,
  Truck
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { Badge } from "@lapsi/ui/components/badge";
import { Button } from "@lapsi/ui/components/button";
import { Card, CardContent } from "@lapsi/ui/components/card";

import { MainLayout } from "@/components/layout/main-layout";
import ImageViewer from "@/components/product/image-viewer-basic";
import PriceFormat from "@/components/product/price-format-basic";
import QuantityInput from "@/components/product/quantity-input-basic";
import StarRating_Fractions from "@/components/product/star-rating-fractions";
import VariantSelectorBasic from "@/components/product/variant-selector-basic";
import { ProductDto } from "@lapsi/ecommerce-domain/models/product";
import { useApiService } from "@lapsi/shared/hooks/use-api";

import Banner_08 from "@lapsi/ui/blocks/banners/banner-08";
import { useRef } from "react";
import { StickyAddToCartBar } from "../product/sticky-add-to-cart-bar";
import { SuggestedProducts } from "../product/suggested-products";
import { useAddToCartHandler } from "./cart-logic";


// Mock product images
const getProductImages = (productId: string) => [
  `https://picsum.photos/600/600?random=${productId}&sig=1`,
  `https://picsum.photos/600/600?random=${productId}&sig=2`,
  `https://picsum.photos/600/600?random=${productId}&sig=3`,
  `https://picsum.photos/600/600?random=${productId}&sig=4`,
];

// Mock product specifications
const getProductSpecs = (productId: string) => [
  { label: "Brand", value: "TechStore" },
  { label: "Model", value: "WH-Premium-001" },
  { label: "Connectivity", value: "Bluetooth 5.0, 3.5mm Jack" },
  { label: "Battery Life", value: "30 hours" },
  { label: "Charging Time", value: "2 hours" },
  { label: "Weight", value: "500g" },
  { label: "Color Options", value: "Black, White, Silver" },
  { label: "Warranty", value: "1 Year International" },
];

interface ProductDetailPageProps {
  locale: string;
  productId: string;
}

interface ProductImageDto {
  productId: number;
  imageUrl: string;
  altText: string;
  isPrimary: boolean;
  displayOrder: number;
}

export default function ProductDetailPage({
  locale,
  productId,
}: ProductDetailPageProps) {
  const t = useTranslations();
  const router = useRouter();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<string>("");
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const actionButtonsRef = useRef<HTMLDivElement>(null);
  const handleAdd = useAddToCartHandler();

  const { useGetById: getProductById } = useApiService(
    "public/product/GetProductById"
  );
  const { data: product } = getProductById<ProductDto>(Number(productId));
  const { useGetById: getProductImagesById } = useApiService(
    "public/product/GetProductImageById"
  );
  const { data: imagesData } = getProductImagesById<ProductImageDto[]>(
    Number(productId)
  );

  const imageUrls = imagesData?.map((img) => img.imageUrl) || [];

  useEffect(() => {
    if (product) {
      setLoading(false);
    }
  }, [product]);

  useEffect(() => {
    const handleScroll = () => {
      if (actionButtonsRef.current) {
        const rect = actionButtonsRef.current.getBoundingClientRect();
        if (rect.bottom < 0) {
          setShowStickyBar(true);
        } else {
          setShowStickyBar(false);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (loading) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="aspect-square bg-gray-200 dark:bg-gray-700 rounded"></div>
              <div className="space-y-4">
                <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
              </div>
            </div>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (!product) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Product Not Found
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              The product you're looking for doesn't exist or has been removed.
            </p>
            <Button onClick={() => router.push("/products")}>
              Browse Products
            </Button>
          </div>
        </div>
      </MainLayout>
    );
  }

  //const images = getProductImages(productId);
  const specifications = getProductSpecs(productId);
  const currentPrice = product.salePrice || product.price;
  const discount = product.salePrice
    ? Math.round(((product.price - product.salePrice) / product.price) * 100)
    : 0;

  const handleBuyNow = () => {
    // TODO: Implement buy now functionality
    console.log("Buy now:", { product, quantity, variant: selectedVariant });
  };

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    // TODO: Implement wishlist functionality
    console.log("Toggle wishlist:", product.id);
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="mb-6 -ml-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        {/* Breadcrumb */}
        <nav className="mb-6">
          <ol className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
            <li>
              <a
                href="/"
                className="hover:text-gray-900 dark:hover:text-gray-100"
              >
                {t("navigation.home")}
              </a>
            </li>
            <li>/</li>
            <li>
              <a
                href="/products"
                className="hover:text-gray-900 dark:hover:text-gray-100"
              >
                Products
              </a>
            </li>
            <li>/</li>
            <li>
              <a
                href={`/products/category/${product.categoryName.toLowerCase().replace(/\s+/g, "-")}`}
                className="hover:text-gray-900 dark:hover:text-gray-100"
              >
                {product.categoryName}
              </a>
            </li>
            <li>/</li>
            <li className="text-gray-900 dark:text-gray-100 font-medium truncate">
              {product.name}
            </li>
          </ol>
        </nav>

        <Banner_08 variant="danger" className="my-4"/>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-square rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
              <ImageViewer
                imageUrl={imageUrls[selectedImageIndex] || imageUrls[0] || ""}
                className="w-full h-full"
                classNameThumbnailViewer="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-2 ">
              {imagesData?.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`aspect-square  rounded-lg overflow-hidden border-2 transition-colors p-0 ${
                    selectedImageIndex === index
                      ? "border-blue-500"
                      : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
                  }`}
                >
                  <img
                    src={image.imageUrl}
                    alt={image.altText}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Information */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-start justify-between mb-2">
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-gray-100">
                  {product.name}
                </h1>
                <div className="flex items-center gap-2 ml-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleWishlist}
                    className={isWishlisted ? "text-red-500" : "text-gray-400"}
                  >
                    <Heart
                      className={`h-5 w-5 ${isWishlisted ? "fill-current" : ""}`}
                    />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Share2 className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              {/* Vendor and SKU */}
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                by{" "}
                <span className="font-medium text-blue-600 dark:text-blue-400">
                  {product.vendorName}
                </span>
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-500">
                SKU: {product.sku}
              </p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <StarRating_Fractions
                value={4.5}
                maxStars={5}
                readOnly
                iconSize={20}
                color="#f59e0b"
              />
              <span className="text-gray-600 dark:text-gray-400">
                4.5 (128 reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4">
              <PriceFormat
                prefix="Rs. "
                value={currentPrice}
                className="text-3xl font-bold text-gray-900 dark:text-gray-100"
              />
              {product.salePrice && (
                <>
                  <PriceFormat
                    prefix="Rs. "
                    value={product.price}
                    className="text-xl text-gray-500 dark:text-gray-400 line-through"
                  />
                  <Badge variant="destructive">{discount}% OFF</Badge>
                </>
              )}
            </div>

            {/* Free Shipping */}
            {currentPrice >= 2000 && (
              <div className="flex items-center text-green-600 dark:text-green-400">
                <Truck className="h-4 w-4 mr-2" />
                <span className="text-sm font-medium">Free Shipping</span>
              </div>
            )}

            {/* Stock Status */}
            <div className="flex items-center gap-2">
              <div
                className={`w-2 h-2 rounded-full ${product.quantity > 0 ? "bg-green-500" : "bg-red-500"}`}
              ></div>
              <span
                className={`text-sm font-medium ${product.quantity > 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}
              >
                {product.quantity > 0
                  ? `${product.quantity} in stock`
                  : "Out of stock"}
              </span>
            </div>

            {/* Variants */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-900 dark:text-gray-100">
                Color
              </label>
              <VariantSelectorBasic
                value={selectedVariant}
                onValueChange={setSelectedVariant}
                variants={[
                  {
                    id: "black",
                    label: "Black",
                    value: "black",
                    disabled: false,
                  },
                  {
                    id: "white",
                    label: "White",
                    value: "white",
                    disabled: false,
                  },
                  {
                    id: "silver",
                    label: "Silver",
                    value: "silver",
                    disabled: true,
                  },
                ]}
              />
            </div>

            {/* Quantity */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-900 dark:text-gray-100">
                Quantity
              </label>
              <QuantityInput
                quantity={quantity}
                onChange={setQuantity}
                min={product.minOrderQuantity || 1}
                max={Math.min(product.maxOrderQuantity || 10, product.quantity)}
              />
            </div>

            {/* Action Buttons */}
            <div className="space-y-3" ref={actionButtonsRef}>
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  handleAdd({
                    id: product.id,
                    variantId: 2,
                    salePrice: product.salePrice,
                    name: product.name,
                  });
                }}
                disabled={product.quantity === 0}
                className="w-full"
                size="lg"
              >
                {t("product.addToCart")}
              </Button>
              <Button
                onClick={handleBuyNow}
                disabled={product.quantity === 0}
                className="w-full bg-red-600 hover:bg-red-700 text-white"
                size="lg"
              >
                {t("product.buyNow")}
              </Button>
            </div>

            {showStickyBar && (
              <StickyAddToCartBar
                product={product}
                quantity={quantity}
                selectedVariant={selectedVariant}
              />
            )}

            {/* Features */}
            {/* <div className="grid grid-cols-3 gap-4 py-6 border-t border-gray-200 dark:border-gray-700">
              <div className="text-center">
                <Shield className="h-6 w-6 mx-auto mb-2 text-gray-600 dark:text-gray-400" />
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Secure Payment
                </p>
              </div>
              <div className="text-center">
                <Truck className="h-6 w-6 mx-auto mb-2 text-gray-600 dark:text-gray-400" />
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Fast Delivery
                </p>
              </div>
              <div className="text-center">
                <RotateCcw className="h-6 w-6 mx-auto mb-2 text-gray-600 dark:text-gray-400" />
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Easy Returns
                </p>
              </div>
            </div> */}
          </div>
        </div>

        {/* Product Details Tabs */}


        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            {t("product.description")}
          </h2>
          <Card>
            <CardContent className="pt-6">
              <div
                className="text-gray-700 dark:text-gray-300 leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: product?.description || "",
                }}
              />
            </CardContent>
          </Card>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            {t("product.specifications")}
          </h2>
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {specifications.map((spec, index) => (
                  <div
                    key={index}
                    className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700"
                  >
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {spec.label}
                    </span>
                    <span className="text-gray-600 dark:text-gray-400">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Reviews
          </h2>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-8">
                <p className="text-gray-600 dark:text-gray-400">
                  Customer reviews will be displayed here.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
        <SuggestedProducts productId={productId} />
      </div>
    </MainLayout>
  );
}
