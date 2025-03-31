import './App.css';
import { privateRoutes, publicRoutes, RouteType } from './routes';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import RoutePage from './components/RoutePage';
import Error404 from './pages/Error/404/Error404';
import ScrollToTop from './components/ScrollToTop';
import LoadProfile from './components/LoadProfile';
import { ACCESS_TOKEN_KEY } from './utils/constant';
import { useSelector } from 'react-redux';
import { authStateSelector } from './redux/selector';
function App() {
  const { me } = useSelector(authStateSelector);
  return (
    <div>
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
    </div>
  );
}

export default App;
