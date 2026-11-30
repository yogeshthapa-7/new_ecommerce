"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  //id: number;
  productId: number;
  productName: string;
  quantity: number;
  variantId: number;
  priceAtTime: number;
}

interface CartState {
  
  items: CartItem[];
  isOpen: boolean;
  // Actions
  addItem: (item: CartItem) => void;
  removeItem: (itemId: number) => void;
  updateQuantity: (itemId: number, quantity: number) => void;
  clearCart: () => void;
  setIsOpen: (isOpen: boolean) => void;

  // Computed values
  getTotalPrice: () => number;
  getSubtotal: () => number;
  getShippingCost: () => number;
  getTaxAmount: () => number;
  setItems: (items: CartItem[]) => void;
  getTotalItems: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (newItem) => {
        const existingItem = get().items.find(
          (item) => item.productId === newItem.productId
        );
        if (existingItem) {
          // If item already exists, increase quantity
          get().updateQuantity(
            existingItem.productId,
            existingItem.quantity + 1
          );
        } else {
          // Add new item to cart
          set({
            items: [
              ...get().items,
              { ...newItem, quantity: newItem.quantity || 1 },
            ],
          });
        }
      },

      removeItem: (itemId) => {
        set({ items: get().items.filter((item) => item.productId !== itemId) });
      },

      updateQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(itemId);
          return;
        }

        const items = get().items.map((item) =>
          item.productId === itemId ? { ...item, quantity } : item
        );
        set({ items });
      },

      clearCart: () => {
        set({ items: [] });
        localStorage.removeItem("cart-storage");
      },

      setIsOpen: (isOpen) => {
        set({ isOpen });
      },

      getTotalItems: () => get().items.reduce((t, i) => t + i.quantity, 0),

      getTotalPrice: () => {
        const subtotal = get().getSubtotal();
        const shipping = get().getShippingCost();
        const tax = get().getTaxAmount();
        return subtotal + shipping + tax;
      },

      getSubtotal: () => {
        return get().items.reduce((total, item) => {
          const price = item.priceAtTime;
          return total + item.priceAtTime * item.quantity;
        }, 0);
      },

      getShippingCost: () => {
        const subtotal = get().getSubtotal();
        // Free shipping over Rs. 2000
        return subtotal >= 2000 ? 0 : 150;
      },

      getTaxAmount: () => {
        const subtotal = get().getSubtotal();
        // 13% VAT in Nepal
        return subtotal * 0.13;
      },

      setItems: (items) => set({ items }),
    }),
    {
      name: "cart-storage",
      // Only persist the items, not the UI state
      partialize: (state) => ({ items: state.items }),
    }
  )
);
