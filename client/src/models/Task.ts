import { AbstractModel } from './base/AbstractModel';
import { TaskStatus, TaskType } from './enums';
import { User } from './User';

export interface Task extends AbstractModel {
  title: string,
  description: string,
  type: TaskType,
  points: number,
  status: TaskStatus,
  assignedTo: string | User | null,
  createdBy: string | User,
  completionDetails?: string,
  completionDate?: string,
  task?: AnyObject
}
