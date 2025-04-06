import { TASK_STATUS } from '../configs/constant/task.constant';
import taskReviewService from '../services/task-review.service';
import { validateSchema } from '../utils/validate.util';
import { taskQuerySchema } from '../validators/task.validate';

class TaskReviewController {
    async submitTaskForReview(req, res, next) {
        try {
            const { id } = req.params;
            const { user } = req;
            const task = await taskReviewService.submitTaskForReview(id, user);
            res.status(200).json({
                err: 0,
                mes: 'Submit task successfully',
                data: task,
            });
        } catch (error) {
            next(error);
        }
    }
    async getTasksForReview(req, res, next) {
        try {
            const { user, query } = req;
            await validateSchema(taskQuerySchema, query);
            const tasks = await taskReviewService.getTasksForReview(
                query,
                user
            );
            res.status(200).json({
                err: 0,
                mes: 'Get tasks for review successfully',
                data: tasks,
            });
        } catch (error) {
            next(error);
        }
    }
    async approveTask(req, res, next) {
        try {
            const { id } = req.params;
            const { user } = req;
            const task = await taskReviewService.reviewTask({
                taskId: id,
                taskStatus: TASK_STATUS.COMPLETED,
                user,
            });
            res.status(200).json({
                err: 0,
                mes: 'Approve task successfully',
                data: task,
            });
        } catch (error) {
            next(error);
        }
    }
    async rejectTask(req, res, next) {
        try {
            const { id } = req.params;
            const { user } = req;
            const task = await taskReviewService.reviewTask({
                taskId: id,
                taskStatus: TASK_STATUS.REJECTED,
                user,
            });
            res.status(200).json({
                err: 0,
                mes: 'Reject task successfully',
                data: task,
            });
        } catch (error) {
            next(error);
        }
    }
}
export default new TaskReviewController();
