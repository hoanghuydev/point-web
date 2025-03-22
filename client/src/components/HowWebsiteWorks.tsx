import React from 'react';
import Button from './Button';
import { FaArrowRight } from 'react-icons/fa6';
import { ROUTES } from '@/utils/constant';

const HowWebsiteWorks: React.FC = () => {
  return (
    <div className="bg-white grid place-items-center py-10 px-6 md:px-10 text-center">
      <div className="md:container px-4 md:px-0 flex flex-col justify-center">
        <h2 className="text-[#291D4C] text-2xl md:text-[39px] font-semibold mb-6">
          Website này làm việc như thế nào?
        </h2>
        <p className="text-[#291D4C] text-sm md:text-lg mb-8 max-w-4xl mx-auto">
          Nhận các yêu cầu (OFFERS) của khách hàng, và giao cho các cộng tác
          viên hoàn thành công việc / yêu cầu đó.
        </p>
        <Button
          secondary
          className="p-2 ps-3 w-fit mx-auto items-center justify-center lg:flex hidden"
          icon={
            <div className="bg-[#291d4c] text-white rounded-md w-8 h-8 grid place-items-center">
              <FaArrowRight />
            </div>
          }
          href={ROUTES.INCOME}
        >
          Tìm hiểu thêm
        </Button>
      </div>
    </div>
  );
};

export default HowWebsiteWorks;
