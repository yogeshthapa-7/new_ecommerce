"use client";

import Banner_01 from "@lapsi/ui/blocks/banners/banner-01";
import Banner_03 from "@lapsi/ui/blocks/banners/banner-03";
import ProductCard_03 from "@/components/product/product-card-03";
import ProductCard_05 from "@/components/product/product-card-05";
import { useCartStore } from "@lapsi/ecommerce-domain/stores/use-cart-store";
import { Heart, RotateCcw, Shield, Star, Truck } from "lucide-react";
import { useState } from "react";

const categories = [
  "All",
  "Electronics",
  "Fashion",
  "Wearables",
  "Food",
  "Lifestyle",
];
// Mock data
const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 299,
    originalPrice: 399,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    rating: 4.8,
    reviews: 124,
    category: "Electronics",
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    price: 199,
    originalPrice: 249,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    rating: 4.6,
    reviews: 89,
    category: "Wearables",
    badge: "New",
  },
  {
    id: 3,
    name: "Minimalist Backpack",
    price: 89,
    originalPrice: null,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
    rating: 4.9,
    reviews: 203,
    category: "Fashion",
    badge: null,
  },
  {
    id: 4,
    name: "Organic Coffee Beans",
    price: 24,
    originalPrice: 32,
    image:
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop",
    rating: 4.7,
    reviews: 156,
    category: "Food",
    badge: "Organic",
  },
  {
    id: 5,
    name: "Wireless Charging Pad",
    price: 49,
    originalPrice: null,
    image:
      "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=400&fit=crop",
    rating: 4.5,
    reviews: 67,
    category: "Electronics",
    badge: null,
  },
  {
    id: 6,
    name: "Eco-Friendly Water Bottle",
    price: 35,
    originalPrice: 45,
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop",
    rating: 4.8,
    reviews: 92,
    category: "Lifestyle",
    badge: "Eco",
  },
];

export default function Page() {
  const cart = useCartStore((store) => store.items);
  const addItem = useCartStore((store) => store.addItem);
  const removeItem = useCartStore((store) => store.removeItem);
  const updateItemQuantity = useCartStore((store) => store.updateQuantity);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [wishlist, setWishlist] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");

  const addToCart = (product: number) => {
    addItem(products.find((x) => x.id == product));
  };

  const removeFromCart = (productId: number) => {
    removeItem(productId);
  };

  const updateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity === 0) {
      removeFromCart(productId);
      return;
    }
    updateItemQuantity(productId, newQuantity);
  };

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleWishlist = (productId: number) => {
    // setWishlist((prev) =>
    //   prev.includes(productId)
    //     ? prev.filter((id) => id !== productId)
    //     : [...prev, productId]
    // );
  };

  return (
    <>
      {/* Hero Section */}
      {/* <Banner_01 />
      <Banner_03 className="mt-4" /> */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Welcome to Our Store</h1>
          <p className="text-xl">Discover amazing products at great prices</p>
        </div>
      </div>

      <div className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Truck className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Free Shipping</h3>
            <p className="text-gray-600">
              Free shipping on orders over Rs. 1500
            </p>
          </div>
          <div className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Secure Payment</h3>
            <p className="text-gray-600">Your payment information is safe</p>
          </div>
          <div className="text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <RotateCcw className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Easy Returns</h3>
            <p className="text-gray-600">30-day return policy</p>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Featured Products
            </h2>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full transition-colors ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2">{item.name}</h3>
                  <div className="flex items-center mb-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-4 w-4 ${i < Math.floor(item.rating) ? 'fill-current' : ''}`} />
            ))}
          </div>
                    <span className="text-sm text-gray-600 ml-2">({item.reviews})</span>
        </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xl font-bold">${item.price}</span>
                      {item.originalPrice && item.originalPrice !== item.price && (
                        <span className="text-sm text-gray-500 line-through ml-2">${item.originalPrice}</span>
                      )}
                    </div>
                    <button
                      onClick={() => addToCart(item.id)}
                      className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
