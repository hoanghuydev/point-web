import { AbstractModel } from './base/AbstractModel';
import { RewardType, TransactionStatus, TransactionType } from './enums';


export interface Transaction extends AbstractModel {
  userId: string; 
  type: TransactionType; 
  points: number; 
  status: TransactionStatus; 
  code: string;
  reward?: {
      _id: string;
      name: string;
      points: number;
      type: RewardType;
  };
  rewardId?: string;
}

