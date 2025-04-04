import React from 'react';
import { Avatar, Typography, Button } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { User } from '@/models';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/utils/constant';

const { Title, Text } = Typography;

interface UserProfileProps {
  user: User | null;
  isMobile?: boolean;
  onClose?: () => void;
}

const UserProfile: React.FC<UserProfileProps> = ({
  user,
  isMobile = false,
  onClose = () => {},
}) => {
  const navigate = useNavigate();

  if (!user) return null;

  return (
    <div className="py-4 px-4 border-b border-gray-100">
      <div className="flex items-center mb-3 gap-2">
        <Avatar size="large" icon={<UserOutlined />} />
        <div>
          <p className="my-0 text-base font-semibold">
            {user.fullName || user.username}
          </p>
          <Text type="secondary">{user.email}</Text>
        </div>
      </div>
      <div className="mt-2">
        <Button
          type="primary"
          icon={<UserOutlined />}
          size="middle"
          className="mr-2"
          onClick={() => {
            navigate(ROUTES.PROFILE.url);
            if (isMobile) onClose();
          }}
        >
          Trang cá nhân
        </Button>
      </div>
    </div>
  );
};

export default UserProfile;
