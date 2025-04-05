import { getProfile } from '@/features/auth/authSlice';
import { useAppDispatch } from '@/redux/hook';
import { authStateSelector } from '@/redux/selector';
import { ACCESS_TOKEN_KEY, ROUTES } from '@/utils/constant';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';

const LoadProfile = () => {
  const dispatch = useAppDispatch();
  const { me } = useSelector(authStateSelector);
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    if (!me && localStorage.getItem(ACCESS_TOKEN_KEY)) {
      dispatch(getProfile());
    }
    if (
      ![
        ROUTES.LOGIN.url,
        ROUTES.FORGOT_PASSWORD.url,
        ROUTES.REGISTER.url,
      ].includes(location.pathname) &&
      !me &&
      !localStorage.getItem(ACCESS_TOKEN_KEY)
    )
      navigate(ROUTES.LOGIN.url);
  }, [dispatch, me, navigate]);
  return <></>;
};
export default LoadProfile;
