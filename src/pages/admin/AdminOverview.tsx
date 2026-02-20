import { useEffect, useState } from 'react';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { StatCard } from '@/components/admin/StatCard';
import { Package, ShoppingCart, Users, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { api } from '@/api/client';
import { useAuth } from '@/context/AuthContext';

type Product = { id: number; name: string; price: number; stock: number; status: string };
type Order = { id: number; customer_name: string; total: number; status: string };
type Customer = { email: string; name: string; orders: number; total_spent: number };

export function AdminOverview() {
  const { store } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([api.products.list(), api.orders.list(), api.customers.list()])
      .then(([p, o, c]) => {
        setProducts((p as Product[]));
        setOrders((o as Order[]));
        setCustomers((c as Customer[]));
      })
      .catch((err) => setError(err?.message || 'Failed to load'))
      .finally(() => setLoading(false));
  }, []);

  const revenue = orders.reduce((sum, o) => sum + Number(o.total), 0);
  const recentOrders = orders.slice(0, 5);

  if (loading) {
    return (
      <>
        <AdminHeader title="Overview" subtitle="Loading..." />
        <div className="p-6 flex justify-center">
          <div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <AdminHeader title="Overview" subtitle="" />
        <div className="p-6 text-red-600">{error}</div>
      </>
    );
  }

  return (
    <>
      <AdminHeader title="Overview" subtitle="Your store at a glance" />
      <div className="p-6 space-y-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total products" value={products.length} subtitle="In catalog" icon={Package} />
          <StatCard title="Orders" value={orders.length} subtitle="All time" icon={ShoppingCart} />
          <StatCard title="Customers" value={customers.length} subtitle="Unique buyers" icon={Users} />
          <StatCard title="Revenue" value={`PKR ${revenue.toLocaleString()}`} subtitle="From orders" icon={TrendingUp} />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-900">Recent orders</h2>
              <Link to="/admin/orders">
                <Button variant="ghost" size="sm">View all</Button>
              </Link>
            </div>
            <div className="space-y-3">
              {recentOrders.length === 0 ? (
                <p className="text-slate-500 text-sm">No orders yet.</p>
              ) : (
                recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0"
                  >
                    <div>
                      <p className="font-medium text-slate-900">#{order.id}</p>
                      <p className="text-sm text-slate-500">{order.customer_name || 'Guest'}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-slate-900">PKR {Number(order.total).toLocaleString()}</p>
                      <span className="inline-block px-2 py-0.5 rounded-lg text-xs font-medium bg-emerald-50 text-emerald-700">
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Quick actions</h2>
            <div className="flex flex-wrap gap-3">
              <Link to="/admin/products">
                <Button size="md">Add product</Button>
              </Link>
              <Link to="/admin/theme">
                <Button variant="outline" size="md">Customize theme</Button>
              </Link>
              <Link to="/admin/billing">
                <Button variant="secondary" size="md">View billing</Button>
              </Link>
            </div>
            <p className="text-sm text-slate-500 mt-4">
              Store URL: <span className="font-mono text-primary-600">{store?.slug ? `${store.slug}.yourdomain.com` : '—'}</span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
