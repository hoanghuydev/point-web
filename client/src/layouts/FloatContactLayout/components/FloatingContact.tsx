import React, { useState } from 'react';
import { Modal, Input, Form } from 'antd';
import { ROUTES } from '@/utils/constant';
import { FaPhone, FaPhoneVolume } from 'react-icons/fa';
import zaloIcon from '@/assets/platform/zalo.svg';
import messengerIcon from '@/assets/platform/messenger.svg';
import { toast } from 'react-toastify';
import TelegramService from '@/features/telegram/telegramServices';
interface CallbackFormData {
  phoneNumber: string;
}

const FloatingContact: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  const handleCallbackSubmit = async (values: CallbackFormData) => {
    try {
      // Here you would typically make an API call to submit the callback request
      console.log('Callback requested for:', values.phoneNumber);
      await TelegramService.submitCallBack(values.phoneNumber).then((res) => {
        if (res.err === 0) {
          toast.success('Chúng tôi sẽ gọi lại bạn sớm nhất có thể!');
          setIsModalOpen(false);
          form.resetFields();
        } else {
          toast.error(res.mes);
        }
      });
    } catch (error) {
      toast.error('Lỗi khi gửi yêu cầu gọi lại');
    }
  };

  return (
    <>
      <div className="fixed bottom-4 right-4 flex flex-col gap-3 z-50">
        <a
          href={ROUTES.FACEBOOK_PROFILE}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full bg-black text-white flex items-center justify-center hover:opacity-90 transition-opacity"
        >
          <img src={messengerIcon} alt="Facebook" className="w-6 h-6" />
        </a>

        <a
          href={ROUTES.ZALO_PROFILE}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full bg-[#0068FF] text-white flex items-center justify-center hover:opacity-90 transition-opacity"
        >
          <img src={zaloIcon} alt="Zalo" className="w-6 h-6" />
        </a>

        <a
          href={ROUTES.CALL_NOW}
          className="w-14 h-14 rounded-full bg-[#00B900] text-white flex items-center justify-center hover:opacity-90 transition-opacity"
        >
          <FaPhone size={24} />
        </a>

        <button
          onClick={() => setIsModalOpen(true)}
          className="w-14 h-14 rounded-full bg-[#FF6B6B] text-white flex items-center justify-center hover:opacity-90 transition-opacity"
        >
          <FaPhoneVolume size={24} />
        </button>
      </div>

      <Modal
        title="Yêu cầu gọi lại"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <Form form={form} onFinish={handleCallbackSubmit} layout="vertical">
          <Form.Item
            name="phoneNumber"
            label="Nhập số điện thoại của bạn"
            rules={[
              { required: true, message: 'Vui lòng nhập số điện thoại' },
              {
                pattern: /^[0-9]{10}$/,
                message: 'Vui lòng nhập đúng số điện thoại',
              },
            ]}
          >
            <Input placeholder="Nhập số điện thoại" />
          </Form.Item>
          <Form.Item>
            <button
              type="submit"
              className="w-full bg-[#291D4C] text-white py-2 rounded-md hover:opacity-90 transition-opacity"
            >
              Gửi yêu cầu gọi lại
            </button>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default FloatingContact;
