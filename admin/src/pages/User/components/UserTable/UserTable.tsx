import React from 'react';
import { Table, Button, Space, Popconfirm, Tooltip } from 'antd';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import { User, UserRole, UserStatus } from '@/models';
import UserRoleTag from '@/components/UserRoleTag/UserRoleTag';
import UserStatusTag from '@/components/UserStatusTag/UserStatusTag';
import { formatDate } from '@/utils/dateUtils';
import { useResponsive } from '@/components/ResponsiveWrapper/ResponsiveWrapper';
import type { ColumnsType } from 'antd/es/table';

interface UserTableProps {
  users: User[];
  paging: {
    current_page: number;
    total_items: number;
    total_pages: number;
    items_per_page: number;
  };
  loading: boolean;
  onPageChange: (page: number, pageSize: number) => void;
  onEditUser: (user: User) => void;
  onDeleteUser: (userId: string) => void;
  onViewUser: (userId: string) => void;
}

// Extracted action buttons to a separate component
const ActionButtons: React.FC<{
  record: User;
  onView: (userId: string) => void;
  onEdit: (user: User) => void;
  onDelete: (userId: string) => void;
  size?: 'small' | 'middle' | 'large';
}> = ({ record, onView, onEdit, onDelete, size = 'small' }) => (
  <Space size={size === 'small' ? 'small' : 'middle'}>
    <Button
      icon={<EyeOutlined />}
      size={size}
      onClick={() => onView(record._id)}
    />
    <Button
      icon={<EditOutlined />}
      size={size}
      onClick={() => onEdit(record)}
    />
    <Popconfirm
      title="Bạn có chắc chắn muốn xóa người dùng này?"
      onConfirm={() => onDelete(record._id)}
      okText="Có"
      cancelText="Không"
      placement="left"
    >
      <Button icon={<DeleteOutlined />} size={size} danger />
    </Popconfirm>
  </Space>
);

const UserTable: React.FC<UserTableProps> = ({
  users,
  paging,
  loading,
  onPageChange,
  onEditUser,
  onDeleteUser,
  onViewUser,
}) => {
  const { isMobile } = useResponsive();

  const mobileColumns = [
    {
      title: 'Thông tin người dùng',
      key: 'info',
      render: (record: User) => (
        <div className="flex flex-col">
          <div className="font-bold">{record.fullName || 'N/A'}</div>
          <div className="text-sm text-gray-500">{record.email}</div>
          <div className="text-sm text-gray-500">
            Điện thoại: {record.phone || 'N/A'}
          </div>
          <div className="flex flex-wrap gap-1 mt-1">
            <UserRoleTag role={record.role} />
            <UserStatusTag status={record.status} />
          </div>
        </div>
      ),
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 110,
      render: (_: any, record: User) => (
        <ActionButtons
          record={record}
          onView={onViewUser}
          onEdit={onEditUser}
          onDelete={onDeleteUser}
          size="small"
        />
      ),
    },
  ];

  const desktopColumns: ColumnsType<User> = [
    {
      title: 'Họ tên',
      dataIndex: 'fullName',
      key: 'fullName',
      width: 150,
      ellipsis: {
        showTitle: false,
      },
      render: (text: string) => (
        <Tooltip placement="topLeft" title={text || 'N/A'}>
          <span>{text || 'N/A'}</span>
        </Tooltip>
      ),
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      width: 180,
      ellipsis: {
        showTitle: false,
      },
      render: (text: string) => (
        <Tooltip placement="topLeft" title={text}>
          <span>{text}</span>
        </Tooltip>
      ),
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'phoneNumber',
      key: 'phoneNumber',
      width: 120,
      render: (text: string) => text || 'N/A',
    },
    {
      title: 'Vai trò',
      dataIndex: 'role',
      key: 'role',
      width: 150,
      render: (role: UserRole) => <UserRoleTag role={role} />,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: UserStatus) => <UserStatusTag status={status} />,
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 130,
      render: (date: string) => <span>{formatDate(date)}</span>,
    },
    {
      title: 'Thao tác',
      key: 'action',
      fixed: 'right' as const,
      width: 120,
      render: (_: any, record: User) => (
        <ActionButtons
          record={record}
          onView={onViewUser}
          onEdit={onEditUser}
          onDelete={onDeleteUser}
        />
      ),
    },
  ];

  return (
    <div className="overflow-hidden">
      <Table
        rowKey="_id"
        columns={isMobile ? mobileColumns : desktopColumns}
        dataSource={users}
        loading={loading}
        pagination={{
          current: paging.current_page,
          pageSize: paging.items_per_page,
          total: paging.total_items,
          onChange: onPageChange,
          responsive: true,
          size: isMobile ? 'small' : 'default',
          showSizeChanger: false, // Ẩn chọn pageSize mặc định của Table vì đã có Select riêng
        }}
        size={isMobile ? 'small' : 'middle'}
        scroll={isMobile ? undefined : { x: 1050 }}
        className="user-table"
        style={{ overflowX: 'auto' }}
      />
    </div>
  );
};

export default UserTable;
