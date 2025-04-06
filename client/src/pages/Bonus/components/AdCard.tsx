import React from 'react';
import { Card } from 'antd';
import { Advertisement } from '@/models/Advertisement';

interface AdCardProps {
  ad: Advertisement;
}

const AdCard: React.FC<AdCardProps> = ({ ad }) => {
  return (
    <Card
      hoverable
      onClick={() => {
        console.log(ad.url);
        window.open(ad.url, '_blank');
      }}
      cover={
        <img
          alt={ad.title}
          src={ad.imageUrl || 'https://placehold.co/400x150'}
          className="h-[150px] object-cover"
        />
      }
      className="h-full"
    >
      <h4 className="text-base font-medium">{ad.title}</h4>
      <p className="text-gray-500 text-sm mt-2">{ad.content}</p>
    </Card>
  );
};

export default AdCard;
