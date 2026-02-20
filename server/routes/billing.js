import { Router } from 'express';
import * as billingController from '../controllers/billingController.js';
import { requireAuth, requireStore } from '../middlewares/auth.js';

const router = Router();
router.use(requireAuth, requireStore);

router.get('/subscription', billingController.getSubscription);
router.get('/payments', billingController.getPayments);
router.post('/change-plan', billingController.changePlan);

export default router;
