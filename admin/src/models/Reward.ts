import { ActiveModel } from './base/ActiveModel';
import { RewardType } from './enums';
import { User } from './User';

export interface Reward extends ActiveModel {
  name: string;
  description?: string;
  points: number;
  stock: number;
  imageUrl?: string;
  imageId?: string;
  type: RewardType;
  isActive: boolean;
  createdBy: string | User;
  codes?: string[];
}
