import { useState, useEffect } from 'react';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { api } from '@/api/client';

type Store = { store_name: string; slug: string };

export function AdminSettings() {
  const [storeName, setStoreName] = useState('');
  const [slug, setSlug] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.store
      .getMine()
      .then((s) => {
        const st = s as Store;
        setStoreName(st?.store_name ?? '');
        setSlug(st?.slug ?? '');
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSaveStore = () => {
    setSaving(true);
    api.store
      .update({ store_name: storeName, slug: slug || undefined })
      .then(() => {})
      .finally(() => setSaving(false));
  };

  if (loading) {
    return (
      <>
        <AdminHeader title="Settings" subtitle="Loading..." />
        <div className="p-6 flex justify-center">
          <div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
        </div>
      </>
    );
  }

  return (
    <>
      <AdminHeader title="Settings" subtitle="Store and account settings" />
      <div className="p-6 space-y-6">
        <Card>
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Store details</h3>
          <p className="text-sm text-slate-500 mb-4">
            Used for your storefront and subdomain (e.g. mystore.yourdomain.com).
          </p>
          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
            <Input
              label="Store name"
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              placeholder="My Awesome Store"
            />
            <Input
              label="Store slug"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="mystore"
              hint="Used in subdomain"
            />
          </div>
          <Button size="md" className="mt-4" onClick={handleSaveStore} loading={saving}>
            Save store
          </Button>
        </Card>
      </div>
    </>
  );
}
