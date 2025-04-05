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

// Update a reward (Admin, Point agent)
rewardRouter.put(
    '/:id',
    upload.single('image'),
    authMiddleware.hasRole(ROLES.ADMIN, ROLES.POINT_AGENT),
    rewardController.updateReward,
);

// Get available rewards
rewardRouter.get(
    '/available',
    authMiddleware.optionalOrigin,
    rewardController.getAvailableRewards,
);

// Delete a reward (Admin, Point agent)
rewardRouter.delete(
    '/:id',
    authMiddleware.hasRole(ROLES.ADMIN, ROLES.POINT_AGENT),
    rewardController.deleteReward,
);

// Get reward by ID
rewardRouter.get(
    '/:id',
    authMiddleware.optionalOrigin,
    rewardController.getRewardById,
);

export default rewardRouter;
