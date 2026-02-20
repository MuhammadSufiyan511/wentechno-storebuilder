import { query } from '../config/db.js';

const storeId = (req) => req.user.store_id;

export async function getSubscription(req, res) {
  try {
    const sid = storeId(req);
    // Try to get subscription first
    const subRows = await query(
      `SELECT s.*, p.name AS plan_name, p.price, p.product_limit, p.features_json
       FROM subscriptions s
       JOIN plans p ON p.id = s.plan_id
       WHERE s.store_id = ? ORDER BY s.id DESC LIMIT 1`,
      [sid]
    );
    const sub = Array.isArray(subRows) ? subRows[0] : subRows;
    
    if (sub) {
      return res.json(sub);
    }
    
    // If no subscription, get plan from store directly (fallback)
    const storeRows = await query(
      `SELECT s.plan_id, p.name AS plan_name, p.price, p.product_limit, p.features_json, s.status
       FROM stores s
       JOIN plans p ON p.id = s.plan_id
       WHERE s.id = ?`,
      [sid]
    );
    const store = Array.isArray(storeRows) ? storeRows[0] : storeRows;
    
    if (store) {
      // Return subscription-like object from store data
      return res.json({
        id: null,
        store_id: sid,
        plan_id: store.plan_id,
        status: store.status === 'trial' ? 'trial' : 'active',
        plan_name: store.plan_name,
        price: store.price,
        product_limit: store.product_limit,
        features_json: store.features_json,
        current_period_start: null,
        current_period_end: null,
      });
    }
    
    return res.status(404).json({ error: 'No subscription or store plan found' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function getPayments(req, res) {
  try {
    const payments = await query(
      'SELECT id, store_id, amount, currency, status, gateway, created_at FROM payments WHERE store_id = ? ORDER BY created_at DESC LIMIT 50',
      [storeId(req)]
    );
    return res.json(payments);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

/** Change plan (simplified: update store.plan_id and subscription; no gateway call) */
export async function changePlan(req, res) {
  try {
    const { plan_id } = req.body;
    const sid = storeId(req);
    if (!plan_id) return res.status(400).json({ error: 'plan_id required' });
    const [plan] = await query('SELECT id FROM plans WHERE id = ?', [plan_id]);
    if (!plan) return res.status(400).json({ error: 'Invalid plan' });
    await query('UPDATE stores SET plan_id = ?, updated_at = NOW() WHERE id = ?', [plan_id, sid]);
    const now = new Date();
    const periodEnd = new Date(now);
    periodEnd.setMonth(periodEnd.getMonth() + 1);
    await query(
      'INSERT INTO subscriptions (store_id, plan_id, status, current_period_start, current_period_end) VALUES (?, ?, ?, ?, ?)',
      [sid, plan_id, 'active', now.toISOString().slice(0, 10), periodEnd.toISOString().slice(0, 10)]
    );
    const [sub] = await query(
      'SELECT s.*, p.name AS plan_name, p.price, p.product_limit FROM subscriptions s JOIN plans p ON p.id = s.plan_id WHERE s.store_id = ? ORDER BY s.id DESC LIMIT 1',
      [sid]
    );
    return res.json(sub);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
