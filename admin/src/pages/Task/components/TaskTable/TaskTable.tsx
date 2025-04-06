import React from 'react';
import { Table, Space, Button, Pagination, Popconfirm, Tag } from 'antd';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Task, TaskType, TaskStatus } from '@/models';
import moment from 'moment';
import TaskTypeTag from '@/components/TaskTypeTag/TaskTypeTag';
import TaskStatusTag from '@/components/TaskStatusTag/TaskStatusTag';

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
}

const TaskTable: React.FC<TaskTableProps> = ({
  tasks,
  paging,
  loading,
  onPageChange,
  onEditTask,
  onDeleteTask,
}) => {
  const columns = [
    {
      title: 'Tiêu đề',
      dataIndex: 'title',
      key: 'title',
      ellipsis: true,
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
        if (!assignedTo) return <Tag color="default">Unassigned</Tag>;
        return (
          assignedTo.fullName ||
          (typeof assignedTo === 'string' ? assignedTo : 'N/A')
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
      render: (_: any, record: Task) => (
        <Space size="middle">
          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={() => onEditTask(record)}
          />
          <Popconfirm
            title="Bạn có chắc chắn muốn xóa công việc này?"
            onConfirm={() => onDeleteTask(record._id)}
            okText="Có"
            cancelText="Không"
          >
            <Button type="primary" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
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
        scroll={{ x: 1100 }}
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
