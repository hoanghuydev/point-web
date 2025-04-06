import { axiosToken } from '@/axios';
import { Page } from '@/models/Page';
import AbstractResponse from '@/models/responses/AbstractResponseModel';
import { Task } from '@/models/Task';
import TaskQuery from '@/models/TaskQuery';
const routePath = '/task-review';
const TaskReviewService = {
  async getTasksReview(query?: Partial<TaskQuery>) {
    const res = await axiosToken.get<AbstractResponse<Page<Task>>>(
      `${routePath}`,
      { params: query }
    );
    return res.data;
  },
};

export default TaskReviewService;
