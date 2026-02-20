import { query } from '../config/db.js';

export async function list(req, res) {
  try {
    const plans = await query('SELECT id, name, price, product_limit, features_json FROM plans ORDER BY price ASC');
    return res.json(plans);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
