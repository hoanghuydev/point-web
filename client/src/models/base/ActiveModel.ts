import { AbstractModel } from './AbstractModel';
import { User } from '../User';

export interface ActiveModel extends AbstractModel {
  isActive: boolean;
  createdBy: string | User;
}
