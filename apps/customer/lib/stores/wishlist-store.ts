"use client";

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ProductDto } from '@lapsi/ecommerce-domain/models/product';

interface WishlistState {
  items: ProductDto[];

  // Actions
  addItem: (product: ProductDto) => void;
  removeItem: (productId: number) => void;
  toggleItem: (product: ProductDto) => void;
  clearWishlist: () => void;
  isInWishlist: (productId: number) => boolean;

  // Computed values
  getTotalItems: () => number;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) => {
        const items = get().items;
        const exists = items.some(item => item.id === product.id);

        if (!exists) {
          set({ items: [...items, product] });
        }
      },

      removeItem: (productId) => {
        set({ items: get().items.filter(item => item.id !== productId) });
      },

      toggleItem: (product) => {
        const isInWishlist = get().isInWishlist(product.id);

        if (isInWishlist) {
          get().removeItem(product.id);
        } else {
          get().addItem(product);
        }
      },

      clearWishlist: () => {
        set({ items: [] });
      },

      isInWishlist: (productId) => {
        return get().items.some(item => item.id === productId);
      },

      getTotalItems: () => {
        return get().items.length;
      },
    }),
    {
      name: 'wishlist-storage',
    }
  )
);