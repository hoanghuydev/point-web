import express from 'express';
import rewardController from '../controllers/reward.controller';
import authMiddleware from '../middlewares/auth.middleware';
import ROLES from '../configs/constant/role.constant';
import multer from 'multer';
import uploadImageMiddleware, { upload } from '../middlewares/uploadImage.middleware';

const rewardRouter = express.Router();



// Create a new reward (Admin, Point agent)
rewardRouter.post(
    '/',
    upload.single("image"),
    authMiddleware.hasRole(ROLES.ADMIN, ROLES.POINT_AGENT),
    rewardController.createReward,
);

rewardRouter.put(
    '/',
    upload.single('image'),
    authMiddleware.hasRole(ROLES.ADMIN, ROLES.POINT_AGENT),
    rewardController.updateReward,
);

rewardRouter.get(
    '/available',
    authMiddleware.optionalOrigin,
    rewardController.getAvailableRewards,
);


export default rewardRouter;
