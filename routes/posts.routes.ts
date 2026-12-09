import { Router } from 'express';
import * as commentsController from '../controllers/comments.controller.ts';
import * as postsController from '../controllers/posts.controller.ts';
import { validateCreateComment } from '../middleware/comments.validation.ts';
import { validateCreatePost, validateUpdatePost } from '../middleware/posts.validation.ts';

const router = Router();

router.get('/', postsController.getPosts);
router.get('/:id', postsController.getPostById);
router.post('/', validateCreatePost, postsController.createPost);
router.patch('/:id', validateUpdatePost, postsController.updatePost);
router.delete('/:id', postsController.deletePost);

router.get('/:postId/comments', commentsController.getCommentsByPostId);
router.post('/:postId/comments', validateCreateComment, commentsController.createComment);

export default router;
