import { UserRole, UserStatus } from './enums';

export default interface UserQuery {
  role: UserRole[];
  status: UserStatus[];
  points: number;
  username: string;
  email: string;
  fullName: string;
}
