import React from 'react';
import { Card, Button } from 'antd';
import { Reward } from '@/models/Reward';

interface RewardCardProps {
  reward: Reward;
  onExchangeReward: (rewardId: string) => void;
}



const RewardCard: React.FC<RewardCardProps> = ({ reward, onExchangeReward }) => {
  return (
    <Card
      hoverable
      cover={
        <img
          alt={reward.name}
          src={reward.imageUrl || 'https://placehold.co/300x200'}
          className="h-[200px] object-cover"
        />
      }
      className="h-full"
    >
      <div className="flex flex-col h-full">
        <h3 className="text-lg font-semibold mb-2">{reward.name}</h3>
        <p className="text-gray-500 mb-4 flex-1">{reward.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-[#291D4C] font-bold">
            {reward.points} điểm
          </span>
          <span className="text-gray-500">Còn {reward.stock} phần</span>
        </div>
        <Button
          type="primary"
          className="mt-4 w-full bg-[#291D4C]"
          disabled={reward.stock === 0}
          onClick={() => onExchangeReward(reward._id)}
        >
          Đổi quà
        </Button>
      </div>
    </Card>
  );
};

export default RewardCard;
