import { TaskStatus, TaskType } from '@/models';
import { Tag } from 'antd';
import React from 'react';

interface TaskTypeTagProps {
  type: TaskType;
}

const TaskTypeTag: React.FC<TaskTypeTagProps> = ({ type }) => {
  const typeConfig = {
    [TaskType.NORMAL]: { color: 'blue', text: 'Thông thường' },
    [TaskType.SETTLEMENT]: { color: 'green', text: 'Đáo rút' },
  };

  const config = typeConfig[type];

  return <Tag color={config.color}>{config.text}</Tag>;
};

export default TaskTypeTag;
