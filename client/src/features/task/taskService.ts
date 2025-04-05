import Page from '@models/Page.ts';
import { Task } from '@/models';
import { axiosToken } from '@/axios.ts';
import AbstractResponse from '@models/responses/AbstractResponseModel.ts';

class TaskService {
  async findTasks(
    limit: number,
    page: number,
    assigned: boolean
  ): Promise<AbstractResponse<Task[]> & { paging: Page }> {
    const res = await axiosToken.get<
      AbstractResponse<Task[]> & { paging: Page }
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
