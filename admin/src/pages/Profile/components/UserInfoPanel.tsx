import React, { useState } from 'react';
import { Form, Input, Button, Divider, Row, Col, Skeleton } from 'antd';
import { User } from '@/models';
import UserService from '@/features/user/userService';
import { useDispatch } from 'react-redux';
import { setUserInfo } from '@/features/auth/authSlice';
import { toast } from 'react-toastify';

interface UserInfoPanelProps {
  user: User | null;
  onUpdateSuccess: () => void;
}

const UserInfoPanel: React.FC<UserInfoPanelProps> = ({
  user,
  onUpdateSuccess,
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  if (!user) {
    return <Skeleton active paragraph={{ rows: 6 }} />;
  }

  const handleSubmit = async (values: Partial<User>) => {
    setLoading(true);
    try {
      const userData = Object.fromEntries(
        Object.entries(values).filter(([_, value]) => value !== '')
      );
      const response = await UserService.updateUserInfo(user._id, userData);
      if (response.err === 0) {
        dispatch(setUserInfo(response.data));
        onUpdateSuccess();
      } else {
        toast.error(response.mes || 'Cập nhật thông tin thất bại');
      }
    } catch (error) {
      console.error('Update user error:', error);
      toast.error('Có lỗi xảy ra khi cập nhật thông tin');
    } finally {
      setLoading(false);
    }
  };

  // Validation patterns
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
    <div>
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          fullName: user.fullName,
          username: user.username,
          email: user.email,
          phone: user.phone,
          address: user.address || '',
          zalo: user.zalo || '',
          facebook: user.facebook || '',
          tiktok: user.tiktok || '',
          shopee: user.shopee || '',
          telegram: user.telegram || '',
          viber: user.viber || '',
        }}
        onFinish={handleSubmit}
      >
        <Divider orientation="left">Thông tin cơ bản</Divider>
        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Form.Item
              name="fullName"
              label="Họ và tên"
              rules={[{ required: true, message: 'Vui lòng nhập họ và tên' }]}
            >
              <Input />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item name="username" label="Tên đăng nhập">
              <Input disabled />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Form.Item
              name="email"
              label="Email"
              rules={[
                { required: true, message: 'Vui lòng nhập email' },
                { type: 'email', message: 'Email không hợp lệ' },
              ]}
            >
              <Input />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              name="phone"
              label="Số điện thoại"
              rules={[
                { required: true, message: 'Vui lòng nhập số điện thoại' },
                {
                  pattern: phoneRegex,
                  message: 'Số điện thoại Việt Nam không hợp lệ',
                },
              ]}
            >
              <Input />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item name="address" label="Địa chỉ">
          <Input.TextArea rows={2} />
        </Form.Item>

        <Divider orientation="left">Liên kết mạng xã hội</Divider>
        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Form.Item
              name="zalo"
              label="Zalo"
              rules={[
                {
                  pattern: zaloRegex,
                  message: 'Định dạng Zalo URL không hợp lệ',
                },
              ]}
            >
              <Input placeholder="https://zalo.me/username" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              name="facebook"
              label="Facebook"
              rules={[
                {
                  pattern: facebookRegex,
                  message: 'Định dạng Facebook URL không hợp lệ',
                },
              ]}
            >
              <Input placeholder="https://facebook.com/username" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Form.Item
              name="tiktok"
              label="TikTok"
              rules={[
                {
                  pattern: tiktokRegex,
                  message: 'Định dạng TikTok URL không hợp lệ',
                },
              ]}
            >
              <Input placeholder="https://tiktok.com/@username" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              name="shopee"
              label="Shopee"
              rules={[
                {
                  pattern: shopeeRegex,
                  message: 'Định dạng Shopee URL không hợp lệ',
                },
              ]}
            >
              <Input placeholder="https://shopee.vn/shop/username" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Form.Item
              name="telegram"
              label="Telegram"
              rules={[
                {
                  pattern: telegramRegex,
                  message: 'Định dạng Telegram URL không hợp lệ',
                },
              ]}
            >
              <Input placeholder="https://t.me/username" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              name="viber"
              label="Viber"
              rules={[
                {
                  pattern: viberRegex,
                  message: 'Định dạng Viber URL không hợp lệ',
                },
              ]}
            >
              <Input placeholder="https://viber.com/username" />
            </Form.Item>
          </Col>
        </Row>

        <Divider />
        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading}>
            Cập nhật thông tin
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default UserInfoPanel;
