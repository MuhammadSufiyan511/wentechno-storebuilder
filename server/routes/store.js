import { Router } from 'express';
import * as storeController from '../controllers/storeController.js';
import { requireAuth, requireStore } from '../middlewares/auth.js';

const router = Router();

router.get('/slug/:slug', storeController.getBySlug);

router.use(requireAuth);
router.get('/me', storeController.getMine);
router.patch('/me', requireStore, storeController.update);

export default router;
