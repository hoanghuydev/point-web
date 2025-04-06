import React from 'react';
import { Button, Popconfirm, Space, Tooltip } from 'antd';
import { EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import { User } from '@/models';

interface UserActionButtonProps {
  user: User;
  onEditUser: (user: User) => void;
  onDeleteUser: (userId: string) => void;
  onViewUser: (userId: string) => void;
}

const UserActionButton: React.FC<UserActionButtonProps> = ({
  user,
  onEditUser,
  onDeleteUser,
  onViewUser,
}) => {
  return (
    <Space
      size="small"
      className="flex flex-row flex-wrap justify-center gap-1"
    >
      <Tooltip title="Xem chi tiết">
        <Button
          type="primary"
          icon={<EyeOutlined />}
          size="small"
          onClick={() => onViewUser(user._id)}
        />
      </Tooltip>

      <Tooltip title="Chỉnh sửa">
        <Button
          type="primary"
          icon={<EditOutlined />}
          size="small"
          onClick={() => onEditUser(user)}
        />
      </Tooltip>

      <Popconfirm
        title="Bạn có chắc chắn muốn xóa người dùng này?"
        onConfirm={() => onDeleteUser(user._id)}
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

export default UserActionButton;
