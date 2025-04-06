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

// Admin only routes
userRouter.delete('/:id', UserController.deleteUser);
userRouter.get(
    '/',
    authMiddleware.hasRole(ROLES.POINT_AGENT, ROLES.SETTLEMENT_AGENT),
    UserController.getAllUsers
);

export default userRouter;
