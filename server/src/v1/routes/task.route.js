import express from 'express';
import taskController from '../controllers/task.controller';
import authMiddleware from '../middlewares/auth.middleware';
import ROLES from '../configs/constant/role.constant';
const taskRouter = express.Router();

// Create a new task (Admin, Setle agent)
taskRouter.post(
    '/',
    authMiddleware.hasRole(ROLES.ADMIN, ROLES.SETTLEMENT_AGENT),
    taskController.createTask
);

taskRouter.get('/', authMiddleware.optionalOrigin, taskController.getAllTasks);
taskRouter.get(
    '/me',
    authMiddleware.hasRole(ROLES.SETTLEMENT_AGENT),
    taskController.getMyTasks
);

taskRouter.get(
    '/:id',
    authMiddleware.optionalOrigin,
    taskController.getTaskById
);

// Update a task (Admin, SETTLEMENT AGENT - only if the task belongs to them)
taskRouter.put(
    '/:id',
    authMiddleware.hasRole(ROLES.ADMIN, ROLES.SETTLEMENT_AGENT),
    taskController.updateTask
);

// Delete a task (Admin)
taskRouter.delete(
    '/:id',
    authMiddleware.hasRole(ROLES.ADMIN, ROLES.SETTLEMENT_AGENT),
    taskController.deleteTask
);

export default taskRouter;
