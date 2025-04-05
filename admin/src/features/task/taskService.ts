import { Task } from '@/models';
import { axiosToken } from '@/axios.ts';
import AbstractResponse from '@models/responses/AbstractResponseModel.ts';
import { Page } from '@models/Page.ts';

const routePath = '/task';

const TaskService = {
  async findTasks(
    limit: number,
    page: number,
    assigned: boolean
  ): Promise<AbstractResponse<Page<Task>>> {
    const res = await axiosToken.get<AbstractResponse<Page<Task>>>(routePath, {
      params: {
        page,
        limit,
        assigned,
      },
    });
    return res.data;
  },
  async findMyTasks(
    limit: number,
    page: number
  ): Promise<AbstractResponse<Page<Task>>> {
    const res = await axiosToken.get<AbstractResponse<Page<Task>>>(
      `${routePath}/me`,
      {
        params: {
          page,
          limit,
        },
      }
    );
    return res.data;
  },
  async createTask(task: Partial<Task>): Promise<AbstractResponse<Task>> {
    const res = await axiosToken.post<AbstractResponse<Task>>(
      `${routePath}`,
      task
    );
    return res.data;
  },
  async getTask(taskId: string): Promise<AbstractResponse<Task>> {
    const res = await axiosToken.get<AbstractResponse<Task>>(
      `${routePath}/${taskId}`
    );
    return res.data;
  },
  async updateTask(
    taskId: string,
    task: Partial<Task>
  ): Promise<AbstractResponse<Task>> {
    const res = await axiosToken.put<AbstractResponse<Task>>(
      `${routePath}/${taskId}`,
      task
    );
    return res.data;
  },
  async deleteTask(taskId: string): Promise<AbstractResponse<Task>> {
    const res = await axiosToken.delete<AbstractResponse<Task>>(
      `${routePath}/${taskId}`
    );
    return res.data;
  },
};
export default TaskService;
