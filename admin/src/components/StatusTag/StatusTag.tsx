import React from 'react';
import { Tag } from 'antd';

interface StatusTagProps {
  isActive: boolean;
}

const StatusTag: React.FC<StatusTagProps> = ({ isActive }) => {
  return (
    <Tag color={isActive ? 'green' : 'red'}>
      {isActive ? 'Hoạt động' : 'Không hoạt động'}
    </Tag>
  );
};

export default StatusTag;
