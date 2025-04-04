import taskRepository from '../repositories/task.repository';
import createHttpError from 'http-errors';
import ROLES from '../configs/constant/role.constant';
import { TASK_TYPE } from '../configs/constant/task.constant';

class TaskService {
    async createTask(taskData, user) {
        // Add createdBy to taskData
        taskData.createdBy = user._id;

        return await taskRepository.create(taskData);
    }

    async getAllTasks(query, user) {
        let filter = {};

        if (!user || user.role === ROLES.COLLABORATOR)
            query.type = TASK_TYPE.NORMAL;
        if (query.status) filter.status = query.status;
        if (query.type) filter.type = query.type;
        if (query.assigned) filter.assignedTo = null;
        const page = query.page ? parseInt(query.page, 10) : 1;
        const limit = query.limit ? parseInt(query.limit, 10) : 10;

        // Add sorting options
        const sortOptions = {};
        if (query.sort) {
            sortOptions[query.sort] = query.order === 'desc' ? -1 : 1;
        } else {
            sortOptions.status = query.order === 'desc' ? -1 : 1;
        }

        return await taskRepository.findAll(filter, {
            limit,
            page,
            sort: sortOptions,
        });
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

        return await taskRepository.update(taskId, updateData);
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
}

export default new TaskService();
