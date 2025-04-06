export interface AbstractModel {
  _id: string;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  deletedAt?: string;
}
