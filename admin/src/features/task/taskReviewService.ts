import { axiosToken } from '@/axios';
const routePath = '/task-review';
const TaskReviewService = {
  async getTaskReview(taskId: string) {
    const res = await axiosToken.get(`${routePath}/${taskId}`);
    return res.data;
  },
};

export default TaskReviewService;
