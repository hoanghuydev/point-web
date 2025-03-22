import taskRepository from '../repositories/task.repository';
import userRepository from '../repositories/user.repository';
import createHttpError from 'http-errors';
import ROLES from '../configs/constant/role.constant';
import { TASK_TYPE } from '../configs/constant/task.constant';
import task from '../models/task';

class TaskService {
    async createTask(taskData, user) {
        // Add createdBy to taskData
        taskData.createdBy = user._id;
        const newTask = await taskRepository.create(taskData);
        return newTask;
    }

    async getAllTasks(query, user) {
        let filter = {};

        if (!user || user.role === ROLES.COLLABORATOR)
            query.type = TASK_TYPE.NORMAL;
        if (query.status) filter.status = query.status;
        if (query.type) filter.type = query.type;

        const page = query.page ? parseInt(query.page, 10) : 1;
        const limit = query.limit ? parseInt(query.limit, 10) : 10;
        const offset = (page - 1) * limit;

        const tasks = await taskRepository.findAll(filter, { limit, offset });
        return tasks;
    }

    async getTaskById(taskId, user) {
        const task = await taskRepository.findById(taskId);

        if (!task) throw createHttpError.NotFound('Task not found');

        if (
            (!user || user.role === ROLES.COLLABORATOR) &&
            task.type === TASK_TYPE.SETTLEMENT
        )
            throw createHttpError.Forbidden(
                'You are not authorized to view this task'
            );
        return task;
    }

    async updateTask(taskId, updateData, user) {
        const task = await taskRepository.findById(taskId);

        if (!task) {
            throw createHttpError.NotFound('Task not found');
        }

        if (
            user.role === ROLES.SETTLEMENT_AGENT &&
            task.createdBy.toString() !== user._id.toString()
        ) {
            throw createHttpError.Forbidden(
                'You are not authorized to update this task'
            );
        }

        const updatedTask = await taskRepository.update(taskId, updateData);
        return updatedTask;
    }

    async deleteTask(taskId, user) {
        const task = await taskRepository.findById(taskId);

        if (!task) {
            throw createHttpError.NotFound('Task not found');
        }

        if (
            user.role === ROLES.SETTLEMENT_AGENT &&
            task.createdBy.toString() !== user._id.toString()
        ) {
            throw createHttpError.Forbidden(
                'You are not authorized to delete this task'
            );
        }

        await taskRepository.delete(taskId);
    }

    async assignTask(taskId, userId, user) {
        const task = await taskRepository.findById(taskId);

        if (!task) {
            throw createHttpError.NotFound('Task not found');
        }

        // Only Admin can assign tasks
        if (!user || user.role !== ROLES.ADMIN) {
            throw createHttpError.Forbidden(
                'You are not authorized to assign this task'
            );
        }

        const existingUser = await userRepository.findById(userId);
        if (!existingUser) {
            throw createHttpError.NotFound('User not found');
        }

        const updatedTask = await taskRepository.update(taskId, {
            assignedTo: userId,
        });
        return updatedTask;
    }

    async completeTask(taskId, user, completionDetails) {
        const task = await taskRepository.findById(taskId);

        if (!task) {
            throw createHttpError.NotFound('Task not found');
        }

        // Only CTV, CTV đáo rút can complete tasks
        if (
            !user ||
            (user.role !== ROLES.COLLABORATOR &&
                user.role !== ROLES.SETTLEMENT_COLLABORATOR)
        ) {
            throw createHttpError.Forbidden(
                'You are not authorized to complete this task'
            );
        }

        // Check if the user is assigned to the task
        if (task.assignedTo.toString() !== user._id.toString()) {
            throw createHttpError.Forbidden(
                'You are not authorized to complete this task'
            );
        }

        const updatedTask = await taskRepository.update(taskId, {
            status: 'COMPLETED',
            completionDetails: completionDetails.completionDetails,
            completionDate: new Date(),
        });
        return updatedTask;
    }
}

export default new TaskService();
