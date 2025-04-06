import { UserStatus } from '@/models';
import { Tag } from 'antd';
import React from 'react';

interface UserStatusTagProps {
  status: UserStatus;
}

const UserStatusTag: React.FC<UserStatusTagProps> = ({ status }) => {
  const statusConfig = {
    [UserStatus.ACTIVE]: { color: 'success', text: 'Kích hoạt' },
    [UserStatus.INACTIVE]: { color: 'warning', text: 'Chưa kích hoạt' },
    [UserStatus.BANNED]: { color: 'error', text: 'Khóa' },
  };

  // Check if the status exists in our config
  const isValidStatus = status && Object.values(UserStatus).includes(status);
  const config = isValidStatus
    ? statusConfig[status]
    : { color: 'default', text: 'Không xác định' };

  return <Tag color={config.color}>{config.text}</Tag>;
};

export default UserStatusTag;
