import { useState } from 'react';
import { ProductCard } from './ProductCard';
import { Product } from '@/types';
import { SlidersHorizontal, Grid3X3, LayoutList } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  title?: string;
  subtitle?: string;
  label?: string;
  onAddToCart: (product: Product) => void;
  onViewProduct: (product: Product) => void;
  showFilters?: boolean;
}

const filterTabs = ['All', 'Electronics', 'Fashion', 'Home & Living', 'Sports', 'Beauty'];

export function ProductGrid({ products, title, subtitle, label, onAddToCart, onViewProduct, showFilters = false }: ProductGridProps) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [gridView, setGridView] = useState<'grid' | 'large'>('grid');

  const filteredProducts = activeFilter === 'All'
    ? products
    : products.filter(p => p.category === activeFilter);

  return (
    <section className="py-20 bg-mesh">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        {title && (
          <div className="text-center mb-12">
            {label && (
              <span className="text-sm font-semibold text-primary-600 uppercase tracking-widest">{label}</span>
            )}
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2">{title}</h2>
            {subtitle && <p className="text-slate-500 mt-3 max-w-2xl mx-auto">{subtitle}</p>}
          </div>
        )}

        {/* Filters */}
        {showFilters && (
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 w-full sm:w-auto">
              {filterTabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveFilter(tab)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                    activeFilter === tab
                      ? 'bg-slate-900 text-white shadow-lg'
                      : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-600 hover:bg-slate-50 transition-all">
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>
              <div className="hidden sm:flex items-center bg-white border border-slate-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setGridView('grid')}
                  className={`p-2.5 transition-all ${gridView === 'grid' ? 'bg-slate-900 text-white' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setGridView('large')}
                  className={`p-2.5 transition-all ${gridView === 'large' ? 'bg-slate-900 text-white' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  <LayoutList className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Product Grid */}
        <div className={`grid gap-6 ${
          gridView === 'large'
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
        }`}>
          {filteredProducts.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onViewProduct={onViewProduct}
              index={i}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-400 text-lg">No products found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
}
