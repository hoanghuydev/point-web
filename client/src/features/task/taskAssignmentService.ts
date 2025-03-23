import { axiosToken } from '@/axios.ts';
import AbstractResponse from '@models/responses/AbstractResponseModel.ts';
import { Task } from '@/models';

class TaskAssignmentService {
  async takeTask(id: string) : Promise<Task>{
    const res = await axiosToken.post<AbstractResponse<Task>>("/task-assignment/" + id);
    console.log(res);
    return res.data.data
  }

}


export default new TaskAssignmentService();