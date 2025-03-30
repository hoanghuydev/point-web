import taskService from '../services/task.service';
import createHttpError from 'http-errors';
import taskAssignmentService from '../services/task-assignment.service';

class TaskAssigmentController {
    // api nhận task
    async takeTask(req, res, next) {
        try {
            const rs = await taskAssignmentService.takeTask(
                req.user,
                req.params.id
            );
            return res.status(200).json({
                err: 0,
                mes: 'Take task successfully',
                data: rs,
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new TaskAssigmentController();
