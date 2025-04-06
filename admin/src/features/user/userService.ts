import AbstractResponse from '@/models/responses/AbstractResponseModel';
import { axiosToken } from '../../axios';
import { User } from '@/models';
import { AxiosError } from 'axios';
import { ErrorResponse } from 'react-router-dom';
import { Page } from '@/models/Page';
import UserQuery from '@/models/UserQuery';
const routePath = '/user';

export type UserPayload = AbstractResponse<User>;
export type UsersPayload = AbstractResponse<Page<User>>;
const UserService = {
  async getAllUsers(page = 1, limit = 10, query?: Partial<UserQuery>) {
    return new Promise<UsersPayload>((resolve, reject) => {
      (async () => {
        try {
          const resp = await axiosToken.get(routePath, {
            params: {
              page,
              limit,
              ...query,
            },
          });
          resolve(resp.data);
        } catch (error) {
          const axiosError = error as AxiosError<ErrorResponse>;
          reject(axiosError.response?.data || error);
        }
      })();
    });
  },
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
  async updateUserInfo(_id: string, user: Partial<User>) {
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
  async deleteUser(_id: string) {
    return new Promise<AbstractResponse<any>>((resolve, reject) => {
      (async () => {
        try {
          const resp = await axiosToken.delete(`${routePath}/${_id}`);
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
