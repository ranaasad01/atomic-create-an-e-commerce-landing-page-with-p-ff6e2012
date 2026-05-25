"use client";

import Link from "next/link";
import { ArrowRight, Star, Truck, Shield, RotateCcw } from 'lucide-react';

const perks = [
  { icon: Truck, label: "Free Shipping", sub: "On orders over $50" },
  { icon: Shield, label: "Secure Checkout", sub: "256-bit SSL encryption" },
  { icon: RotateCcw, label: "Easy Returns", sub: "30-day hassle-free" },
  { icon: Star, label: "Top Rated", sub: "4.9/5 from 50k+ reviews" },
];

export default function HeroBanner() {
  return (
    <section className="relative bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <div>
            <div className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/20 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
              <span className="text-amber-400 text-sm font-semibold">Summer Sale — Up to 40% Off</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Shop Smarter,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-300">
                Live Better
              </span>
            </h1>

            <p className="text-lg text-indigo-200 leading-relaxed mb-8 max-w-lg">
              Discover thousands of curated products across electronics, fashion, home, sports, and beauty — all at prices that make you smile.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/#products"
                className="inline-flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white font-semibold px-8 py-3.5 rounded-xl transition-all hover:gap-3 group"
              >
                Shop Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/#products"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-3.5 rounded-xl border border-white/20 transition-all"
              >
                View Deals
              </Link>
            </div>

            <div className="flex items-center gap-4 mt-8">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-indigo-900 bg-gradient-to-br from-indigo-400 to-purple-500"
                  />
                ))}
              </div>
              <p className="text-sm text-indigo-300">
                <span className="text-white font-semibold">50,000+</span> happy customers this month
              </p>
            </div>
          </div>

          {/* Right: Hero Image */}
          <div className="relative hidden lg:block">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-indigo-900/50">
              <img
                src="https://www.forever21.com/cdn/shop/files/K-big-tops_5.jpg?v=1778709852&width=1200"
                alt="Shop the latest trends"
                className="w-full h-[420px] object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&h=600&fit=crop";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/40 to-transparent" />
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-4 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-400 rounded-xl flex items-center justify-center">
                <Star className="w-5 h-5 text-white fill-white" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Customer Rating</p>
                <p className="text-sm font-bold text-slate-900">4.9 / 5.0 ⭐</p>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4">
              <p className="text-xs text-slate-500 mb-1">Today&apos;s Deals</p>
              <p className="text-lg font-extrabold text-indigo-600">40% OFF</p>
              <p className="text-xs text-slate-400">Selected items</p>
            </div>
          </div>
        </div>
      </div>

      {/* Perks bar */}
      <div className="relative border-t border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {perks.map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-indigo-300" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{label}</p>
                  <p className="text-xs text-indigo-300">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
