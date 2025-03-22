import { ActiveModel } from "./base/ActiveModel";

export interface Reward extends ActiveModel {
    name: string;
    description?: string;
    pointsRequired: number;
    stock: number;
    imageUrl?: string;
  }