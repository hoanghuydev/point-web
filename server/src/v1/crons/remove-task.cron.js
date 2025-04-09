import { TASK_STATUS } from '../configs/constant/task.constant';
import taskRepository from '../repositories/task.repository';

const removeTask = async () => {
    const oneDayAgo = new Date(Date.now() - 1000 * 60 * 60 * 24);
    await taskRepository.deleteMany({
        createdAt: { $lt: oneDayAgo },
        status: TASK_STATUS.PENDING,
        assignedTo: { $exists: false },
    });
};
export default removeTask;
