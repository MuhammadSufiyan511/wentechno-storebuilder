import { LandingNavbar } from '@/components/landing/LandingNavbar';
import { LandingFooter } from '@/components/landing/LandingFooter';
import {
  Store,
  Layout,
  ShoppingBag,
  BarChart3,
  CreditCard,
  Users,
  Shield,
  Smartphone,
} from 'lucide-react';

const features = [
  {
    icon: Store,
    title: 'Your own store',
    description: 'Get a dedicated subdomain (mystore.yourdomain.com) and full control over your brand.',
  },
  {
    icon: Layout,
    title: 'Theme system',
    description: 'Choose from multiple themes and customize colors and layout to match your brand.',
  },
  {
    icon: ShoppingBag,
    title: 'Product management',
    description: 'Add products, variants, images, and categories. Bulk edit and organize with ease.',
  },
  {
    icon: BarChart3,
    title: 'Orders & analytics',
    description: 'Track orders, view sales over time, and understand what’s selling.',
  },
  {
    icon: CreditCard,
    title: 'Subscription billing',
    description: 'Monthly plans in PKR. Integrate JazzCash, Easypaisa, or Stripe when available.',
  },
  {
    icon: Users,
    title: 'Customer management',
    description: 'See customer list, order history, and build loyalty with your buyers.',
  },
  {
    icon: Shield,
    title: 'Secure & reliable',
    description: 'Multi-tenant architecture. Your data is isolated and protected by store_id.',
  },
  {
    icon: Smartphone,
    title: 'Mobile-friendly',
    description: 'Your storefront and admin dashboard work great on phones and tablets.',
  },
];

export function Features() {
  return (
    <div className="min-h-screen bg-white">
      <LandingNavbar />

      <section className="py-16 lg:py-24 bg-mesh">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-sm font-semibold text-primary-600 uppercase tracking-widest">
              Features
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mt-2">
              Everything you need to sell online
            </h1>
            <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
              From signup to first sale — one platform, no code, scalable for your growth.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-primary-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
                <p className="text-slate-500 text-sm mt-2">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LandingFooter />
    </div>
  );
}
