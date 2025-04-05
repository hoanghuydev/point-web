import taskService from "../services/task.service";
import createHttpError from "http-errors";
import taskAssignmentService from "../services/task-assignment.service";
import TaskAssignmentService from '../services/task-assignment.service';
import { validateSchema } from '../utils/validate.util';
import { pageSchema } from '../validators/page.validate';
import { statusTaskSchema } from '../validators/task.validate';

class TaskAssigmentController{

    // api nhận task
    async takeTask(req, res, next) {
        try {

            const rs = await taskAssignmentService.takeTask(
                req.user,
                req.params.id
            )
            return res.status(200).json({
                err: 0,
                mes: 'Take task successfully',
                data: rs,
            });
        } catch (error) {
            next(error);
        }
    }



    // API to complete a task
    async completeTask(req, res, next) {
        try {
            const { user } = req;
            const { id } = req.params;
            const rs = await TaskAssignmentService.completeTask(user, id);
            return res.status(200).json({
                err: 0,
                mes: 'Task completed successfully',
                data: rs,
            });
        } catch (error) {
            next(error);
        }
    }

    // API to get assigned tasks
    async getAssignedTask(req, res, next) {
        try {
            await validateSchema(pageSchema, req.query);
            await validateSchema(statusTaskSchema, req.query);
            const { user } = req;

            const { page, limit, sort, type, status } = req.query;
            const rs = await TaskAssignmentService.getAssignedTask(user, page, limit, sort, type, status);
            return res.status(200).json({
                err: 0,
                mes: 'Assigned tasks retrieved successfully',
                data: rs
            });
        } catch (error) {
            next(error);
        }
    }

    // API to cancel a task
    async cancelTask(req, res, next) {
        try {
            const { user } = req;
            const { id } = req.params;
            const rs = await TaskAssignmentService.cancelTask(user, id);
            return res.status(200).json({
                err: 0,
                mes: 'Task canceled successfully',
                data: rs,
            });
        } catch (error) {
            next(error);
        }
    }

    async browseTask(req, res, next){
        try {
            const { user } = req;
            const { id } = req.params;
            const rs = await TaskAssignmentService.browseTask(user, id);
            return res.status(200).json({
                err: 0,
                mes: 'Task canceled successfully',
                data: rs,
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new TaskAssigmentController();