import React from 'react';
import AdCard from './AdCard';
import { Col } from 'antd';
import { Advertisement } from '@/models/Advertisement';

interface BonusRightContainerProps {
  sampleAds: Advertisement[];
}

const BonusRightContainer = ({ sampleAds }: BonusRightContainerProps) => {
  return (
    <Col xs={0} xl={6}>
      <div className="space-y-4 sticky top-4 flex flex-col gap-4">
        {sampleAds.slice(0, 5).map((ad) => (
          <AdCard key={`side-${ad._id}`} ad={ad} />
        ))}
      </div>
    </Col>
  );
};

export default BonusRightContainer;
