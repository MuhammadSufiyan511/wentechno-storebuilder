import jwt from 'jsonwebtoken';
import { query } from '../config/db.js';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';

export function signToken(payload, expiresIn = '7d') {
  return jwt.sign(payload, JWT_SECRET, { expiresIn });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}

/** Require valid JWT; set req.user = { id, email, store_id, role } */
export async function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }

  const [user] = await query(
    'SELECT u.id, u.email, u.name, u.role, s.id AS store_id FROM users u LEFT JOIN stores s ON s.owner_id = u.id WHERE u.id = ?',
    [decoded.userId]
  );

  if (!user) {
    return res.status(401).json({ error: 'User not found' });
  }

  req.user = {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    store_id: user.store_id,
  };
  next();
}

/** Optional auth: set req.user if token present */
export async function optionalAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token) {
    return next();
  }

  const decoded = verifyToken(token);
  if (!decoded) return next();

  const [user] = await query(
    'SELECT u.id, u.email, u.name, u.role, s.id AS store_id FROM users u LEFT JOIN stores s ON s.owner_id = u.id WHERE u.id = ?',
    [decoded.userId]
  );

  if (user) {
    req.user = {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      store_id: user.store_id,
    };
  }
  next();
}

/** Require req.user.store_id (store owner only) */
export function requireStore(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  if (req.user.store_id == null) {
    return res.status(403).json({ error: 'No store associated with this account' });
  }
  next();
}

/** Require super_admin role or SUPER_ADMIN_SECRET header */
export function requireSuperAdmin(req, res, next) {
  const secret = req.headers['x-super-admin-secret'];
  if (process.env.SUPER_ADMIN_SECRET && secret === process.env.SUPER_ADMIN_SECRET) {
    return next();
  }
  if (req.user?.role === 'super_admin') {
    return next();
  }
  return res.status(403).json({ error: 'Super admin access required' });
}
