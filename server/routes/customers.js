import { Router } from 'express';
import * as customersController from '../controllers/customersController.js';
import { requireAuth, requireStore } from '../middlewares/auth.js';

const router = Router();
router.use(requireAuth, requireStore);
router.get('/', customersController.list);
export default router;
