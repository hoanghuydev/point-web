import taskRepository from '../repositories/task.repository';
import createHttpError from 'http-errors';
import ROLES from '../configs/constant/role.constant';
import { TASK_STATUS, TASK_TYPE } from '../configs/constant/task.constant';
import userRepository from '../repositories/user.repository';

class TaskAssignmentService {
    // only role COLLABORATOR and SETTLEMENT_COLLABORATOR can take task
    __canTakeTaskRoles = [ROLES.COLLABORATOR, ROLES.SETTLEMENT_COLLABORATOR];
    __canTakeTaskStatus = [TASK_STATUS.PENDING];

    // khi user nhân task thì task được giao cho user luôn và set trạng thái của task là IN_PROGRESS
    async takeTask(user, taskId) {
        const task = await taskRepository.findById(taskId);
        if (!task) {
            throw createHttpError.NotFound('Task not found');
        }

        this.__validateAccessTask(user, task);
        return await taskRepository.update(taskId, {
            assignedTo: user._id,
            status: TASK_STATUS.IN_PROGRESS,
        });
    }

    async cancelTask(user, taskId) {
        const task = await taskRepository.findOne({
            _id: taskId,
            assignedTo: user._id,
        });
        if (!task) {
            throw createHttpError.NotFound('Task not found');
        }

        if (task.status !== TASK_STATUS.IN_PROGRESS) {
            throw createHttpError.BadRequest("Task can't be canceled");
        }

        return await taskRepository.update(taskId, {
            status: TASK_STATUS.CANCELLED,
        });
    }

    // kiểm tra task có thể được nhận hay không
    __validateAccessTask(user, task) {
        //check roles
        if (!this.__canTakeTaskRoles.includes(user.role)) {
            throw createHttpError.Forbidden(
                'You have not permission to take task this task'
            );
        }

        if (!this.__canTakeTaskStatus.includes(task.status)) {
            throw createHttpError.BadRequest("Task can't be taken");
        }

        //check type
        if (
            task.type === TASK_TYPE.SETTLEMENT &&
            user.role === ROLES.COLLABORATOR
        ) {
            throw createHttpError.Forbidden(
                'You have not permission to take task this task'
            );
        }
    }

    async completeTask(user, taskId) {
        const task = await taskRepository.findOne({
            _id: taskId,
            assignedTo: user._id,
        });

        if (!task) {
            throw createHttpError(404, 'Task not found or not assigned to you');
        }

        if (task.status !== TASK_STATUS.IN_PROGRESS) {
            throw createHttpError(
                400,
                'Only tasks in IN_PROCESS status can be completed'
            );
        }

        return await taskRepository.update(taskId, {
            status: TASK_STATUS.SUBMITTED,
            completionDate: new Date(),
        });
    }

    async getAssignedTask(user, page, limit, sort, type, status) {
        const query = {
            assignedTo: user._id,
        };

        if (type) query.type = type;
        if (status) query.status = status;
        return await taskRepository.findAll(query, { page, limit, sort });
    }

    async browseTask(user, id) {
        let task = await taskRepository.findOne({ _id: id });
        if (!task) {
            throw createHttpError.NotFound('Task not found');
        }

        let assignedTo = userRepository.findById(task.assignedTo);

        if (!assignedTo) {
            throw createHttpError(404, 'User not found or not assigned to you');
        }

        if (task.status !== TASK_STATUS.SUBMITTED) {
            throw createHttpError(
                400,
                'Only tasks in SUBMITTED status can be browser'
            );
        }

        task = await taskRepository.update(id, {
            status: TASK_STATUS.COMPLETED,
            completionDate: new Date(),
        });

        user = await userRepository.update(assignedTo._id, {
            points: user.points + task.points,
        });
        // thêm thông báo ở đây

        return task;
    }
}

export default new TaskAssignmentService();
