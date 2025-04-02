import Page from '@models/Page.ts';
import { Task } from '@/models';
import { axiosToken } from '@/axios.ts';
import AbstractResponse from '@models/responses/AbstractResponseModel.ts';

class TaskService {

  async findTasks(limit: number, page: number, assigned: boolean): Promise<Page<Task>> {
    const res = await axiosToken.get<AbstractResponse<Task[]>>('/task', {
      params: {
        page,
        limit,
        assigned,
      },
    });
    const data = res.data;
    return {
      page,
      limit,
      data: data.data,
      totalItems: data.paging ? data.paging.total_items : 1 ,
      totalPages: data.paging ? data.paging.total_pages : 1 ,

    };
  }
}

export default new TaskService();