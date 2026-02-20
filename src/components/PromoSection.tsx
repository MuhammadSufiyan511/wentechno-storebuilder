import { ArrowRight, Clock, Zap } from 'lucide-react';

interface PromoSectionProps {
  onShopNow: () => void;
}

export function PromoSection({ onShopNow }: PromoSectionProps) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Main Promo */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-primary-900 p-8 sm:p-12 min-h-[400px] flex flex-col justify-between group">
            <div className="absolute top-0 right-0 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-60 h-60 bg-purple-500/10 rounded-full blur-3xl" />

            <div className="relative space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white/90 text-xs font-medium backdrop-blur-sm border border-white/10">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                Limited Time Offer
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                Summer Sale<br />
                <span className="text-gradient">Up to 50% Off</span>
              </h3>
              <p className="text-white/60 max-w-sm">Don't miss out on incredible deals. Premium products at unbeatable prices for a limited time only.</p>
            </div>

            <div className="relative mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <button
                onClick={onShopNow}
                className="group/btn px-8 py-4 bg-white text-slate-900 font-semibold rounded-2xl hover:bg-white/90 transition-all duration-300 flex items-center gap-2 hover:-translate-y-0.5 shadow-lg"
              >
                Shop the Sale
                <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
              </button>
              <div className="flex items-center gap-2 text-white/60">
                <Clock className="w-4 h-4" />
                <span className="text-sm">Ends in 3 days</span>
              </div>
            </div>

            {/* Decorative image */}
            <div className="absolute -bottom-4 -right-4 w-48 h-48 opacity-10 group-hover:opacity-20 transition-opacity">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <circle cx="100" cy="100" r="80" fill="none" stroke="white" strokeWidth="1" />
                <circle cx="100" cy="100" r="60" fill="none" stroke="white" strokeWidth="1" />
                <circle cx="100" cy="100" r="40" fill="none" stroke="white" strokeWidth="1" />
              </svg>
            </div>
          </div>

          {/* Side Promos */}
          <div className="grid gap-6">
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-amber-50 to-orange-50 p-8 group cursor-pointer hover:shadow-xl transition-all duration-300" onClick={onShopNow}>
              <div className="flex items-center gap-6">
                <div className="flex-1 space-y-3">
                  <span className="text-xs font-semibold text-amber-700 uppercase tracking-wider">New Collection</span>
                  <h4 className="text-2xl font-bold text-slate-900">Handcrafted Accessories</h4>
                  <p className="text-sm text-slate-500">Artisan-made pieces for the modern lifestyle</p>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-amber-700 group-hover:gap-2 transition-all">
                    Explore <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
                <div className="w-32 h-32 rounded-2xl overflow-hidden flex-shrink-0 shadow-lg group-hover:scale-105 transition-transform duration-500">
                  <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop" alt="Accessories" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary-50 to-indigo-50 p-8 group cursor-pointer hover:shadow-xl transition-all duration-300" onClick={onShopNow}>
              <div className="flex items-center gap-6">
                <div className="flex-1 space-y-3">
                  <span className="text-xs font-semibold text-primary-700 uppercase tracking-wider">Tech Essentials</span>
                  <h4 className="text-2xl font-bold text-slate-900">Smart Devices & Gadgets</h4>
                  <p className="text-sm text-slate-500">Cutting-edge technology for your daily routine</p>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary-700 group-hover:gap-2 transition-all">
                    Shop Now <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
                <div className="w-32 h-32 rounded-2xl overflow-hidden flex-shrink-0 shadow-lg group-hover:scale-105 transition-transform duration-500">
                  <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop" alt="Tech" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
