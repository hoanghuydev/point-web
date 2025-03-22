import { AbstractModel } from './base/AbstractModel';
import { TransactionType } from './enums';
import { Reward } from './Reward';
import { Task } from './Task';
import { User } from './User';

export interface Transaction extends AbstractModel {
  user: string | User;
  type: TransactionType;
  points: number;
  details?: string;
  relatedTask?: string | Task;
  relatedReward?: string | Reward;
}
