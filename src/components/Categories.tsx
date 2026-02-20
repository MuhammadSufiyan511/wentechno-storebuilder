import { categories } from '@/data/products';
import { ArrowRight } from 'lucide-react';

interface CategoriesProps {
  onNavigate: () => void;
}

export function Categories({ onNavigate }: CategoriesProps) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-sm font-semibold text-primary-600 uppercase tracking-widest">Browse</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2">Shop by Category</h2>
            <p className="text-slate-500 mt-3 max-w-lg">Explore our handpicked collections, curated for every style and need.</p>
          </div>
          <button onClick={onNavigate} className="hidden sm:flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold text-sm transition-colors group">
            View All
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {categories.map((cat, i) => (
            <button
              key={cat.id}
              onClick={onNavigate}
              className={`group relative rounded-2xl overflow-hidden aspect-[3/4] animate-fade-in-up`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} opacity-60 group-hover:opacity-70 transition-opacity duration-300 mix-blend-multiply`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute inset-0 flex flex-col items-center justify-end p-4 text-white">
                <h3 className="font-bold text-base sm:text-lg text-center leading-tight">{cat.name}</h3>
                <p className="text-xs text-white/80 mt-1">{cat.count} Products</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
