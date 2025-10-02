import { Router } from 'express';
import { exportCollection } from '../controllers/knowledgeObjectController';
import { authenticate } from '../utils/authMiddleware';

const router = Router();

router.use(authenticate);
router.post('/export', exportCollection);

export default router;
