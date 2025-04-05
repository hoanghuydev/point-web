import { UserRole } from '@/models';
import { Tag } from 'antd';
import React from 'react';

interface UserRoleTagProps {
  role: UserRole;
}

const UserRoleTag: React.FC<UserRoleTagProps> = ({ role }) => {
  const roleConfig = {
    [UserRole.ADMIN]: { color: 'processing', text: 'Admin' },
    [UserRole.COLLABORATOR]: { color: 'default', text: 'Thành viên' },
    [UserRole.SETTLEMENT_COLLABORATOR]: {
      color: 'magenta',
      text: 'Thành viên đáo rút',
    },
    [UserRole.SETTLEMENT_AGENT]: {
      color: 'success',
      text: 'Người đại lý đáo rút',
    },
    [UserRole.POINT_AGENT]: { color: 'cyan', text: 'Người đại lý điểm' },
  };

  const config = roleConfig[role];

  return <Tag color={config.color}>{config.text}</Tag>;
};

export default UserRoleTag;
