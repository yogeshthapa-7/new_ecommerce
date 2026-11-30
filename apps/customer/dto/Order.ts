export interface CreateOrderDto{
    customerId: number | null;
    billingAddressId: number | null;
    shippingAddressId: number | null;
    paymentMethodId: number | null;
    shippingMethodId: number | null;
    orderStatus: string | null;
    paymentStatus: string | null;
    shippingStatus: string | null;
    subtotal: number;
    shippingCost: number;
    taxAmount: number;
    discountAmount: number;
    totalAmount: number;
    notes: string | null;
    completedAt: string | null;
    canceledAt: string | null;
    orderItem: OrderItemDto[];
}

export interface OrderItemDto{
    orderId: number | null;
    productId: number | null;
    variantId: number | null;
    vendorId: number | null;
    quantity: number;
    pricePerUnit: number;
    subtotal: number;
    taxAmount: number;
    discountAmount: number;
    totalAmount: number;
    status: string | null;
}