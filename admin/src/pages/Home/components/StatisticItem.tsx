import { Statistic } from 'antd';
import { Card } from 'antd';
import { Col } from 'antd';
import React from 'react';

interface StatisticItemProps {
  title: string;
  value: number;
  prefix: React.ReactNode;
}

const StatisticItem = ({ title, value, prefix }: StatisticItemProps) => {
  return (
    <Col xs={24} sm={12} md={6}>
      <Card hoverable>
        <Statistic
          title={title}
          value={value}
          prefix={prefix}
          valueStyle={{ color: '#eb2f96' }}
        />
      </Card>
    </Col>
  );
};

export default StatisticItem;
