import { query } from '../config/db.js';

const storeId = (req) => req.user.store_id;

export async function list(req, res) {
  try {
    const customers = await query(
      `SELECT o.customer_email AS email, o.customer_name AS name,
        COUNT(o.id) AS order_count, SUM(o.total) AS total_spent
       FROM orders o
       WHERE o.store_id = ? AND (o.customer_email IS NOT NULL AND o.customer_email != '')
       GROUP BY o.customer_email, o.customer_name
       ORDER BY total_spent DESC`,
      [storeId(req)]
    );
    return res.json(customers.map((c) => ({
      email: c.email,
      name: c.name,
      orders: c.order_count,
      total_spent: Number(c.total_spent),
    })));
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
