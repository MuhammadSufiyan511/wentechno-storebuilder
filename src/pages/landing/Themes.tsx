import { Link } from 'react-router-dom';
import { LandingNavbar } from '@/components/landing/LandingNavbar';
import { LandingFooter } from '@/components/landing/LandingFooter';
import { Button } from '@/components/ui/Button';

const themes = [
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Clean, product-focused layout. Ideal for fashion and lifestyle.',
    preview: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop',
    accent: 'from-slate-700 to-slate-900',
  },
  {
    id: 'bold',
    name: 'Bold',
    description: 'Strong typography and large imagery. Great for brands with impact.',
    preview: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
    accent: 'from-primary-600 to-purple-600',
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'Timeless storefront with sidebar and grid. Suits electronics and general retail.',
    preview: 'https://images.unsplash.com/photo-1472851294608-062f824d78cc?w=600&h=400&fit=crop',
    accent: 'from-amber-600 to-orange-600',
  },
  {
    id: 'modern',
    name: 'Modern',
    description: 'Gradient accents and cards. Perfect for startups and D2C brands.',
    preview: 'https://images.unsplash.com/photo-1556742111-a301067d8305?w=600&h=400&fit=crop',
    accent: 'from-emerald-600 to-teal-600',
  },
];

export function Themes() {
  return (
    <div className="min-h-screen bg-white">
      <LandingNavbar />

      <section className="py-16 lg:py-24 bg-mesh">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-sm font-semibold text-primary-600 uppercase tracking-widest">
              Themes
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mt-2">
              Pick a theme that fits your brand
            </h1>
            <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
              Your storefront is rendered dynamically from the theme you choose. Customize later in the dashboard.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {themes.map((theme) => (
              <div
                key={theme.id}
                className="group rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-primary-300 hover:shadow-xl transition-all duration-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={theme.preview}
                    alt={theme.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${theme.accent} opacity-0 group-hover:opacity-20 transition-opacity pointer-events-none`}
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-slate-900">{theme.name}</h3>
                  <p className="text-sm text-slate-500 mt-1">{theme.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/signup">
              <Button size="lg">Start Free Trial & Choose Theme</Button>
            </Link>
          </div>
        </div>
      </section>

      <LandingFooter />
    </div>
  );
}
