import taskRepository from '../repositories/task.repository';
import createHttpError from 'http-errors';
import ROLES from '../configs/constant/role.constant';
import { TASK_TYPE, TASK_STATUS } from '../configs/constant/task.constant';
import userRepository from '../repositories/user.repository';
class TaskService {
    async createTask(taskData, user) {
        taskData.createdBy = user._id;
        if (taskData.assignedTo) {
            const user = await userRepository.findById(taskData.assignedTo);
            if (!user) {
                throw createHttpError.NotFound('User not found');
            }
            taskData.status = TASK_STATUS.IN_PROGRESS;
        }
        return await taskRepository.create(taskData);
    }

    async getAllTasks(query, user) {
        let filter = {};

        if (!user || user.role === ROLES.COLLABORATOR)
            query.type = TASK_TYPE.NORMAL;
        if (query.status) filter.status = query.status;
        if (query.type) filter.type = query.type;
        if (query.createdBy) filter.createdBy = query.createdBy;
        if (
            [ROLES.COLLABORATOR, ROLES.SETTLEMENT_COLLABORATOR].includes(
                user.role
            )
        )
            filter.assignedTo = null;

        const page = query.page ? parseInt(query.page, 10) : 1;
        const limit = query.limit ? parseInt(query.limit, 10) : 10;

        return await taskRepository.findAll(filter, {
            limit,
            page,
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
