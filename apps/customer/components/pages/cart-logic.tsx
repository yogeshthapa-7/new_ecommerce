import { useCartStore } from "@/lib/stores/cart-store";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { useAuthStore } from "@lapsi/shared/stores/use-auth-store";
import { useCustomerAuthModalStore } from "@lapsi/shared/stores/use-customer-auth-modal-store";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useAddToCartHandler() {
  const { openLogin } = useCustomerAuthModalStore();
  const cartItemPayload = (product: any) => {
    const existingItem = useCartStore
      .getState()
      .items.find((i) => i.productId === product.id);

    return {
      productId: product.id,
      variantId: product.variantId || 2,
      quantity: existingItem ? existingItem.quantity + 1 : 1,
      priceAtTime: product.salePrice,
      productName: product.name,
    };
  };

  const token = useAuthStore((state) => state.token);
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);

  const { useCreate } = useApiService("CartItem/AddUpdateCartItem");
  const addToCart = useCreate({
    onSuccess: (_, variables) => {
      addItem({
        productId: variables.productId,
        variantId: variables.variantId,
        productName: variables.productName,
        quantity: variables.quantity,
        priceAtTime: variables.priceAtTime,
      });

      toast.success("Item added to cart!");
    },
    onError: () => {
      toast.error("Failed to add to cart");
    },
  });

  const handleAdd = (product: any) => {
    if (!token) {
      toast.error("Please sign in to continue adding items to your cart!");
      openLogin();
      return;
    }
    
    const payload = cartItemPayload(product);
    addToCart.mutate(payload);
  };

  return handleAdd;
}
