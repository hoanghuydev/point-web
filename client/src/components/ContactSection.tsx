import React from 'react';
import { Button } from 'antd';
import { BsArrowRight } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/utils/constant';

const ContactSection: React.FC = () => {
  return (
    <div className="bg-[#F0F2FE] grid place-items-center py-10 px-6 md:px-10 text-center">
      <div className="md:container px-4 md:px-0">
        <h2 className="text-[#291D4C] text-2xl md:text-[39px] font-semibold mb-6">
          Nếu tôi muốn gửi câu hỏi và nhận các thông tin thêm?
        </h2>
        <p className="text-[#291D4C] text-sm md:text-lg mb-8 max-w-4xl mx-auto">
          Chúng tôi ở đây để giúp đỡ, hãy bắm ngay vào link để they cập thông
          tin trợ trợ và liên hệ trực tiếp với chúng tôi!
        </p>
        <Button type="link" className="flex items-center mx-auto">
          <span className="text-[#291D4C] text-sm md:text-base font-medium mr-2">
            CẦN THÊM THÔNG TIN VÀ TRỢ GIÚP?{' '}
            <Link
              to={ROUTES.ABOUT_US}
              className="font-bold"
              style={{ color: '#291D4C' }}
            >
              LIÊN HỆ NGAY
            </Link>
          </span>
          <BsArrowRight className="text-[#291D4C]" />
        </Button>
      </div>
    </div>
  );
};

export default ContactSection;
