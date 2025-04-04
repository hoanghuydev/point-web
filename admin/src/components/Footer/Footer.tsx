import React from 'react';
import { Layout, Space, Typography, Divider } from 'antd';
import { GithubOutlined, HeartOutlined } from '@ant-design/icons';

const { Footer: AntFooter } = Layout;
const { Text, Link } = Typography;

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="bg-white p-6 text-center border-t border-gray-100">
      <Space direction="vertical" size="small">
        <Text type="secondary">
          <Space className="flex flex-col sm:flex-row">
            <HeartOutlined /> Copyright © {currentYear} Hoang Huy. All rights
            reserved.
          </Space>
        </Text>
      </Space>
    </div>
  );
};

export default Footer;
