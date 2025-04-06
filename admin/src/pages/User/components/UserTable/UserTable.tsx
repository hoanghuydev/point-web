import React, { useState } from 'react';
import { Table, Space, Button, Pagination, Popconfirm, message } from 'antd';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import { User, UserRole, UserStatus } from '@/models';
import UserRoleTag from '@/components/UserRoleTag/UserRoleTag';
import UserStatusTag from '@/components/UserStatusTag/UserStatusTag';
import moment from 'moment';
import UserActionButton from '../UserActionButton/UserActionButton';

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

const UserTable: React.FC<UserTableProps> = ({
  users,
  paging,
  loading,
  onPageChange,
  onEditUser,
  onDeleteUser,
  onViewUser,
}) => {
  const columns = [
    {
      title: 'Họ và tên',
      dataIndex: 'fullName',
      key: 'fullName',
      render: (fullName: string) => fullName || '-',
    },
    {
      title: 'Tên tài khoản',
      dataIndex: 'username',
      key: 'username',
      render: (username: string) => username || '-',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      render: (email: string) => email || '-',
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'phone',
      key: 'phone',
      render: (phone: string) => phone || '-',
    },
    {
      title: 'Vai trò',
      dataIndex: 'role',
      key: 'role',
      render: (role: UserRole) => <UserRoleTag role={role} />,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: UserStatus) => <UserStatusTag status={status} />,
    },
    {
      title: 'Điểm',
      dataIndex: 'points',
      key: 'points',
      render: (points: number) => points || '0',
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) => moment(date).format('DD/MM/YYYY HH:mm'),
    },
    {
      title: 'Ngày đăng nhập cuối',
      dataIndex: 'lastLogin',
      key: 'lastLogin',
      render: (date: string) =>
        date ? moment(date).format('DD/MM/YYYY HH:mm') : 'Không có',
    },
    {
      title: 'Hành động',
      key: 'actions',
      fixed: 'right' as const,
      width: 160,
      render: (_: any, record: User) => (
        <UserActionButton
          user={record}
          onEditUser={onEditUser}
          onDeleteUser={onDeleteUser}
          onViewUser={onViewUser}
        />
      ),
    },
  ];

  return (
    <div>
      <Table
        columns={columns}
        dataSource={users.map((user) => ({ ...user, key: user._id }))}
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

export default UserTable;
