"use client";

// Auto-detail components
import { AutoDetailSection } from "@lapsi/ui/blocks/auto-detail/auto-detail-section";
import { MetadataDetailSection } from "@lapsi/ui/blocks/auto-detail/metadata-detail-section";

// UI components
import { Badge } from "@lapsi/ui/components/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@lapsi/ui/components/card";
import { SkeletonCard } from "@lapsi/ui/components/skeleton";

// Custom components
import { StatusBadge } from "@lapsi/ui/blocks/chunks/status-badge";
import Error500 from "@lapsi/ui/blocks/error-pages/500";

// Domain models and hooks
import { ProductDto } from "@lapsi/ecommerce-domain/models/product";
import { useApiService } from "@lapsi/shared/hooks/use-api";

// Icons
import { AlertCircle, CheckCircle } from "lucide-react";

// Next.js
import ImageViewer_Basic from "@/components/product/image-viewer-basic";
import { getDefaultDetailActions } from "@/lib/generics";
import { getEntityConfig } from "@lapsi/ecommerce-domain/config/entity-configs";
import { BreadcrumbSection } from "@lapsi/ui/blocks/navigation/breadcrumb-section";
import Image from "next/image";
import { use, useState } from "react";

export default function Page({ params }: { params: Promise<{ id: number }> }) {
  const { id }: { id: number } = use(params);
  const { useGetItem } = useApiService("product");
  const getItem = useGetItem<ProductDto>(id);
  const [selectedImage, setSelectedImage] = useState(0);

  if (getItem.isLoading) {
    return <SkeletonCard />;
  }
  if (getItem.isError) {
    return <Error500 />;
  }

  if (!getItem.data) return <Error500 />;

  const data = getItem.data;

  // Handle product images with fallback
  const images = data.productImages || [];
  const displayImages =
    images.length > 0
      ? images
      : data.productImage
        ? [{ fileGuid: data.productImage }]
        : [];

  console.log("images", images);

  const title = "Product Details";
  const config = getEntityConfig("product", "admin");

  const actions = [
    ...getDefaultDetailActions(
      config,
      data,
      data.name,
      "product",
      `/product/${id}`
    ),
  ];

  return (
    <>
      <BreadcrumbSection />
      <div className="mt-4 space-y-6 grid grid-cols-4 lg:grid-cols-4 gap-4">
        <div className="col-span-4">
          <Card className="pt-4">
            <CardHeader className="sticky top-0 z-40 bg-card">
              <div className="flex items-center justify-between h-16">
                <div className="flex items-center space-x-4">
                  <h1 className="text-lg font-semibold ">{title}</h1>
                  <StatusBadge status={data.status || "N/A"} />
                </div>
                <div className="flex items-center space-x-3">{actions}</div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Image Gallery */}
                <div className="space-y-4">
                  {displayImages.length > 0 ? (
                    <>
                      {/* Main Image with Lightbox */}
                      <div className="aspect-square bg-white rounded-xl border max-w-2xl border-gray-200 overflow-hidden relative">
                        {displayImages[selectedImage] &&
                          displayImages[selectedImage].fileGuid && (
                            <ImageViewer_Basic
                              imageUrl={`https://localhost:7154/api/v1/file/${displayImages[selectedImage].fileGuid}/download`}
                              imageTitle={data.name}
                              // thumbnailUrl={
                              //   displayImages[selectedImage].fileGuid
                              // }
                              className="w-full h-full"
                              classNameThumbnailViewer="w-full h-full object-cover"
                            />
                          )}
                      </div>

                      {/* Thumbnails */}
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                        {displayImages.map((image, index) => (
                          <button
                            key={index}
                            onClick={() => setSelectedImage(index)}
                            className={`aspect-square rounded-lg border-2 overflow-hidden transition-all ${
                              selectedImage === index
                                ? "border-blue-500 ring-2 ring-blue-200"
                                : "border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            <Image
                              src={`https://localhost:7154/api/v1/file/${image.fileGuid}/download`}
                              alt={`${data.name} - ${index + 1}`}
                              width={100}
                              height={100}
                              // layout=""
                              className="w-full h-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="aspect-square bg-gray-100 rounded-xl border border-gray-200 flex items-center justify-center">
                      <p className="text-gray-400 dark:text-gray-100">
                        No images available
                      </p>
                    </div>
                  )}
                </div>

                {/* Product Information */}
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-sm text-gray-500 dark:text-gray-100">
                        {data.categoryName}
                      </span>
                    </div>
                    <h1 className="text-3xl font-bold mb-3">{data.name}</h1>
                  </div>

                  {/* Pricing */}
                  <div className="rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-3xl font-bold ">
                        Rs. {data.salePrice || data.price}
                      </span>
                      {data.salePrice && data.salePrice < data.price && (
                        <>
                          <span className="text-xl text-gray-500 line-through">
                            Rs. {data.price}
                          </span>
                          <span className="bg-red-100 text-red-800 text-sm font-medium px-2.5 py-0.5 rounded-full">
                            {Math.round(
                              ((data.price - data.salePrice) / data.price) * 100
                            )}
                            % OFF
                          </span>
                        </>
                      )}
                    </div>

                    {/* Stock Status */}
                    <div className="flex items-center space-x-2">
                      {data.quantity > 0 ? (
                        <div className="flex items-center text-green-600">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          <span className="text-sm font-medium">
                            In Stock ({data.quantity} available)
                          </span>
                        </div>
                      ) : (
                        <div className="flex items-center text-red-600">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          <span className="text-sm font-medium">
                            Out of Stock
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Product Flags as Badges */}
                  <div className="flex flex-wrap gap-2">
                    {data.isFeatured && (
                      <Badge variant="default">Featured</Badge>
                    )}
                    {data.isNew && <Badge variant="secondary">New</Badge>}
                    {data.isOnSale && (
                      <Badge variant="destructive">On Sale</Badge>
                    )}
                  </div>

                  {/* Key Features */}
                  <div className="border rounded-lg p-4">
                    <h3 className="font-semibold mb-3">Product Details</h3>

                    <dl className="space-y-3">
                      <div>
                        <dt className="text-sm font-medium">SKU</dt>
                        <dd className="text-sm">{data.sku || "N/A"}</dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium">Weight</dt>
                        <dd className="text-sm">
                          {data.weight ? `${data.weight} kg` : "N/A"}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium">Dimensions</dt>
                        <dd className="text-sm">
                          {data.dimensionsJson || "N/A"}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium">Barcode</dt>
                        <dd className="text-sm">{data.barcode || "N/A"}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <div className="mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Pricing Section */}
          <AutoDetailSection
            data={data}
            schema={ProductDto.pick({
              price: true,
              salePrice: true,
              costPrice: true,
            })}
            title="Pricing Information"
            description="Product pricing details"
            columns={3}
            className="lg:col-span-2"
          />

          {/* Status Section */}
          <AutoDetailSection
            data={data}
            schema={ProductDto.pick({
              status: true,
              isFeatured: true,
              isNew: true,
              isOnSale: true,
            })}
            title="Product Status"
            columns={1}
            className="lg:col-span-2"
          />

          {/* Inventory Section */}
          <AutoDetailSection
            data={data}
            schema={ProductDto.pick({
              quantity: true,
              minOrderQuantity: true,
              maxOrderQuantity: true,
            })}
            title="Inventory Management"
            description="Stock and order quantity settings"
            columns={3}
            className="lg:col-span-2"
          />

          {/* Physical Properties */}
          <AutoDetailSection
            data={data}
            schema={ProductDto.pick({
              weight: true,
              dimensionsJson: true,
            })}
            title="Physical Properties"
            columns={2}
            className="lg:col-span-2"
          />

          {/* Description */}
          <Card className="lg:col-span-4">
            <CardHeader>
              <CardTitle>Product Description</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose max-w-none text-gray-700">
                {data.description || "No description provided"}
              </div>
            </CardContent>
          </Card>

          {/* SEO Section */}
          <AutoDetailSection
            data={data}
            schema={ProductDto.pick({
              metaTitle: true,
              metaDescription: true,
              metaKeywords: true,
            })}
            title="SEO Metadata"
            description="Search engine optimization settings"
            columns={2}
            className="lg:col-span-4"
          />
          <MetadataDetailSection data={data} className="lg:col-span-4" />
        </div>
      </div>
    </>
  );
}
