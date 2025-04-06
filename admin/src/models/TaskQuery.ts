import { TaskStatus, TaskType } from './enums';

export default interface TaskQuery {
  status: TaskStatus[];
  assignedTo: string[];
  createdBy: string[];
  type: TaskType[];
  points: number;
}
