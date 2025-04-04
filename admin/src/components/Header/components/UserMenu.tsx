import React from 'react';
import { Menu, Dropdown, Avatar, Space, theme } from 'antd';
import {
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
} from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/utils/constant';
import { User } from '@/models';

const { useToken } = theme;

interface UserMenuProps {
  user: User | null;
  onLogout: () => void;
  isDarkBackground?: boolean;
  isMobile?: boolean;
}

const UserMenu: React.FC<UserMenuProps> = ({
  user,
  onLogout,
  isDarkBackground = false,
  isMobile = false,
}) => {
  const { token } = useToken();

  if (!user) return null;

  const menuItems = (
    <Menu>
      <Menu.Item key="profile" icon={<UserOutlined />}>
        <Link to={ROUTES.PROFILE.url}>Trang cá nhân</Link>
      </Menu.Item>
      <Menu.Item key="settings" icon={<SettingOutlined />}>
        <Link to={ROUTES.SETTINGS.url}>Cài đặt</Link>
      </Menu.Item>
      <Menu.Divider />
      <Menu.Item key="logout" icon={<LogoutOutlined />} onClick={onLogout}>
        Đăng xuất
      </Menu.Item>
    </Menu>
  );

  return (
    <Dropdown
      overlay={menuItems}
      trigger={['click']}
      placement="bottomRight"
      className={isMobile ? 'hidden' : 'block'}
    >
      <Space className="cursor-pointer">
        <Avatar icon={<UserOutlined />} size="default" />
        <span
          className="ml-2 font-medium hidden md:inline"
          style={
            isDarkBackground ? { color: token.colorTextLightSolid } : undefined
          }
        >
          {user.fullName || user.username}
        </span>
      </Space>
    </Dropdown>
  );
};

export default UserMenu;
