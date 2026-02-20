import { useState, useEffect } from 'react';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { Card } from '@/components/ui/Card';
import { api } from '@/api/client';

type Customer = { email: string; name: string; orders: number; total_spent: number };

export function AdminCustomers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.customers
      .list()
      .then((c) => setCustomers((c as Customer[])))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <AdminHeader
        title="Customers"
        subtitle="People who bought from your store."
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
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Name</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Email</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Orders</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Total spent</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-slate-500">
                        No customers yet. They appear after orders.
                      </td>
                    </tr>
                  ) : (
                    customers.map((customer, i) => (
                      <tr key={customer.email + i} className="border-b border-slate-100 hover:bg-slate-50/50">
                        <td className="py-3 px-4 font-medium text-slate-900">{customer.name || '—'}</td>
                        <td className="py-3 px-4 text-slate-600">{customer.email}</td>
                        <td className="py-3 px-4 text-slate-600">{customer.orders}</td>
                        <td className="py-3 px-4 font-medium text-slate-900">
                          PKR {Number(customer.total_spent).toLocaleString()}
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
