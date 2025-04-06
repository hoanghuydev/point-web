import { TaskStatus } from '@/models/enums';
import { Task } from '@/models';
import React from 'react';
import { Button, Popconfirm, Space, Tooltip } from 'antd';
import {
  EditOutlined,
  DeleteOutlined,
  CheckOutlined,
  CloseOutlined,
} from '@ant-design/icons';
const TaskAction = ({
  task,
  onEditTask,
  onDeleteTask,
  onApproveTask,
  onRejectTask,
}: {
  task: Task;
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onApproveTask: (taskId: string) => void;
  onRejectTask: (taskId: string) => void;
}) => {
  return (
    <Space
      size="small"
      className="flex flex-row flex-wrap justify-center gap-1"
    >
      {task.status === TaskStatus.SUBMITTED && (
        <>
          <Tooltip title="Phê duyệt">
            <Button
              type="primary"
              size="small"
              icon={<CheckOutlined />}
              onClick={() => onApproveTask(task._id)}
            />
          </Tooltip>
          <Tooltip title="Từ chối">
            <Button
              type="primary"
              danger
              size="small"
              icon={<CloseOutlined />}
              onClick={() => onRejectTask(task._id)}
            />
          </Tooltip>
        </>
      )}
      {task.status !== TaskStatus.COMPLETED && (
        <Tooltip title="Chỉnh sửa">
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => onEditTask(task)}
          />
        </Tooltip>
      )}
      <Popconfirm
        title="Bạn có chắc chắn muốn xóa công việc này?"
        onConfirm={() => onDeleteTask(task._id)}
        okText="Có"
        cancelText="Không"
      >
        <Tooltip title="Xóa">
          <Button
            type="primary"
            danger
            size="small"
            icon={<DeleteOutlined />}
          />
        </Tooltip>
      </Popconfirm>
    </Space>
  );
};

export default TaskAction;
