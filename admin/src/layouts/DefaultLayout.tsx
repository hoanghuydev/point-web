import React, { useState } from 'react';
import { Layout, ConfigProvider, theme, FloatButton } from 'antd';
import Footer from '@/components/Footer/Footer';
import Sidebar from '@/components/SideBar/Sidebar';
import Header from '@/components/Header/Header';
import { QuestionCircleOutlined, UpOutlined } from '@ant-design/icons';

const { Content } = Layout;

interface DefaultLayoutProps {
  children: React.ReactNode;
}

const DefaultLayout: React.FC<DefaultLayoutProps> = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);

  const toggleCollapsed = () => {
    setCollapsed(!collapsed);
  };

  return (
    <Layout className="min-h-screen">
      <Sidebar collapsed={collapsed} />
      <Layout>
        <Header collapsed={collapsed} toggleCollapsed={toggleCollapsed} />
        <Content className="p-1 sm:p-4 bg-gray-50">
          <div className="bg-white p-2 sm:p-4 rounded-lg min-h-[calc(100vh-180px)] shadow-sm">
            {children}
          </div>
          <FloatButton.Group shape="circle" style={{ right: 24 }}>
            {/* <FloatButton
                icon={<QuestionCircleOutlined />}
                tooltip="Trợ giúp"
              /> */}
            <FloatButton.BackTop
              icon={<UpOutlined />}
              tooltip="Lên đầu trang"
            />
          </FloatButton.Group>
        </Content>
        <Footer />
      </Layout>
    </Layout>
  );
};

export default DefaultLayout;
