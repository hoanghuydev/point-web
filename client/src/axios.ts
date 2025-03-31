import axios from 'axios';
import { ACCESS_TOKEN_KEY, SERVER_URL, URL_CLIENT } from './utils/constant';
export const baseURL: string = SERVER_URL + '/api/v1/';
export const clientURL: string = URL_CLIENT;
import { jwtDecode } from 'jwt-decode';

export const axiosNoToken = axios.create({
  baseURL,
  withCredentials: true,
});
export const axiosToken = axios.create({
  baseURL,
  headers: {
    Authorization: localStorage.getItem(ACCESS_TOKEN_KEY),
  },
  withCredentials: true,
});

// Request interceptor to refresh the token if it is expired
axiosToken.interceptors.request.use(async (config) => {
  const accessToken = localStorage.getItem(ACCESS_TOKEN_KEY) || '';
  const date = new Date();
  if (accessToken) {
    const decodedToken = jwtDecode(accessToken);
    if (decodedToken.exp! < date.getTime() / 1000) {
      try {
        const resp: { accessToken: string } = await axiosNoToken.post(
          '/auth/token/refresh'
        );
        localStorage.setItem(ACCESS_TOKEN_KEY, resp.accessToken);
      } catch (error) {
        console.error('Token refresh failed:', error);
        localStorage.removeItem(ACCESS_TOKEN_KEY);
      }
    }
    config.headers['Authorization'] = accessToken;
  }
  return config;
});

// Response interceptor to handle unauthorized errors (e.g., 401 or custom "You're not auth")
axiosToken.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      console.error('You are not authorized. Removing access token.');
      localStorage.removeItem(ACCESS_TOKEN_KEY);
    }
    return Promise.reject(error);
  }
);
