import { ArrowRight, Sparkles, TrendingUp, Shield } from 'lucide-react';

interface HeroProps {
  onShopNow: () => void;
}

export function Hero({ onShopNow }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-mesh">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-300/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-300/15 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-200/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-100 text-primary-700 text-sm font-medium animate-fade-in-up">
              <Sparkles className="w-4 h-4" />
              New Season Collection 2024
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1] animate-fade-in-up stagger-1">
              <span className="text-slate-900">Discover</span>
              <br />
              <span className="text-gradient">Exceptional</span>
              <br />
              <span className="text-slate-900">Products</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-500 max-w-lg mx-auto lg:mx-0 leading-relaxed animate-fade-in-up stagger-2">
              Curated collections of premium products designed to elevate your everyday life. Quality meets artistry.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start animate-fade-in-up stagger-3">
              <button
                onClick={onShopNow}
                className="group relative px-8 py-4 bg-gradient-to-r from-primary-600 to-purple-600 text-white font-semibold rounded-2xl shadow-xl shadow-primary-200 hover:shadow-2xl hover:shadow-primary-300 transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2 overflow-hidden"
              >
                <span className="relative z-10">Shop Collection</span>
                <ArrowRight className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-1" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary-700 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="px-8 py-4 border-2 border-slate-200 text-slate-700 font-semibold rounded-2xl hover:border-slate-300 hover:bg-slate-50 transition-all duration-300 hover:-translate-y-0.5">
                Explore Deals
              </button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 justify-center lg:justify-start pt-4 animate-fade-in-up stagger-4">
              {[
                { label: 'Products', value: '12K+' },
                { label: 'Happy Customers', value: '50K+' },
                { label: 'Quality Rating', value: '4.9★' },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Hero Image Grid */}
          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Main Product */}
              <div className="absolute top-4 right-0 w-72 h-80 rounded-3xl overflow-hidden shadow-2xl animate-fade-in-up stagger-2 hover:scale-105 transition-transform duration-500">
                <img
                  src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=600&fit=crop"
                  alt="Premium Watch"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-sm font-medium opacity-80">Featured</p>
                  <p className="text-lg font-bold">Premium Watch</p>
                </div>
              </div>

              {/* Secondary Products */}
              <div className="absolute top-0 left-0 w-48 h-48 rounded-2xl overflow-hidden shadow-xl animate-fade-in-up stagger-3 hover:scale-105 transition-transform duration-500">
                <img
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop"
                  alt="Headphones"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="absolute bottom-0 left-8 w-56 h-56 rounded-2xl overflow-hidden shadow-xl animate-fade-in-up stagger-4 hover:scale-105 transition-transform duration-500">
                <img
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop"
                  alt="Sneakers"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating badges */}
              <div className="absolute top-16 left-36 animate-float">
                <div className="bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-500" />
                  <div>
                    <p className="text-xs text-slate-500">Sales</p>
                    <p className="text-sm font-bold text-slate-900">+248%</p>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-24 right-4 animate-float" style={{ animationDelay: '1.5s' }}>
                <div className="bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary-600" />
                  <div>
                    <p className="text-xs text-slate-500">Guarantee</p>
                    <p className="text-sm font-bold text-slate-900">Premium</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trusted By */}
      <div className="border-t border-slate-100 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-xs font-medium text-slate-400 uppercase tracking-widest mb-6">Trusted by leading brands worldwide</p>
          <div className="flex items-center justify-center gap-8 sm:gap-16 flex-wrap opacity-40">
            {['Apple', 'Google', 'Nike', 'Samsung', 'Adidas', 'Sony'].map((brand) => (
              <span key={brand} className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">{brand}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
