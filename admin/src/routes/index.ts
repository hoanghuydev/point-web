import Login from '@/pages/Login/Login';
import DefaultLayout from '../layouts/DefaultLayout';
import { ROUTES } from '@/utils/constant';
import ForgotPass from '@/pages/ForgotPass/ForgotPass';
import Home from '@/pages/Home/Home';
import EmptyLayout from '@/layouts/EmptyLayout';
export interface RouteType {
  path: string;
  element: React.ComponentType;
  layout?: React.ComponentType<{ children: React.ReactNode }>;
  fullScreen?: boolean;
  children?: RouteType[];
}

export const publicRoutes: RouteType[] = [
  {
    path: ROUTES.LOGIN.url,
    element: Login,
    layout: EmptyLayout,
    fullScreen: true,
  },
  {
    path: ROUTES.FORGOT_PASSWORD.url,
    element: ForgotPass,
    layout: EmptyLayout,
    fullScreen: true,
  },
  {
    path: ROUTES.HOME.url,
    element: Home,
    layout: DefaultLayout,
    fullScreen: true,
  },
];

export const privateRoutes: RouteType[] = [];
