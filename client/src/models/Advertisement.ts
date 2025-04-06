import { ActiveModel } from "./base/ActiveModel";

export interface Advertisement extends ActiveModel {
    title: string; // Tiêu đề quảng cáo, bắt buộc
    content: string; // Nội dung quảng cáo, bắt buộc
    imageUrl: string; // URL hình ảnh quảng cáo, bắt buộc
    imageId: string; // ID hình ảnh (để quản lý), bắt buộc
    url?: string; // URL liên kết đến quảng cáo, không bắt buộc
    priority?: number; // Mức độ ưu tiên, không bắt buộc (mặc định là 10)
    createdBy: string;
  }