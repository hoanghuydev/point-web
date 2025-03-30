import express from 'express';
import UserController from '../controllers/user.controller';
import ROLES from '../configs/constant/role.constant';
import authMiddleware from '../middlewares/auth.middleware';

const userRouter = express.Router();

userRouter.use(authMiddleware.origin);

// Routes for both admin and normal users
userRouter.get('/profile', UserController.getProfile);
userRouter.get('/:id', UserController.getUser);
userRouter.put('/:id', UserController.updateUser);
userRouter.delete('/:id', UserController.deleteUser);

// Admin only routes
userRouter.get(
    '/',
    authMiddleware.hasRole(ROLES.ADMIN),
    UserController.getAllUsers
);

export default userRouter;
