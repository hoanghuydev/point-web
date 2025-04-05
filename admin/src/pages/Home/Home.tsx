import React, { useEffect, useState } from 'react';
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
import StatsService, { StatProps } from '@/features/stats/statsService';
import StatisticItem from './components/StatisticItem';
const { Title, Paragraph } = Typography;
const Home: React.FC = () => {
  const { me, isLoading } = useSelector(authStateSelector);
  const [stats, setStats] = useState<StatProps[]>([]);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  // Get stats
  useEffect(() => {
    if (me && !isLoading) {
      StatsService.getHomePageStats().then((res) => {
        setStats(res.data);
      });
    }
  }, [me]);

  if (isLoading) {
    return <div className="text-center p-8">Đang tải...</div>;
  }

  if (!me) return null;

  return (
    <div className="home-container">
      <Title level={2}>Xin chào, {me.fullName || me.username}!</Title>
      <Paragraph className="mb-6">
        Chào mừng đến với hệ thống quản trị Credit. Dưới đây là tổng quan thông
        tin của hệ thống.
      </Paragraph>

      <Row gutter={[16, 16]} className="mb-8">
        {stats.map((stat) => (
          <StatisticItem
            key={stat.title}
            title={stat.title}
            value={stat.value}
            prefix={<RocketOutlined />}
          />
        ))}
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
