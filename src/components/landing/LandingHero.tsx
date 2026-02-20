import { Link } from 'react-router-dom';
import { ArrowRight, Store, Palette, CreditCard, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function LandingHero() {
  return (
    <section className="relative overflow-hidden bg-mesh min-h-[85vh] flex items-center">
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-300/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-300/15 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-100 text-primary-700 text-sm font-medium mb-6 animate-fade-in-up">
            Your store. Your brand. One platform.
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-tight animate-fade-in-up stagger-1">
            Launch your own
            <span className="text-gradient"> e‑commerce store</span>
            <br />
            in minutes
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed animate-fade-in-up stagger-2">
            Sign up, pick a theme, add products, and start selling. No code. Monthly plans. Built for Pakistan and beyond.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up stagger-3">
            <Link to="/signup">
              <Button size="lg" className="group flex items-center gap-2">
                Start Free Trial
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link to="/pricing">
              <Button variant="outline" size="lg">
                View pricing
              </Button>
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 animate-fade-in-up stagger-4">
            {[
              { icon: Store, label: 'Your store' },
              { icon: Palette, label: 'Pick theme' },
              { icon: CreditCard, label: 'Get paid' },
              { icon: BarChart3, label: 'Manage orders' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-2 text-slate-600">
                <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shadow-sm">
                  <Icon className="w-6 h-6 text-primary-600" />
                </div>
                <span className="text-sm font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
