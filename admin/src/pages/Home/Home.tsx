import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Typography, Card, Row, Col, Statistic, Button } from 'antd';
import {
  TeamOutlined,
  FileTextOutlined,
  GiftOutlined,
  RocketOutlined,
} from '@ant-design/icons';
import { useSelector } from 'react-redux';
import { authStateSelector } from '@/redux/selector';
import { ACCESS_TOKEN_KEY, ROUTES } from '@/utils/constant';
import { useAppDispatch } from '@/redux/hook';
import { getProfile } from '@/features/auth/authSlice';
import { User, UserRole } from '@/models';

const { Title, Paragraph } = Typography;

const Home: React.FC = () => {
  const me: User = {
    username: 'Hoang Huy',
    email: 'huy@gmail.com',
    role: UserRole.ADMIN,
    points: 100,
    verified: true,
    _id: '123',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  //   const { me, isLoading } = useSelector(authStateSelector);
  const navigate = useNavigate();
  //   const dispatch = useAppDispatch();

  //   useEffect(() => {
  //     // If there's an access token but no user data, try to load profile
  //     if (!me && localStorage.getItem(ACCESS_TOKEN_KEY)) {
  //       dispatch(getProfile());
  //     }
  //     // If there's no access token and no user data, redirect to login
  //     else if (!me && !localStorage.getItem(ACCESS_TOKEN_KEY)) {
  //       navigate(ROUTES.LOGIN);
  //     }
  //   }, [me, dispatch, navigate]);

  //   if (isLoading) {
  //     return <div className="text-center p-8">Đang tải...</div>;
  //   }

  //   if (!me) {
  //     return null; // Will redirect to login after useEffect runs
  //   }

  return (
    <div className="home-container">
      <Title level={2}>Xin chào, {me.fullName || me.username}!</Title>
      <Paragraph className="mb-6">
        Chào mừng đến với hệ thống quản trị Credit. Dưới đây là tổng quan thông
        tin của hệ thống.
      </Paragraph>

      <Row gutter={[16, 16]} className="mb-8">
        <Col xs={24} sm={12} md={6}>
          <Card hoverable>
            <Statistic
              title="Người dùng"
              value={1250}
              prefix={<TeamOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card hoverable>
            <Statistic
              title="Công việc"
              value={48}
              prefix={<FileTextOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card hoverable>
            <Statistic
              title="Thưởng"
              value={652}
              prefix={<GiftOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card hoverable>
            <Statistic
              title="Quảng cáo"
              value={23}
              prefix={<RocketOutlined />}
              valueStyle={{ color: '#eb2f96' }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} md={8}>
          <Card
            title="Quản lý người dùng"
            extra={
              <Button type="link" onClick={() => navigate(ROUTES.USERS.url)}>
                Xem
              </Button>
            }
          >
            <Paragraph>
              Quản lý thông tin người dùng, phân quyền và tài khoản trong hệ
              thống.
            </Paragraph>
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card
            title="Quản lý công việc"
            extra={
              <Button type="link" onClick={() => navigate(ROUTES.TASKS.url)}>
                Xem
              </Button>
            }
          >
            <Paragraph>
              Tạo và quản lý các công việc, theo dõi tiến độ và phân công nhiệm
              vụ.
            </Paragraph>
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card
            title="Quản lý thưởng"
            extra={
              <Button type="link" onClick={() => navigate(ROUTES.REWARDS.url)}>
                Xem
              </Button>
            }
          >
            <Paragraph>
              Thiết lập và quản lý hệ thống thưởng, quản lý điểm và phần thưởng.
            </Paragraph>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Home;
