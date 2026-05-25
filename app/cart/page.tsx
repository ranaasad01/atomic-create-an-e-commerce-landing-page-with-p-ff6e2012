"use client";

import Link from "next/link";
import { ShoppingCart, ArrowLeft, ShoppingBag, Tag, Truck, CreditCard } from 'lucide-react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartItem from "@/components/CartItem";
import { useCartStore } from "@/lib/cart-store";

export default function CartPage() {
  const { items, totalPrice, totalItems, clearCart } = useCartStore();
  const subtotal = totalPrice();
  const itemCount = totalItems();
  const shipping = subtotal >= 50 ? 0 : 5.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <main className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Shopping Cart</h1>
            <p className="text-slate-500 mt-1">
              {itemCount > 0
                ? itemCount + " item" + (itemCount !== 1 ? "s" : "") + " in your cart"
                : "Your cart is empty"}
            </p>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Link>
        </div>

        {itemCount === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
              <ShoppingCart className="w-10 h-10 text-indigo-300" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Your cart is empty</h2>
            <p className="text-slate-500 max-w-sm mb-8">
              Looks like you haven&apos;t added anything yet. Browse our products and find something you love!
            </p>
            <Link
              href="/#products"
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Start Shopping
            </Link>

            <div className="mt-16 w-full max-w-2xl">
              <h3 className="text-lg font-bold text-slate-900 mb-4">You might like</h3>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Electronics", emoji: "🎧", color: "bg-blue-50 text-blue-600" },
                  { label: "Clothing", emoji: "👕", color: "bg-purple-50 text-purple-600" },
                  { label: "Home", emoji: "🏠", color: "bg-green-50 text-green-600" },
                ].map(({ label, emoji, color }) => (
                  <Link
                    key={label}
                    href="/#products"
                    className={"flex flex-col items-center gap-2 p-4 rounded-2xl border border-slate-100 hover:shadow-md transition-all " + color}
                  >
                    <span className="text-2xl">{emoji}</span>
                    <span className="text-sm font-semibold">{label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold text-slate-900">
                    {"Items (" + itemCount + ")"}
                  </h2>
                  <button
                    onClick={clearCart}
                    className="text-xs text-slate-400 hover:text-rose-500 transition-colors font-medium"
                  >
                    Remove all
                  </button>
                </div>

                <div>
                  {items.map((item) => (
                    <CartItem key={item.product.id} item={item} />
                  ))}
                </div>
              </div>

              {/* Promo Code */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mt-4">
                <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <Tag className="w-4 h-4 text-indigo-600" />
                  Promo Code
                </h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter promo code"
                    className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-xl transition-colors">
                    Apply
                  </button>
                </div>
                <p className="text-xs text-slate-400 mt-2">Try &quot;SAVE15&quot; for 15% off your first order</p>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sticky top-24">
                <h2 className="font-bold text-slate-900 mb-6">Order Summary</h2>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">{"Subtotal (" + itemCount + " items)"}</span>
                    <span className="font-medium text-slate-900">{"$" + subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500 flex items-center gap-1">
                      <Truck className="w-3.5 h-3.5" />
                      Shipping
                    </span>
                    <span className={"font-medium " + (shipping === 0 ? "text-green-600" : "text-slate-900")}>
                      {shipping === 0 ? "FREE" : "$" + shipping.toFixed(2)}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs text-indigo-600 bg-indigo-50 rounded-lg px-3 py-2">
                      {"Add $" + (50 - subtotal).toFixed(2) + " more for free shipping!"}
                    </p>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Estimated Tax (8%)</span>
                    <span className="font-medium text-slate-900">{"$" + tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-slate-100 pt-3 flex justify-between">
                    <span className="font-bold text-slate-900">Total</span>
                    <span className="font-extrabold text-xl text-slate-900">{"$" + total.toFixed(2)}</span>
                  </div>
                </div>

                <button className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl transition-colors mb-3">
                  <CreditCard className="w-4 h-4" />
                  Proceed to Checkout
                </button>

                <div className="flex items-center gap-2 justify-center text-xs text-slate-400">
                  <span>🔒</span>
                  <span>Secure checkout powered by SSL encryption</span>
                </div>

                <div className="flex items-center justify-center gap-2 mt-4">
                  {["Visa", "MC", "Amex", "PayPal"].map((brand) => (
                    <div
                      key={brand}
                      className="px-2 py-1 bg-slate-50 border border-slate-200 rounded text-[10px] font-bold text-slate-500"
                    >
                      {brand}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
