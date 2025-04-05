import React, { useEffect } from 'react';
import { Modal, Form, Input, Select, Button, message } from 'antd';
import { User, UserRole, UserStatus } from '@/models';
import { toast } from 'react-toastify';

interface UserUpdateModalProps {
  visible: boolean;
  onCancel: () => void;
  onSubmit: (values: Partial<User>) => Promise<void>;
  user: User | null;
  loading: boolean;
}

const { Option } = Select;

const UserUpdateModal: React.FC<UserUpdateModalProps> = ({
  visible,
  onCancel,
  onSubmit,
  user,
  loading,
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible && user) {
      form.setFieldsValue({
        fullName: user.fullName,
        username: user.username,
        email: user.email,
        phone: user.phone,
        address: user.address,
        zalo: user.zalo,
        facebook: user.facebook,
        tiktok: user.tiktok,
        shopee: user.shopee,
        telegram: user.telegram,
        viber: user.viber,
        role: user.role,
        status: user.status,
      });
    }
  }, [visible, user, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      await onSubmit(values);
    } catch (error) {
      toast.error('Please check the form fields');
    }
  };

  const phoneRegex =
    /^(?:\+84|0)(?:3[2-9]|5[6|8|9]|7[0|6-9]|8[1-5]|9[0-9])[0-9]{7}$/;
  const zaloRegex = /^(?:https?:\/\/)?(?:www\.)?zalo\.me\/[a-zA-Z0-9_-]+$/;
  const facebookRegex =
    /^(?:https?:\/\/)?(?:www\.)?facebook\.com\/[a-zA-Z0-9_-]+$/;
  const tiktokRegex = /^(?:https?:\/\/)?(?:www\.)?tiktok\.com\/[a-zA-Z0-9_-]+$/;
  const shopeeRegex = /^(?:https?:\/\/)?(?:www\.)?shopee\.vn\/[a-zA-Z0-9_-]+$/;
  const telegramRegex = /^(?:https?:\/\/)?(?:www\.)?t\.me\/[a-zA-Z0-9_-]+$/;
  const viberRegex = /^(?:https?:\/\/)?(?:www\.)?viber\.com\/[a-zA-Z0-9_-]+$/;

  return (
    <Modal
      title="Cập nhật thông tin người dùng"
      open={visible}
      onCancel={onCancel}
      footer={[
        <Button key="back" onClick={onCancel}>
          Hủy
        </Button>,
        <Button
          key="submit"
          type="primary"
          loading={loading}
          onClick={handleSubmit}
        >
          Cập nhật
        </Button>,
      ]}
      width={700}
    >
      <Form form={form} layout="vertical">
        <Form.Item name="fullName" label="Họ và tên">
          <Input />
        </Form.Item>
        <Form.Item name="username" label="Tên tài khoản">
          <Input />
        </Form.Item>
        <Form.Item
          name="email"
          label="Email"
          rules={[{ type: 'email', message: 'Email không hợp lệ' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="phone"
          label="Số điện thoại"
          rules={[
            {
              pattern: phoneRegex,
              message: 'Số điện thoại không hợp lệ',
            },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item name="address" label="Address">
          <Input />
        </Form.Item>

        <div className="grid grid-cols-2 gap-4">
          <Form.Item
            name="zalo"
            label="Zalo"
            rules={[
              {
                pattern: zaloRegex,
                message: 'URL Zalo không hợp lệ',
              },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="facebook"
            label="Facebook"
            rules={[
              {
                pattern: facebookRegex,
                message: 'URL Facebook không hợp lệ',
              },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="tiktok"
            label="TikTok"
            rules={[
              {
                pattern: tiktokRegex,
                message: 'URL TikTok không hợp lệ',
              },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="shopee"
            label="Shopee"
            rules={[
              {
                pattern: shopeeRegex,
                message: 'URL Shopee không hợp lệ',
              },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="telegram"
            label="Telegram"
            rules={[
              {
                pattern: telegramRegex,
                message: 'URL Telegram không hợp lệ',
              },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="viber"
            label="Viber"
            rules={[
              {
                pattern: viberRegex,
                message: 'URL Viber không hợp lệ',
              },
            ]}
          >
            <Input />
          </Form.Item>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Form.Item
            name="role"
            label="Vai trò"
            rules={[{ required: true, message: 'Vui lòng chọn vai trò' }]}
          >
            <Select>
              {Object.values(UserRole).map((role) => (
                <Option value={role}>{role}</Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            name="status"
            label="Trạng thái"
            rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}
          >
            <Select>
              {Object.values(UserStatus).map((status) => (
                <Option value={status}>{status}</Option>
              ))}
            </Select>
          </Form.Item>
        </div>
      </Form>
    </Modal>
  );
};

export default UserUpdateModal;
