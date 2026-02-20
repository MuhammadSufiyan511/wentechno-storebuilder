/**
 * Multi-tenant security: ensure the resource belongs to the logged-in user's store.
 * Use after requireAuth + requireStore.
 * - req.user.store_id must match the resource's store_id (from body, params, or query).
 */
export function ensureStoreAccess(getStoreId) {
  return (req, res, next) => {
    const storeId = typeof getStoreId === 'function' ? getStoreId(req) : getStoreId;
    const requested = storeId != null ? Number(storeId) : null;
    const userStoreId = req.user?.store_id != null ? Number(req.user.store_id) : null;

    if (requested == null) {
      return res.status(400).json({ error: 'store_id required' });
    }
    if (userStoreId === null) {
      return res.status(403).json({ error: 'No store associated with this account' });
    }
    if (requested !== userStoreId) {
      return res.status(403).json({ error: 'Access denied: store_id does not match your account' });
    }
    next();
  };
}
