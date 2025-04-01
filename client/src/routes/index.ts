import Login from '@/pages/Login/Login';
import DefaultLayout from '../layouts/DefaultLayout';
import Home from '../pages/Home/Home';
import Mission from '@/pages/Mission/Mission';
import Register from '@/pages/Register/Register';
import Rollover from '@/pages/Rollover/Rollover';
import Support from '@/pages/Support/Support';
import AboutUs from '@/pages/AboutUs/AboutUs';
import Jobs from '@/pages/Jobs/Jobs';
import Income from '@/pages/Income/Income';
import { ROUTES } from '@/utils/constant';
import ForgotPass from '@/pages/ForgotPass/ForgotPass';
import SideBarLayout from '@layouts/SideBarLayout.tsx';
import History from '@/pages/History/History';
import FloatContactLayout from '@/layouts/FloatContactLayout/FloatContactLayout';
import Profile from '@/pages/Profile/Profile';
import Bonus from '@/pages/Bonus/Bonus';
import Order from '@/pages/Order/Order';
export interface RouteType {
  path: string;
  element: React.ComponentType;
  layout?: React.ComponentType<{ children: React.ReactNode }>;
  fullScreen?: boolean;
  children?: RouteType[];
}

export const publicRoutes: RouteType[] = [
  {
    path: ROUTES.HOME,
    element: Home,
    layout: FloatContactLayout,
    fullScreen: true,
  },
  {
    path: ROUTES.ROLLOVER,
    element: Rollover,
    layout: FloatContactLayout,
    fullScreen: true,
  },
  {
    path: ROUTES.SUPPORT,
    element: Support,
    layout: FloatContactLayout,
    fullScreen: true,
  },
  {
    path: ROUTES.ABOUT_US,
    element: AboutUs,
    layout: FloatContactLayout,
    fullScreen: true,
  },
  {
    path: ROUTES.JOBS,
    element: Jobs,
    layout: FloatContactLayout,
    fullScreen: true,
  },
  {
    path: ROUTES.INCOME,
    element: Income,
    layout: FloatContactLayout,
    fullScreen: true,
  },
  {
    path: ROUTES.REGISTER,
    element: Register,
    layout: DefaultLayout,
    fullScreen: true,
  },
  {
    path: ROUTES.LOGIN,
    element: Login,
    layout: DefaultLayout,
    fullScreen: true,
  },
  {
    path: ROUTES.FORGOT_PASSWORD,
    element: ForgotPass,
    layout: DefaultLayout,
    fullScreen: true,
  },
];

export const privateRoutes: RouteType[] = [
  {
    path: ROUTES.MISSION,
    element: Mission,
    layout: SideBarLayout,
    fullScreen: true,
  },
  {
    path: ROUTES.HISTORY,
    element: History,
    layout: SideBarLayout,
    fullScreen: true,
  },
  {
    path: ROUTES.PROFILE,
    element: Profile,
    layout: SideBarLayout,
    fullScreen: true,
  },
  {
    path: ROUTES.BONUS,
    element: Bonus,
    layout: SideBarLayout,
    fullScreen: true,
  },
  {
    path: ROUTES.ORDER,
    element: Order,
    layout: SideBarLayout,
    fullScreen: true,
  },
];
