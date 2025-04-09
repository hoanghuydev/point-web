import { TaskStatus } from '@/models';
import { Tag } from 'antd';
import React from 'react';

interface TaskStatusTagProps {
  status: TaskStatus;
}

const TaskStatusTag: React.FC<TaskStatusTagProps> = ({ status }) => {
  const statusConfig = {
    [TaskStatus.PENDING]: { color: 'default', text: 'Đang chờ' },
    [TaskStatus.IN_PROGRESS]: { color: 'processing', text: 'Đang xử lý' },
    [TaskStatus.COMPLETED]: { color: 'success', text: 'Đã hoàn thành' },
    [TaskStatus.CANCELLED]: { color: 'error', text: 'Đã hủy' },
    [TaskStatus.SUBMITTED]: { color: 'warning', text: 'Đang chờ duyệt' },
    [TaskStatus.REJECTED]: { color: 'red', text: 'Bị từ chối' },
    [TaskStatus.APPROVED]: { color: 'green', text: 'Đã phê duyệt' },
  };
  const isValidStatus = status && Object.values(TaskStatus).includes(status);
  const config = isValidStatus
    ? statusConfig[status]
    : { color: 'default', text: 'Không xác định' };

  return <Tag color={config.color}>{config.text}</Tag>;
};

export default TaskStatusTag;
