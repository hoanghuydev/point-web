import { ROUTES } from '@utils/constant.ts';
import { useNavigate } from 'react-router-dom';
import { memo, useCallback, useState } from 'react';
import { Button, Drawer } from 'antd';
import { MenuOutlined } from '@ant-design/icons';
import SideBarItem from './components/SideBarItem';

export const titleMap: Record<string, string> = {
  [ROUTES.PROFILE]: 'Thông tin cá nhân',
  [ROUTES.MISSION]: 'Nhiệm vụ trong ngày',
  [ROUTES.HISTORY]: 'Lịch sử nhiệm vụ',
  [ROUTES.ORDER]: 'Trạng thái đơn hàng',
  [ROUTES.BONUS]: 'Quà tặng',
} as const;

interface SideBarProps {
  selected: string;
}

const SideBar = memo(({ selected }: SideBarProps) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleNavigate = useCallback(
    (route: string) => {
      navigate(route);
      setIsOpen(false);
    },
    [navigate]
  );

  const renderSidebarContent = () => (
    <div className="w-full bg-white h-full">
      {Object.keys(titleMap).map((item) => (
        <SideBarItem
          key={item}
          item={item}
          isSelected={selected === item}
          onClick={() => handleNavigate(item)}
        />
      ))}
    </div>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          icon={<MenuOutlined />}
          onClick={() => setIsOpen(true)}
          className="flex items-center justify-center"
        >
          Menu
        </Button>
      </div>

      {/* Mobile Drawer */}
      <Drawer
        title="Menu"
        placement="left"
        onClose={() => setIsOpen(false)}
        open={isOpen}
        className="lg:hidden"
      >
        {renderSidebarContent()}
      </Drawer>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block h-full">
        <div className="px-[56px] border-r-2 border-r-[#EAEAEA] h-full">
          {renderSidebarContent()}
        </div>
      </div>
    </>
  );
});

export default SideBar;
