import { TaskType } from '@/models';
import { JSX } from 'react';

export  const taskTypeMap: Record<TaskType, JSX.Element> = {
  [TaskType.NORMAL]: <span>Thường</span>,
  [TaskType.SETTLEMENT]: <span>Đại Lý</span>

};