import React, {useState } from 'react';
import { ROUTES } from '@utils/constant.ts';
import { useNavigate } from 'react-router-dom';

const items = [ROUTES.MISSION, ROUTES.HISTORY, ROUTES.PROFILE];

export const taskTypeMap: Record<string, string> = {
  [ROUTES.MISSION]: "Nhiệm vụ",
  [ROUTES.HISTORY]: "Lịch sử",
  [ROUTES.PROFILE]: "Thông tin cá nhân"

};

interface SideBarProps {
  selected: string;
}

const SideBar = ({selected}:SideBarProps) => {
  const navigate = useNavigate();
  return (
    <div className="px-[56px] border-r-2 border-r-[#EAEAEA] min-h-[500px] h-full">
      <div className="w-full bg-white">
        {items.map((item) => (
          <div
            key={item}
            onClick={() => navigate(item)}
            className={`relative px-4 py-6 cursor-pointer transition-all border-t-1  border-b-[#cbc3e8]
            ${
              selected === item
                ? "bg-[#D9D8FF] font-bold text-black"
                : "text-gray-400 bg-[#F0F2FE] "
            }
            `}
          >
            {taskTypeMap[item]}
            {selected === item && (
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-y-[20px] border-y-transparent border-r-[14px] border-r-[#F0F2FE]"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SideBar;
