import React, { useState, useEffect } from 'react';
import { Layout, Drawer, theme } from 'antd';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import NavigationMenu from './components/NavigationMenu';
import Logo from './components/Logo';
import UserProfileDropdown from './components/UserProfileDropdown';
import UserProfile from './components/UserProfile';
import { authStateSelector } from '@/redux/selector';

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
  const { me } = useSelector(authStateSelector);

  const [openKeys, setOpenKeys] = useState<string[]>([]);
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);

  const {
    token: { colorBgContainer },
  } = theme.useToken();

  useEffect(() => {
    const pathSnippets = location.pathname.split('/').filter((i) => i);
    if (pathSnippets.length === 0) {
      setSelectedKeys(['dashboard']);
      return;
    }

    const currentPath = pathSnippets[0];

    // For task related pages
    if (currentPath === 'tasks') {
      if (pathSnippets.length > 1) {
        if (pathSnippets[1] === 'review') {
          setSelectedKeys(['task-review']);
          setOpenKeys(['task-management']);
        } else {
          setSelectedKeys(['task-list']);
          setOpenKeys(['task-management']);
        }
      } else {
        setSelectedKeys(['task-list']);
        setOpenKeys(['task-management']);
      }
    } else {
      setSelectedKeys([currentPath]);
    }
  }, [location.pathname]);

  const handleOpenChange = (keys: string[]) => {
    setOpenKeys(keys);
  };

  const sidebarContent = (
    <>
      <Logo collapsed={collapsed} isMobile={isMobile} />

      {isMobile && <UserProfile user={me} isMobile={true} onClose={onClose} />}

      <NavigationMenu
        selectedKeys={selectedKeys}
        openKeys={openKeys}
        onOpenChange={handleOpenChange}
        isMobile={isMobile}
        onClose={onClose}
      />

      {isMobile && (
        <UserProfileDropdown
          user={me}
          collapsed={collapsed}
          isMobile={true}
          onClose={onClose}
        />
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
        <div className="flex flex-col h-full">{sidebarContent}</div>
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
      <UserProfileDropdown user={me} collapsed={collapsed} />

      {sidebarContent}
    </Sider>
  );
};

export default Sidebar;
