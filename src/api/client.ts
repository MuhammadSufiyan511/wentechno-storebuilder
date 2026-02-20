const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function getToken(): string | null {
  return localStorage.getItem('token');
}

export function setToken(token: string | null) {
  if (token) localStorage.setItem('token', token);
  else localStorage.removeItem('token');
}

export async function request<T>(
  path: string,
  options: RequestInit & { token?: string | null } = {}
): Promise<T> {
  const { token = getToken(), ...init } = options;
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(init.headers as Record<string, string>),
  };
  if (token) (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}${path}`, { ...init, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || res.statusText || 'Request failed');
  return data as T;
}

export const api = {
  auth: {
    signup: (body: {
      name: string;
      email: string;
      password: string;
      store_name: string;
      plan_id?: number;
      theme_id?: number;
    }) => request<{ token: string; user: unknown; store: unknown }>('/auth/signup', { method: 'POST', body: JSON.stringify(body) }),
    login: (email: string, password: string) =>
      request<{ token: string; user: unknown; store: unknown }>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
    me: () => request<{ id: number; name: string; email: string; store_id: number; store_name: string; store_slug: string; plan_id: number; theme_id: number; store_status: string }>('/auth/me'),
  },
  plans: () => request<{ id: number; name: string; price: number; product_limit: number; features_json: string }[]>('/plans'),
  themes: () => request<{ id: number; name: string; preview_image: string | null; layout_config: unknown }[]>('/themes'),
  store: {
    getBySlug: (slug: string) => request<unknown>(`/store/slug/${slug}`),
    getMine: () => request<unknown>('/store/me'),
    update: (body: { store_name?: string; slug?: string; theme_id?: number }) =>
      request<unknown>('/store/me', { method: 'PATCH', body: JSON.stringify(body) }),
  },
  products: {
    list: () => request<unknown[]>('/products'),
    get: (id: number) => request<unknown>(`/products/${id}`),
    create: (body: Record<string, unknown>) => request<unknown>('/products', { method: 'POST', body: JSON.stringify(body) }),
    update: (id: number, body: Record<string, unknown>) => request<unknown>(`/products/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
    delete: (id: number) => request<void>(`/products/${id}`, { method: 'DELETE' }),
  },
  orders: {
    list: () => request<unknown[]>('/orders'),
    get: (id: number) => request<unknown>(`/orders/${id}`),
    create: (body: Record<string, unknown>) => request<unknown>('/orders', { method: 'POST', body: JSON.stringify(body) }),
    updateStatus: (id: number, status: string) => request<unknown>(`/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  },
  customers: {
    list: () => request<{ email: string; name: string; orders: number; total_spent: number }[]>('/customers'),
  },
  billing: {
    getSubscription: () => request<unknown>('/billing/subscription'),
    getPayments: () => request<unknown[]>('/billing/payments'),
    changePlan: (plan_id: number) => request<unknown>('/billing/change-plan', { method: 'POST', body: JSON.stringify({ plan_id }) }),
  },
};
