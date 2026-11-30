"use client";

import { CreateOrderDto } from "@/dto/Order";
import { useCartStore } from "@/lib/stores/cart-store";
import { ApiService } from "@lapsi/shared/api/client";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { Button } from "@lapsi/ui/components/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@lapsi/ui/components/card";
import { ArrowLeft, CreditCard, MapPin, Package } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { redirect, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { CheckoutSteps } from "../checkout/checkout-steps";
import { DeliveryForm } from "../checkout/delivery-form";
import { OrderSummary } from "../checkout/order-summary";
import { PaymentForm } from "../checkout/payment-form";

type CheckoutStep = "delivery" | "payment" | "review";
export interface KhaltiPaymentInitVM {
  ticketOrderInfoID: number;
  amount: number;
  redirectUrl: string;
}
export interface KhaltiPaymentInitResponseVM {
  pidx: string;
  redirectUrl: string;
  expires_at: string;
}
export interface ApiResponse<T> {
  data: T;
  message: string;
  responseType: number;
  isSuccess: boolean;
  validationErrors?: Record<string, string[]>;
}

export function CheckoutPage() {
  const router = useRouter();
  const t = useTranslations();
  const {
    items,
    getSubtotal,
    getShippingCost,
    getTaxAmount,
    getTotalPrice,
    clearCart,
    setItems,
  } = useCartStore();

  const [currentStep, setCurrentStep] = useState<CheckoutStep>("delivery");
  const [deliveryData, setDeliveryData] = useState<any>(null);
  const [paymentData, setPaymentData] = useState<any>(null);
  const api = new ApiService();

  //Redirect if cart is empty
  if (setItems.length === 0) {
    redirect("/cart");
  }

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat("en-NP", {
      style: "currency",
      currency: "NPR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const steps = [
    {
      id: "delivery",
      title: t("checkout.steps.delivery"),
      description: t("checkout.steps.deliveryDesc"),
      icon: MapPin,
      completed: !!deliveryData,
    },
    {
      id: "payment",
      title: t("checkout.steps.payment"),
      description: t("checkout.steps.paymentDesc"),
      icon: CreditCard,
      completed: !!paymentData,
    },
    {
      id: "review",
      title: t("checkout.steps.review"),
      description: t("checkout.steps.reviewDesc"),
      icon: Package,
      completed: false,
    },
  ];

  const handleNext = () => {
    if (currentStep === "delivery") {
      setCurrentStep("payment");
    } else if (currentStep === "payment") {
      setCurrentStep("review");
    }
  };

  //TODO TEMPORARY
  // const handleNext = () => {
  //   if (currentStep === "delivery") {
  //     setCurrentStep("review");
  //   }
  // };

  const handleBack = () => {
    if (currentStep === "payment") {
      setCurrentStep("delivery");
    } else if (currentStep === "review") {
      setCurrentStep("payment");
    }
  };

  //TODO TEMPORARY
  // const handleBack = () => {
  //   if (currentStep === "review") {
  //     setCurrentStep("delivery");
  //   }
  // };

  const handleDeliverySubmit = (data: any) => {
    setDeliveryData(data);
    handleNext();
  };

  const handlePaymentSubmit = (data: any) => {
    setPaymentData(data);
    handleNext();
  };

  // const handlePlaceOrder = async () => {
  //   try {
  //     // TODO: Integrate with actual payment processing
  //     // For now, simulate order placement
  //     await new Promise(resolve => setTimeout(resolve, 2000));

  //     // Clear cart and redirect to success page
  //     clearCart();
  //     window.location.href = '/order/success';
  //   } catch (error) {
  //     console.error('Order placement failed:', error);
  //   }
  // };

  const { useCreate: useCreate } = useApiService(
    "PublicOrder/Order/PlaceOrder"
  );
  const postKhalti = async (
    data: KhaltiPaymentInitVM
  ): Promise<ApiResponse<KhaltiPaymentInitResponseVM>> => {
    const resp = await api.post<ApiResponse<KhaltiPaymentInitResponseVM>>(
      "/OnlinePayment/KhaltiPaymentInitiate",
      data
    );

    return resp;
  };

  const handlePlaceOrder = useCreate<CreateOrderDto>({
    onSuccess: async (data) => {
      if (data.paymentMethodId === 1) {

      const khaltiPayload: KhaltiPaymentInitVM = {
        ticketOrderInfoID: 101,
        amount: 3,
        redirectUrl: window.location.origin,
      };
      const res = await postKhalti(khaltiPayload);
      window.location.href = res.data.redirectUrl;
      }
      router.replace("/order/success");
      clearCart();
    },
    onError: (error) => {
      console.error("Error placing order:", error);
      toast.error("Failed To Place Order");
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">{t("checkout.title")}</h1>
            <p className="text-muted-foreground">{t("checkout.subtitle")}</p>
          </div>
          <Link href="/cart">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t("common.back")}
            </Button>
          </Link>
        </div>

        {/* Progress Steps */}
        <CheckoutSteps steps={steps} currentStep={currentStep} />

        <div className="grid lg:grid-cols-3 gap-8 mt-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {currentStep === "delivery" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    {t("checkout.delivery.title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <DeliveryForm
                    onSubmit={handleDeliverySubmit}
                    initialData={deliveryData}
                  />
                </CardContent>
              </Card>
            )}

            {currentStep === "payment" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    {t("checkout.payment.title")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <PaymentForm
                    onSubmit={handlePaymentSubmit}
                    initialData={paymentData}
                    total={getTotalPrice()}
                  />
                  <div className="flex gap-3 mt-6">
                    <Button variant="outline" onClick={handleBack}>
                      {t("common.back")}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {currentStep === "review" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    {t("checkout.review.title")}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Delivery Information */}
                  <div>
                    <h3 className="font-semibold mb-3">
                      {t("checkout.delivery.title")}
                    </h3>
                    <div className="bg-muted p-4 rounded-lg">
                      <p className="font-medium">{deliveryData?.fullName}</p>
                      <p className="text-sm text-muted-foreground">
                        {deliveryData?.address}, {deliveryData?.city}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {deliveryData?.phone}
                      </p>
                    </div>
                  </div>

                  {/* Payment Information */}
                  <div>
                    <h3 className="font-semibold mb-3">
                      {t("checkout.payment.title")}
                    </h3>
                    <div className="bg-muted p-4 rounded-lg">
                      <p className="font-medium">{paymentData?.method}</p>
                      {paymentData?.method !== "cod" && (
                        <p className="text-sm text-muted-foreground">
                          ****{paymentData?.lastFour}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Order Items */}
                  <div>
                    <h3 className="font-semibold mb-3">
                      {t("checkout.review.items")}
                    </h3>
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div
                          key={item.productId}
                          className="flex gap-3 p-3 border rounded-lg"
                        >
                          <div className="relative h-16 w-16 rounded overflow-hidden bg-muted">
                            <Image
                              src="/placeholder-product.jpg"
                              alt={item?.productName}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium">{item.productName}</h4>
                            <p className="text-sm text-muted-foreground">
                              {t("cart.quantity")}: {item.quantity}
                            </p>
                            {/* {item.selectedVariant && (
                              <div className="flex gap-1 mt-1">
                                {Object.entries(item.selectedVariant.attributes).map(([key, value]) => (
                                  <Badge key={key} variant="secondary" className="text-xs">
                                    {key}: {value}
                                  </Badge>
                                ))}
                              </div>
                            )} */}
                          </div>
                          <div className="text-right">
                            <div className="font-semibold">
                              {formatPrice(item.priceAtTime * item.quantity)}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button variant="outline" onClick={handleBack}>
                      {t("common.back")}
                    </Button>
                    <Button
                      onClick={() =>
                        handlePlaceOrder.mutate({
                          orderInfo: { ...deliveryData, paymentMethodId: 1 },
                          cartItems: items,
                        })
                      }
                      className="flex-1"
                      size="lg"
                    >
                      {t("checkout.placeOrder")}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <OrderSummary
              items={items}
              subtotal={getSubtotal()}
              shipping={getShippingCost()}
              tax={getTaxAmount()}
              total={getTotalPrice()}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
