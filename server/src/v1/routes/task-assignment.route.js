import express from 'express';
import authMiddleware from '../middlewares/auth.middleware';
import ROLES from '../configs/constant/role.constant';
import taskAssigmentController from '../controllers/task-assigment.controller';

const taskAssignmentRouter = express.Router();

taskAssignmentRouter.post(
    '/:id',
    authMiddleware.hasRole(ROLES.COLLABORATOR, ROLES.SETTLEMENT_COLLABORATOR),
    taskAssigmentController.takeTask
);

taskAssignmentRouter.post(
    '/:id/complete',
    authMiddleware.hasRole(ROLES.COLLABORATOR, ROLES.SETTLEMENT_COLLABORATOR),
    taskAssigmentController.completeTask
);

taskAssignmentRouter.post(
    '/:id/cancel',
    authMiddleware.hasRole(ROLES.COLLABORATOR, ROLES.SETTLEMENT_COLLABORATOR),
    taskAssigmentController.cancelTask
);

taskAssignmentRouter.get(
    '/',
    authMiddleware.hasRole(ROLES.COLLABORATOR, ROLES.SETTLEMENT_COLLABORATOR),
    taskAssigmentController.getAssignedTask
);
export default taskAssignmentRouter;
