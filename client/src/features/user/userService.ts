import AbstractResponse from '@/models/responses/AbstractResponseModel';
import { axiosToken } from '../../axios';
import { User } from '@/models';
import { AxiosError } from 'axios';
import { ErrorResponse } from 'react-router-dom';
const routePath = '/user';

export type UserPayload = AbstractResponse<User>;
const UserService = {
  async getUserInfo(_id: string) {
    return new Promise<UserPayload>((resolve, reject) => {
      (async () => {
        try {
          const resp = await axiosToken.get(`${routePath}/${_id}`);
          resolve(resp.data);
        } catch (error) {
          const axiosError = error as AxiosError<ErrorResponse>;
          reject(axiosError.response?.data || error);
        }
      })();
    });
  },
  async getProfile() {
    return new Promise<UserPayload>((resolve, reject) => {
      (async () => {
        try {
          const resp = await axiosToken.get(routePath + '/profile');
          resolve(resp.data);
        } catch (error) {
          const axiosError = error as AxiosError<ErrorResponse>;
          reject(axiosError.response?.data || error);
        }
      })();
    });
  },
  async updateUserInfo(_id: string, user: User) {
    return new Promise<UserPayload>((resolve, reject) => {
      (async () => {
        try {
          const resp = await axiosToken.put(`${routePath}/${_id}`, user);
          resolve(resp.data);
        } catch (error) {
          const axiosError = error as AxiosError<ErrorResponse>;
          reject(axiosError.response?.data || error);
        }
      })();
    });
  },
};

export default UserService;
