import { Router } from 'express';
import * as ordersController from '../controllers/ordersController.js';
import { requireAuth, requireStore } from '../middlewares/auth.js';

const router = Router();
router.use(requireAuth, requireStore);

router.get('/', ordersController.list);
router.get('/:id', ordersController.getOne);
router.post('/', ordersController.create);
router.patch('/:id/status', ordersController.updateStatus);

export default router;
