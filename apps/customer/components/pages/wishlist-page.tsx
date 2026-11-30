"use client";

import { useCartStore } from "@/lib/stores/cart-store";
import { useWishlistStore } from "@/lib/stores/wishlist-store";
import { Badge } from "@lapsi/ui/components/badge";
import { Button } from "@lapsi/ui/components/button";
import { Card, CardContent } from "@lapsi/ui/components/card";
import { ArrowLeft, Heart, Package, ShoppingCart, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";

export function WishlistPage() {
  const t = useTranslations();
  const { items, removeItem, clearWishlist, getTotalItems } =
    useWishlistStore();
  const { addItem: addToCart } = useCartStore();

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat("en-NP", {
      style: "currency",
      currency: "NPR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleAddToCart = (product: any) => {
    // Convert ProductDto to CartItem
    const cartItem = {
      id: product.id,
      productId: product.id,
      productName: product.name,
      quantity: 1,
      variantId: 0, // Default variant, should be updated based on actual variant selection
      priceAtTime: product.price || 0,
    };
    addToCart(cartItem);
    toast.success(t("product.addedToCart"));
  };

  const handleRemoveFromWishlist = (productId: number) => {
    removeItem(productId);
    toast.success(t("wishlist.removedFromWishlist"));
  };

  const handleClearWishlist = () => {
    clearWishlist();
    toast.success(t("wishlist.cleared"));
  };

  const handleAddAllToCart = () => {
    items.forEach((product) => {
      // Convert ProductDto to CartItem
      const cartItem = {
        id: product.id,
        productId: product.id,
        productName: product.name,
        quantity: 1,
        variantId: 0, // Default variant, should be updated based on actual variant selection
        priceAtTime: product.price || 0,
      };
      addToCart(cartItem);
    });
    toast.success(`${items.length} ${t("wishlist.itemsAddedToCart")}`);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-16">
            <Heart className="mx-auto h-24 w-24 text-muted-foreground mb-6" />
            <h1 className="text-3xl font-bold mb-4">{t("wishlist.empty")}</h1>
            <p className="text-muted-foreground mb-8">
              {t("wishlist.emptyDescription")}
            </p>
            <Link href="/products">
              <Button size="lg">
                <ArrowLeft className="mr-2 h-4 w-4" />
                {t("wishlist.startShopping")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">{t("wishlist.title")}</h1>
            <p className="text-muted-foreground">
              {getTotalItems()} {getTotalItems() === 1 ? "item" : "items"} in
              your wishlist
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={handleAddAllToCart}
              className="hidden sm:flex"
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              {t("wishlist.addAllToCart")}
            </Button>
            <Button
              variant="outline"
              onClick={handleClearWishlist}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              {t("wishlist.clearAll")}
            </Button>
          </div>
        </div>

        {/* Mobile Add All to Cart Button */}
        <div className="sm:hidden mb-6">
          <Button onClick={handleAddAllToCart} className="w-full" size="lg">
            <ShoppingCart className="mr-2 h-4 w-4" />
            {t("wishlist.addAllToCart")}
          </Button>
        </div>

        {/* Wishlist Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((product) => (
            <Card
              key={product.id}
              className="group hover:shadow-lg transition-shadow"
            >
              <CardContent className="p-0">
                {/* Product Image */}
                <div className="relative aspect-square">
                  <Link href={`/products/${product.id}`}>
                    <Image
                      src="/placeholder-product.jpg"
                      alt={product.name}
                      fill
                      className="object-cover rounded-t-lg group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>

                  {/* Remove from Wishlist Button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveFromWishlist(product.id)}
                    className="absolute top-2 right-2 h-8 w-8 p-0 bg-background/80 hover:bg-background text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>

                  {/* Product Badges */}
                  <div className="absolute top-2 left-2 flex flex-col gap-1">
                    {product.isNew && (
                      <Badge className="bg-green-500 hover:bg-green-600">
                        {t("product.new")}
                      </Badge>
                    )}
                    {product.isOnSale && (
                      <Badge variant="destructive">-20%</Badge>
                    )}
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <div className="mb-2">
                    <Link href={`/products/${product.id}`}>
                      <h3 className="font-semibold text-sm line-clamp-2 hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-xs text-muted-foreground mt-1">
                      {"Kalankash Store"}
                    </p>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-2">
                    <div className="flex text-yellow-400">{"★★★★☆"}</div>
                    <span className="text-xs text-muted-foreground">(24)</span>
                  </div>

                  {/* Price */}
                  <div className="mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-primary">
                        {formatPrice(product.price)}
                      </span>
                      {product.salePrice &&
                        product.salePrice !== product.price && (
                          <span className="text-sm text-muted-foreground line-through">
                            {formatPrice(product.price)}
                          </span>
                        )}
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <Button
                    onClick={() => handleAddToCart(product)}
                    className="w-full"
                    size="sm"
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    {t("product.addToCart")}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Continue Shopping */}
        <div className="mt-12 text-center">
          <Link href="/products">
            <Button variant="outline" size="lg">
              <Package className="mr-2 h-4 w-4" />
              {t("wishlist.continueShopping")}
            </Button>
          </Link>
        </div>

        {/* Wishlist Tips */}
        <div className="mt-12 bg-muted p-6 rounded-lg">
          <h2 className="text-lg font-semibold mb-4">
            {t("wishlist.tips.title")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div>
              <h3 className="font-medium text-foreground mb-2">
                {t("wishlist.tips.saveForLater")}
              </h3>
              <p>{t("wishlist.tips.saveForLaterDesc")}</p>
            </div>
            <div>
              <h3 className="font-medium text-foreground mb-2">
                {t("wishlist.tips.shareList")}
              </h3>
              <p>{t("wishlist.tips.shareListDesc")}</p>
            </div>
            <div>
              <h3 className="font-medium text-foreground mb-2">
                {t("wishlist.tips.priceAlerts")}
              </h3>
              <p>{t("wishlist.tips.priceAlertsDesc")}</p>
            </div>
            <div>
              <h3 className="font-medium text-foreground mb-2">
                {t("wishlist.tips.quickAdd")}
              </h3>
              <p>{t("wishlist.tips.quickAddDesc")}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
