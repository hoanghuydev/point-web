import React from 'react';
import { Avatar, Dropdown, Typography } from 'antd';
import { UserOutlined, LogoutOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '@/redux/hook';
import { logout } from '@/features/auth/authSlice';
import { ROUTES } from '@/utils/constant';
import { User } from '@/models';

const { Text } = Typography;

interface UserProfileDropdownProps {
  user: User | null;
  collapsed: boolean;
  isMobile?: boolean;
  onClose?: () => void;
}

const UserProfileDropdown: React.FC<UserProfileDropdownProps> = ({
  user,
  collapsed,
  isMobile = false,
  onClose = () => {},
}) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const handleLogout = () => {
    dispatch(logout());
    navigate(ROUTES.LOGIN.url);
    if (isMobile) {
      onClose();
    }
  };

  const handleMenuClick = (key: string) => {
    if (key === 'logout') {
      handleLogout();
    }
  };

  const items = [
    {
      key: ROUTES.PROFILE.url,
      label: ROUTES.PROFILE.name,
      icon: <UserOutlined />,
      onClick: () => navigate(ROUTES.PROFILE.url),
    },
    {
      key: ROUTES.LOGOUT.url,
      label: ROUTES.LOGOUT.name,
      icon: <LogoutOutlined />,
      onClick: () => handleMenuClick('logout'),
    },
  ];

  return (
    <div className="p-3 flex items-center justify-center flex md:hidden">
      <Dropdown menu={{ items }} placement="bottomRight">
        <div
          className="cursor-pointer flex items-center"
          style={
            collapsed
              ? { justifyContent: 'center' }
              : { justifyContent: 'flex-start' }
          }
        >
          <Avatar
            size={40}
            icon={<UserOutlined />}
            style={{ backgroundColor: '#1890ff' }}
          />
          {!collapsed && (
            <div className="ml-2">
              <Text strong>{user?.fullName || 'Admin'}</Text>
              <br />
              <Text type="secondary" style={{ fontSize: '12px' }}>
                {user?.role || 'Admin'}
              </Text>
            </div>
          )}
        </div>
      </Dropdown>
    </div>
  );
};

export default UserProfileDropdown;
