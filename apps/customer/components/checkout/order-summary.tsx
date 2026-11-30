"use client";

import { CartItem } from "@/lib/stores/cart-store";
import { Badge } from "@lapsi/ui/components/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@lapsi/ui/components/card";
import { Separator } from "@lapsi/ui/components/separator";
import { useTranslations } from "next-intl";
import Image from "next/image";

interface OrderSummaryProps {
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

export function OrderSummary({
  items,
  subtotal,
  shipping,
  tax,
  total,
}: OrderSummaryProps) {
  const t = useTranslations();

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat("en-NP", {
      style: "currency",
      currency: "NPR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <Card className="sticky top-8">
      <CardHeader>
        <CardTitle>{t("checkout.orderSummary")}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Order Items */}
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.productId} className="flex gap-3">
              <div className="relative h-16 w-16 rounded overflow-hidden bg-muted">
                <Image
                  src="/placeholder-product.jpg"
                  alt={item?.productName}
                  fill
                  className="object-cover"
                />
                <div className="absolute -top-1 -right-1 h-5 w-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs">
                  {item.quantity}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm truncate">
                  {item.productName}
                </h4>
                {/* {item.selectedVariant && (
                  <div className="flex gap-1 mt-1 flex-wrap">
                    {Object.entries(item.selectedVariant.attributes).map(([key, value]) => (
                      <Badge key={key} variant="secondary" className="text-xs">
                        {key}: {value}
                      </Badge>
                    ))}
                  </div>
                )} */}
                <div className="text-sm font-semibold mt-1">
                  {formatPrice(item.priceAtTime * item.quantity)}
                </div>
              </div>
            </div>
          ))}
        </div>

        <Separator />

        {/* Price Breakdown */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>{t("cart.subtotal")}</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span>{t("cart.shipping")}</span>
            <span>
              {shipping === 0 ? (
                <Badge variant="secondary" className="text-green-600 text-xs">
                  FREE
                </Badge>
              ) : (
                formatPrice(shipping)
              )}
            </span>
          </div>

          <div className="flex justify-between text-sm">
            <span>{t("cart.tax")} (13% VAT)</span>
            <span>{formatPrice(tax)}</span>
          </div>

          <Separator />

          <div className="flex justify-between font-semibold text-lg">
            <span>{t("cart.total")}</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>

        {/* Free Shipping Notice */}
        {subtotal < 2000 && (
          <div className="text-xs text-muted-foreground bg-muted p-3 rounded-lg">
            Add {formatPrice(2000 - subtotal)} more for free shipping!
          </div>
        )}

        {/* Security Notice */}
        <div className="text-xs text-center text-muted-foreground pt-4 border-t">
          🔒 Secure checkout guaranteed
        </div>
      </CardContent>
    </Card>
  );
}
