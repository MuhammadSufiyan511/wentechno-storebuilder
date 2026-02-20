import { query } from '../config/db.js';

const storeId = (req) => req.user.store_id;

/** Get store by slug (for subdomain: mystore.yourdomain.com → fetch store by slug) */
export async function getBySlug(req, res) {
  try {
    const [store] = await query(
      `SELECT s.id, s.store_name, s.slug, s.theme_id, s.status, t.name AS theme_name, t.layout_config
       FROM stores s
       LEFT JOIN themes t ON t.id = s.theme_id
       WHERE s.slug = ? AND s.status IN ('active', 'trial')`,
      [req.params.slug]
    );
    if (!store) return res.status(404).json({ error: 'Store not found' });
    return res.json(store);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

/** Current user's store (dashboard) */
export async function getMine(req, res) {
  try {
    const sid = req.user?.store_id;
    if (!sid) {
      return res.status(404).json({ error: 'No store found. Please complete your signup.' });
    }
    const storeRows = await query(
      `SELECT s.*, p.name AS plan_name, p.price AS plan_price, p.product_limit,
        t.name AS theme_name, t.preview_image AS theme_preview, t.layout_config
       FROM stores s
       LEFT JOIN plans p ON p.id = s.plan_id
       LEFT JOIN themes t ON t.id = s.theme_id
       WHERE s.id = ?`,
      [sid]
    );
    const store = Array.isArray(storeRows) ? storeRows[0] : storeRows;
    if (!store) return res.status(404).json({ error: 'Store not found' });
    return res.json(store);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function update(req, res) {
  try {
    const { store_name, slug, theme_id } = req.body;
    const sid = storeId(req);
    const updates = [];
    const params = [];
    if (store_name !== undefined) { updates.push('store_name = ?'); params.push(store_name); }
    if (slug !== undefined) { updates.push('slug = ?'); params.push(slug); }
    if (theme_id !== undefined) { updates.push('theme_id = ?'); params.push(theme_id); }
    if (updates.length === 0) {
      const [row] = await query('SELECT * FROM stores WHERE id = ?', [sid]);
      return res.json(row);
    }
    params.push(sid);
    await query(
      `UPDATE stores SET ${updates.join(', ')}, updated_at = NOW() WHERE id = ?`,
      params
    );
    const [row] = await query('SELECT * FROM stores WHERE id = ?', [sid]);
    return res.json(row);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
