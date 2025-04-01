import { memo } from 'react';
import { titleMap } from '../SideBar';

interface SideBarItemProps {
  item: string;
  isSelected: boolean;
  onClick: () => void;
}

const SideBarItem = memo(({ item, isSelected, onClick }: SideBarItemProps) => (
  <div
    onClick={onClick}
    className={`relative px-4 py-6 cursor-pointer transition-all border-t-1 border-b-[#cbc3e8]
      ${
        isSelected
          ? 'bg-[#D9D8FF] font-bold text-black'
          : 'text-gray-400 bg-[#F0F2FE]'
      }`}
  >
    {titleMap[item]}
    {isSelected && (
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-y-[20px] border-y-transparent border-r-[14px] border-r-white" />
    )}
  </div>
));

SideBarItem.displayName = 'SideBarItem';

export default SideBarItem;
