import { Star, Quote } from 'lucide-react';
import { testimonials } from '@/data/products';

export function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-sm font-semibold text-primary-600 uppercase tracking-widest">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2">What Our Customers Say</h2>
          <p className="text-slate-500 mt-3 max-w-2xl mx-auto">Join thousands of satisfied customers who trust LUXE for their premium shopping needs.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              className={`relative bg-gradient-to-br from-slate-50 to-white rounded-3xl p-8 border border-slate-100 hover:shadow-xl hover:border-primary-100 transition-all duration-500 hover:-translate-y-1 animate-fade-in-up`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-primary-100" />

              <div className="flex items-center gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>

              <p className="text-slate-600 leading-relaxed mb-6 text-sm">"{t.text}"</p>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-white shadow-md"
                />
                <div>
                  <p className="font-semibold text-slate-900 text-sm">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
