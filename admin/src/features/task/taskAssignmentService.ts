import { axiosToken } from '@/axios.ts';
import AbstractResponse from '@models/responses/AbstractResponseModel.ts';
import { Task, TaskStatus, TaskType } from '@/models';
import { Page } from '@models/Page.ts';

const TaskAssignmentService = {
  async takeTask(id: string): Promise<Task> {
    const res = await axiosToken.post<AbstractResponse<Task>>(
      '/task-assignment/' + id
    );
    console.log(res);
    return res.data.data;
  },
  async getTookTasks({
    page,
    limit,
    sort,
    type,
    status,
  }: {
    page: number;
    limit: number;
    sort?: string;
    type?: TaskType;
    status?: TaskStatus;
  }): Promise<Page<Task>> {
    const res = await axiosToken.get<AbstractResponse<Page<Task>>>(
      '/task-assignment',
      { params: { page, limit, sort, type, status } }
    );
    return res.data.data;
  },

  async completeTask(id: string): Promise<Task> {
    const res = await axiosToken.post<AbstractResponse<Task>>(
      `/task-assignment/${id}/complete`
    );
    return res.data.data;
  },

  async cancelTask(id: string): Promise<Task> {
    const res = await axiosToken.post<AbstractResponse<Task>>(
      `/task-assignment/${id}/cancel`
    );
    return res.data.data;
  },
};

export default TaskAssignmentService;
