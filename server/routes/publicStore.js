import { Router } from 'express';
import * as publicStoreController from '../controllers/publicStoreController.js';
import { getBySlug } from '../controllers/storeController.js';

const router = Router();

router.get('/:slug', getBySlug);
router.get('/:slug/products', publicStoreController.getProductsByStoreSlug);

export default router;
