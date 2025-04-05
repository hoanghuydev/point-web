import React, { useEffect } from 'react';
import { Form, Input, Button } from 'antd';
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { ACCESS_TOKEN_KEY, ROUTES } from '@/utils/constant';
import { useSelector } from 'react-redux';
import { authStateSelector } from '@/redux/selector';
import { useAppDispatch } from '@/redux/hook';
import { login, resetAuthState } from '@/features/auth/authSlice';
import { toast } from 'react-toastify';
import { UserRole } from '@/models';
import logo from '@/assets/logo-md.webp';
import { Typography } from 'antd';
const { Title } = Typography;
const Login: React.FC = () => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { me } = useSelector(authStateSelector);
  const {
    isError,
    isLoading,
    message: authMessage,
  } = useSelector(authStateSelector);

  // Redirect to mission page if user is already logged in
  useEffect(() => {
    if (localStorage.getItem(ACCESS_TOKEN_KEY) && me) {
      if (
        [UserRole.COLLABORATOR, UserRole.SETTLEMENT_COLLABORATOR].includes(
          me.role
        )
      ) {
        window.location.href = import.meta.env.VITE_WEB_URL;
      } else {
        navigate(ROUTES.HOME.url);
      }
    }
  }, [navigate, me]);

  // Handle login error
  useEffect(() => {
    if (isError) toast.error(authMessage || 'Login failed');
    return () => {
      dispatch(resetAuthState());
    };
  }, [isError, authMessage, dispatch]);

  // Handle login form submission
  const onFinish = async (values: any) => {
    try {
      const result = await dispatch(login(values)).unwrap();
      if (result && result.accessToken) {
        localStorage.setItem(ACCESS_TOKEN_KEY, result.accessToken);
        toast.success('Đăng nhập thành công');
        setTimeout(() => {
          navigate(ROUTES.HOME.url);
        }, 1000);
      }
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  return (
    <div className="md:h-[70vh] mt-20">
      <div className="max-w-md mx-auto p-6 border-0">
        <div className="text-center mb-6 w-full flex justify-center items-center flex-col gap-4">
          <img src={logo} alt="logo" className="w-[40px]" />
          <Title level={5}>Đăng nhập vào hệ thống quản trị Credit</Title>
        </div>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off"
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: 'Vui lòng nhập tên đăng nhập' }]}
          >
            <Input placeholder="Tên đăng nhập" size="large" />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: 'Vui lòng nhập mật khẩu' }]}
          >
            <Input.Password
              placeholder="Mật khẩu"
              size="large"
              iconRender={(visible) =>
                visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
              }
            />
          </Form.Item>

          <div className="flex justify-end mb-4">
            <Link
              to={ROUTES.FORGOT_PASSWORD.url}
              className="text-sm text-[#291D4C]"
            >
              Quên mật khẩu
            </Link>
          </div>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className="w-full h-10"
              style={{ backgroundColor: '#291D4C' }}
              size="large"
              loading={isLoading}
            >
              Đăng Nhập
            </Button>
          </Form.Item>
        </Form>

        <div className="text-center mt-4">
          <p className="text-sm text-gray-500">
            Bạn chưa có tài khoản?
            <Link
              to={ROUTES.REGISTER.url}
              className="text-[#291D4C] font-medium ml-1"
            >
              Đăng ký ngay!
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
