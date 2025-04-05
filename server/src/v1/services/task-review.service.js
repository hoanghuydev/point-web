import createHttpError from 'http-errors';
import taskRepository from '../repositories/task.repository';
import { TASK_STATUS } from '../configs/constant/task.constant';
import ROLES from '../configs/constant/role.constant';
import userRepository from '../repositories/user.repository';
import mongoose from 'mongoose';

class TaskReviewService {
    async submitTaskForReview(taskId, user) {
        const task = await taskRepository.findById(taskId);
        if (!task) throw new createHttpError.NotFound('Task not found');

        if (user._id.toString() !== task.assignedTo.toString())
            throw new createHttpError.Forbidden(
                'You are not authorized to submit this task'
            );

        if (task.status === TASK_STATUS.SUBMITTED)
            throw new createHttpError.BadRequest(
                'Task has been submitted already'
            );

        task.status = TASK_STATUS.SUBMITTED;
        await taskRepository.update(taskId, task);

        return task;
    }

    async getTasksForReview(query, user) {
        const page = query.page ? parseInt(query.page, 10) : 1;
        const limit = query.limit ? parseInt(query.limit, 10) : 10;
        const filter = {
            status: TASK_STATUS.SUBMITTED,
            createdBy: user._id,
        };
        const tasks = await taskRepository.findAll(filter, {
            page,
            limit,
        });
        return tasks;
    }
    async reviewTask({ taskId, taskStatus, user }) {
        if (![TASK_STATUS.COMPLETED, TASK_STATUS.REJECTED].includes(taskStatus))
            throw new createHttpError.BadRequest('Invalid task status');
        const task = await taskRepository.findById(taskId);
        if (!task) throw new createHttpError.NotFound('Task not found');

        if (
            user._id.toString() !== task.assignedTo.toString() &&
            user.role !== ROLES.ADMIN
        )
            throw new createHttpError.Forbidden(
                'You are not authorized to review this task'
            );
        const session = await mongoose.startSession();
        session.startTransaction();
        try {
            await taskRepository.update(taskId, task);
            if (taskStatus === TASK_STATUS.COMPLETED) {
                await userRepository.update(task.assignedTo, {
                    $inc: {
                        point: task.point,
                    },
                });
            }
            await session.commitTransaction();
            return task;
        } catch (error) {
            await session.abortTransaction();
            throw error;
        } finally {
            await session.endSession();
        }
    }
}
export default new TaskReviewService();
