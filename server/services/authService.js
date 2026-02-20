import bcrypt from 'bcryptjs';
import { query } from '../config/db.js';
import { signToken } from '../middlewares/auth.js';

const SALT_ROUNDS = 10;

export async function register({ name, email, password, store_name, plan_id, theme_id }) {
  const [existing] = await query('SELECT id FROM users WHERE email = ?', [email]);
  if (existing) {
    throw new Error('Email already registered');
  }

  const slug = generateSlug(store_name);
  const [slugExists] = await query('SELECT id FROM stores WHERE slug = ?', [slug]);
  const finalSlug = slugExists ? `${slug}-${Date.now().toString(36)}` : slug;

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  const userResult = await query(
    'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
    [name, email, hashedPassword, 'owner']
  );
  const userId = userResult.insertId;

  const planId = plan_id || (await getDefaultPlanId());
  const themeId = theme_id || (await getDefaultThemeId());

  await query(
    'INSERT INTO stores (owner_id, store_name, slug, plan_id, theme_id, status) VALUES (?, ?, ?, ?, ?, ?)',
    [userId, store_name, finalSlug, planId, themeId, 'trial']
  );

  const storeRows = await query('SELECT id FROM stores WHERE owner_id = ?', [userId]);
  const storeRecord = Array.isArray(storeRows) ? storeRows[0] : storeRows;
  const storeId = storeRecord?.id;
  if (!storeId) throw new Error('Failed to create store');

  // Create subscription (optional - if table structure differs, continue anyway)
  try {
    const now = new Date();
    const periodEnd = new Date(now);
    periodEnd.setDate(periodEnd.getDate() + 14);
    await query(
      'INSERT INTO subscriptions (store_id, plan_id, status, current_period_start, current_period_end) VALUES (?, ?, ?, ?, ?)',
      [storeId, planId, 'trial', now.toISOString().slice(0, 10), periodEnd.toISOString().slice(0, 10)]
    );
  } catch (subErr) {
    // If subscription creation fails (e.g., missing columns), log but don't fail signup
    console.warn('Subscription creation failed (non-critical):', subErr.message);
    // Try simpler insert without date columns
    try {
      await query(
        'INSERT INTO subscriptions (store_id, plan_id, status) VALUES (?, ?, ?)',
        [storeId, planId, 'trial']
      );
    } catch (subErr2) {
      console.warn('Simple subscription insert also failed:', subErr2.message);
      // Continue without subscription - store is created, user can signup
    }
  }

  const token = signToken({ userId });
  const [userRow] = await query(
    'SELECT id, name, email FROM users WHERE id = ?',
    [userId]
  );
  const [storeRow] = await query(
    'SELECT id, store_name, slug, plan_id, theme_id, status FROM stores WHERE id = ?',
    [storeId]
  );

  return {
    token,
    user: userRow,
    store: storeRow,
  };
}

export async function login(email, password) {
  const [user] = await query(
    'SELECT id, name, email, password FROM users WHERE email = ?',
    [email]
  );
  if (!user) {
    throw new Error('Invalid email or password');
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    throw new Error('Invalid email or password');
  }

  const [store] = await query('SELECT id, store_name, slug, plan_id, theme_id, status FROM stores WHERE owner_id = ?', [user.id]);
  const token = signToken({ userId: user.id });

  return {
    token,
    user: { id: user.id, name: user.name, email: user.email },
    store: store || null,
  };
}

function generateSlug(storeName) {
  return storeName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'store';
}

async function getDefaultPlanId() {
  const [row] = await query('SELECT id FROM plans ORDER BY price ASC LIMIT 1');
  return row?.id ?? 1;
}

async function getDefaultThemeId() {
  const [row] = await query('SELECT id FROM themes LIMIT 1');
  return row?.id ?? 1;
}
