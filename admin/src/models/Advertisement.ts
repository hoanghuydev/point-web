import { ActiveModel } from "./base/ActiveModel";

export interface Advertisement extends ActiveModel {
    title: string;
    content: string;
    imageUrl?: string;
  }