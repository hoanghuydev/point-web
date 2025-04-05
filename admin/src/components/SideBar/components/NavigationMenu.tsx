import React, { useMemo } from 'react';
import { Menu } from 'antd';
import { useNavigate } from 'react-router-dom';
import {
  DashboardOutlined,
  TeamOutlined,
  SettingOutlined,
  ProfileOutlined,
  CheckCircleOutlined,
  OrderedListOutlined,
  GiftOutlined,
  TrophyOutlined,
  ShoppingOutlined,
} from '@ant-design/icons';
import { authStateSelector } from '@/redux/selector';
import { useSelector } from 'react-redux';
import { UserRole } from '@/models/enums';
import { ItemType, MenuItemType } from 'antd/es/menu/interface';
import { ROUTES } from '@/utils/constant';
interface NavigationMenuProps {
  selectedKeys: string[];
  openKeys: string[];
  onOpenChange: (keys: string[]) => void;
  isMobile?: boolean;
  onClose?: () => void;
}

const NavigationMenu: React.FC<NavigationMenuProps> = ({
  selectedKeys,
  openKeys,
  onOpenChange,
  isMobile = false,
  onClose = () => {},
}) => {
  const navigate = useNavigate();
  const { me } = useSelector(authStateSelector);

  const handleMenuItemClick = (path: string) => {
    navigate(path);
    if (isMobile) {
      onClose();
    }
  };

  const menuItems = useMemo(() => {
    // Base menu items that all users can see
    const items: ItemType<MenuItemType>[] = [
      {
        key: 'dashboard',
        icon: <DashboardOutlined />,
        label: ROUTES.HOME.name,
        onClick: () => handleMenuItemClick(ROUTES.HOME.url),
      },
    ];

    // Add task management menu for settle agent
    if (me?.role === UserRole.SETTLEMENT_AGENT || me?.role === UserRole.ADMIN) {
      items.push({
        key: 'task-management',
        icon: <ProfileOutlined />,
        label: ROUTES.TASKS.name,
        children: [
          {
            key: 'task-list',
            icon: <OrderedListOutlined />,
            label: 'Danh sách công việc',
            onClick: () => handleMenuItemClick(ROUTES.TASKS.url),
          },
          {
            key: 'task-review',
            icon: <CheckCircleOutlined />,
            label: ROUTES.TASK_REVIEW.name,
            onClick: () => handleMenuItemClick(ROUTES.TASK_REVIEW.url),
          },
        ],
      });
    }

    // Add reward management menu for point agent
    if (me?.role === 'POINT_AGENT' || me?.role === 'ADMIN') {
      items.push({
        key: 'reward-management',
        icon: <GiftOutlined />,
        label: ROUTES.REWARDS.name,
        onClick: () => handleMenuItemClick(ROUTES.REWARDS.url),
      });
    }

    // Common menus for all users
    if (me?.role === UserRole.ADMIN) {
      items.push(
        {
          key: 'users',
          icon: <TeamOutlined />,
          label: ROUTES.USERS.name,
          onClick: () => handleMenuItemClick(ROUTES.USERS.url),
        },
        {
          key: 'settings',
          icon: <SettingOutlined />,
          label: ROUTES.SETTINGS.name,
          onClick: () => handleMenuItemClick(ROUTES.SETTINGS.url),
        }
      );
    }

    return items;
  }, [me]);

  return (
    <Menu
      mode="inline"
      selectedKeys={selectedKeys}
      openKeys={openKeys}
      onOpenChange={onOpenChange}
      className="border-r-0 mt-2"
      items={menuItems}
      onClick={(e) => {
        if (isMobile && e.key !== 'submenu') {
          onClose();
        }
      }}
    />
  );
};

export default NavigationMenu;
