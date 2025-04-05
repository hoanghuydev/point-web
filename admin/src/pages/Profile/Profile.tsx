import React, { useEffect, useState } from 'react';
import { Card, Tabs, Spin } from 'antd';
import { useSelector } from 'react-redux';
import { authStateSelector } from '@/redux/selector';
import UserInfoPanel from './components/UserInfoPanel';
import AccountSecurityPanel from './components/AccountSecurityPanel';
import { toast } from 'react-toastify';

const Profile: React.FC = () => {
  const { me } = useSelector(authStateSelector);
  const [loading, setLoading] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleUpdateSuccess = () => {
    toast.success('Thông tin đã được cập nhật thành công!');
    setRefreshKey((prev) => prev + 1);
  };

  const items = [
    {
      key: '1',
      label: 'Thông tin cá nhân',
      children: (
        <UserInfoPanel user={me} onUpdateSuccess={handleUpdateSuccess} />
      ),
    },
    {
      key: '2',
      label: 'Bảo mật tài khoản',
      children: <AccountSecurityPanel />,
    },
  ];

  if (!me) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center w-full">
      <Card title="Hồ sơ cá nhân" className="max-w-4xl w-full m-auto shadow-md">
        <Tabs defaultActiveKey="1" items={items} />
      </Card>
    </div>
  );
};

export default Profile;
