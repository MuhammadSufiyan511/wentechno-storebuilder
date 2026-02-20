import { query } from '../config/db.js';

/** List products for a store by slug (public storefront) */
export async function getProductsByStoreSlug(req, res) {
  try {
    const [store] = await query(
      'SELECT id FROM stores WHERE slug = ? AND status IN (? , ?)',
      [req.params.slug, 'active', 'trial']
    );
    if (!store) return res.status(404).json({ error: 'Store not found' });
    const products = await query(
      'SELECT id, name, slug, price, compare_at_price, description, image, category, stock FROM products WHERE store_id = ? AND status = ? ORDER BY created_at DESC',
      [store.id, 'active']
    );
    return res.json(products);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
