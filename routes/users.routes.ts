import { Router } from 'express';
import * as usersController from '../controllers/users.controller.ts';
import { validateCreateUser, validateUpdateUser } from '../middleware/users.validation.ts';

const router = Router();

router.get('/', usersController.getUsers);
router.get('/:id', usersController.getUserById);
router.post('/', validateCreateUser, usersController.createUser);
router.patch('/:id', validateUpdateUser, usersController.updateUser);
router.delete('/:id', usersController.deleteUser);

export default router;
