import { Router } from 'express';
import * as plansController from '../controllers/plansController.js';

const router = Router();
router.get('/', plansController.list);
export default router;
