import { ConfigProvider } from 'antd';
import { JSX } from 'react';

const ThemeProvider = ({children}: {children: JSX.Element}) => {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#291d4c",
          colorBgContainer: '#F0F2FE',
          colorFillSecondary: "#D9D8FF"
        },
        components: {
          Table: {
            headerBg: "#595EBD",
            headerColor: "#fff",
            borderColor: "#D9D8FF",
          },
          Pagination: {
            itemActiveBg: "595EBD",
          },
          Button: {

          }
        }
      }}
    >
      {children}
    </ConfigProvider>
  );
};

export default ThemeProvider;
