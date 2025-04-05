import taskService from '../services/task.service';
import createHttpError from 'http-errors';
import { validateSchema } from '../utils/validate.util';
import {
    createTaskSchema,
    statusTaskSchema,
    typeTaskSchema,
    updateTaskSchema,
} from '../validators/task.validate';
import { pageSchema } from '../validators/page.validate';

class TaskController {
    async createTask(req, res, next) {
        try {
            await validateSchema(createTaskSchema, req.body);
            const task = await taskService.createTask(req.body, req.user);
            return res.status(201).json({
                err: 0,
                mes: 'Task created successfully',
                data: task,
            });
        } catch (error) {
            next(error);
        }
    }

    async getAllTasks(req, res, next) {
        try {
            await validateSchema(statusTaskSchema, req.query);
            await validateSchema(typeTaskSchema, req.query);
            await validateSchema(pageSchema, req.query);
            const tasks = await taskService.getAllTasks(req.query, req.user);
            return res.status(200).json({
                err: 0,
                mes: 'Tasks retrieved successfully',
                data: tasks,
            });
        } catch (error) {
            next(error);
        }
    }

    async getMyTasks(req, res, next) {
        try {
            await validateSchema(statusTaskSchema, req.query);
            await validateSchema(typeTaskSchema, req.query);
            await validateSchema(pageSchema, req.query);
            req.query.createdBy = req.user._id;
            const tasks = await taskService.getAllTasks(req.query, req.user);
            return res.status(200).json({
                err: 0,
                mes: 'Tasks retrieved successfully',
                data: tasks,
            });
        } catch (error) {
            next(error);
        }
    }

    async getTaskById(req, res, next) {
        try {
            const task = await taskService.getTaskById(req.params.id, req.user);

            return res.status(200).json({
                err: 0,
                mes: 'Task retrieved successfully',
                data: task,
            });
        } catch (error) {
            next(error);
        }
    }

    async updateTask(req, res, next) {
        try {
            await validateSchema(updateTaskSchema, req.body);
            const updatedTask = await taskService.updateTask(
                req.params.id,
                req.body,
                req.user
            );
            return res.status(200).json({
                err: 0,
                mes: 'Task updated successfully',
                data: updatedTask,
            });
        } catch (error) {
            next(error);
        }
    }

    async deleteTask(req, res, next) {
        try {
            await taskService.deleteTask(req.params.id, req.user);
            return res.status(200).json({
                err: 0,
                mes: 'Task deleted successfully',
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new TaskController();
