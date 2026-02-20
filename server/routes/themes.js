import { Router } from 'express';
import * as themesController from '../controllers/themesController.js';

const router = Router();
router.get('/', themesController.list);
export default router;
