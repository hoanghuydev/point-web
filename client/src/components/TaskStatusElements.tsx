import { TaskStatus } from '@/models';
import { JSX } from 'react';
import { Tag } from 'antd';

export const statusMap: Record<TaskStatus, JSX.Element> = {
  PENDING: <Tag color="default">Đang chờ</Tag>,
  IN_PROGRESS: <Tag color="processing">Đang xử lý</Tag>,
  COMPLETED: <Tag color="success">Đã hoàn thành</Tag>,
  CANCELLED: <Tag color="error">Đã hủy</Tag>,
  SUBMITTED: <Tag color="warning">Đang chờ duyệt</Tag>,
  REJECTED: <Tag color="red">Bị từ chối</Tag>,
  APPROVED: <Tag color="green">Đã phê duyệt</Tag>,
};
