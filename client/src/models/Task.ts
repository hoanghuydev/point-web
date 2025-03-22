import { AbstractModel } from './base/AbstractModel';
import { TaskStatus, TaskType } from './enums';
import { User } from './User';

export interface Task extends AbstractModel {
  title: string;
  description: string;
  type: TaskType;
  points: number;
  status: TaskStatus;
  assignedTo: string | User | null; // User ID or User object
  createdBy: string | User; // User ID or User object
  completionDetails?: string;
  completionDate?: string; // ISO date string
}
