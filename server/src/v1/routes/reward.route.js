import express from 'express';
import rewardController from '../controllers/reward.controller';
import authMiddleware from '../middlewares/auth.middleware';
import ROLES from '../configs/constant/role.constant';
import multer from 'multer';

const rewardRouter = express.Router();


const allowedImageTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
const upload = multer({
    storage: multer.memoryStorage(),
    fileFilter: (req, file, cb) => {
        if (allowedImageTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type'), false);
        }
    },
    limits: { fileSize: 5 * 1024 * 1024 }, // Optional: set file size limit (5MB)
});
// Create a new reward (Admin, Point agent)
rewardRouter.post(
    '/',
    upload.single('image'),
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
