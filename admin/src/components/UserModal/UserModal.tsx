import React, { useEffect, useState } from 'react';
import { Modal, Typography, Descriptions, Tag, Spin, Avatar } from 'antd';
import { User } from '@/models';
import { UserOutlined } from '@ant-design/icons';
import UserService from '@/features/user/userService';
import UserRoleTag from '@/components/UserRoleTag/UserRoleTag';
import UserStatusTag from '@/components/UserStatusTag/UserStatusTag';
import moment from 'moment';

const { Title } = Typography;

interface UserModalProps {
  userId: string;
  open: boolean;
  onClose: () => void;
}

const UserModal: React.FC<UserModalProps> = ({ userId, open, onClose }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open && userId) {
      fetchUserInfo();
    }
  }, [userId, open]);

  const fetchUserInfo = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await UserService.getUserInfo(userId);
      setUser(response.data);
    } catch (error) {
      console.error('Lỗi khi lấy thông tin người dùng:', error);
      setError('Không thể tải thông tin người dùng. Vui lòng thử lại sau.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title={<Title level={4}>Thông tin người dùng</Title>}
      open={open}
      onCancel={onClose}
      footer={null}
      width={700}
    >
      {loading ? (
        <div className="flex justify-center items-center py-8">
          <Spin size="large" />
        </div>
      ) : error ? (
        <div className="text-red-500 text-center py-4">{error}</div>
      ) : user ? (
        <div className="user-info">
          <div className="flex items-center mb-6 gap-3">
            <Avatar size={64} icon={<UserOutlined />} className="mr-4" />
            <div>
              <Title level={4} className="mb-0">
                {user.fullName}
              </Title>
              <div className="flex gap-2 mt-1">
                <UserRoleTag role={user.role} />
                <UserStatusTag status={user.status} />
              </div>
            </div>
          </div>

          <Descriptions bordered column={2}>
            <Descriptions.Item label="Tên người dùng" span={2}>
              {user.username}
            </Descriptions.Item>
            <Descriptions.Item label="Email" span={2}>
              {user.email}
            </Descriptions.Item>
            <Descriptions.Item label="Số điện thoại">
              {user.phone || 'Chưa cập nhật'}
            </Descriptions.Item>
            <Descriptions.Item label="Điểm">
              <Tag color="blue">{user.points}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Đã xác thực">
              {user.verified ? (
                <Tag color="green">Đã xác thực</Tag>
              ) : (
                <Tag color="red">Chưa xác thực</Tag>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="Lần đăng nhập cuối">
              {user.lastLogin
                ? moment(user.lastLogin).format('DD/MM/YYYY HH:mm')
                : 'Chưa đăng nhập'}
            </Descriptions.Item>
            <Descriptions.Item label="Ngày tạo" span={2}>
              {moment(user.createdAt).format('DD/MM/YYYY HH:mm')}
            </Descriptions.Item>
            <Descriptions.Item label="Cập nhật lần cuối" span={2}>
              {moment(user.updatedAt).format('DD/MM/YYYY HH:mm')}
            </Descriptions.Item>
            <Descriptions.Item label="Địa chỉ" span={2}>
              {user.address || 'Chưa cập nhật'}
            </Descriptions.Item>
          </Descriptions>

          <Title level={5} className="mt-6 mb-3">
            Liên kết mạng xã hội
          </Title>
          <Descriptions bordered column={2}>
            <Descriptions.Item label="Zalo">
              {user.zalo || 'Chưa cập nhật'}
            </Descriptions.Item>
            <Descriptions.Item label="Facebook">
              {user.facebook || 'Chưa cập nhật'}
            </Descriptions.Item>
            <Descriptions.Item label="TikTok">
              {user.tiktok || 'Chưa cập nhật'}
            </Descriptions.Item>
            <Descriptions.Item label="Shopee">
              {user.shopee || 'Chưa cập nhật'}
            </Descriptions.Item>
            <Descriptions.Item label="Telegram">
              {user.telegram || 'Chưa cập nhật'}
            </Descriptions.Item>
            <Descriptions.Item label="Viber">
              {user.viber || 'Chưa cập nhật'}
            </Descriptions.Item>
          </Descriptions>
        </div>
      ) : (
        <div className="text-center py-4">Không có dữ liệu để hiển thị</div>
      )}
    </Modal>
  );
};

export default UserModal;
