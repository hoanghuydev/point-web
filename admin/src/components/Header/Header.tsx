import React, { useState, useEffect } from 'react';
import { Layout, Button, Badge, theme } from 'antd';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  BellOutlined,
  MenuOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { authStateSelector } from '@/redux/selector';
import { ROUTES } from '@/utils/constant';
import { useAppDispatch } from '@/redux/hook';
import { logout } from '@/features/auth/authSlice';
import Sidebar from '../SideBar/Sidebar';
import Breadcrumbs from './components/Breadcrumbs';
import UserMenu from './components/UserMenu';
import { User, UserRole } from '@/models';
const { Header: AntHeader } = Layout;
const { useToken } = theme;

interface HeaderProps {
  collapsed: boolean;
  toggleCollapsed: () => void;
}

const Header: React.FC<HeaderProps> = ({ collapsed, toggleCollapsed }) => {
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
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { token } = useToken();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [drawerVisible, setDrawerVisible] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate(ROUTES.LOGIN.url);
  };

  const showDrawer = () => {
    setDrawerVisible(true);
  };

  const onClose = () => {
    setDrawerVisible(false);
  };

  return (
    <>
      {isMobile && (
        <Sidebar
          collapsed={false}
          visible={drawerVisible}
          onClose={onClose}
          isMobile={true}
        />
      )}

      <AntHeader
        className="p-0 flex items-center justify-between shadow-sm z-10"
        style={{
          backgroundColor: token.colorPrimary,
          color: token.colorTextLightSolid,
        }}
      >
        <div className="flex items-center">
          {isMobile ? (
            <Button
              type="text"
              icon={<MenuOutlined />}
              onClick={showDrawer}
              className="w-16 h-16 text-lg"
              style={{ color: token.colorTextLightSolid }}
            />
          ) : (
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={toggleCollapsed}
              className="w-16 h-16 text-lg"
              style={{ color: token.colorTextLightSolid }}
            />
          )}

          <Breadcrumbs />
        </div>

        <div className="flex items-center mr-4 gap-3">
          <Badge count={5}>
            <Button
              type="text"
              icon={<BellOutlined />}
              size="large"
              style={{ color: token.colorTextLightSolid }}
            />
          </Badge>

          {me ? (
            <UserMenu
              user={me}
              onLogout={handleLogout}
              isDarkBackground={true}
              isMobile={isMobile}
            />
          ) : (
            <Button
              type="default"
              onClick={() => navigate(ROUTES.LOGIN.url)}
              className={isMobile ? 'hidden' : 'block'}
            >
              Đăng nhập
            </Button>
          )}
        </div>
      </AntHeader>
    </>
  );
};

export default Header;
