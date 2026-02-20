import { Router } from 'express';
import * as superAdminController from '../controllers/superAdminController.js';
import { requireAuth, requireSuperAdmin } from '../middlewares/auth.js';

const router = Router();

router.use(requireAuth, requireSuperAdmin);

router.get('/dashboard', superAdminController.dashboard);
router.get('/stores', superAdminController.listStores);
router.patch('/stores/:id/status', superAdminController.updateStoreStatus);
router.patch('/stores/:id/plan', superAdminController.updateStorePlan);
router.get('/payments', superAdminController.listPayments);
router.get('/themes', superAdminController.listThemes);
router.post('/themes', superAdminController.createTheme);
router.put('/themes/:id', superAdminController.updateTheme);

export default router;
