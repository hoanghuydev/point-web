import express from 'express';
import AuthController from '../controllers/auth.controller';
import authMiddleware from '../middlewares/auth.middleware';
const authRouter = express.Router();
authRouter.post('/register', AuthController.register);
authRouter.post('/login', AuthController.login);
authRouter.post(
    '/logout',
    authMiddleware.optionalOrigin,
    AuthController.logout
);
export default authRouter;
