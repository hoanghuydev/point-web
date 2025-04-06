import React from 'react';
import { Table, Tooltip, Pagination, Tag } from 'antd';
import { Task, TaskType, TaskStatus } from '@/models';
import moment from 'moment';
import TaskTypeTag from '@/components/TaskTypeTag/TaskTypeTag';
import TaskStatusTag from '@/components/TaskStatusTag/TaskStatusTag';
import TaskAction from '../TaskAction/TaskAction';

interface TaskTableProps {
  tasks: Task[];
  paging: {
    current_page: number;
    total_items: number;
    total_pages: number;
    items_per_page: number;
  };
  loading: boolean;
  onPageChange: (page: number, pageSize: number) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onApproveTask: (taskId: string) => void;
  onRejectTask: (taskId: string) => void;
  onViewUser: (userId: string) => void;
}

const TaskTable: React.FC<TaskTableProps> = ({
  tasks,
  paging,
  loading,
  onPageChange,
  onEditTask,
  onDeleteTask,
  onApproveTask,
  onRejectTask,
  onViewUser,
}) => {
  const columns = [
    {
      title: 'Tiêu đề',
      dataIndex: 'title',
      key: 'title',
      ellipsis: true,
      render: (title: string) => (
        <Tooltip title={title}>
          <span>{title}</span>
        </Tooltip>
      ),
    },
    {
      title: 'Loại công việc',
      dataIndex: 'type',
      key: 'type',
      render: (type: TaskType) => <TaskTypeTag type={type} />,
    },
    {
      title: 'Điểm',
      dataIndex: 'points',
      key: 'points',
      render: (points: number) => <Tag color="blue">{points}</Tag>,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: TaskStatus) => <TaskStatusTag status={status} />,
    },
    {
      title: 'Giao cho',
      dataIndex: 'assignedTo',
      key: 'assignedTo',
      render: (assignedTo: any) => {
        if (!assignedTo) return <Tag color="default">Chưa có người nhận</Tag>;
        return (
          assignedTo.fullName && (
            <Tag
              color="gold"
              className="hover:cursor-pointer"
              onClick={() => onViewUser(assignedTo._id)}
            >
              <span>{assignedTo.fullName}</span>
            </Tag>
          )
        );
      },
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) => moment(date).format('DD/MM/YYYY HH:mm'),
    },
    {
      title: 'Hoàn thành',
      dataIndex: 'completionDate',
      key: 'completionDate',
      render: (date: string) =>
        date ? moment(date).format('DD/MM/YYYY HH:mm') : 'Chưa hoàn thành',
    },
    {
      title: 'Thao tác',
      key: 'actions',
      fixed: 'right' as const,
      width: 100,
      render: (_: any, record: Task) => (
        <TaskAction
          task={record}
          onEditTask={onEditTask}
          onDeleteTask={onDeleteTask}
          onApproveTask={onApproveTask}
          onRejectTask={onRejectTask}
        />
      ),
    },
  ];

  return (
    <div>
      <Table
        columns={columns}
        dataSource={tasks.map((task) => ({ ...task, key: task._id }))}
        pagination={false}
        loading={loading}
        scroll={{ x: 1200 }}
      />
      <div className="flex justify-end mt-4">
        <Pagination
          current={paging.current_page}
          total={paging.total_items}
          pageSize={paging.items_per_page}
          onChange={onPageChange}
          showSizeChanger={false}
        />
      </div>
    </div>
  );
};

export default TaskTable;
