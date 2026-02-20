import { query } from '../config/db.js';

const storeId = (req) => req.user.store_id;

export async function list(req, res) {
  try {
    const orders = await query(
      'SELECT id, store_id, customer_email, customer_name, total, status, created_at FROM orders WHERE store_id = ? ORDER BY created_at DESC',
      [storeId(req)]
    );
    return res.json(orders);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function getOne(req, res) {
  try {
    const [order] = await query(
      'SELECT * FROM orders WHERE id = ? AND store_id = ?',
      [req.params.id, storeId(req)]
    );
    if (!order) return res.status(404).json({ error: 'Order not found' });
    const items = await query('SELECT * FROM order_items WHERE order_id = ?', [order.id]);
    return res.json({ ...order, items });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function create(req, res) {
  try {
    const { customer_email, customer_name, total, items } = req.body;
    const sid = storeId(req);
    if (total == null || !Array.isArray(items)) {
      return res.status(400).json({ error: 'total and items array required' });
    }
    const [ordResult] = await query(
      'INSERT INTO orders (store_id, customer_email, customer_name, total, status) VALUES (?, ?, ?, ?, ?)',
      [sid, customer_email ?? null, customer_name ?? null, total, 'pending']
    );
    const orderId = ordResult.insertId;
    for (const it of items) {
      await query(
        'INSERT INTO order_items (order_id, product_id, product_name, quantity, price) VALUES (?, ?, ?, ?, ?)',
        [orderId, it.product_id ?? null, it.product_name ?? '', it.quantity ?? 1, it.price ?? 0]
      );
    }
    const [row] = await query('SELECT * FROM orders WHERE id = ?', [orderId]);
    return res.status(201).json(row);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function updateStatus(req, res) {
  try {
    const { status } = req.body;
    const sid = storeId(req);
    const [result] = await query(
      'UPDATE orders SET status = ?, updated_at = NOW() WHERE id = ? AND store_id = ?',
      [status, req.params.id, sid]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Order not found' });
    const [row] = await query('SELECT * FROM orders WHERE id = ?', [req.params.id]);
    return res.json(row);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
