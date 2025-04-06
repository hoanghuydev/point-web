import createHttpError from 'http-errors';
import taskRepository from '../repositories/task.repository';
import { TASK_STATUS } from '../configs/constant/task.constant';
import ROLES from '../configs/constant/role.constant';
import userRepository from '../repositories/user.repository';
import mongoose from 'mongoose';
import { populateFieldsTask } from '../configs/orm/mongoose.config';

class TaskReviewService {
    async getTasksForReview(query, user) {
        const page = query.page ? parseInt(query.page, 10) : 1;
        const limit = query.limit ? parseInt(query.limit, 10) : 10;

        // filter
        const filter = {
            status: TASK_STATUS.SUBMITTED,
        };
        if (user.role == ROLES.SETTLEMENT_AGENT) filter.createdBy = user._id;
        if (query.createdBy && user.role == ROLES.ADMIN)
            filter.createdBy = { $in: query.createdBy };
        if (query.assignedTo && user.role == ROLES.ADMIN)
            filter.assignedTo = { $in: query.assignedTo };
        if (query.type) filter.type = { $in: query.type };
        if (query.points) filter.points = { $gte: query.points };
        if (query.status) filter.status = { $in: query.status };

        const tasks = await taskRepository.findAll(filter, {
            page,
            limit,
            populate: populateFieldsTask,
        });
        return tasks;
    }
    async reviewTask({ taskId, taskStatus, user }) {
        if (![TASK_STATUS.COMPLETED, TASK_STATUS.REJECTED].includes(taskStatus))
            throw createHttpError.BadRequest('Invalid task status');
        const task = await taskRepository.findById(taskId);
        if (!task) throw createHttpError.NotFound('Task not found');

        if (task.status !== TASK_STATUS.SUBMITTED)
            throw createHttpError.BadRequest('Task is not in SUBMITTED status');

        if (
            user._id.toString() !== task.assignedTo.toString() &&
            user.role !== ROLES.ADMIN
        )
            throw createHttpError.Forbidden(
                'You are not authorized to review this task'
            );
        const session = await mongoose.startSession();
        session.startTransaction();
        try {
            task.status = taskStatus;
            await taskRepository.update(taskId, task);
            if (taskStatus === TASK_STATUS.COMPLETED) {
                await userRepository.update(task.assignedTo, {
                    $inc: {
                        points: task.points,
                    },
                });
            }
            await session.commitTransaction();
            return task;
        } catch (error) {
            await session.abortTransaction();
            console.log(error);
        } finally {
            await session.endSession();
        }
    }
}
export default new TaskReviewService();
