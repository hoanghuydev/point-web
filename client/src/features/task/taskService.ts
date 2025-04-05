import { Task } from '@/models';
import { axiosToken } from '@/axios.ts';
import AbstractResponse from '@models/responses/AbstractResponseModel.ts';
import { Page } from '@models/Page.ts';

class TaskService {
  async findTasks(
    limit: number,
    page: number,
    assigned: boolean
  ): Promise<AbstractResponse<Page<Task>>> {
    const res = await axiosToken.get<
      AbstractResponse<Page<Task>>
    >('/task', {
      params: {
        page,
        limit,
        assigned,
      },
    });
    return res.data;
  }
}

export default new TaskService();
