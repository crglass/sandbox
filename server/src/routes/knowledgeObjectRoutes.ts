import { Router } from 'express';
import {
  createKnowledgeObject,
  listKnowledgeObjects,
  getKnowledgeObject,
  createVersion,
  getRelationships
} from '../controllers/knowledgeObjectController';
import { authenticate } from '../utils/authMiddleware';

const router = Router();

router.use(authenticate);
router.post('/', createKnowledgeObject);
router.get('/', listKnowledgeObjects);
router.get('/:id', getKnowledgeObject);
router.post('/:id/versions', createVersion);
router.get('/:id/relationships', getRelationships);

export default router;
