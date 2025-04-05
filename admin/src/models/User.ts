import { AbstractModel } from './base/AbstractModel';
import { UserRole, UserStatus } from './enums';

export interface User extends AbstractModel {
  username: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  points: number;
  verified: boolean;
  fullName: string;
  phone: string;
  lastLogin: string | null;
  createdAt: string;
  updatedAt: string;
  address?: string;
  zalo?: string;
  facebook?: string;
  tiktok?: string;
  shopee?: string;
  telegram?: string;
  viber?: string;
}
