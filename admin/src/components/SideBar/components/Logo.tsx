import React from 'react';
import { Link } from 'react-router-dom';
import { AppstoreOutlined } from '@ant-design/icons';
import { Typography, Button } from 'antd';

interface LogoProps {
  collapsed: boolean;
  isMobile?: boolean;
  onToggleCollapse?: () => void;
}

const Logo: React.FC<LogoProps> = ({
  collapsed,
  isMobile = false,
  onToggleCollapse,
}) => {
  return (
    <div className="logo flex items-center justify-center h-16 border-b border-gray-100">
      <Link to="/" className="flex items-center">
        <AppstoreOutlined className="text-primary text-2xl" />
        {(!collapsed || isMobile) && (
          <span className="text-lg font-semibold ml-2 text-primary">
            Credit Admin
          </span>
        )}
      </Link>
    </div>
  );
};

export default Logo;
