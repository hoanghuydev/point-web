import express from 'express';
import authMiddleware from '../middlewares/auth.middleware';
import ROLES from '../configs/constant/role.constant';
import taskReviewController from '../controllers/task-review.controller';
const taskReviewRouter = express.Router();

taskReviewRouter.post(
    '/:id/approve',
    authMiddleware.hasRole(ROLES.SETTLEMENT_AGENT),
    taskReviewController.approveTask
);
taskReviewRouter.post(
    '/:id/reject',
    authMiddleware.hasRole(ROLES.SETTLEMENT_AGENT),
    taskReviewController.rejectTask
);
taskReviewRouter.get(
    '/',
    authMiddleware.hasRole(ROLES.SETTLEMENT_AGENT),
    taskReviewController.getTasksForReview
);

export default taskReviewRouter;
