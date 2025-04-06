import { ActiveModel } from './base/ActiveModel';
import { User } from './User';

export interface Advertisement extends ActiveModel {
  title: string;
  content?: string;
  imageUrl?: string;
  imageId?: string;
  url?: string;
  priority?: number;
  createdBy: string | User;
}
