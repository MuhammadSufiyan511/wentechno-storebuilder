import { Link } from 'react-router-dom';
import { LandingNavbar } from '@/components/landing/LandingNavbar';
import { LandingFooter } from '@/components/landing/LandingFooter';
import { Button } from '@/components/ui/Button';
import { Check } from 'lucide-react';

const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: '3,000',
    currency: 'PKR',
    period: '/month',
    productLimit: '50 products',
    features: [
      'Your own store subdomain',
      '1 theme',
      'Basic analytics',
      'Email support',
    ],
    cta: 'Start Free Trial',
    highlighted: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '7,000',
    currency: 'PKR',
    period: '/month',
    productLimit: '500 products',
    features: [
      'Everything in Starter',
      'All themes',
      'Advanced analytics',
      'Priority support',
      'Custom domain',
    ],
    cta: 'Start Free Trial',
    highlighted: true,
  },
  {
    id: 'business',
    name: 'Business',
    price: '15,000',
    currency: 'PKR',
    period: '/month',
    productLimit: 'Unlimited products',
    features: [
      'Everything in Pro',
      'Unlimited products',
      'API access',
      'Dedicated support',
      'Multi-user access',
    ],
    cta: 'Start Free Trial',
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <div className="min-h-screen bg-white">
      <LandingNavbar />

      <section className="py-16 lg:py-24 bg-mesh">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-sm font-semibold text-primary-600 uppercase tracking-widest">
              Pricing
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mt-2">
              Simple, transparent pricing
            </h1>
            <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
              Recurring billing monthly. No hidden fees. Start with a free trial.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`relative rounded-2xl border-2 p-6 lg:p-8 flex flex-col ${
                  plan.highlighted
                    ? 'border-primary-500 bg-white shadow-xl shadow-primary-100 scale-105 z-10'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary-600 text-white text-xs font-semibold rounded-full">
                    Most popular
                  </div>
                )}
                <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-slate-900">{plan.price}</span>
                  <span className="text-slate-500">{plan.currency}{plan.period}</span>
                </div>
                <p className="text-sm text-slate-500 mt-1">{plan.productLimit}</p>

                <ul className="mt-6 space-y-3 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-slate-600">
                      <Check className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link to="/signup" state={plan.id}>
                    <Button
                      size="lg"
                      fullWidth
                      variant={plan.highlighted ? 'primary' : 'outline'}
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-slate-500 text-sm mt-10">
            All plans include free trial. JazzCash, Easypaisa & card payments supported.
          </p>
        </div>
      </section>

      <LandingFooter />
    </div>
  );
}
