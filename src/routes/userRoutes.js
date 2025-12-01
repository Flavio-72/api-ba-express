import express from 'express';
import UserController from '../controllers/userController.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import validateUser from '../middlewares/userValidation.js';
import checkDuplicateUser from '../middlewares/checkDuplicateUser.js';

const router = express.Router();

router.post('/login', UserController.login);
router.post('/register', validateUser, checkDuplicateUser, UserController.register);
router.get('/', authMiddleware, UserController.getAll);
router.get('/search/:username', authMiddleware, UserController.getByUsername);
router.get('/:id', authMiddleware, UserController.getOne);
router.put('/:id', authMiddleware, validateUser, checkDuplicateUser, UserController.update);
router.delete('/:id', authMiddleware, UserController.delete);

export default router;
