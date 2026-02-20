import * as authService from '../services/authService.js';

export async function signup(req, res) {
  try {
    const { name, email, password, store_name, plan_id, theme_id } = req.body;
    if (!name || !email || !password || !store_name) {
      return res.status(400).json({ error: 'Name, email, password, and store_name are required' });
    }
    const result = await authService.register({
      name,
      email,
      password,
      store_name,
      plan_id: plan_id ? Number(plan_id) : undefined,
      theme_id: theme_id ? Number(theme_id) : undefined,
    });
    return res.status(201).json(result);
  } catch (err) {
    if (err.message === 'Email already registered') {
      return res.status(409).json({ error: err.message });
    }
    return res.status(500).json({ error: err.message || 'Signup failed' });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    const result = await authService.login(email, password);
    return res.json(result);
  } catch (err) {
    if (err.message === 'Invalid email or password') {
      return res.status(401).json({ error: err.message });
    }
    return res.status(500).json({ error: 'Login failed' });
  }
}

export async function me(req, res) {
  const [user] = await (await import('../config/db.js')).query(
    'SELECT u.id, u.name, u.email, u.role, s.id AS store_id, s.store_name, s.slug, s.plan_id, s.theme_id, s.status AS store_status FROM users u LEFT JOIN stores s ON s.owner_id = u.id WHERE u.id = ?',
    [req.user.id]
  );
  if (!user) return res.status(404).json({ error: 'User not found' });
  return res.json({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    store_id: user.store_id,
    store_name: user.store_name,
    store_slug: user.slug,
    plan_id: user.plan_id,
    theme_id: user.theme_id,
    store_status: user.store_status,
  });
}
