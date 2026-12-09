import { Router } from 'express';
import * as commentsController from '../controllers/comments.controller.ts';
import { validateUpdateComment } from '../middleware/comments.validation.ts';

const router = Router();

router.patch('/:id', validateUpdateComment, commentsController.updateComment);
router.delete('/:id', commentsController.deleteComment);

export default router;
