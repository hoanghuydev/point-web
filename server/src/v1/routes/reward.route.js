import express from 'express';
import rewardController from '../controllers/reward.controller';
import authMiddleware from '../middlewares/auth.middleware';
import ROLES from '../configs/constant/role.constant';
import multer from 'multer';
const rewardRouter = express.Router();
const upload = multer({ storage: multer.memoryStorage() });
// Create a new reward (Admin, Point agent)
rewardRouter.post(
    '/',
    upload.single('image'),
    authMiddleware.hasRole(ROLES.ADMIN, ROLES.POINT_AGENT),
    rewardController.createReward
);

export default rewardRouter;
