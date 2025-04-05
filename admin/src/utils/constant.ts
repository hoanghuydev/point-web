export const SERVER_URL = import.meta.env.VITE_SERVER_URL;
interface RouteProps {
  name: string;
  url: string;
  parent?: RouteProps;
}
export const ROUTES: Record<string, RouteProps> = Object.freeze({
  HOME: {
    name: 'Trang chủ',
    url: '/',
  },
  LOGIN: {
    name: 'Đăng nhập',
    url: '/dang-nhap',
  },
  REGISTER: {
    name: 'Đăng ký',
    url: '/dang-ky',
  },
  PROFILE: {
    name: 'Trang cá nhân',
    url: '/trang-ca-nhan',
  },
  NOT_FOUND: {
    name: 'Không tìm thấy',
    url: '/404',
  },
  USERS: {
    name: 'Quản lý người dùng',
    url: '/quan-ly-nguoi-dung',
  },
  TASKS: {
    name: 'Quản lý công việc',
    url: '/quan-ly-cong-viec',
  },
  TASK_DETAIL: {
    name: 'Chi tiết công việc',
    url: '/quan-ly-cong-viec/:id',
  },
  TASK_REVIEW: {
    name: 'Duyệt công việc',
    url: '/duyet-cong-viec',
  },
  REWARDS: {
    name: 'Quản lý thưởng',
    url: '/quan-ly-thuong',
  },
  REWARD_DETAIL: {
    name: 'Chi tiết thưởng',
    url: '/quan-ly-thuong/:id',
  },
  ADSVERMENT: {
    name: 'Quản lý quảng cáo',
    url: '/quan-ly-quang-cao',
  },
  ADSVERMENT_DETAIL: {
    name: 'Chi tiết quảng cáo',
    url: '/quan-ly-quang-cao/:id',
  },
  SETTINGS: {
    name: 'Cài đặt',
    url: '/cai-dat',
  },
  FORGOT_PASSWORD: {
    name: 'Quên mật khẩu',
    url: '/quen-mat-khau',
  },
});

ROUTES.TASK_DETAIL.parent = ROUTES.TASKS;
ROUTES.TASK_REVIEW.parent = ROUTES.TASKS;
ROUTES.REWARD_DETAIL.parent = ROUTES.REWARDS;
ROUTES.ADSVERMENT_DETAIL.parent = ROUTES.ADSVERMENT;

export const ACCESS_TOKEN_KEY = 'accessToken';
