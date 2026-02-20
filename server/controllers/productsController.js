import { query } from '../config/db.js';

const storeId = (req) => req.user.store_id;

export async function list(req, res) {
  try {
    const products = await query(
      'SELECT id, store_id, name, slug, price, compare_at_price, description, image, category, stock, status, created_at FROM products WHERE store_id = ? ORDER BY created_at DESC',
      [storeId(req)]
    );
    return res.json(products);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function getOne(req, res) {
  try {
    const [product] = await query(
      'SELECT * FROM products WHERE id = ? AND store_id = ?',
      [req.params.id, storeId(req)]
    );
    if (!product) return res.status(404).json({ error: 'Product not found' });
    return res.json(product);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function create(req, res) {
  try {
    const { name, price, compare_at_price, description, image, category, stock, status } = req.body;
    const sid = storeId(req);
    if (!name || price == null) {
      return res.status(400).json({ error: 'name and price are required' });
    }
    const slug = (name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'product';
    const [result] = await query(
      'INSERT INTO products (store_id, name, slug, price, compare_at_price, description, image, category, stock, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [sid, name, slug, price ?? 0, compare_at_price ?? null, description ?? null, image ?? null, category ?? null, stock ?? 0, status ?? 'active']
    );
    const [row] = await query('SELECT * FROM products WHERE id = ?', [result.insertId]);
    return res.status(201).json(row);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function update(req, res) {
  try {
    const { name, price, compare_at_price, description, image, category, stock, status } = req.body;
    const sid = storeId(req);
    const [existing] = await query('SELECT id FROM products WHERE id = ? AND store_id = ?', [req.params.id, sid]);
    if (!existing) return res.status(404).json({ error: 'Product not found' });

    await query(
      'UPDATE products SET name = COALESCE(?, name), price = COALESCE(?, price), compare_at_price = ?, description = ?, image = ?, category = ?, stock = COALESCE(?, stock), status = COALESCE(?, status), updated_at = NOW() WHERE id = ? AND store_id = ?',
      [name, price, compare_at_price ?? undefined, description ?? undefined, image ?? undefined, category ?? undefined, stock, status ?? undefined, req.params.id, sid]
    );
    const [row] = await query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    return res.json(row);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function remove(req, res) {
  try {
    const sid = storeId(req);
    const [result] = await query('DELETE FROM products WHERE id = ? AND store_id = ?', [req.params.id, sid]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Product not found' });
    return res.status(204).send();
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
