import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LandingNavbar } from '@/components/landing/LandingNavbar';
import { LandingFooter } from '@/components/landing/LandingFooter';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/api/client';

type Plan = { id: number; name: string; price: number; product_limit: number };
type Theme = { id: number; name: string; preview_image: string | null };

export function SignUp() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [storeName, setStoreName] = useState('');
  const [password, setPassword] = useState('');
  const [planId, setPlanId] = useState<number | ''>('');
  const [themeId, setThemeId] = useState<number | ''>('');
  const [plans, setPlans] = useState<Plan[]>([]);
  const [themes, setThemes] = useState<Theme[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingMeta, setLoadingMeta] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api.plans(), api.themes()])
      .then(([p, t]) => {
        const planList = p as Plan[];
        const themeList = t as Theme[];
        setPlans(planList);
        setThemes(themeList);
        if (planList.length) setPlanId(planList[0].id);
        if (themeList.length) setThemeId(themeList[0].id);
      })
      .catch(() => setError('Could not load plans and themes'))
      .finally(() => setLoadingMeta(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (planId === '' || themeId === '') {
      setError('Please select a plan and a theme');
      return;
    }
    setLoading(true);
    try {
      await signup({
        name,
        email,
        password,
        store_name: storeName,
        plan_id: Number(planId),
        theme_id: Number(themeId),
      });
      navigate('/admin');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Sign up failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <LandingNavbar />

      <section className="flex-1 flex items-center justify-center py-12 px-4 bg-mesh">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-slate-900">Start your free trial</h1>
            <p className="text-slate-500 mt-1 text-sm">
              Create your account, choose a plan and theme, get your store.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100 p-6 sm:p-8 space-y-4"
          >
            {error && (
              <div className="p-3 rounded-xl bg-red-50 text-red-700 text-sm">
                {error}
              </div>
            )}
            <Input
              label="Full name"
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="name"
            />
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
            <Input
              label="Store name"
              type="text"
              placeholder="My Awesome Store"
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              required
              hint="Your store will be at mystore.yourdomain.com"
            />
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Plan</label>
              <select
                value={planId}
                onChange={(e) => setPlanId(e.target.value ? Number(e.target.value) : '')}
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-primary-500 outline-none"
                disabled={loadingMeta}
              >
                {plans.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — PKR {Number(p.price).toLocaleString()}/mo ({p.product_limit} products)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Theme</label>
              <select
                value={themeId}
                onChange={(e) => setThemeId(e.target.value ? Number(e.target.value) : '')}
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-primary-500 outline-none"
                disabled={loadingMeta}
              >
                {themes.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="new-password"
              hint="At least 8 characters"
            />
            <Button type="submit" fullWidth size="lg" loading={loading} disabled={loadingMeta}>
              Start Free Trial
            </Button>
            <p className="text-center text-slate-500 text-sm">
              Already have an account?{' '}
              <Link to="/login" className="text-primary-600 font-medium hover:underline">
                Log in
              </Link>
            </p>
          </form>
        </div>
      </section>

      <LandingFooter />
    </div>
  );
}
