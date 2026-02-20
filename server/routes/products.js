import { Router } from 'express';
import * as productsController from '../controllers/productsController.js';
import { requireAuth, requireStore } from '../middlewares/auth.js';

const router = Router();
router.use(requireAuth, requireStore);

router.get('/', productsController.list);
router.get('/:id', productsController.getOne);
router.post('/', productsController.create);
router.put('/:id', productsController.update);
router.delete('/:id', productsController.remove);

export default router;
