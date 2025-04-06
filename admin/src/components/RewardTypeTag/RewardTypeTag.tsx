import React from 'react';
import { Tag } from 'antd';
import { RewardType } from '@/models/enums';

interface RewardTypeTagProps {
  type: RewardType;
}

const RewardTypeTag: React.FC<RewardTypeTagProps> = ({ type }) => {
  const getRewardTypeColor = (type: RewardType) => {
    switch (type) {
      case RewardType.VOUCHER:
        return 'blue';
      case RewardType.PHYSICAL:
        return 'green';
      case RewardType.DIGITAL:
        return 'purple';
      default:
        return 'default';
    }
  };

  return <Tag color={getRewardTypeColor(type)}>{type}</Tag>;
};

export default RewardTypeTag;
