"use client";

interface UpdateQuantityRequest {
  productId: number;
  quantity: number;
}

interface CartItem {
  id: number;
  cartId: number;
  productId: number;
  variantId: number;
  quantity: number;
  priceAtTime: number;
  productName: string;
  variantName: string;
  updateKey: string;
  updatedAt: string;
}

import EmptyCart from "@/app/[locale]/empty-cart/page";
import { useCartStore } from "@/lib/stores/cart-store";
import { ApiService } from "@lapsi/shared/api/client";
import { useAuthStore } from "@lapsi/shared/stores/use-auth-store";
import DeleteDialog from "@lapsi/ui/blocks/crud/delete-dialog";
import { Badge } from "@lapsi/ui/components/badge";
import { Button } from "@lapsi/ui/components/button";
import { Input } from "@lapsi/ui/components/input";
import { Separator } from "@lapsi/ui/components/separator";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export function CartPage() {
  const t = useTranslations();
  const {
    items,
    removeItem,
    clearCart,
    getTotalItems,
    getSubtotal,
    getShippingCost,
    getTaxAmount,
    getTotalPrice,
    setItems,
  } = useCartStore();
  const api = new ApiService();
  const [couponCode, setCouponCode] = useState("");
  const [cartData, setCartData] = useState<CartItem[]>([]);
  const token = useAuthStore((state) => state.token);
  const apiName = "CartItem";

  useEffect(() => {
    if (token) {
      fetchItem();
    }
  }, [token]);

  const fetchItem = () => {
    api
      .get<CartItem[]>("CartItem/my-cart-items")
      .then((data) => {
        setCartData(data);
        setItems(data);
      })
      .catch((err) => toast.error(err.message));
  };
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat("en-NP", {
      style: "currency",
      currency: "NPR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handlePlus = (item: CartItem) => {
    const payload: UpdateQuantityRequest = {
      productId: item.productId,
      quantity: item.quantity + 1,
    };

    api
      .post("CartItem/update-quantity", payload)
      .then(() => fetchItem())
      .catch((err) => toast.error(err.message));
  };
  const handleMinus = (item: CartItem) => {
    const payload: UpdateQuantityRequest = {
      productId: item.productId,
      quantity: item.quantity - 1,
    };
    api
      .post("CartItem/update-quantity", payload)
      .then(() => fetchItem())
      .catch((err) => toast.error(err.message));
  };
  const handleQuantity = (
    e: React.ChangeEvent<HTMLInputElement>,
    item: CartItem
  ) => {
    const payload: UpdateQuantityRequest = {
      productId: item.productId,
      quantity: Number(e.target.value),
    };
    api
      .post("CartItem/update-quantity", payload)
      .then(() => fetchItem())
      .catch((err) => toast.error(err.message));
  };

  if (!token && token == null) return <EmptyCart />;

  if (token && cartData.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-16">
            <ShoppingBag className="mx-auto h-24 w-24 text-muted-foreground mb-6" />
            <h1 className="text-3xl font-bold mb-4">{t("cart.empty")}</h1>
            <p className="text-muted-foreground mb-8">
              Start adding items to your cart to see them here.
            </p>
            <Link href="/products">
              <Button size="lg">
                <ArrowLeft className="mr-2 h-4 w-4" />
                {t("cart.continueShopping")}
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
            <h1 className="text-3xl font-bold">{t("cart.title")}</h1>
            {/* <p className="text-muted-foreground">
              {getTotalItems()} {getTotalItems() === 1 ? "item" : "items"} in
              your cart
            </p> */}
          </div>
          <Button
            variant="outline"
            onClick={clearCart}
            className="text-destructive hover:text-destructive"
          >
            Clear Cart
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {cartData
                .sort((a, b) => {
                  const secondA = new Date(a.updatedAt);
                  const secondB = new Date(b.updatedAt);
                  return secondB > secondA ? 1 : -1;
                })
                .map((item) => (
                  <div
                    key={item.id}
                    className="bg-card rounded-lg p-6 shadow-sm border"
                  >
                    <div className="flex gap-4">
                      {/* Product Image */}
                      <div className="relative h-24 w-24 rounded-lg overflow-hidden bg-muted">
                        <Image
                          src="/placeholder-product.jpg"
                          alt={item.productName}
                          fill
                          className="object-cover"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold text-lg">
                              {item.productName}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {"Kalankash Store"}
                            </p>
                            {item.variantName}
                          </div>
                          {/* <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItem(item.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button> */}
                          <DeleteDialog
                            featureName={apiName}
                            itemName={item.productName}
                            itemUpdateKey={item.updateKey}
                            onDelete={() => {
                              fetchItem();
                            }}
                          >
                            <Button
                              variant="ghost"
                              size="sm"
                              // onClick={() => {
                              //   removeItem(item.id);
                              //   deleteItem(item.updateKey);
                              // }}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </DeleteDialog>
                        </div>

                        <div className="flex justify-between items-end">
                          {/* Quantity Controls */}
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">
                              {t("cart.quantity")}:
                            </span>
                            <div className="flex items-center border rounded-lg">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleMinus(item)}
                                disabled={item.quantity <= 1}
                                className="h-8 w-8 p-0"
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <Input
                                type="number"
                                value={item.quantity}
                                min="0"
                                className="[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none h-8 w-16 text-center border-0 focus-visible:ring-0 "
                                onChange={(e) => {
                                  handleQuantity(e, item);
                                }}
                              />
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handlePlus(item)}
                                className="h-8 w-8 p-0"
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>

                          {/* Price */}
                          <div className="text-right">
                            <div className="font-semibold text-lg">
                              {formatPrice(item.priceAtTime * item.quantity)}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {formatPrice(item.priceAtTime)} each
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>

            {/* Continue Shopping */}
            <div className="mt-8">
              <Link href="/products">
                <Button variant="outline" size="lg">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  {t("cart.continueShopping")}
                </Button>
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg p-6 shadow-sm border sticky top-8">
              <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

              {/* Coupon Code */}
              {/* <div className="mb-6">
                <label className="text-sm font-medium mb-2 block">
                  Coupon Code
                </label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                  />
                  <Button variant="outline" size="sm">
                    Apply
                  </Button>
                </div>
              </div> */}

              <div className="space-y-3">
                {/* Subtotal */}
                <div className="flex justify-between">
                  <span>{t("cart.subtotal")}</span>
                  <span>{formatPrice(getSubtotal())}</span>
                </div>

                {/* Shipping */}
                <div className="flex justify-between">
                  <span>{t("cart.shipping")}</span>
                  <span>
                    {getShippingCost() === 0 ? (
                      <Badge variant="secondary" className="text-green-600">
                        FREE
                      </Badge>
                    ) : (
                      formatPrice(getShippingCost())
                    )}
                  </span>
                </div>

                {/* Tax */}
                <div className="flex justify-between">
                  <span>{t("cart.tax")} (13% VAT)</span>
                  <span>{formatPrice(getTaxAmount())}</span>
                </div>

                <Separator />

                {/* Total */}
                <div className="flex justify-between font-semibold text-lg">
                  <span>{t("cart.total")}</span>
                  <span>{formatPrice(getTotalPrice())}</span>
                </div>

                {/* Free Shipping Notice */}
                {getSubtotal() < 2000 && (
                  <div className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                    Add {formatPrice(2000 - getSubtotal())} more to get free
                    shipping!
                  </div>
                )}
              </div>

              {/* Checkout Button */}
              <Link href="/checkout" className="block mt-6">
                <Button size="lg" className="w-full">
                  {t("cart.checkout")}
                </Button>
              </Link>

              {/* Security Notice */}
              <p className="text-xs text-muted-foreground text-center mt-4">
                🔒 Secure checkout with eSewa, Khalti & COD
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
