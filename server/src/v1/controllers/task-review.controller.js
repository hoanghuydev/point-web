import { TASK_STATUS } from '../configs/constant/task.constant';
import taskReviewService from '../services/task-review.service';

class TaskReviewController {
    async submitTaskForReview(req, res) {
        const { id } = req.params;
        const { user } = req;
        const task = await taskReviewService.submitTaskForReview(id, user);
        res.status(200).json({
            err: 0,
            mes: 'Submit task successfully',
            data: task,
        });
    }
    async getTasksForReview(req, res) {
        const { user } = req;
        const tasks = await taskReviewService.getTasksForReview(user);
        res.status(200).json({
            err: 0,
            mes: 'Get tasks successfully',
            ...tasks,
        });
    }
    async approveTask(req, res) {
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
    }
    async rejectTask(req, res) {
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
    }
}
export default new TaskReviewController();
