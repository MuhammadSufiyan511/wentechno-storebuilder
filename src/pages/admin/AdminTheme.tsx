import { useState, useEffect } from 'react';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { api } from '@/api/client';

type Theme = { id: number; name: string; preview_image: string | null };

export function AdminTheme() {
  const [themes, setThemes] = useState<Theme[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([
      api.themes(),
      api.store.getMine().catch(() => null),
    ])
      .then(([t, store]) => {
        setThemes(t as Theme[]);
        const mine = store as { theme_id: number } | null;
        setSelectedId(mine?.theme_id ?? (t as Theme[])[0]?.id ?? null);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = () => {
    if (selectedId == null) return;
    setSaving(true);
    api.store
      .update({ theme_id: selectedId })
      .then(() => {})
      .finally(() => setSaving(false));
  };

  if (loading) {
    return (
      <>
        <AdminHeader title="Theme customization" subtitle="Loading..." />
        <div className="p-6 flex justify-center">
          <div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
        </div>
      </>
    );
  }

  return (
    <>
      <AdminHeader
        title="Theme customization"
        subtitle="Layout and colors for your storefront."
      />
      <div className="p-6 space-y-6">
        <Card>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Choose theme</h3>
          <p className="text-sm text-slate-500 mb-4">
            Your storefront renders dynamically from theme config (layout_config).
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {themes.map((theme) => (
              <button
                key={theme.id}
                type="button"
                onClick={() => setSelectedId(theme.id)}
                className={`p-4 rounded-xl border-2 text-left transition-all ${
                  selectedId === theme.id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <p className="font-semibold text-slate-900">{theme.name}</p>
              </button>
            ))}
          </div>
        </Card>

        <div className="flex justify-end">
          <Button size="lg" onClick={handleSave} loading={saving}>
            Save theme
          </Button>
        </div>
      </div>
    </>
  );
}
