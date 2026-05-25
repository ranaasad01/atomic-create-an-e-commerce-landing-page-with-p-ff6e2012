import HeroBanner from "@/components/HeroBanner";
import ProductGrid from "@/components/ProductGrid";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <HeroBanner />
      <ProductGrid />

      {/* Promo Banner */}
      <section className="bg-gradient-to-r from-indigo-600 to-indigo-700 py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-indigo-200 text-sm font-semibold uppercase tracking-widest mb-3">
            Limited Time Offer
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Get 15% Off Your First Order
          </h2>
          <p className="text-indigo-200 mb-8 max-w-xl mx-auto">
            Sign up for ShopWave and unlock exclusive member-only deals, early access to sales, and free shipping on your first purchase.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
            <button className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold rounded-xl text-sm transition-colors whitespace-nowrap">
              Claim Discount
            </button>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-slate-900 text-center mb-10">
            Why Thousands Choose ShopWave
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                emoji: "🚀",
                title: "Lightning-Fast Delivery",
                desc: "Same-day dispatch on orders placed before 2 PM. Free standard shipping on all orders over $50.",
              },
              {
                emoji: "🔒",
                title: "Secure & Private",
                desc: "Your data is protected with bank-grade 256-bit SSL encryption. We never sell your information.",
              },
              {
                emoji: "💯",
                title: "Quality Guaranteed",
                desc: "Every product is vetted by our team. Not happy? Return it within 30 days, no questions asked.",
              },
              {
                emoji: "🎁",
                title: "Exclusive Member Deals",
                desc: "Join ShopWave and unlock flash sales, birthday discounts, and early access to new arrivals.",
              },
              {
                emoji: "🌍",
                title: "Worldwide Shipping",
                desc: "We ship to over 120 countries. Track your order in real-time from warehouse to doorstep.",
              },
              {
                emoji: "💬",
                title: "24/7 Customer Support",
                desc: "Our friendly support team is available around the clock via chat, email, or phone.",
              },
            ].map(({ emoji, title, desc }) => (
              <div
                key={title}
                className="flex gap-4 p-6 rounded-2xl border border-slate-100 hover:border-indigo-100 hover:shadow-md transition-all"
              >
                <span className="text-3xl flex-shrink-0">{emoji}</span>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">{title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
