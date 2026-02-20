import { useState, useEffect } from 'react';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { Card } from '@/components/ui/Card';
import { api } from '@/api/client';

type Order = { id: number; customer_email: string; customer_name: string; total: number; status: string; created_at: string };

const statusColors: Record<string, string> = {
  delivered: 'bg-emerald-50 text-emerald-700',
  processing: 'bg-amber-50 text-amber-700',
  shipped: 'bg-blue-50 text-blue-700',
  pending: 'bg-slate-100 text-slate-700',
  cancelled: 'bg-red-50 text-red-700',
};

export function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.orders
      .list()
      .then((o) => setOrders((o as Order[])))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <AdminHeader
        title="Orders"
        subtitle="All orders for your store."
      />
      <div className="p-6">
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <Card padding="none">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/50">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Order</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Date</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Customer</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Total</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-slate-500">
                        No orders yet.
                      </td>
                    </tr>
                  ) : (
                    orders.map((order) => (
                      <tr key={order.id} className="border-b border-slate-100 hover:bg-slate-50/50">
                        <td className="py-3 px-4 font-medium text-slate-900">#{order.id}</td>
                        <td className="py-3 px-4 text-slate-600">
                          {order.created_at ? new Date(order.created_at).toLocaleDateString() : '—'}
                        </td>
                        <td className="py-3 px-4 text-slate-600">{order.customer_name || order.customer_email || 'Guest'}</td>
                        <td className="py-3 px-4 font-medium text-slate-900">
                          PKR {Number(order.total).toLocaleString()}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-block px-2 py-0.5 rounded-lg text-xs font-medium ${
                              statusColors[order.status?.toLowerCase()] ?? statusColors.pending
                            }`}
                          >
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>
    </>
  );
}
