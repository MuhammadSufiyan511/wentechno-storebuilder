import { Link } from 'react-router-dom';
import { LandingNavbar } from '@/components/landing/LandingNavbar';
import { LandingHero } from '@/components/landing/LandingHero';
import { LandingFooter } from '@/components/landing/LandingFooter';
import { Button } from '@/components/ui/Button';
import {
  Package,
  ShoppingCart,
  Users,
  Palette,
  CreditCard,
  HeadphonesIcon,
  Check,
} from 'lucide-react';

const highlights = [
  {
    icon: Package,
    title: 'Manage products',
    desc: 'Add, edit, and organize your catalog with ease.',
  },
  {
    icon: ShoppingCart,
    title: 'Orders & checkout',
    desc: 'Secure checkout and order management built in.',
  },
  {
    icon: Users,
    title: 'Customers',
    desc: 'See who bought what and build loyalty.',
  },
  {
    icon: Palette,
    title: 'Themes',
    desc: 'Pick a theme and customize colors and layout.',
  },
  {
    icon: CreditCard,
    title: 'Subscription billing',
    desc: 'Pay monthly. PKR plans. JazzCash, Easypaisa ready.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Support',
    desc: 'Help when you need it.',
  },
];

const ctaFeatures = [
  'Your own store subdomain',
  'Free trial to start',
  'No long-term contract',
  'Cancel anytime',
];

export function LandingHome() {
  return (
    <div className="min-h-screen bg-white">
      <LandingNavbar />

      <LandingHero />

      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-sm font-semibold text-primary-600 uppercase tracking-widest">
              Everything you need
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
              One platform to run your store
            </h2>
            <p className="text-slate-500 mt-3 max-w-2xl mx-auto">
              From products to orders to billing — all in one dashboard.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="p-6 rounded-2xl border border-slate-200 bg-white hover:border-primary-200 hover:shadow-lg hover:shadow-primary-50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
                <p className="text-slate-500 mt-1 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Ready to launch your store?
            </h2>
            <p className="text-slate-500 mt-4">
              Join merchants who run their stores on StoreBuilder. Start with a free trial.
            </p>
            <ul className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-2 text-slate-600">
              {ctaFeatures.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-primary-600 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Link to="/signup">
                <Button size="lg">Start Free Trial</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <LandingFooter />
    </div>
  );
}
