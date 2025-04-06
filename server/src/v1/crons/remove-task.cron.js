import { TASK_STATUS } from '../configs/constant/task.constant';
import taskRepository from '../repositories/task.repository';

const removeTask = async () => {
    console.log('removeTask cron job started');
    const oneDayAgo = new Date(Date.now() - 1000 * 60 * 60 * 24);
    await taskRepository.deleteMany({
        createdAt: { $lt: oneDayAgo },
        status: TASK_STATUS.PENDING,
        assignedTo: { $exists: false },
    });
    console.log('removeTask cron job finished');
};
export default removeTask;
