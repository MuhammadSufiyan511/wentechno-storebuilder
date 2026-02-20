import { useState, useCallback } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Categories } from '@/components/Categories';
import { ProductGrid } from '@/components/ProductGrid';
import { PromoSection } from '@/components/PromoSection';
import { Testimonials } from '@/components/Testimonials';
import { Newsletter } from '@/components/Newsletter';
import { Footer } from '@/components/Footer';
import { CartSlider } from '@/components/CartSlider';
import { ProductDetail } from '@/components/ProductDetail';
import { products } from '@/data/products';
import type { Product, CartItem, Page } from '@/types';

export function StorefrontPage() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 2500);
  };

  const addToCart = useCallback((product: Product, quantity: number = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
    showNotification(`${product.name} added to cart!`);
  }, []);

  const updateQuantity = useCallback((id: number, quantity: number) => {
    if (quantity <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
    } else {
      setCartItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity } : item))
      );
    }
  }, []);

  const removeItem = useCallback((id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const viewProduct = useCallback((product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigate = useCallback((page: 'home' | 'shop') => {
    setCurrentPage(page);
    setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const featuredProducts = products.slice(0, 8);
  const trendingProducts = products.filter((p) => p.badge).slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
        onNavigate={navigate}
        currentPage={currentPage}
      />

      {notification && (
        <div className="fixed top-24 right-4 z-50 animate-fade-in-up">
          <div className="px-6 py-3 bg-slate-900 text-white text-sm font-medium rounded-2xl shadow-2xl flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400" />
            {notification}
          </div>
        </div>
      )}

      {currentPage === 'product' && selectedProduct && (
        <>
          <ProductDetail
            product={selectedProduct}
            onBack={() => navigate('home')}
            onAddToCart={(product, qty) => addToCart(product, qty)}
          />
          <ProductGrid
            products={products.filter(
              (p) => p.category === selectedProduct.category && p.id !== selectedProduct.id
            ).slice(0, 4)}
            title="You May Also Like"
            label="Related Products"
            onAddToCart={addToCart}
            onViewProduct={viewProduct}
          />
          <Footer />
        </>
      )}

      {currentPage === 'shop' && (
        <>
          <div className="bg-gradient-to-br from-primary-50 via-white to-purple-50 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
                Our Collection
              </h1>
              <p className="text-slate-500 text-lg max-w-xl mx-auto">
                Discover {products.length} premium products.
              </p>
            </div>
          </div>
          <ProductGrid
            products={products}
            onAddToCart={addToCart}
            onViewProduct={viewProduct}
            showFilters
          />
          <Newsletter />
          <Footer />
        </>
      )}

      {currentPage === 'home' && (
        <>
          <Hero onShopNow={() => navigate('shop')} />
          <Categories onNavigate={() => navigate('shop')} />

          <section className="py-20 bg-gradient-to-b from-white to-slate-50/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <span className="text-sm font-semibold text-primary-600 uppercase tracking-widest">
                  Trending Now
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
                  Most Popular Products
                </h2>
                <p className="text-slate-500 mt-3 max-w-2xl mx-auto">
                  Discover what everyone is buying.
                </p>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {trendingProducts.map((product, i) => (
                  <div
                    key={product.id}
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    <div
                      className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer"
                      onClick={() => viewProduct(product)}
                    >
                      <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                          {product.badge && (
                            <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium mb-2">
                              {product.badge}
                            </span>
                          )}
                          <h3 className="font-bold text-lg leading-tight mb-1">{product.name}</h3>
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-lg">
                              ${product.price.toFixed(2)}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                addToCart(product);
                              }}
                              className="px-4 py-2 bg-white text-slate-900 text-xs font-semibold rounded-lg hover:bg-white/90 transition-all"
                            >
                              Add to Cart
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <PromoSection onShopNow={() => navigate('shop')} />
          <ProductGrid
            products={featuredProducts}
            title="Featured Products"
            subtitle="Handpicked selections."
            label="Curated For You"
            onAddToCart={addToCart}
            onViewProduct={viewProduct}
          />

          <section className="py-16 bg-white border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { icon: '🚚', title: 'Free Shipping', desc: 'On orders over $99' },
                  { icon: '🔄', title: 'Easy Returns', desc: '30-day return policy' },
                  { icon: '🔒', title: 'Secure Checkout', desc: 'SSL encrypted payment' },
                  { icon: '💬', title: '24/7 Support', desc: 'Dedicated help center' },
                ].map((feature) => (
                  <div key={feature.title} className="text-center group">
                    <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <h4 className="font-semibold text-slate-900 text-sm">{feature.title}</h4>
                    <p className="text-xs text-slate-500 mt-1">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <Testimonials />
          <Newsletter />
          <Footer />
        </>
      )}

      <CartSlider
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
      />
    </div>
  );
}
