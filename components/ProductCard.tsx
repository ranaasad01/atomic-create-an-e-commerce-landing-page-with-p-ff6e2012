"use client";

import { ShoppingCart, Heart } from 'lucide-react';
import { useState } from "react";
import type { Product } from "@/lib/mock-products";
import { useCartStore } from "@/lib/cart-store";
import StarRating from "./StarRating";

type Props = {
  product: Product;
};

const badgeConfig = {
  sale: { label: "Sale", className: "bg-rose-500 text-white" },
  featured: { label: "Featured", className: "bg-indigo-600 text-white" },
  new: { label: "New", className: "bg-amber-400 text-slate-900" },
};

export default function ProductCard({ product }: Props) {
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);

  const handleAddToCart = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden bg-slate-50 aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop";
          }}
        />

        {/* Badge */}
        {product.badge && (
          <span
            className={"absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full " + badgeConfig[product.badge].className}
          >
            {badgeConfig[product.badge].label}
          </span>
        )}

        {/* Discount */}
        {discount && (
          <span className="absolute top-3 right-3 text-xs font-bold px-2 py-1 rounded-full bg-rose-100 text-rose-600">
            -{discount}%
          </span>
        )}

        {/* Wishlist */}
        <button
          onClick={() => setWishlisted(!wishlisted)}
          className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm shadow flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
          aria-label="Add to wishlist"
        >
          <Heart
            className={"w-4 h-4 transition-colors " + (wishlisted ? "fill-rose-500 text-rose-500" : "text-slate-400")}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs font-medium text-indigo-600 uppercase tracking-wide mb-1">
          {product.category}
        </p>
        <h3 className="text-sm font-semibold text-slate-900 leading-snug mb-2 line-clamp-2 flex-1">
          {product.name}
        </h3>

        <StarRating rating={product.rating} reviewCount={product.reviewCount} />

        {/* Price */}
        <div className="flex items-center gap-2 mt-3 mb-4">
          <span className="text-lg font-bold text-slate-900">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-slate-400 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          className={"w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-200 " +
            (added
              ? "bg-green-500 text-white scale-95"
              : "bg-indigo-600 hover:bg-indigo-700 text-white active:scale-95")}
        >
          <ShoppingCart className="w-4 h-4" />
          {added ? "Added!" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
