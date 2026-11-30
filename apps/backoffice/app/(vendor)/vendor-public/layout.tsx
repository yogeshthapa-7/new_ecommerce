"use client";
import React, { useState } from "react";
import { Search, ShoppingCart, Menu, X, Plus, Minus } from "lucide-react";
import Link from "next/link";

const EcommerceApp = ({ children }: { children: React.ReactNode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="text-2xl font-bold text-gray-900">
                <span className="text-blue-600">Kalan</span>Kash
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a
                href="#"
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Home
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Products
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Categories
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                About
              </a>
              <Link
                href="/site/apply-for-vendor"
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Contact
              </Link>
            </nav>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-md mx-8 dark:text-black">
              <div className="relative w-full">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Cart & Menu */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsMenuOpen(true)}
                className="md:hidden p-2 text-gray-700"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        // <div className="fixed inset-0 z-50 md:hidden dark:bg-[var(--background)]">
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="fixed inset-0  bg-black opacity-50"
            onClick={() => setIsMenuOpen(false)}
          />
          <div className="fixed top-0 right-0 h-full w-64 bg-white shadow-lg dark:bg-[var(--background)]">
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-lg font-semibold dark:text-[var(--foreground)]">
                Menu
              </h2>
              <button onClick={() => setIsMenuOpen(false)}>
                <X className="h-6 w-6 dark:text-[var(--foreground)]" />
              </button>
            </div>
            <nav className="p-4 space-y-4 ">
              <a
                href="#"
                className="block text-gray-700 hover:text-blue-600 dark:text-[var(--foreground)]"
              >
                Home
              </a>
              <a
                href="#"
                className="block text-gray-700 hover:text-blue-600 dark:text-[var(--foreground)]"
              >
                Products
              </a>
              <a
                href="#"
                className="block text-gray-700 hover:text-blue-600 dark:text-[var(--foreground)]"
              >
                Categories
              </a>
              <a
                href="#"
                className="block text-gray-700 hover:text-blue-600 dark:text-[var(--foreground)]"
              >
                About
              </a>
              <a
                href="#"
                className="block text-gray-700 hover:text-blue-600 dark:text-[var(--foreground)]"
              >
                Contact
              </a>
            </nav>
          </div>
        </div>
      )}

      {/* Features */}
      <section className="max-w-7xl m-auto py-4 px-4 sm:px-6 lg:px-8">
        {children}
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold mb-4">
                <span className="text-blue-400">Kalan</span>Kash
              </div>
              <p className="text-gray-300">
                Your trusted destination for quality products at unbeatable
                prices.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <a href="#" className="hover:text-white">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Shipping
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Categories</h3>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <a href="#" className="hover:text-white">
                    Electronics
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Fashion
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Home & Garden
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Sports
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
              <p className="text-gray-300 mb-4">
                Subscribe to get updates on new products and offers.
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className=" px-3 py-2 bg-gray-800 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className=" bg-blue-600 px-2 py-2 rounded-r-lg hover:bg-blue-700 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          <div className=" border-t border-gray-800 mt-8 pt-8 text-center text-gray-300">
            <p>&copy; 2025 Kalankash. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default EcommerceApp;
