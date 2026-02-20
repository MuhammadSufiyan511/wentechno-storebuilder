import { useState, useEffect } from 'react';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Check } from 'lucide-react';
import { api } from '@/api/client';

type Plan = { id: number; name: string; price: number; product_limit: number };
type Sub = {
  plan_name: string;
  price: number;
  product_limit: number;
  status: string;
  current_period_end: string;
};

export function AdminBilling() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [subscription, setSubscription] = useState<Sub | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.plans(), api.billing.getSubscription()])
      .then(([p, sub]) => {
        setPlans(p as Plan[]);
        setSubscription(sub as Sub);
      })
      .catch(() => setSubscription(null))
      .finally(() => setLoading(false));
  }, []);

  const handleChangePlan = (plan_id: number) => {
    api.billing
      .changePlan(plan_id)
      .then(() => api.billing.getSubscription())
      .then((sub) => setSubscription(sub as Sub))
      .catch(console.error);
  };

  if (loading) {
    return (
      <>
        <AdminHeader title="Subscription & Billing" subtitle="Loading..." />
        <div className="p-6 flex justify-center">
          <div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
        </div>
      </>
    );
  }

  return (
    <>
      <AdminHeader
        title="Subscription & Billing"
        subtitle="Manage your plan and payment."
      />
      <div className="p-6 space-y-6">
        <Card>
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Current plan</h3>
          {subscription ? (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-2xl font-bold text-slate-900">{subscription.plan_name}</p>
                <p className="text-slate-600 mt-1">
                  PKR {Number(subscription.price).toLocaleString()} / month
                </p>
                <p className="text-sm text-slate-500 mt-1">{subscription.product_limit} products</p>
                <p className="text-sm text-slate-500 mt-1">
                  {subscription.current_period_end
                    ? `Renews ${new Date(subscription.current_period_end).toLocaleDateString()}`
                    : ''}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-slate-500">No active subscription.</p>
          )}
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Plans</h3>
          <p className="text-sm text-slate-500 mb-4">
            JazzCash, Easypaisa, or card. Recurring monthly billing.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`p-4 rounded-xl border-2 ${
                  subscription?.plan_name === plan.name ? 'border-primary-500 bg-primary-50' : 'border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-slate-900">{plan.name}</span>
                  {subscription?.plan_name === plan.name && (
                    <span className="text-xs font-medium text-primary-600 flex items-center gap-1">
                      <Check className="w-3 h-3" /> Current
                    </span>
                  )}
                </div>
                <p className="text-xl font-bold text-slate-900">PKR {Number(plan.price).toLocaleString()}/mo</p>
                <p className="text-sm text-slate-500 mt-1">{plan.product_limit} products</p>
                {subscription?.plan_name !== plan.name && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-3 w-full"
                    onClick={() => handleChangePlan(plan.id)}
                  >
                    Upgrade
                  </Button>
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
