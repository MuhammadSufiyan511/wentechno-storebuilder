import { useState } from 'react';
import { ArrowLeft, Heart, Star, ShoppingBag, Truck, RotateCcw, Shield, Check, Minus, Plus } from 'lucide-react';
import { Product } from '@/types';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductDetail({ product, onBack, onAddToCart }: ProductDetailProps) {
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [liked, setLiked] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'features' | 'reviews'>('description');
  const [addedToCart, setAddedToCart] = useState(false);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors group text-sm">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to shop
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Image Section */}
          <div className="space-y-4 animate-fade-in-up">
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-slate-50">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 px-4 py-1.5 bg-gradient-to-r from-primary-600 to-purple-600 text-white text-sm font-semibold rounded-full shadow-lg">
                  {product.badge}
                </span>
              )}
              {discount > 0 && (
                <span className="absolute top-4 right-4 px-4 py-1.5 bg-rose-500 text-white text-sm font-semibold rounded-full shadow-lg">
                  -{discount}% OFF
                </span>
              )}
              <button
                onClick={() => setLiked(!liked)}
                className={`absolute bottom-4 right-4 p-3 rounded-xl shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-110 ${
                  liked ? 'bg-rose-500 text-white' : 'bg-white/90 text-slate-600'
                }`}
              >
                <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6 animate-fade-in-up stagger-2">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-sm font-semibold text-primary-600 uppercase tracking-wider">{product.category}</span>
                {product.badge && (
                  <span className="px-2.5 py-0.5 bg-primary-50 text-primary-700 text-xs font-medium rounded-full">{product.badge}</span>
                )}
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">{product.name}</h1>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'}`}
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-slate-700">{product.rating}</span>
              <span className="text-sm text-slate-400">({product.reviews.toLocaleString()} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-slate-900">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-slate-400 line-through">${product.originalPrice.toFixed(2)}</span>
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-sm font-semibold rounded-full">
                    Save ${(product.originalPrice - product.price).toFixed(2)}
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="text-slate-500 leading-relaxed">{product.description}</p>

            {/* Colors */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <p className="text-sm font-semibold text-slate-900 mb-3">Color</p>
                <div className="flex items-center gap-3">
                  {product.colors.map((color, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedColor(i)}
                      className={`w-10 h-10 rounded-full transition-all duration-200 ${
                        selectedColor === i
                          ? 'ring-2 ring-offset-2 ring-primary-500 scale-110'
                          : 'ring-1 ring-slate-200 hover:scale-105'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Add to Cart */}
            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center gap-0 border-2 border-slate-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 text-slate-500 hover:text-slate-700 hover:bg-slate-50 transition-all"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="px-5 py-3 font-semibold text-slate-900 text-lg min-w-[3rem] text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 text-slate-500 hover:text-slate-700 hover:bg-slate-50 transition-all"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className={`flex-1 py-4 font-semibold rounded-2xl flex items-center justify-center gap-2 shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${
                  addedToCart
                    ? 'bg-emerald-500 text-white shadow-emerald-200'
                    : 'bg-gradient-to-r from-primary-600 to-purple-600 text-white shadow-primary-200 hover:shadow-xl hover:shadow-primary-300'
                }`}
              >
                {addedToCart ? (
                  <>
                    <Check className="w-5 h-5" />
                    Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    Add to Cart — ${(product.price * quantity).toFixed(2)}
                  </>
                )}
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { icon: Truck, label: 'Free Shipping', desc: 'On orders $99+' },
                { icon: RotateCcw, label: '30-Day Returns', desc: 'Easy returns' },
                { icon: Shield, label: 'Warranty', desc: '2-year coverage' },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} className="text-center p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <Icon className="w-5 h-5 mx-auto text-primary-600 mb-2" />
                  <p className="text-xs font-semibold text-slate-900">{label}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="pt-4">
              <div className="flex gap-0 border-b border-slate-200">
                {(['description', 'features', 'reviews'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-3 text-sm font-medium capitalize transition-all border-b-2 -mb-px ${
                      activeTab === tab
                        ? 'text-primary-600 border-primary-600'
                        : 'text-slate-500 border-transparent hover:text-slate-700'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="py-6">
                {activeTab === 'description' && (
                  <p className="text-slate-500 leading-relaxed">{product.description}</p>
                )}
                {activeTab === 'features' && product.features && (
                  <ul className="space-y-3">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-slate-600">
                        <div className="w-6 h-6 rounded-full bg-primary-50 flex items-center justify-center flex-shrink-0">
                          <Check className="w-3.5 h-3.5 text-primary-600" />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}
                {activeTab === 'reviews' && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-slate-900">{product.rating}</div>
                        <div className="flex items-center gap-1 mt-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'}`} />
                          ))}
                        </div>
                        <p className="text-xs text-slate-500 mt-1">{product.reviews.toLocaleString()} reviews</p>
                      </div>
                      <div className="flex-1 space-y-1.5">
                        {[5, 4, 3, 2, 1].map((stars) => {
                          const pct = stars === 5 ? 72 : stars === 4 ? 18 : stars === 3 ? 6 : stars === 2 ? 3 : 1;
                          return (
                            <div key={stars} className="flex items-center gap-2">
                              <span className="text-xs text-slate-500 w-3">{stars}</span>
                              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                              <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-amber-400 rounded-full" style={{ width: `${pct}%` }} />
                              </div>
                              <span className="text-xs text-slate-400 w-8">{pct}%</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
