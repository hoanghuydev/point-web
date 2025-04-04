import React, { useState, useEffect } from 'react';
import {
  Layout,
  Menu,
  Drawer,
  Avatar,
  Typography,
  Button,
  Divider,
} from 'antd';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  HomeOutlined,
  TeamOutlined,
  SettingOutlined,
  GiftOutlined,
  FileTextOutlined,
  AppstoreOutlined,
  PictureOutlined,
  LogoutOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { ROUTES } from '@/utils/constant';
import { useSelector } from 'react-redux';
import { authStateSelector } from '@/redux/selector';
import { User, UserRole } from '@/models';
import { useAppDispatch } from '@/redux/hook';
import { logout } from '@/features/auth/authSlice';
import UserProfile from './components/UserProfile';
const { Sider } = Layout;

interface SidebarProps {
  collapsed: boolean;
  visible?: boolean;
  onClose?: () => void;
  isMobile?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  visible = false,
  onClose = () => {},
  isMobile = false,
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  // const { me } = useSelector(authStateSelector);
  const me: User = {
    username: 'Hoang Huy',
    email: 'huy@gmail.com',
    role: UserRole.ADMIN,
    points: 100,
    verified: true,
    _id: '123',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  const [selectedKeys, setSelectedKeys] = useState<string[]>([ROUTES.HOME.url]);

  useEffect(() => {
    const path = location.pathname;
    const selectedKey = Object.values(ROUTES).find(
      (route) =>
        path === route.url || (route.url !== '/' && path.startsWith(route.url))
    );

    if (selectedKey) {
      setSelectedKeys([selectedKey.url]);
    }
  }, [location.pathname]);

  const handleLogout = () => {
    dispatch(logout());
    navigate(ROUTES.LOGIN.url);
    if (isMobile) {
      onClose();
    }
  };

  // Define menu items based on user role
  const getMenuItems = () => {
    const items: {
      key: string;
      icon: React.ReactNode;
      label: React.ReactNode;
    }[] = [
      {
        key: ROUTES.HOME.url,
        icon: <HomeOutlined />,
        label: <Link to={ROUTES.HOME.url}>Trang chủ</Link>,
      },
    ];

    if (me) {
      if ([UserRole.ADMIN, UserRole.SETTLEMENT_AGENT].includes(me.role)) {
        items.push({
          key: ROUTES.TASKS.url,
          icon: <FileTextOutlined />,
          label: <Link to={ROUTES.TASKS.url}>Quản lý công việc</Link>,
        });
      }

      if ([UserRole.ADMIN, UserRole.POINT_AGENT].includes(me.role)) {
        items.push({
          key: ROUTES.REWARDS.url,
          icon: <GiftOutlined />,
          label: <Link to={ROUTES.REWARDS.url}>Quản lý thưởng</Link>,
        });
      }

      if (me.role === UserRole.ADMIN) {
        items.push(
          {
            key: ROUTES.USERS.url,
            icon: <TeamOutlined />,
            label: <Link to={ROUTES.USERS.url}>Quản lý người dùng</Link>,
          },
          {
            key: ROUTES.ADSVERMENT.url,
            icon: <PictureOutlined />,
            label: <Link to={ROUTES.ADSVERMENT.url}>Quản lý quảng cáo</Link>,
          },
          {
            key: ROUTES.SETTINGS.url,
            icon: <SettingOutlined />,
            label: <Link to={ROUTES.SETTINGS.url}>Cài đặt</Link>,
          }
        );
      }
    }

    return items;
  };

  const menuComponent = (
    <>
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

      {isMobile && <UserProfile user={me} isMobile={true} onClose={onClose} />}

      <Menu
        mode="inline"
        selectedKeys={selectedKeys}
        className="border-r-0 mt-2"
        items={getMenuItems()}
        onClick={(e) => {
          if (isMobile && e.key !== 'submenu') {
            onClose();
          }
        }}
      />

      {isMobile && (
        <div className="px-4 py-3 mt-auto border-t border-gray-100">
          <button
            className="flex items-center w-full px-4 py-2 text-red-500 rounded-md hover:bg-red-50"
            onClick={handleLogout}
          >
            <LogoutOutlined className="mr-2" />
            Đăng xuất
          </button>
        </div>
      )}
    </>
  );

  if (isMobile) {
    return (
      <Drawer
        placement="left"
        onClose={onClose}
        open={visible}
        width={280}
        bodyStyle={{ padding: 0 }}
        headerStyle={{ display: 'none' }}
      >
        <div className="flex flex-col h-full">{menuComponent}</div>
      </Drawer>
    );
  }

  return (
    <Sider
      trigger={null}
      collapsible
      collapsed={collapsed}
      width={256}
      className="fixed h-screen left-0 top-0 z-10 hidden md:block"
      theme="light"
    >
      {menuComponent}
    </Sider>
  );
};

export default Sidebar;
