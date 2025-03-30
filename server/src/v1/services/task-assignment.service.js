import taskRepository from '../repositories/task.repository';
import createHttpError from 'http-errors';
import ROLES from '../configs/constant/role.constant';
import { TASK_STATUS, TASK_TYPE } from '../configs/constant/task.constant';

class TaskAssignmentService {
    // only role COLLABORATOR and SETTLEMENT_COLLABORATOR can take task
    __canTakeTaskRoles = [ROLES.COLLABORATOR, ROLES.SETTLEMENT_COLLABORATOR];
    __canTakeTaskStatus = [TASK_STATUS.PENDING];

    // khi user nhận task thì task được giao cho user luôn và set trạng thái của task là IN_PROGRESS
    async takeTask(user, taskId) {
        const task = await taskRepository.findById(taskId);
        if (!task) {
            throw createHttpError.NotFound('Task not found');
        }

        await this.__validateAccessTask(user, task);
        return await taskRepository.update(taskId, {
            assignedTo: user._id,
            status: TASK_STATUS.IN_PROGRESS,
        });
    }

    async cancelTask(user, taskId) {
        const task = await taskRepository.findById(taskId);
        if (!task) {
            throw createHttpError.NotFound('Task not found');
        }

        if (user.id !== task.assignedTo) {
            throw createHttpError.Forbidden(
                'You have not permission to cancel task this task'
            );
        }

        if (!task.status !== TASK_STATUS.IN_PROGRESS) {
            throw createHttpError.BadRequest("Task can't be canceled");
        }

        return await taskRepository.update(taskId, {
            assignedTo: null,
            status: TASK_STATUS.PENDING,
        });
    }

    // Thêm method mới để kiểm tra task đang thực hiện
    async __checkUserHasInProgressTask(userId) {
        const inProgressTask = await taskRepository.findOne({
            assignedTo: userId,
            status: TASK_STATUS.IN_PROGRESS,
        });
        return inProgressTask !== null;
    }

    // kiểm tra task có thể được nhận hay không
    async __validateAccessTask(user, task) {
        //check roles
        if (!this.__canTakeTaskRoles.includes(user.role)) {
            throw createHttpError.Forbidden(
                'You have not permission to take task this task'
            );
        }

        if (!this.__canTakeTaskStatus.includes(task.status)) {
            throw createHttpError.BadRequest("Task can't be taken");
        }

        // Kiểm tra xem user đã có task đang thực hiện chưa
        const hasInProgressTask = await this.__checkUserHasInProgressTask(
            user._id
        );
        if (hasInProgressTask) {
            throw createHttpError.BadRequest(
                'You already have a task in progress. Please complete it first.'
            );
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
}
export default new TaskAssignmentService();
