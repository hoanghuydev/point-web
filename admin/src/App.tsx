import './App.css';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import RoutePage from './components/RoutePage/RoutePage';
import Error404 from './pages/Error/404/Error404';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import LoadProfile from './components/LoadProfile/LoadProfile';
import { ACCESS_TOKEN_KEY } from './utils/constant';
import { useSelector } from 'react-redux';
import { authStateSelector } from './redux/selector';
import {
  publicRoutes,
  privateRoutes,
  RouteType,
  adminRoutes,
  settlementRoutes,
  pointAgentRoutes,
} from './routes/index';
import { ConfigProvider } from 'antd';
import { UserRole } from './models';
function App() {
  const { me } = useSelector(authStateSelector);
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1890ff',
          borderRadius: 6,
        },
        components: {
          Card: {
            boxShadowTertiary: '0 1px 2px 0 rgba(0, 0, 0, 0.03)',
          },
        },
      }}
    >
      <Router>
        <LoadProfile />
        <ScrollToTop />
        <Routes>
          {publicRoutes.map((route: RouteType, index: number) =>
            RoutePage(route, index)
          )}
          {localStorage.getItem(ACCESS_TOKEN_KEY) &&
            me &&
            privateRoutes.map((route: RouteType, index: number) =>
              RoutePage(route, index)
            )}
          {localStorage.getItem(ACCESS_TOKEN_KEY) &&
            me &&
            me.role == UserRole.ADMIN && (
              <>
                {adminRoutes.map((route: RouteType, index: number) =>
                  RoutePage(route, index)
                )}
                {settlementRoutes.map((route: RouteType, index: number) =>
                  RoutePage(route, index)
                )}
                {pointAgentRoutes.map((route: RouteType, index: number) =>
                  RoutePage(route, index)
                )}
              </>
            )}
          {localStorage.getItem(ACCESS_TOKEN_KEY) &&
            me &&
            me.role == UserRole.SETTLEMENT_AGENT &&
            settlementRoutes.map((route: RouteType, index: number) =>
              RoutePage(route, index)
            )}
          {localStorage.getItem(ACCESS_TOKEN_KEY) &&
            me &&
            me.role == UserRole.POINT_AGENT &&
            pointAgentRoutes.map((route: RouteType, index: number) =>
              RoutePage(route, index)
            )}
          <Route path="*" element={<Error404 />}></Route>
        </Routes>
      </Router>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </ConfigProvider>
  );
}

export default App;
