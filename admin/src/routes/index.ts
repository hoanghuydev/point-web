import Login from '@/pages/Login/Login';
import DefaultLayout from '../layouts/DefaultLayout';
import { ROUTES } from '@/utils/constant';
import ForgotPass from '@/pages/ForgotPass/ForgotPass';
import Home from '@/pages/Home/Home';
import EmptyLayout from '@/layouts/EmptyLayout';
import Profile from '@/pages/Profile/Profile';
import User from '@/pages/User/User';
import TaskDetail from '@/pages/TaskDetail/TaskDetail';
import Task from '@/pages/Task/Task';
import Reward from '@/pages/Reward/Reward';
import RewardDetail from '@/pages/RewardDetail/RewardDetail';
import Adsverment from '@/pages/Adsverment/Adsverment';
import Settings from '@/pages/Settings/Settings';
import TaskReview from '@/pages/TaskReview/TaskReview';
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

export const privateRoutes: RouteType[] = [
  {
    path: ROUTES.PROFILE.url,
    element: Profile,
    layout: DefaultLayout,
  },
];
export const adminRoutes: RouteType[] = [
  {
    path: ROUTES.USERS.url,
    element: User,
    layout: DefaultLayout,
  },
  {
    path: ROUTES.ADSVERMENT.url,
    element: Adsverment,
    layout: DefaultLayout,
  },
  {
    path: ROUTES.SETTINGS.url,
    element: Settings,
    layout: DefaultLayout,
  },
];
export const settlementRoutes: RouteType[] = [
  {
    path: ROUTES.TASKS.url,
    element: Task,
    layout: DefaultLayout,
  },
  {
    path: ROUTES.TASK_DETAIL.url,
    element: TaskDetail,
    layout: DefaultLayout,
  },
  {
    path: ROUTES.TASK_REVIEW.url,
    element: TaskReview,
    layout: DefaultLayout,
  },
];
export const pointAgentRoutes: RouteType[] = [
  {
    path: ROUTES.REWARDS.url,
    element: Reward,
    layout: DefaultLayout,
  },
  {
    path: ROUTES.REWARD_DETAIL.url,
    element: RewardDetail,
    layout: DefaultLayout,
  },
];
