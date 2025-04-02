import { axiosToken } from '@/axios.ts';
import AbstractResponse from '@models/responses/AbstractResponseModel.ts';
import { Task, TaskStatus, TaskType } from '@/models';
import Page from '@models/Page.ts';

class TaskAssignmentService {
  async takeTask(id: string): Promise<Task> {
    const res = await axiosToken.post<AbstractResponse<Task>>(
      '/task-assignment/' + id
    );
    console.log(res);
    return res.data.data;
  }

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
    const res = await axiosToken.get<AbstractResponse<Task[]>>(
      '/task-assignment',
      { params: { page, limit, sort, type, status } }
    );
    const data = res.data;
    return {
      page,
      limit,
      data: data.data,
      totalItems: data.paging ? data.paging.total_items : 1 ,
      totalPages: data.paging ? data.paging.total_pages : 1 ,
    };
  }

  async completeTask(id: string): Promise<Task> {
    const res = await axiosToken.post<AbstractResponse<Task>>(
      `/task-assignment/${id}/complete`
    );
    return res.data.data;
  }

  async cancelTask(id: string): Promise<Task> {
    const res = await axiosToken.post<AbstractResponse<Task>>(
      `/task-assignment/${id}/cancel`
    );
    return res.data.data;
  }
}

export default new TaskAssignmentService();
