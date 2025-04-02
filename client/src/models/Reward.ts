import { ActiveModel } from "./base/ActiveModel";
import { RewardType } from '@models/enums.ts';

export interface Reward extends ActiveModel {
    name: string
    description: string;
    points: number;
    stock: number;
    imageUrl: string;
    imageId: string;
    isActive: boolean;
    type: RewardType
    deletedAt: Date | null;
  }


