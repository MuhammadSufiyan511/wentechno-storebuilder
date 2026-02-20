import { query } from '../config/db.js';

export async function listStores(req, res) {
  try {
    const stores = await query(
      `SELECT s.id, s.store_name, s.slug, s.status, s.created_at,
        u.id AS owner_id, u.name AS owner_name, u.email AS owner_email,
        p.name AS plan_name, p.price
       FROM stores s
       JOIN users u ON u.id = s.owner_id
       LEFT JOIN plans p ON p.id = s.plan_id
       ORDER BY s.created_at DESC`
    );
    return res.json(stores);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function updateStoreStatus(req, res) {
  try {
    const { status } = req.body;
    if (!['active', 'suspended', 'trial'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    const [result] = await query(
      'UPDATE stores SET status = ?, updated_at = NOW() WHERE id = ?',
      [status, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Store not found' });
    const [row] = await query('SELECT * FROM stores WHERE id = ?', [req.params.id]);
    return res.json(row);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function updateStorePlan(req, res) {
  try {
    const { plan_id } = req.body;
    if (!plan_id) return res.status(400).json({ error: 'plan_id required' });
    const [result] = await query(
      'UPDATE stores SET plan_id = ?, updated_at = NOW() WHERE id = ?',
      [plan_id, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Store not found' });
    const [row] = await query('SELECT s.*, p.name AS plan_name FROM stores s LEFT JOIN plans p ON p.id = s.plan_id WHERE s.id = ?', [req.params.id]);
    return res.json(row);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function dashboard(req, res) {
  try {
    const [storesCount] = await query('SELECT COUNT(*) AS c FROM stores');
    const [usersCount] = await query('SELECT COUNT(*) AS c FROM users WHERE role = ?', ['owner']);
    const [revenue] = await query(
      "SELECT COALESCE(SUM(amount), 0) AS total FROM payments WHERE status = 'completed'"
    );
    const [activeStores] = await query(
      "SELECT COUNT(*) AS c FROM stores WHERE status IN ('active', 'trial')"
    );
    return res.json({
      total_stores: storesCount.c,
      total_users: usersCount.c,
      total_revenue: Number(revenue.total),
      active_stores: activeStores.c,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function listPayments(req, res) {
  try {
    const payments = await query(
      `SELECT p.*, s.store_name, s.slug FROM payments p JOIN stores s ON s.id = p.store_id ORDER BY p.created_at DESC LIMIT 100`
    );
    return res.json(payments);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function listThemes(req, res) {
  try {
    const themes = await query('SELECT * FROM themes ORDER BY id');
    return res.json(themes);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function createTheme(req, res) {
  try {
    const { name, preview_image, layout_config } = req.body;
    if (!name) return res.status(400).json({ error: 'name required' });
    const [result] = await query(
      'INSERT INTO themes (name, preview_image, layout_config) VALUES (?, ?, ?)',
      [name, preview_image ?? null, layout_config ? JSON.stringify(layout_config) : null]
    );
    const [row] = await query('SELECT * FROM themes WHERE id = ?', [result.insertId]);
    return res.status(201).json(row);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function updateTheme(req, res) {
  try {
    const { name, preview_image, layout_config } = req.body;
    const [result] = await query(
      'UPDATE themes SET name = COALESCE(?, name), preview_image = COALESCE(?, preview_image), layout_config = COALESCE(?, layout_config) WHERE id = ?',
      [name, preview_image, layout_config ? JSON.stringify(layout_config) : null, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Theme not found' });
    const [row] = await query('SELECT * FROM themes WHERE id = ?', [req.params.id]);
    return res.json(row);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
