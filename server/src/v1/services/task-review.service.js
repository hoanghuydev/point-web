import createHttpError from 'http-errors';
import taskRepository from '../repositories/task.repository';
import { TASK_STATUS } from '../configs/constant/task.constant';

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
}
export default new TaskReviewService();
